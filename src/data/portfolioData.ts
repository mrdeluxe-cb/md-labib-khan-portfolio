export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  context: string;
}

export interface HeroMetadataItem {
  label: string;
  value: string;
}

export interface FocusStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  summary: string;
  command: string;
  methodology: string[];
  outcome: string;
}

export interface SkillCardItem {
  id: string;
  name: string;
  iconKey:
    | 'linux'
    | 'network'
    | 'python'
    | 'exploit'
    | 'redteam'
    | 'web'
    | 'crypto'
    | 'ctf'
    | 'windows'
    | 'bash'
    | 'reverse'
    | 'reporting';
  summary: string;
  proficiency: number;
  focusTopics: string[];
  labPractice: string;
}

export interface OperationItem {
  id: string;
  code: string;
  title: string;
  scope: string;
  description: string;
  techniques: string[];
  authorizationNote: string;
}

export const DYNAMIC_HEADLINES: readonly string[] = [
  'ETHICAL HACKER.',
  'OFFENSIVE SECURITY PRACTITIONER.',
  'ASPIRING RED TEAMER.',
  'SECURITY RESEARCHER.',
  'WEB APPLICATION SECURITY.',
  'REVERSE ENGINEERING ENTHUSIAST.',
  'PENETRATION TESTING.',
  'BREAK. ANALYZE. UNDERSTAND.',
];

export const CORE_IDENTITY_LABELS: readonly string[] = [
  'ETHICAL HACKER',
  'OFFENSIVE SECURITY',
  'RED TEAMING',
  'PENETRATION TESTING',
  'SECURITY RESEARCH',
];

export const MARQUEE_TOPICS: readonly string[] = [
  'OWASP Top 10',
  'Kali Linux',
  'Burp Suite',
  'Red Teaming',
  'Active Directory',
  'Ghidra & GDB',
  'Exploit Development',
  'Authorized Labs Only',
];

export const HERO_METADATA_GRID: readonly HeroMetadataItem[] = [
  { label: 'PRIMARY ROLE', value: 'Ethical Hacker' },
  { label: 'FOCUS', value: 'Offensive Security' },
  { label: 'TRACK', value: 'Red Team & Web' },
  { label: 'ETHOS', value: 'Authorized Scope' },
];

export const HERO_STATS: StatItem[] = [
  {
    id: 'stages',
    value: 6,
    suffix: '',
    label: 'Operational stages',
    context: 'Recon to defensive hardening',
  },
  {
    id: 'labs',
    value: 140,
    suffix: '+',
    label: 'Authorized labs pwned',
    context: 'HTB, TryHackMe & isolated VMs',
  },
  {
    id: 'topics',
    value: 12,
    suffix: '',
    label: 'Core skill areas',
    context: 'Web, AD, Linux, Binary & Scripting',
  },
  {
    id: 'ethics',
    value: 100,
    suffix: '%',
    label: 'Ethical practice',
    context: 'Strict authorized scope & disclosure',
  },
];

export const DOSSIER_PROFILE = {
  mission:
    'Dissect attack surfaces deeply, uncover root-cause vulnerabilities in authorized environments, and translate offensive insight into resilient engineering.',
  vision:
    'Operate as a disciplined Red Teamer and Offensive Security Researcher who helps organizations understand real attacker behavior before adversaries do.',
  quote: '"The best defender thinks like an attacker, but acts strictly with permission."',
  rows: [
    { key: 'Name', value: 'MD Labib Khan', accent: false },
    { key: 'Identity', value: 'Ethical Hacker & Security Researcher', accent: false },
    { key: 'Focus', value: 'Offensive Security & Red Teaming', accent: false },
    { key: 'Status', value: 'Active Lab Research', accent: true },
    { key: 'Goal', value: 'Red Team Operator', accent: false },
  ],
};

