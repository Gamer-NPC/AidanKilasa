import aidanPortrait from '../assets/images/aidan_portrait_real.jpg';
import projectRedTeamImg from '../assets/images/project_redteam_c2_1796550783192.jpg';
import projectThreatHunterImg from '../assets/images/project_threat_hunter_1796550784142.jpg';

export type SecurityCategory = 'Offensive' | 'Threat Hunting' | 'Tooling';

export interface SecurityMetric {
  value: string;
  label: string;
}

export interface ResumeEntry {
  period: string;
  title: string;
  organization: string;
  summary?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface SecurityProject {
  id: string;
  number: string;
  title: string;
  category: SecurityCategory;
  year: string;
  summary: string;
  problem: string;
  approach: string;
  outcome: string;
  stack: string[];
  metrics: {label: string; value: string}[];
  specs: {key: string; value: string}[];
  image?: string;
  imageAlt: string;
  isDiagram?: boolean;
  repoUrl: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  code: string;
  issuer: string;
  year: string;
  credentialId: string;
  summary: string;
  focus: string;
  skills: string[];
  capabilities: string[];
  verifyUrl: string;
  image?: string;
  imageAlt: string;
}

export interface SecurityBlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  topic: string;
  excerpt: string;
  body: string[];
}

export const PROFILE = {
  name: 'Aidan Kilasa',
  role: 'Cybersecurity Professional | Penetration Tester | Threat Hunter',
  tagline:
    'Securing digital assets and exploring the evolving landscape of cybersecurity with expertise and innovation.',
  aboutParagraphs: [
    'I specialize in offensive security assessments, Active Directory attack-path validation, and hypothesis-driven threat hunting across hybrid cloud and enterprise networks. My work bridges red-team adversary emulation with practical detection engineering so engineering and SOC teams can close high-risk exposure before exploitation.',
    'Currently focused on automated purple-team telemetry pipelines, Sigma/YARA rule validation, and securing modern identity infrastructure against credential replay and lateral movement.',
  ],
  email: 'legendaryaidan@gmail.com',
  linkedin: 'https://www.linkedin.com/aidan-kilasa',
  github: 'https://github.com/Gamer-NPC',
  portrait: aidanPortrait,
};

export const HERO_METRICS: SecurityMetric[] = [
  {
    value: '35+ Audits',
    label: 'Web, API, and internal network penetration tests scoped and delivered',
  },
  {
    value: '120+ Rules',
    label: 'Sigma & KQL threat-hunting detections mapped to MITRE ATT&CK',
  },
  {
    value: '-64% MTTR',
    label: 'Mean time to triage reduced via automated alert enrichment playbooks',
  },
  {
    value: 'Zero-Trust',
    label: 'Identity-first remediation guidance across AWS, Entra ID, and AD',
  },
];

