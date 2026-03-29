/**
 * mock.js — Portfolio Data Source
 *
 * Centralised data store for the Cybersecurity portfolio.
 * All personal details, skills, certifications, work experience, projects,
 * education, terminal tools, and hero stats live here so that components
 * remain focused on presentation, not data.
 *
 * @author Parikshit Singh Baghel
 */

// ─── Profile ──────────────────────────────────────────────

export const profileData = {
  name: "PARIKSHIT SINGH BAGHEL",
  title: "Cybersecurity Professional",
  tagline: "SOC Analyst | Digital Forensics | Application Security",
  email: "parikshits.baghel@gmail.com",
  phone: "+91 7389782635",
  location: "Mohali, India",
  linkedin: "https://linkedin.com/in/parikshit-siingh",
  github: "#",
  summary:
    "Motivated Cybersecurity Professional with hands-on experience in Security Operations Center (SOC) operations, " +
    "digital forensics, and application security. Certified in vulnerability assessment and incident response, " +
    "with practical skills in CVSS reporting and secure mobile and web development. Committed to continuous learning " +
    "and effective real-world security problem-solving.",
};


// ─── Skills ───────────────────────────────────────────────

export const skills = [
  { name: "SIEM Monitoring",          tools: "Splunk, ELK",            level: 90 },
  { name: "SOC Operations",           tools: "24/7 Monitoring",        level: 95 },
  { name: "Incident Response",        tools: "DFIR, Triage",           level: 85 },
  { name: "Digital Forensics",        tools: "Autopsy, Volatility",    level: 88 },
  { name: "OSINT & Threat Intel",     tools: "Maltego, Shodan",        level: 92 },
  { name: "Vulnerability Assessment", tools: "Nessus, Burp Suite",     level: 87 },
  { name: "Web & App Security",       tools: "OWASP, ZAP",            level: 85 },
  { name: "MITRE ATT&CK",            tools: "Framework Mapping",      level: 80 },
  { name: "Linux & Scripting",        tools: "Bash, Python",           level: 82 },
  { name: "Android Security",         tools: "Kotlin, APK Analysis",   level: 78 },
  { name: "Network Security",         tools: "SSL/TLS, HTTPS",         level: 85 },
  { name: "Report Writing",           tools: "CVSS Documentation",     level: 90 },
];


// ─── Certifications ───────────────────────────────────────

export const certifications = [
  {
    id: 1,
    name: "Certified Social Engineering Defense Practitioner (CSEDP)",
    issuer: "SECOPS GROUP",
    icon: "Lock",
    color: "#29DDED",
  },
  {
    id: 2,
    name: "Certified Cybersecurity Analyst (C3SA)",
    issuer: "Cyberwarfare",
    icon: "Lock",
    color: "#00D4FF",
  },
  {
    id: 3,
    name: "Certified Cyber Security Engineer (CCSE)",
    issuer: "Professional Certification",
    icon: "Server",
    color: "#00FFD1",
  },
  {
    id: 4,
    name: "Google Cybersecurity Professional",
    issuer: "Google",
    icon: "Award",
    color: "#00D4FF",
  },
  {
    id: 5,
    name: "Digital Forensic Essential (DFE)",
    issuer: "EC-Council",
    icon: "Search",
    color: "#00FFD1",
  },
  {
    id: 6,
    name: "Certified AppSec Practitioner (CAP)",
    issuer: "SecOps Group",
    icon: "Code",
    color: "#00D4FF",
  },
];


// ─── Professional Experience ──────────────────────────────

export const experience = [
  {
    id: 1,
    title: "Cybersecurity and OSINT Analyst (INTERN)",
    company: "Sherlock Institute Investigation Program",
    period: "2023-24",
    highlights: [
      "Conducted bug hunting and cyber-fraud research, reporting 10+ vulnerabilities via Bugcrowd",
      "Developed Python/Maltego tools to track 50+ scam domains",
      "Assisted in Instagram-related cybercrime cases (fraud, impersonation, account abuse)",
      "Supported deepfake abuse victims with real-time incident response",
      "Worked with law enforcement on cybercrime and digital forensics investigations",
      "Provided OSINT and evidence analysis support to legal teams",
    ],
  },
];


// ─── Projects ─────────────────────────────────────────────

export const projects = [
  {
    id: 1,
    title: "Advanced IP Intelligence & Network Forensics",
    description:
      "Developed a Python-based IP intelligence tool for geolocation, VPN/proxy detection, " +
      "OS fingerprinting, and abuse reputation with single & batch analysis and interactive maps.",
    technologies: [
      "Python", "OSINT", "Digital Forensics", "IPinfo API",
      "AbuseIPDB", "Network Analysis", "Risk Scoring",
    ],
    features: [
      "Geolocation tracking",
      "VPN/Proxy detection",
      "OS fingerprinting",
      "Abuse reputation check",
      "Batch analysis",
      "Interactive maps",
    ],
    github: false,
    demo: false,
  },
  {
    id: 2,
    title: "AMSAFE - Women Safety Application",
    description:
      "Designed and developed AMSAFE, a women safety mobile application featuring emergency alerts, " +
      "real-time location sharing, and rapid response support to enhance personal security.",
    technologies: [
      "Kotlin", "Android", "Privacy-by-Design",
      "Real-time Systems", "GPS Integration",
    ],
    features: [
      "Emergency SOS alerts",
      "Real-time location sharing",
      "Rapid response support",
      "Privacy-focused design",
      "Incident response system",
    ],
    github: false,
    demo: false,
  },
];


// ─── Education ────────────────────────────────────────────

export const education = {
  degree: "Bachelor of Engineering",
  major: "Computer Science (Blockchain Specialization)",
  institution: "Chandigarh University",
  period: "2022 - 2026",
  status: "Currently Pursuing",
};


// ─── Terminal Tools (used by the live IP-Intel terminal) ──

export const terminalTools = [
  {
    id: "ipscan",
    name: "IP Intelligence & Threat Analysis",
    command: "ipscan",
    description: "Complete IP analysis: geolocation, VPN detection, threat score, OS fingerprinting",
    usage: "ipscan <ip_address>",
  },
];


// ─── Hero Stats (displayed on the cybersecurity landing) ──

export const stats = [
  { label: "Bugs Reported",        value: "10+", suffix: "" },
  { label: "Scam Domains Tracked", value: "50+", suffix: "" },
  { label: "Certifications",       value: "6",   suffix: "" },
];