export const FOCUS_SLIDER_STEPS: FocusStep[] = [
  {
    stepNumber: '01',
    title: 'Reconnaissance & Surface Mapping',
    subtitle: 'Passive OSINT & Active Enumeration',
    summary:
      'Constructing a high-fidelity blueprint of exposed assets, subdomains, service banners, certificate transparency logs, and API endpoints before sending a single probe.',
    command: '$ subfinder -d lab.internal -silent | httpx -sc -title -tech-detect',
    methodology: [
      'Subdomain & ASN boundary discovery',
      'Service fingerprinting & protocol analysis',
      'JavaScript bundle & endpoint extraction',
    ],
    outcome: 'Eliminates blind scanning by prioritizing verified entry points.',
  },
  {
    stepNumber: '02',
    title: 'Web Application & API Exploitation',
    subtitle: 'Logic Flaws, Auth Bypass & Injection',
    summary:
      'Dissecting modern SPAs, REST/GraphQL APIs, and authentication pipelines to uncover broken object-level authorization, SSRF, IDOR, and race conditions.',
    command: '$ ffuf -u https://target.lab/api/v1/FUZZ -w endpoints.txt -mc 200,403',
    methodology: [
      'JWT & OAuth2 token validation auditing',
      'Server-side request forgery & deserialization',
      'Business logic & access control testing',
    ],
    outcome: 'Actionable PoCs paired with root-cause remediation guidance.',
  },
  {
    stepNumber: '03',
    title: 'Adversary Emulation & Red Teaming',
    subtitle: 'Initial Access to Lateral Movement',
    summary:
      'Simulating realistic multi-stage attacker behavior inside authorized lab networks, studying Kerberos delegations, bloodhound paths, and detection evasion principles.',
    command: '$ nxc smb 10.10.56.0/24 -u audit -p "$PASS" --shares',
    methodology: [
      'Active Directory path graphing & Kerberoasting',
      'Credential hygiene & pivoting across subnets',
      'MITRE ATT&CK technique alignment',
    ],
    outcome: 'Measures defensive visibility against realistic attacker chains.',
  },
  {
    stepNumber: '04',
    title: 'Binary & Reverse Engineering',
    subtitle: 'Disassembly, Memory & Control Flow',
    summary:
      'Analyzing compiled ELF and PE binaries statically and dynamically to understand undocumented behavior, protocol structures, and memory corruption primitives.',
    command: '$ gdb -q ./challenge_bin -ex "checksec" -ex "info functions"',
    methodology: [
      'Static disassembly with Ghidra & Binary Ninja',
      'Dynamic debugging with GDB / pwndbg',
      'Stack, heap & format-string vulnerability study',
    ],
    outcome: 'Deep low-level fluency in how software actually fails under pressure.',
  },
  {
    stepNumber: '05',
    title: 'Privilege Escalation & Post-Exploitation',
    subtitle: 'Linux & Windows Internals',
    summary:
      'Auditing misconfigured services, SUID binaries, kernel capabilities, scheduled tasks, and token privileges to trace how low-privilege footholds escalate.',
    command: '$ find / -perm -4000 -type f 2>/dev/null && getcap -r / 2>/dev/null',
    methodology: [
      'Linux namespace, capability & cron auditing',
      'Windows token impersonation & ACL abuse',
      'Minimal-footprint verification checks',
    ],
    outcome: 'Pinpoints high-impact configuration weaknesses inside host boundaries.',
  },
  {
    stepNumber: '06',
    title: 'Defensive Translation & Reporting',
    subtitle: 'Turning Findings Into Resilience',
    summary:
      'Every offensive exercise concludes with structured documentation—reproduction steps, severity rationale, detection signals, and durable engineering fixes.',
    command: '$ sigma-cli check ./detections/kerberoast_4769.yml --target splunk',
    methodology: [
      'CVSS risk context & blast-radius mapping',
      'Sigma/YARA detection concept notes',
      'Developer-ready patch verification',
    ],
    outcome: 'Bridges red team insight directly with blue team hardening.',
  },
];

