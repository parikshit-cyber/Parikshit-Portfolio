// Netlify Function: ip-intel
// - Expects POST { ip: "x.x.x.x" }
// - Requires environment variables: IPINFO_TOKEN, ABUSEIPDB_API_KEY

exports.handler = async function (event) {
  try {
    if (event.httpMethod !== 'POST') {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: 'Method Not Allowed' }),
        headers: { 'Content-Type': 'application/json' }
      };
    }

    const body = JSON.parse(event.body || '{}');
    const ip = (body.ip || '').trim();
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ip || !ipRegex.test(ip)) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid IP address' }) };
    }

    const IPINFO_TOKEN = process.env.IPINFO_TOKEN;
    const ABUSEIPDB_API_KEY = process.env.ABUSEIPDB_API_KEY;

    if (!IPINFO_TOKEN || !ABUSEIPDB_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Server not configured. Missing IPINFO_TOKEN or ABUSEIPDB_API_KEY.' })
      };
    }

    // Fetch IPinfo
    const ipinfoRes = await fetch(`https://ipinfo.io/${ip}/json?token=${IPINFO_TOKEN}`, { timeout: 10000 });
    const ipinfo = await ipinfoRes.json();

    // Fetch AbuseIPDB
    const abuseRes = await fetch(`https://api.abuseipdb.com/api/v2/check?ipAddress=${ip}&maxAgeInDays=90`, {
      headers: { Key: ABUSEIPDB_API_KEY, Accept: 'application/json' }
    });
    const abuseJson = await abuseRes.json();

    // Extract ASN and org
    let orgRaw = ipinfo.org || '';
    let asn = 'Unknown';
    let organization = 'Unknown';
    if (orgRaw) {
      const parts = orgRaw.split(' ', 2);
      if (parts.length > 0 && parts[0].startsWith('AS')) asn = parts[0];
      organization = parts.length > 1 ? parts[1] : orgRaw;
    }

    // Detect VPN heuristics
    const orgLower = (organization || '').toLowerCase();
    const vpnTerms = ["vpn", "proxy", "nord", "express", "surfshark", "proton", "mullvad", "pia", "cyberghost"];
    const hostingTerms = ["amazon", "aws", "google", "azure", "digitalocean", "linode", "ovh", "vultr", "hetzner"];
    const vpnDetected = vpnTerms.some(t => orgLower.includes(t)) || hostingTerms.some(t => orgLower.includes(t)) || (ipinfo.privacy && (ipinfo.privacy.vpn || ipinfo.privacy.proxy));

    // ip type
    let ip_type = '🏠 Residential Network';
    if (vpnDetected) ip_type = '🚨 VPN / Proxy Infrastructure';
    else if (hostingTerms.some(t => orgLower.includes(t))) ip_type = '🌐 Server / Hosting Environment';

    // Abuse data
    let abuse_score = 0;
    let total_reports = 0;
    if (abuseJson && abuseJson.data) {
      abuse_score = abuseJson.data.abuseConfidenceScore || 0;
      total_reports = abuseJson.data.totalReports || 0;
    }

    // Determine risk
    let risk_level = 'LOW';
    if (vpnDetected || abuse_score >= 50) risk_level = 'HIGH';
    else if (abuse_score >= 20) risk_level = 'MEDIUM';

    // Location
    const loc = ipinfo.loc || '0,0';
    const [latitude, longitude] = loc.split(',');

    const payload = {
      ip,
      city: ipinfo.city || 'Unknown',
      region: ipinfo.region || 'Unknown',
      country: ipinfo.country || 'Unknown',
      latitude: latitude || '0',
      longitude: longitude || '0',
      asn,
      organization,
      vpn_detected: !!vpnDetected,
      ip_type,
      ttl: null,
      os_hint: 'Unavailable (ICMP Blocked or function environment)',
      abuse_score,
      total_reports,
      risk_level
    };

    return {
      statusCode: 200,
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'application/json' }
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: e.message || 'Internal error' }) };
  }
};