export const RESUME_ENTRIES: ResumeEntry[] = [
  {
    period: '2022 – 2023',
    title: 'Basic Technician Certificate',
    organization: 'The Mwalimu Nyerere Memorial Academy',
  },
  {
    period: '2023 – 2025',
    title: 'Ordinary Diploma in ICT',
    organization: 'The Mwalimu Nyerere Memorial Academy',
  },
  {
    period: '2025 – 2028',
    title: 'Bachelor in Cybersecurity',
    organization: 'Institute of Accountancy Arusha',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'offensive',
    title: 'Offensive',
    description: 'Web & API vulnerability assessment and security testing.',
    items: [
      'Web & API Penetration Testing',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    description: 'Security automation, packet inspection, and offensive tooling.',
    items: [
      'BurpSuite',
      'Nmap',
      'Wireshark',
      'Python, Bash & PowerShell',
    ],
  },
];

export const SECURITY_PROJECTS: SecurityProject[] = [
  {
    id: 'ad-attack-path-mapper',
    number: '01',
    title: 'AD Attack-Path & Kerberos Telemetry Analyzer',
    category: 'Offensive',
    year: '2025',
    summary:
      'Automated purple-team validation suite pairing BloodHound graph auditing with live Kerberoasting and AS-REP detection rules.',
    problem:
      'Enterprise Active Directory estates frequently accumulate unintended delegation paths and weak service-account SPNs that go undetected by standard perimeter scanners.',
    approach:
      'Built a Python collector and graph-diffing harness that identifies shortest-path privilege escalation vectors to Domain Admin while simultaneously generating matching Sigma rules for SOC validation.',
    outcome:
      'Eliminated 19 transitive ACL attack paths across lab and client testbeds and verified 100% alert firing fidelity for T1558.003 Kerberoasting.',
    stack: ['Python 3.12', 'BloodHound CE', 'Impacket', 'Sigma', 'Neo4j'],
    metrics: [
      {label: 'Attack Paths Pruned', value: '19 Chains'},
      {label: 'Detection Fidelity', value: '99.4% TPR'},
      {label: 'Scan Runtime', value: '42 Seconds'},
    ],
    specs: [
      {key: 'MITRE Coverage', value: 'T1558 · T1003 · T1484'},
      {key: 'Telemetry Source', value: 'Event ID 4769 / 4624 / Zeek'},
      {key: 'Output Format', value: 'SARIF & Sigma YAML'},
      {key: 'License', value: 'MIT Open Source'},
    ],
    image: projectRedTeamImg,
    imageAlt: 'Security workstation monitor showing network graph topology and packet inspection waveforms',
    repoUrl: 'https://github.com/Gamer-NPC',
  },
  {
    id: 'beacon-hunter-zeek',
    number: '02',
    title: 'BeaconHunter: Periodic C2 Traffic Detector',
    category: 'Threat Hunting',
    year: '2025',
    summary:
      'Statistical TLS/DNS beacon scoring engine analyzing Zeek conn.log and dns.log streams to surface low-and-slow command-and-control callbacks.',
    problem:
      'Modern C2 frameworks randomize callback jitter and blend into standard HTTPS egress, evading static signature blacklists and simple threshold alerts.',
    approach:
      'Implemented coefficient-of-variation interval clustering and JA4/TLS fingerprint rarity scoring over sliding 24-hour Zeek telemetry windows.',
    outcome:
      'Surfaced simulated Cobalt Strike and Sliver HTTP/2 beacons with 15% jitter in under 90 seconds of log ingestion while keeping false positives below 0.8%.',
    stack: ['Zeek', 'Python', 'JA4 Fingerprinting', 'Elastic SIEM', 'Docker'],
    metrics: [
      {label: 'Jitter Tolerance', value: 'Up to 25%'},
      {label: 'False Positive Rate', value: '< 0.8%'},
      {label: 'Log Throughput', value: '1.2M Events/min'},
    ],
    specs: [
      {key: 'MITRE Coverage', value: 'T1071.001 · T1573'},
      {key: 'Ingest Sources', value: 'Zeek conn.log / ssl.log / dns.log'},
      {key: 'Scoring Window', value: '24h Rolling Histogram'},
      {key: 'Deployment', value: 'Containerized Worker'},
    ],
    image: projectThreatHunterImg,
    imageAlt: 'Enterprise server rack corridor and fiber-optic patch panel illuminated in cool indigo',
    repoUrl: 'https://github.com/Gamer-NPC',
  },
  {
    id: 'api-auth-fuzzer',
    number: '03',
    title: 'JWT & BOLA Surface Auditor',
    category: 'Tooling',
    year: '2024',
    summary:
      'Targeted REST and GraphQL authorization fuzzer detecting broken object-level authorization, key confusion, and token replay flaws.',
    problem:
      'Automated scanners miss business-logic authorization bypasses because they lack multi-role session context across tenant boundaries.',
    approach:
      'Designed a dual-session replay proxy comparing response structural diffs across low-privilege, cross-tenant, and unauthenticated request matrices.',
    outcome:
      'Cut manual API authorization testing time by 55% during web application penetration tests and surfaced subtle IDOR endpoints missed by generic fuzzers.',
    stack: ['Go', 'OpenAPI 3.1', 'Burp Extension', 'JWT/JWK'],
    metrics: [
      {label: 'Audit Time Saved', value: '55% Faster'},
      {label: 'Checks Automated', value: '28 Auth Vectors'},
      {label: 'Throughput', value: '450 Req/sec'},
    ],
    specs: [
      {key: 'OWASP API Focus', value: 'API1:2023 BOLA · API2 Auth'},
      {key: 'Spec Ingestion', value: 'OpenAPI / HAR / Postman'},
      {key: 'Report Export', value: 'Markdown & JSON'},
      {key: 'Runtime', value: 'Single Static Binary'},
    ],
    imageAlt: 'Automated API authorization matrix and packet replay verification diagram',
    isDiagram: true,
    repoUrl: 'https://github.com/Gamer-NPC',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cwl-csf',
    name: 'Certified Cloud Security Fundamentals (CSF)',
    code: 'CSF',
    issuer: 'CyberWarFare Labs',
    year: 'November 30, 2026',
    credentialId: 'CSF-6b0d28fbc931387107bb8d1c',
    summary:
      'Multi-cloud security assessment across AWS, Azure, and GCP—covering IAM attack paths, IMDS misconfigurations, and SIEM pipelines.',
    focus:
      'Awarded for demonstrating practical expertise in securing, managing, and monitoring multi-cloud environments across Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform (GCP), spanning IAM architecture, misconfiguration assessment, offensive attack path analysis, and cloud logging operations.',
    skills: [
      'AWS, Azure & GCP',
      'Cloud IAM',
      'Misconfiguration Analysis',
      'IMDS & Secrets Security',
      'SIEM Pipelines',
      'Pacu & Prowler',
      'AzureHound & ScoutSuite',
    ],
    capabilities: [
      'Analyze multi-cloud IAM architectures to identify privilege escalation, credential theft vectors, and lateral movement paths.',
      'Assess critical misconfigurations across storage services, secrets management platforms, and Instance Metadata Services (IMDS).',
      'Evaluate CloudTrail, Azure Activity Logs, and GCP Cloud Audit Logs within centralized SIEM monitoring pipelines.',
      'Audit cloud posture and recommend hardening controls using Pacu, Prowler, ScoutSuite, ROADtools, AzureHound, and GCP Scanner.',
    ],
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6b0d28fbc931387107bb8d1c',
    image: './assets/aistudio/cwl_csf_certificate.png',
    imageAlt:
      'Official CyberWarFare Labs Certified Cloud Security Fundamentals (CSF) certificate issued to Aidan Kilasa',
  },
  {
    id: 'cwl-c3sa',
    name: 'Certified Cyber Security Analyst (C3SA)',
    code: 'C3SA',
    issuer: 'CyberWarFare Labs',
    year: 'October 13, 2026',
    credentialId: 'C3SA-6acea86aa8a9c04f32dc22d2',
    summary:
      'Hands-on offensive and defensive mastery across network security, web exploitation, SOC monitoring, and system hardening.',
    focus:
      'Earned by mastering foundational cybersecurity domains including network security, web exploitation, cloud fundamentals, vulnerability analysis, and SOC operations through hands-on lab deployment and passing the C3SA examination.',
    skills: [
      'Network & Web Security',
      'Vulnerability Assessment',
      'Threat Detection',
      'Log & SOC Monitoring',
      'Cloud Security',
      'Security Hardening',
      'Incident Handling',
    ],
    capabilities: [
      'Identify and analyze common vulnerabilities and attack vectors across web, network, and operating system layers.',
      'Conduct structured penetration testing and vulnerability assessments against live lab environments.',
      'Apply SOC triage workflows, event log correlation, and defensive monitoring concepts.',
      'Deploy isolated security labs and enforce foundational system hardening and ethical hacking controls.',
    ],
    verifyUrl: 'https://labs.cyberwarfare.live/credential/achievement/6acea86aa8a9c04f32dc22d2',
    image: './assets/aistudio/image_504253fc.png',
    imageAlt:
      'Official CyberWarFare Labs Certified Cyber Security Analyst (C3SA) certificate issued to Aidan Kilasa',
  },
];

export const BLOG_POSTS: SecurityBlogPost[] = [
  {
    id: 'hunting-kerberoasting-zeek',
    title: 'Hunting Subtle Kerberoasting Beyond Event ID 4769',
    date: 'November 2025',
    readTime: '6 min read',
    topic: 'Threat Hunting',
    excerpt:
      'Why relying solely on RC4 encryption downgrades misses modern AES Kerberoasting campaigns—and how to correlate TGS timing with EDR.',
    body: [
      'Traditional Kerberoasting detections trigger almost exclusively on Windows Event ID 4769 where Ticket Encryption Type equals 0x17 (RC4-HMAC). Attackers adapted quickly: requesting AES-256 tickets or throttling SPN requests over hours blends cleanly into routine enterprise noise.',
      'To catch patient adversaries, threat hunters need behavioral correlation rather than single-event thresholds. Grouping 4769 events by source workstation over a rolling four-hour window and filtering out known service-discovery accounts surfaces anomalous SPN fan-out immediately.',
      'Combining domain controller logs with Zeek Kerberos traffic metadata—specifically inspecting rare workstation-to-SPN pairs that lack prior LDAP enumeration history—gives defenders a durable detection signal regardless of ticket cipher choice.',
    ],
  },
  {
    id: 'bola-testing-methodology',
    title: 'A Repeatable Methodology for Testing BOLA in Modern APIs',
    date: 'August 2025',
    readTime: '5 min read',
    topic: 'Penetration Testing',
    excerpt:
      'Structuring multi-role authorization matrices during web and mobile API engagements to catch cross-tenant data leaks reliably.',
    body: [
      'Broken Object Level Authorization remains the most impactful vulnerability class across SaaS APIs, yet automated vulnerability scanners almost never detect it. Authentication tokens prove who you are; authorization checks prove what you may touch.',
      'During an assessment, I capture traffic from at least three distinct personas: an organization owner, a read-only member in the same tenant, and an unprivileged user in a completely separate tenant. Every UUID, sequential integer, and GraphQL node ID gets replayed across role boundaries.',
      'Beyond GET requests, state-changing PATCH and DELETE endpoints frequently omit ownership checks on nested sub-resources—making systematic differential replay essential before signing off on any release.',
    ],
  },
  {
    id: 'hardening-cloud-ci-secrets',
    title: 'Eliminating Long-Lived Secrets in CI/CD Pipelines',
    date: 'April 2025',
    readTime: '4 min read',
    topic: 'Defensive Engineering',
    excerpt:
      'Replacing static cloud access keys with OIDC short-lived federation tokens to shrink blast radius after repository exposure.',
    body: [
      'Static API keys stored inside CI environment variables represent one of the fastest paths from a compromised developer dependency to production cloud takeover. Once exfiltrated, long-lived IAM credentials remain valid until manually rotated.',
      'Migrating deployment workflows to OpenID Connect (OIDC) workload identity federation issues ephemeral credentials scoped strictly to a specific repository, branch, and deployment job—expiring automatically within minutes.',
      'Pair OIDC trust policies with explicit audience claims and branch-protection conditions so even a forked pull request cannot assume privileged deployment roles.',
    ],
  },
];
