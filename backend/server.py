from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
try:
    from motor.motor_asyncio import AsyncIOMotorClient
except Exception:
    AsyncIOMotorClient = None
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import httpx
import subprocess
import platform
import re


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection (optional)
mongo_url = os.environ.get('MONGO_URL')
client = None
db = None
if mongo_url:
    try:
        client = AsyncIOMotorClient(mongo_url)
        db_name = os.environ.get('DB_NAME', 'myapp')
        db = client[db_name]
    except Exception as e:
        logging.warning(f"Could not connect to MongoDB: {e}")
        db = None

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")  # Ignore MongoDB's _id field
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# IP Intelligence Models
class IPIntelRequest(BaseModel):
    ip: str

class IPIntelResponse(BaseModel):
    ip: str
    city: str
    region: str
    country: str
    latitude: str
    longitude: str
    asn: str
    organization: str
    vpn_detected: bool
    ip_type: str
    ttl: Optional[int]
    os_hint: str
    abuse_score: int
    total_reports: int
    risk_level: str
    error: Optional[str] = None


# IP Intelligence API Configuration
IPINFO_TOKEN = os.environ.get("IPINFO_TOKEN", "e094859c0f2bd7")
ABUSEIPDB_API_KEY = os.environ.get("ABUSEIPDB_API_KEY", "3d7e72f34896acdbe6010c1e39bccf33181e611d1cb095085a8e807d7ac7ba8b450f9162b696bb51")


# ---------------- IP INTELLIGENCE FUNCTIONS ---------------- #

def get_ttl(ip: str) -> Optional[int]:
    """Get TTL value from ping response"""
    system = platform.system().lower()
    cmd = ["ping", "-n", "1", "-w", "1000", ip] if system == "windows" else ["ping", "-c", "1", "-W", "2", ip]
    pattern = r"TTL=(\d+)" if system == "windows" else r"ttl=(\d+)"
    
    try:
        output = subprocess.check_output(cmd, stderr=subprocess.STDOUT, text=True, timeout=5)
        match = re.search(pattern, output, re.IGNORECASE)
        return int(match.group(1)) if match else None
    except Exception:
        return None


def estimate_os_from_ttl(ttl: Optional[int], ip_type: str) -> str:
    """Estimate OS based on TTL value"""
    if "Mobile" in ip_type:
        return "Not Detectable (Mobile NAT 🔒)"
    if ttl is None:
        return "Unavailable (ICMP Blocked 🚫)"
    if ttl <= 64:
        return "Linux / Network Device 🐧"
    if ttl <= 128:
        return "Windows System 🪟"
    return "Network Appliance 🌐"


def extract_asn_and_org(org: Optional[str]) -> tuple:
    """Extract ASN and Organization from org string"""
    if not org:
        return "Unknown", "Unknown"
    parts = org.split(" ", 1)
    asn = parts[0] if parts[0].startswith("AS") else "Unknown"
    organization = parts[1] if len(parts) > 1 else org
    return asn, organization


def detect_vpn(details: dict, org: str) -> bool:
    """Detect if IP is likely a VPN/Proxy"""
    org_lower = org.lower()
    vpn_terms = ["vpn", "proxy", "nord", "express", "surfshark", "proton", "mullvad", "pia", "cyberghost"]
    hosting_terms = ["amazon", "aws", "google", "azure", "digitalocean", "linode", "ovh", "vultr", "hetzner"]
    
    if any(t in org_lower for t in vpn_terms):
        return True
    if any(t in org_lower for t in hosting_terms):
        return True
    
    privacy = details.get("privacy", {})
    if privacy and (privacy.get("vpn") or privacy.get("proxy")):
        return True
    
    return details.get("anycast", False)


def detect_ip_type(vpn: bool, org: str) -> str:
    """Detect the type of IP address"""
    org_lower = org.lower()
    
    if vpn:
        return "🚨 VPN / Proxy Infrastructure"
    
    mobile_providers = ["airtel", "jio", "vodafone", "t-mobile", "verizon", "at&t", "sprint", "orange", "ee"]
    if any(k in org_lower for k in mobile_providers):
        return "📱 Mobile Network (CGNAT)"
    
    hosting_providers = ["hosting", "server", "cloud", "amazon", "azure", "google", "datacenter"]
    if any(k in org_lower for k in hosting_providers):
        return "🌐 Server / Hosting Environment"
    
    return "🏠 Residential Network"