export const SKILL_AREA_CARDS: SkillCardItem[] = [
  {
    id: 'linux',
    name: 'Linux',
    iconKey: 'linux',
    summary: 'Commands, processes, namespaces, capabilities & permissions.',
    proficiency: 88,
    focusTopics: ['SUID / SGID & Linux Capabilities', 'Systemd services & cron auditing', 'Kernel & container isolation internals'],
    labPractice: 'Daily host hardening and Linux privilege-escalation labs in isolated virtual machines.',
  },
  {
    id: 'networking',
    name: 'Networking',
    iconKey: 'network',
    summary: 'IP routing, TCP handshakes, DNS, TLS & subnet pivoting.',
    proficiency: 86,
    focusTopics: ['TCP/IP state machines & routing', 'SOCKS5 / Ligolo-ng pivoting', 'DNS zone & TLS handshake inspection'],
    labPractice: 'Multi-subnet segmented lab topologies verifying lateral movement and firewall boundaries.',
  },
  {
    id: 'python',
    name: 'Python',
    iconKey: 'python',
    summary: 'Async scanners, exploit PoCs & security telemetry parsers.',
    proficiency: 88,
    focusTopics: ['Asyncio HTTP & socket tooling', 'JWT / payload mutation scripts', 'Structured recon data pipelines'],
    labPractice: 'Custom proof-of-concept automation and attack-surface correlation utilities.',
  },
  {
    id: 'exploit-dev',
    name: 'Exploit Development',
    iconKey: 'exploit',
    summary: 'Memory corruption, ROP chains, bypass primitives & PoCs.',
    proficiency: 84,
    focusTopics: ['Stack/heap overflow & ASLR/NX mechanics', 'ROP gadget chaining & payload crafting', 'Controlled PoC exploit verification'],
    labPractice: 'Writing and verifying custom exploit PoCs against isolated CTF targets and vulnerable binaries.',
  },
  {
    id: 'red-team',
    name: 'Red Team Operations',
    iconKey: 'redteam',
    summary: 'Adversary emulation, C2 pivoting & stealth tradecraft.',
    proficiency: 87,
    focusTopics: ['MITRE ATT&CK kill-chain simulation', 'Ligolo-ng / SOCKS subnet pivoting', 'Detection-aware execution & telemetry'],
    labPractice: 'Running end-to-end adversary emulation scenarios inside segmented offline hypervisor labs.',
  },
  {
    id: 'web-security',
    name: 'Web Security',
    iconKey: 'web',
    summary: 'OWASP Top 10, Burp Suite interception & API logic abuse.',
    proficiency: 92,
    focusTopics: ['IDOR, BOLA & Broken Access Control', 'SSRF, SQLi, XSS & SSTI chains', 'OAuth 2.0 & JWT validation flaws'],
    labPractice: 'PortSwigger Web Security Academy & custom multi-role API testbeds.',
  },
  {
    id: 'cryptography',
    name: 'Cryptography',
    iconKey: 'crypto',
    summary: 'Hashing, symmetric/asymmetric ciphers & key misuse audits.',
    proficiency: 76,
    focusTopics: ['Padding oracle & CBC bit-flipping', 'Weak PRNG & nonce reuse', 'TLS cipher suite & certificate hygiene'],
    labPractice: 'CryptoHack & applied authentication token security reviews.',
  },
  {
    id: 'ctf',
    name: 'CTF Challenges',
    iconKey: 'ctf',
    summary: 'Boot2root boxes, adversarial puzzles & chaining primitives.',
    proficiency: 89,
    focusTopics: ['Full kill-chain enumeration to root', 'Web-to-shell pivoting', 'Timed adversarial problem solving'],
    labPractice: '140+ authorized machines completed across Hack The Box and TryHackMe.',
  },
  {
    id: 'windows',
    name: 'Windows & AD',
    iconKey: 'windows',
    summary: 'Active Directory trusts, Kerberos, ACLs & event logs.',
    proficiency: 83,
    focusTopics: ['BloodHound attack-path graphing', 'Kerberoasting & ADCS template abuse', 'Windows Event 4624 / Sysmon correlation'],
    labPractice: 'Self-hosted multi-forest Windows Server labs for adversary emulation.',
  },
  {
    id: 'bash',
    name: 'Bash',
    iconKey: 'bash',
    summary: 'Unix pipelines, rapid recon chaining & host triage scripts.',
    proficiency: 87,
    focusTopics: ['Stream processing with awk/sed/jq', 'One-liner enumeration harnesses', 'Clean reproducible setup scripts'],
    labPractice: 'Orchestrating reconnaissance pipelines and automated lab snapshots.',
  },
  {
    id: 'reverse-eng',
    name: 'Reverse Engineering',
    iconKey: 'reverse',
    summary: 'Ghidra disassembly, GDB debugging & ELF64 memory study.',
    proficiency: 79,
    focusTopics: ['x86_64 calling conventions & stack frames', 'Control-flow & symbol recovery', 'ASLR / NX / PIE mitigation mechanics'],
    labPractice: 'Static and dynamic analysis of stripped Linux binaries and crackmes.',
  },
  {
    id: 'reporting',
    name: 'Reporting',
    iconKey: 'reporting',
    summary: 'Clear PoCs, CVSS severity framing & developer remediation.',
    proficiency: 90,
    focusTopics: ['Minimal-footprint reproduction steps', 'Business impact & blast-radius clarity', 'Blue-team detection & patch verification'],
    labPractice: 'Structured penetration test style writeups for every completed lab.',
  },
];