async def abuseipdb_lookup(ip: str) -> tuple:
    """Query AbuseIPDB for threat intelligence"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                "https://api.abuseipdb.com/api/v2/check",
                headers={"Key": ABUSEIPDB_API_KEY, "Accept": "application/json"},
                params={"ipAddress": ip, "maxAgeInDays": 90},
                timeout=10
            )
            if response.status_code != 200:
                return 0, 0
            data = response.json()["data"]
            return data["abuseConfidenceScore"], data["totalReports"]
    except Exception as e:
        logger.error(f"AbuseIPDB lookup failed: {e}")
        return 0, 0


async def ipinfo_lookup(ip: str) -> dict:
    """Query IPinfo for geolocation data"""
    try:
        async with httpx.AsyncClient() as client:
            response = await client.get(
                f"https://ipinfo.io/{ip}",
                headers={"Authorization": f"Bearer {IPINFO_TOKEN}"},
                timeout=10
            )
            if response.status_code != 200:
                return {"error": f"IPinfo returned status {response.status_code}"}
            return response.json()
    except Exception as e:
        logger.error(f"IPinfo lookup failed: {e}")
        return {"error": str(e)}

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured. Set MONGO_URL and DB_NAME to enable status endpoints.")
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    # Convert to dict and serialize datetime to ISO string for MongoDB
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    if db is None:
        raise HTTPException(status_code=503, detail="Database not configured. Set MONGO_URL and DB_NAME to enable status endpoints.")
    # Exclude MongoDB's _id field from the query results
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


@api_router.post("/ip-intel", response_model=IPIntelResponse)
async def analyze_ip(request: IPIntelRequest):
    """
    Comprehensive IP Intelligence & Threat Analysis
    - Geolocation via IPinfo
    - Threat scoring via AbuseIPDB
    - VPN/Proxy detection
    - OS fingerprinting via TTL
    """
    ip = request.ip.strip()
    
    # Validate IP format
    ip_pattern = r'^(\d{1,3}\.){3}\d{1,3}$'
    if not re.match(ip_pattern, ip):
        raise HTTPException(status_code=400, detail="Invalid IP address format")
    
    # Get IPinfo data
    ipinfo_data = await ipinfo_lookup(ip)
    
    if "error" in ipinfo_data:
        return IPIntelResponse(
            ip=ip,
            city="Unknown",
            region="Unknown",
            country="Unknown",
            latitude="0",
            longitude="0",
            asn="Unknown",
            organization="Unknown",
            vpn_detected=False,
            ip_type="Unknown",
            ttl=None,
            os_hint="Unknown",
            abuse_score=0,
            total_reports=0,
            risk_level="UNKNOWN",
            error=ipinfo_data["error"]
        )
    
    # Parse location
    loc = ipinfo_data.get("loc", "0,0")
    lat, lon = loc.split(",") if loc else ("0", "0")
    
    # Extract ASN and Organization
    asn, org = extract_asn_and_org(ipinfo_data.get("org"))
    
    # Detect VPN
    vpn = detect_vpn(ipinfo_data, org)
    
    # Detect IP type
    ip_type = detect_ip_type(vpn, org)
    
    # Get TTL (this might take a moment)
    ttl = get_ttl(ip)
    
    # Estimate OS
    os_hint = estimate_os_from_ttl(ttl, ip_type)
    
    # Get abuse data
    abuse_score, total_reports = await abuseipdb_lookup(ip)
    
    # Calculate risk level
    if vpn or abuse_score >= 50:
        risk_level = "HIGH"
    elif abuse_score >= 20:
        risk_level = "MEDIUM"
    else:
        risk_level = "LOW"
    
    return IPIntelResponse(
        ip=ip,
        city=ipinfo_data.get("city", "Unknown"),
        region=ipinfo_data.get("region", "Unknown"),
        country=ipinfo_data.get("country", "Unknown"),
        latitude=lat,
        longitude=lon,
        asn=asn,
        organization=org,
        vpn_detected=vpn,
        ip_type=ip_type,
        ttl=ttl,
        os_hint=os_hint,
        abuse_score=abuse_score,
        total_reports=total_reports,
        risk_level=risk_level
    )

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    if client is not None:
        client.close()