export const ACTIVE_OPERATIONS: OperationItem[] = [
  {
    id: 'op-ad-lab',
    code: 'OP-01',
    title: 'Multi-Forest Active Directory Attack Lab',
    scope: 'Isolated Proving Grounds',
    description:
      'Building and compromising segmented Windows Server domains to study Kerberos delegation chains, ADCS certificate template abuse, and defensive event-log footprints.',
    techniques: ['BloodHound Graphing', 'ADCS ESC1/ESC8 Study', 'Event ID 4624/4769 Correlation'],
    authorizationNote: '100% isolated offline hypervisor lab environment.',
  },
  {
    id: 'op-api-fuzz',
    code: 'OP-02',
    title: 'Modern API Authorization & Race Condition Research',
    scope: 'Authorized Bug Bounty & Sandbox Targets',
    description:
      'Investigating asynchronous state transitions, single-packet attack timing, and multi-tenant authorization boundaries across modern SaaS architectures.',
    techniques: ['Single-Packet Race Probes', 'BOLA / IDOR Differential Testing', 'Token Replay Analysis'],
    authorizationNote: 'Conducted strictly under public VDP & authorized lab scopes.',
  },
  {
    id: 'op-binary-re',
    code: 'OP-03',
    title: 'x86_64 ELF Binary Analysis & Exploit Primitives',
    scope: 'CTF & Vulnerability Research',
    description:
      'Reverse-engineering stripped Linux binaries to reconstruct control-flow graphs, uncover integer overflows, and verify ASLR/NX mitigation mechanics.',
    techniques: ['Control Flow Recovery', 'ROP Chain Mechanics', 'Heap Allocator Study'],
    authorizationNote: 'Controlled CTF challenge binaries & local test targets.',
  },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/mrdeluxe-cb',
  linkedin: 'https://www.linkedin.com/in/md-labib-khan-811b32346?utm_source=share_via&utm_content=profile&utm_medium=member_ios',
  facebook: 'https://www.facebook.com/share/1FqSHvThQj/?mibextid=wwXIfr',
  email: 'labibk336@gmail.com',
};
