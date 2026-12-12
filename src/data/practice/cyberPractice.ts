import { TopicPracticeExercise } from './types';

export const CYBER_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Computer and IT Fundamentals
  {
    id: 'cyber-t1-p1',
    orderInTopic: 1,
    title: 'Inspect Processes, Ports, and File Permissions on a Host',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-1',
    topicId: 'cyber-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Relate CPU/RAM, OS processes, file systems, and user permissions to host security triage.',
    problemStatement:
      'A workstation suddenly spikes to 98% CPU and 95% RAM usage. Explain the difference between a running **process** and an OS **service/daemon**, and describe why running daily tasks as a standard user rather than Administrator/root limits malware impact on the file system.',
    instructions: [
      'Define a process (active running program in memory) vs. a background service/daemon.',
      'Explain how standard user permissions restrict system-wide file and registry/config modifications.',
    ],
    inputLabel: 'OS security triage answer',
    inputPlaceholder: 'A process is... A service runs in the background... Standard user accounts limit...',
    expectedOutputOrCriteria: 'Distinguishes active process vs background service and explains least-privilege file-system protection.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains process vs background service', regexSource: 'process.*service|service.*process', flags: 'is' },
        { label: 'Explains standard user permission boundary', regexSource: 'permission|privilege|admin|root|system file', flags: 'i' },
      ],
    },
    hints: [
      'If malware launches under a standard account, can it overwrite `/etc/passwd` or `C:\\Windows\\System32`?',
    ],
    solution:
      'A process is an active instance of a program executing in RAM, whereas a service (or Linux daemon) is a long-running background process managed by the OS. Using a standard non-admin account restricts file-system permissions so malicious processes cannot modify core OS binaries, install kernel drivers, or alter other users\' files.',
    solutionExplanation: 'Understanding processes, services, and OS permission boundaries is essential before investigating host compromises.',
  },
  {
    id: 'cyber-t1-p2',
    orderInTopic: 2,
    title: 'Interpret Storage Volatility: RAM vs. Disk Evidence',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-1',
    topicId: 'cyber-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Distinguish volatile RAM memory from persistent storage during system analysis.',
    problemStatement:
      'A suspected compromised server is unplugged from power immediately. Which type of storage loses its unsaved running processes, open network sockets, and in-memory encryption keys upon power loss: `RAM` or `SSD`?',
    instructions: [
      'Reply ONLY with `RAM` or `SSD`.',
    ],
    inputLabel: 'Volatile storage type',
    inputPlaceholder: 'RAM',
    expectedOutputOrCriteria: 'Identifies RAM as volatile memory.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['RAM'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Solid-state drives retain data persistently when powered off; main system memory is volatile.',
    ],
    solution: 'RAM',
    solutionExplanation: 'RAM is volatile memory—pulling power erases running processes, network connections, and in-memory artifacts before responders can capture them.',
  },

  // Stage 2: Operating Systems and Linux
  {
    id: 'cyber-t2-p1',
    orderInTopic: 1,
    title: 'Fix Over-Permissive Linux chmod Permissions on a Private Key',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-2',
    topicId: 'cyber-t2',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Apply numeric Linux `chmod` permissions to lock down sensitive user files.',
    problemStatement:
      'An SSH private key `~/.ssh/id_ed25519` currently has permissions `0777` (world-readable and writable), causing SSH to reject it. Write the exact Linux command to restrict permissions so ONLY the file owner can read and write it (`600`).',
    instructions: [
      'Use `chmod 600 ~/.ssh/id_ed25519` (or `chmod 0600 ~/.ssh/id_ed25519`).',
    ],
    starterPrompt: '# Restrict ~/.ssh/id_ed25519 to owner read/write only\n',
    inputLabel: 'Linux chmod command',
    inputPlaceholder: 'chmod 600 ~/.ssh/id_ed25519',
    expectedOutputOrCriteria: 'Exact chmod 600 ~/.ssh/id_ed25519 command.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        'chmod 600 ~/.ssh/id_ed25519',
        'chmod 0600 ~/.ssh/id_ed25519',
        'chmod u=rw,go= ~/.ssh/id_ed25519',
      ],
      caseSensitive: true,
      normalizeWhitespace: true,
    },
    hints: [
      '`4 (read) + 2 (write) = 6` for owner, and `0` for group and others.',
    ],
    solution: 'chmod 600 ~/.ssh/id_ed25519',
    solutionExplanation: 'Setting `600` ensures neither other local users nor group accounts can read your private SSH key.',
  },
  {
    id: 'cyber-t2-p2',
    orderInTopic: 2,
    title: 'Decode Linux `ls -l` Permission String',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-2',
    topicId: 'cyber-t2',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Read Unix permission triplets (`rwx`) for owner, group, and others.',
    problemStatement:
      'What octal permission number (3 digits, e.g. `755`) corresponds to the Linux file permission string `-rw-r-----`?',
    instructions: [
      'Reply ONLY with the 3-digit octal number (e.g. `640`).',
    ],
    inputLabel: '3-digit octal permission',
    inputPlaceholder: 'e.g., 640',
    expectedOutputOrCriteria: 'Exact octal representation of -rw-r-----.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['640', '0640'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Owner `rw-` = 4+2 = 6; Group `r--` = 4; Others `---` = 0.',
    ],
    solution: '640',
    solutionExplanation: '`rw-` (6) for owner, `r--` (4) for group, and `---` (0) for others gives `640`.',
  },

  // Stage 3: Networking Fundamentals
  {
    id: 'cyber-t3-p1',
    orderInTopic: 1,
    title: 'Map Common Network Services to Ports and Transport Protocols',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-3',
    topicId: 'cyber-t3',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Identify standard TCP/UDP port numbers reviewed during firewall audits and packet analysis.',
    problemStatement:
      'State the standard default port numbers for `SSH`, `DNS`, and `HTTPS` in order, separated by commas (for example: `21, 80, 443`).',
    instructions: [
      'Reply ONLY with the three port numbers in the order `SSH, DNS, HTTPS`.',
    ],
    inputLabel: 'SSH, DNS, HTTPS ports',
    inputPlaceholder: 'e.g., 22, 53, 443',
    expectedOutputOrCriteria: 'Exact well-known ports 22, 53, 443.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['22, 53, 443', '22,53,443', '22 53 443'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'SSH uses port 22, DNS uses port 53, HTTPS uses port 443.',
    ],
    solution: '22, 53, 443',
    solutionExplanation: 'Memorizing core ports (`22` SSH, `53` DNS, `443` HTTPS) lets security analysts spot unexpected open services immediately.',
  },
  {
    id: 'cyber-t3-p2',
    orderInTopic: 2,
    title: 'Compare TCP vs. UDP and Private vs. Public IP Ranges',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-3',
    topicId: 'cyber-t3',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain connection-oriented TCP reliability vs. connectionless UDP and identify RFC 1918 private IPs.',
    problemStatement:
      'During log triage you see traffic from `192.168.10.25` to `93.184.216.34` on TCP port 443. Which IP is private vs. public, and why does HTTPS use TCP instead of UDP here?',
    instructions: [
      'Identify `192.168.10.25` as an internal RFC 1918 private IP and `93.184.216.34` as a public IP.',
      'Explain TCP\'s 3-way handshake, ordered delivery, and retransmission guarantees vs. connectionless UDP.',
    ],
    inputLabel: 'IP & protocol analysis',
    inputPlaceholder: '192.168.10.25 is private... TCP provides reliable ordered delivery...',
    expectedOutputOrCriteria: 'Identifies private vs public IP and explains TCP handshake/reliability vs UDP.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies 192.168.10.25 as private', regexSource: '192\\.168\\.10\\.25.*private|private.*192\\.168', flags: 'is' },
        { label: 'Identifies 93.184.216.34 as public', regexSource: '93\\.184\\.216\\.34.*public|public.*93\\.184', flags: 'is' },
        { label: 'Explains TCP reliability / handshake / ordering', regexSource: 'handshake|reliable|order|retransmit|acknowledg', flags: 'i' },
      ],
    },
    hints: [
      '`10.0.0.0/8`, `172.16.0.0/12`, and `192.168.0.0/16` are private ranges.',
    ],
    solution:
      '`192.168.10.25` is a private internal IP (RFC 1918), while `93.184.216.34` is a publicly routable IP. HTTPS relies on TCP (with a SYN/SYN-ACK/ACK handshake, sequence ordering, and retransmission) so TLS certificates and web payloads arrive intact without missing packets, unlike connectionless UDP.',
    solutionExplanation: 'Distinguishing internal vs. external IPs and TCP vs. UDP behaviors is foundational to firewall and SIEM log review.',
  },
  {
    id: 'cyber-t4-p1',
    orderInTopic: 1,
    title: 'Interpret a Wireshark Display Filter for Unencrypted HTTP Logins',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-3',
    topicId: 'cyber-t4',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 7,
    learningObjective: 'Write targeted Wireshark display filters to inspect cleartext HTTP traffic.',
    problemStatement:
      'In Wireshark packet analysis during an authorized lab, write a **display filter** that isolates ONLY `HTTP POST` requests (`http.request.method == "POST"`), or traffic to TCP port `80` (`tcp.port == 80`)—specifically matching HTTP POST requests.',
    instructions: [
      'Write the exact Wireshark display filter for HTTP POST requests (`http.request.method == "POST"`).',
    ],
    starterPrompt: '// Wireshark display filter\n',
    inputLabel: 'Wireshark display filter',
    inputPlaceholder: 'http.request.method == "POST"',
    expectedOutputOrCriteria: 'Valid Wireshark display filter matching HTTP POST requests.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        'http.request.method == "POST"',
        'http.request.method == \'POST\'',
        'http.request.method=="POST"',
      ],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Wireshark uses `==` (double equals) and field names like `http.request.method`.',
    ],
    solution: 'http.request.method == "POST"',
    solutionExplanation: 'Targeted Wireshark display filters let you verify quickly whether login forms are accidentally leaking credentials over cleartext HTTP.',
  },
  {
    id: 'cyber-t4-p2',
    orderInTopic: 2,
    title: 'Diagnose Connectivity Failure Using Ping, Traceroute, and DNS Tools',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-3',
    topicId: 'cyber-t4',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Isolate DNS resolution vs. routing/ICMP failures cleanly.',
    problemStatement:
      'A user can `ping 8.8.8.8` with 0% packet loss, yet `ping portal.company.internal` fails with `"could not find host"` and browser loads time out. Which network layer service failed, and which two CLI commands test it?',
    instructions: [
      'Identify DNS resolution as the failing component (since direct IP ping succeeds).',
      'Name `nslookup` or `dig` to query DNS records directly, and `ipconfig /all` or `/etc/resolv.conf` / `nmcli` to inspect configured DNS servers.',
    ],
    inputLabel: 'Troubleshooting diagnosis',
    inputPlaceholder: 'Direct IP ping works, so DNS resolution failed. Verify using...',
    expectedOutputOrCriteria: 'Isolates DNS failure and names nslookup/dig plus local DNS config check.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies DNS resolution failure', regexSource: 'dns', flags: 'i' },
        { label: 'Uses nslookup or dig', regexSource: 'nslookup|dig|host\\s+', flags: 'i' },
      ],
    },
    hints: [
      'If IP connectivity works (`8.8.8.8`) while hostnames fail, name-to-IP resolution is broken.',
    ],
    solution:
      'Network routing works (pinging `8.8.8.8` succeeds), so the failure is **DNS resolution**. Test the hostname directly with `nslookup portal.company.internal` or `dig portal.company.internal`, and inspect configured DNS resolvers via `ipconfig /all` (Windows) or `cat /etc/resolv.conf` / `resolvectl status` (Linux).',
    solutionExplanation: 'Separating IP reachability from DNS resolution isolates outages in seconds.',
  },

  // Stage 4: Cybersecurity Foundations
  {
    id: 'cyber-t5-p1',
    orderInTopic: 1,
    title: 'Classify Security Incidents by the CIA Triad',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-4',
    topicId: 'cyber-t5',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Map real security breaches to Confidentiality, Integrity, and Availability impacts.',
    problemStatement:
      'Identify which CIA Triad pillar is **primarily** violated in each incident:\n1. Ransomware encrypts a hospital\'s appointment server, locking staff out.\n2. An exposed storage bucket leaks 50,000 student SSNs online.\n3. An attacker alters a payroll wire-transfer destination account number in transit.',
    instructions: [
      'Map 1 -> Availability, 2 -> Confidentiality, 3 -> Integrity.',
    ],
    inputLabel: 'CIA Triad classification',
    inputPlaceholder: '1. Availability... 2. Confidentiality... 3. Integrity...',
    expectedOutputOrCriteria: 'Correctly maps ransomware to Availability, data leak to Confidentiality, and tampering to Integrity.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps 1 to Availability', regexSource: '1\\.?.*availability|ransomware.*availability', flags: 'is' },
        { label: 'Maps 2 to Confidentiality', regexSource: '2\\.?.*confidentiality|leak.*confidentiality', flags: 'is' },
        { label: 'Maps 3 to Integrity', regexSource: '3\\.?.*integrity|alter.*integrity', flags: 'is' },
      ],
    },
    hints: [
      'Availability = uptime/access; Confidentiality = secrecy; Integrity = trustworthiness/non-tampering.',
    ],
    solution:
      '1. Availability: ransomware denies authorized staff access to needed systems.\n2. Confidentiality: unauthorized disclosure exposes sensitive private SSNs.\n3. Integrity: unauthorized tampering modifies trustworthy payroll destination data.',
    solutionExplanation: 'Every risk assessment and incident severity rating builds on Confidentiality, Integrity, and Availability.',
  },
  {
    id: 'cyber-t5-p2',
    orderInTopic: 2,
    title: 'Spot Red Flags in a Phishing & Social Engineering Email',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-4',
    topicId: 'cyber-t5',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Identify technical and psychological indicators of phishing attacks.',
    problemStatement:
      'An employee receives an email with subject `"URGENT: IT Password Expires in 1 Hour — Account Will Be Deleted"`, sender `it-support@micros0ft-verify.example`, and a link pointing to `http://198.51.100.44/login.php`. Name three clear phishing indicators and what the employee should do.',
    instructions: [
      'List lookalike domain spoofing (`micros0ft-verify.example`), manufactured urgency/fear, and unencrypted/suspicious raw IP login link.',
      'State not clicking/entering credentials and reporting to the security/IT team.',
    ],
    inputLabel: 'Phishing indicator triage',
    inputPlaceholder: 'Indicators: 1. Lookalike domain... 2. Urgent threat... 3. Raw IP HTTP link... Action: ...',
    expectedOutputOrCriteria: 'Identifies lookalike domain, artificial urgency, suspicious IP link, and safe reporting action.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Flags lookalike/spoofed domain', regexSource: 'lookalike|spoof|micros0ft|domain', flags: 'i' },
        { label: 'Flags artificial urgency/pressure', regexSource: 'urgen|fear|pressure|1 hour', flags: 'i' },
        { label: 'Flags raw IP/HTTP link and advises reporting', regexSource: 'ip|http|report|do not click', flags: 'i' },
      ],
    },
    hints: [
      'Look closely at `micros0ft` (zero instead of `o`), the 1-hour ultimatum, and the `http://198.51.100.44` URL.',
    ],
    solution:
      'Phishing indicators: (1) Typosquatted lookalike sender domain (`micros0ft-verify.example`), (2) artificial panic/urgency ("account deleted in 1 hour"), and (3) a cleartext `http://` raw IP login URL. Do not click the link or enter credentials; report the email to your security team or SOC via official channels.',
    solutionExplanation: 'Recognizing technical domain mismatches alongside psychological urgency defeats most credential-harvesting campaigns.',
  },
  {
    id: 'cyber-t6-p1',
    orderInTopic: 1,
    title: 'Enforce Least Privilege, MFA, and Defense-in-Depth Controls',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-4',
    topicId: 'cyber-t6',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Distinguish Authentication vs. Authorization and apply MFA + least privilege + backups.',
    problemStatement:
      'A finance intern is granted Global Admin permissions on the cloud billing portal using only a reusable password (no MFA) and no offline backups exist. Identify the three security control gaps and explain the difference between **Authentication** and **Authorization**.',
    instructions: [
      'Distinguish Authentication (verifying identity) vs. Authorization (verifying allowed permissions).',
      'Recommend Least Privilege RBAC (billing read-only instead of Global Admin), Multi-Factor Authentication (MFA), and immutable/offline backups.',
    ],
    inputLabel: 'Access control remediation',
    inputPlaceholder: 'Authentication vs Authorization: ... Gaps to fix: ...',
    expectedOutputOrCriteria: 'Defines AuthN vs AuthZ and applies least privilege, MFA, and backups.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Distinguishes Authentication and Authorization', regexSource: 'authentication.*authorization|identity.*permission', flags: 'is' },
        { label: 'Applies Least Privilege', regexSource: 'least privilege', flags: 'i' },
        { label: 'Enables MFA', regexSource: 'mfa|multi-?factor', flags: 'i' },
        { label: 'Adds offline/immutable backups', regexSource: 'backup', flags: 'i' },
      ],
    },
    hints: [
      'Verify who someone is first (AuthN), then enforce only the permissions their job strictly requires (AuthZ).',
    ],
    solution:
      'Authentication proves *who* a user is (e.g., password + MFA), while Authorization determines *what* that user is allowed to access. Fixes: (1) apply the Principle of Least Privilege by downgrading the intern from Global Admin to scoped billing permissions, (2) enforce phishing-resistant MFA on all accounts, and (3) maintain tested offline/immutable backups following NIST CSF / CIS Controls.',
    solutionExplanation: 'Layered preventive and recovery controls contain single-credential compromises before catastrophic loss.',
  },
  {
    id: 'cyber-t6-p2',
    orderInTopic: 2,
    title: 'Map Controls to the NIST Cybersecurity Framework (CSF) Functions',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-4',
    topicId: 'cyber-t6',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Categorize defensive activities across NIST CSF functions (Identify, Protect, Detect, Respond, Recover).',
    problemStatement:
      'In the NIST Cybersecurity Framework (CSF), which core function does **restoring critical files from clean offline backups after a ransomware incident** belong to: `Protect`, `Detect`, `Respond`, or `Recover`?',
    instructions: [
      'Reply ONLY with the single NIST CSF function name (`Recover`).',
    ],
    inputLabel: 'NIST CSF function',
    inputPlaceholder: 'Recover',
    expectedOutputOrCriteria: 'Exact NIST CSF function Recover.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['Recover'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Maintaining backups beforehand supports resilience, while restoring operations afterward restores normal capability.',
    ],
    solution: 'Recover',
    solutionExplanation: 'Restoring impacted capabilities and data back to normal operations sits under the NIST CSF **Recover** function.',
  },

  // Stage 5: Network and System Security
  {
    id: 'cyber-t7-p1',
    orderInTopic: 1,
    title: 'Author a Least-Privilege Firewall Rule Set with Default Deny',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-5',
    topicId: 'cyber-t7',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Design stateful network firewall rules allowing only required inbound ports and explicit default deny.',
    problemStatement:
      'Configure an inbound firewall rule list for a public web server (`10.0.1.50`) that should ONLY accept HTTPS (`443/tcp`) from anywhere (`0.0.0.0/0`) and SSH (`22/tcp`) strictly from the admin VPN subnet (`10.8.0.0/24`), dropping all other inbound traffic.',
    instructions: [
      'Allow `443/tcp` from `0.0.0.0/0`.',
      'Allow `22/tcp` only from `10.8.0.0/24`.',
      'End with an explicit `DENY ALL` (default deny) rule.',
    ],
    starterPrompt: '# Inbound Firewall Rules for 10.0.1.50\n# Rule 1:\n# Rule 2:\n# Rule 3:',
    inputLabel: 'Firewall rule policy',
    inputPlaceholder: 'ALLOW TCP 443 FROM 0.0.0.0/0\nALLOW TCP 22 FROM 10.8.0.0/24\nDENY ALL',
    expectedOutputOrCriteria: 'Allows 443/tcp publicly, restricts 22/tcp to 10.8.0.0/24, and ends with default DENY.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Allows TCP 443 from 0.0.0.0/0', regexSource: '443.*0\\.0\\.0\\.0/0|0\\.0\\.0\\.0/0.*443', flags: 'i' },
        { label: 'Restricts TCP 22 to 10.8.0.0/24', regexSource: '22.*10\\.8\\.0\\.0/24|10\\.8\\.0\\.0/24.*22', flags: 'i' },
        { label: 'Enforces final DENY/DROP rule', regexSource: 'deny|drop', flags: 'i' },
      ],
    },
    hints: [
      'Never expose SSH port 22 to `0.0.0.0/0` when an admin VPN subnet exists.',
    ],
    solution:
      '1. ALLOW INBOUND TCP port 443 FROM 0.0.0.0/0 (public HTTPS)\n2. ALLOW INBOUND TCP port 22 FROM 10.8.0.0/24 (admin VPN SSH only)\n3. DENY INBOUND ANY FROM ANY (default deny)',
    solutionExplanation: 'Explicit allowlists terminated by a default-deny rule minimize exposed network attack surface.',
  },
  {
    id: 'cyber-t7-p2',
    orderInTopic: 2,
    title: 'Distinguish IDS vs. IPS and Network Segmentation Roles',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-5',
    topicId: 'cyber-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Contrast passive intrusion detection (IDS) vs. inline intrusion prevention (IPS) and lateral-movement segmentation.',
    problemStatement:
      'Compare an **IDS** vs. an **IPS** in terms of network placement and active blocking, and explain how **VLAN / DMZ network segmentation** slows an attacker who compromises a public web server.',
    instructions: [
      'Contrast IDS (out-of-band/passive alerting) vs. IPS (inline/actively drops malicious traffic).',
      'Explain how placing the web server in a DMZ segmented from internal finance databases blocks lateral movement.',
    ],
    inputLabel: 'Network defense explanation',
    inputPlaceholder: 'IDS monitors passively... IPS sits inline... Segmentation prevents lateral movement...',
    expectedOutputOrCriteria: 'Distinguishes passive IDS vs inline IPS and explains lateral movement containment via DMZ/VLAN.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Describes IDS passive alerting', regexSource: 'ids.*(alert|passive|detect|copy)', flags: 'is' },
        { label: 'Describes IPS inline blocking', regexSource: 'ips.*(inline|block|drop|prevent)', flags: 'is' },
        { label: 'Explains segmentation limiting lateral movement', regexSource: 'segment|dmz|vlan|lateral', flags: 'i' },
      ],
    },
    hints: [
      'Placement differs: IDS listens to mirrored SPAN traffic; IPS sits inline in the traffic path.',
    ],
    solution:
      'An **IDS** inspects copied network traffic passively out-of-band and raises alerts without dropping packets, whereas an **IPS** sits inline in the traffic path and actively blocks or drops malicious flows. **Network segmentation** (such as isolating public web servers in a DMZ VLAN separated by firewalls from internal database subnets) prevents an attacker who compromises one web host from moving laterally across internal systems.',
    solutionExplanation: 'Combining inline prevention with segmented zones contains breaches to a single trust boundary.',
  },
  {
    id: 'cyber-t8-p1',
    orderInTopic: 1,
    title: 'Harden an OpenSSH Daemon Configuration (/etc/ssh/sshd_config)',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-5',
    topicId: 'cyber-t8',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Disable direct root SSH login and password brute-forcing in `sshd_config`.',
    problemStatement:
      'Write the two `sshd_config` directives required to disable direct `root` SSH login and enforce SSH key-based authentication by disabling password authentication.',
    instructions: [
      'Set `PermitRootLogin no`.',
      'Set `PasswordAuthentication no`.',
    ],
    starterPrompt: '# /etc/ssh/sshd_config hardening directives\n',
    inputLabel: 'sshd_config hardening lines',
    inputPlaceholder: 'PermitRootLogin no\nPasswordAuthentication no',
    expectedOutputOrCriteria: 'Includes PermitRootLogin no and PasswordAuthentication no.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Disables root SSH login', regexSource: 'PermitRootLogin\\s+no', flags: '' },
        { label: 'Disables password authentication', regexSource: 'PasswordAuthentication\\s+no', flags: '' },
      ],
    },
    hints: [
      'Always verify your SSH public key works in a separate session before reloading `sshd` with `PasswordAuthentication no`!',
    ],
    solution: 'PermitRootLogin no\nPasswordAuthentication no',
    solutionExplanation: 'Disabling root login and password auth eliminates the vast majority of automated SSH brute-force attacks.',
  },
  {
    id: 'cyber-t8-p2',
    orderInTopic: 2,
    title: 'Inspect Failed SSH Logins in Linux Auth Logs',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-5',
    topicId: 'cyber-t8',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Query Linux authentication logs using `grep` to uncover brute-force attempts.',
    problemStatement:
      'Write a single Linux command using `grep` to search `/var/log/auth.log` for failed password login attempts containing `"Failed password"`.',
    instructions: [
      'Run `grep "Failed password" /var/log/auth.log`.',
    ],
    starterPrompt: '# Search /var/log/auth.log for Failed password entries\n',
    inputLabel: 'Linux grep command',
    inputPlaceholder: 'grep "Failed password" /var/log/auth.log',
    expectedOutputOrCriteria: 'Valid grep command targeting "Failed password" in /var/log/auth.log.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses grep with Failed password', regexSource: 'grep\\s+.*Failed password', flags: '' },
        { label: 'Targets /var/log/auth.log', regexSource: '/var/log/auth\\.log', flags: '' },
      ],
    },
    hints: [
      'Pass the search phrase in quotes followed by the log file path.',
    ],
    solution: 'grep "Failed password" /var/log/auth.log',
    solutionExplanation: 'Checking `/var/log/auth.log` (or `/var/log/secure` on RHEL) reveals brute-force IPs and targeted usernames quickly.',
  },

  // Stage 6: Web Application Security
  {
    id: 'cyber-t9-p1',
    orderInTopic: 1,
    title: 'Fix a Vulnerable SQL Injection Query Using Parameterization',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-6',
    topicId: 'cyber-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Eliminate SQL Injection vulnerabilities with parameterized prepared statements.',
    problemStatement:
      'This Python database call is vulnerable to SQL Injection:\n```python\ncursor.execute(f"SELECT id, role FROM users WHERE email = \'{email}\'")\n```\nRewrite it safely using a parameterized placeholder (`%s` or `?`) so user input is treated strictly as data, never SQL syntax.',
    instructions: [
      'Remove the f-string / string concatenation.',
      'Pass `(email,)` as a separate parameter tuple to `cursor.execute(...)`.',
    ],
    starterPrompt: '# Safe parameterized query\ncursor.execute( , )',
    inputLabel: 'Parameterized cursor.execute call',
    inputPlaceholder: 'cursor.execute("SELECT id, role FROM users WHERE email = %s", (email,))',
    expectedOutputOrCriteria: 'Uses parameterized placeholder (%s or ?) with tuple (email,) instead of f-string interpolation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses SQL placeholder (? or %s)', regexSource: 'WHERE\\s+email\\s*=\\s*(%s|\\?)', flags: 'i' },
        { label: 'Binds (email,) as parameter tuple', regexSource: '\\(\\s*email\\s*,?\\s*\\)', flags: '' },
      ],
      forbiddenPatterns: [
        { label: 'Must not use f-string interpolation', regexSource: 'f["\']SELECT', flags: 'i' },
      ],
    },
    hints: [
      'Place `%s` or `?` in the SQL string and pass `(email,)` as the second argument to `cursor.execute`.',
    ],
    solution: 'cursor.execute("SELECT id, role FROM users WHERE email = %s", (email,))',
    solutionExplanation: 'Prepared statements separate SQL structure from bound parameters so quotes or `OR 1=1` cannot alter query logic.',
  },
  {
    id: 'cyber-t9-p2',
    orderInTopic: 2,
    title: 'Mitigate XSS, CSRF, and Session Hijacking on Web Cookies',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-6',
    topicId: 'cyber-t9',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Combine output encoding, `HttpOnly`, `Secure`, and `SameSite` cookie flags to defend web sessions.',
    problemStatement:
      'A web app renders unescaped `user.bio` into HTML via `innerHTML` and issues session cookies without `HttpOnly`, `Secure`, or `SameSite` flags. Name the two OWASP vulnerabilities exposed here and list the exact fixes.',
    instructions: [
      'Identify Stored/Reflected XSS (`innerHTML`) fixed via context-aware output encoding / `textContent`.',
      'Identify session hijacking & CSRF exposure fixed via `HttpOnly`, `Secure`, and `SameSite=Lax` (or `Strict`) + CSRF tokens.',
    ],
    inputLabel: 'Web security remediation',
    inputPlaceholder: '1. XSS via innerHTML -> fix with textContent / escaping... 2. Session cookies -> set HttpOnly, Secure, SameSite...',
    expectedOutputOrCriteria: 'Identifies XSS (fixed via textContent/encoding) and CSRF/session theft (fixed via HttpOnly, Secure, SameSite).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies XSS and output encoding / textContent', regexSource: 'xss.*(encod|escap|textContent|sanitiz)', flags: 'is' },
        { label: 'Sets HttpOnly and Secure cookie flags', regexSource: 'HttpOnly.*Secure|Secure.*HttpOnly', flags: 'is' },
        { label: 'Addresses CSRF with SameSite or CSRF tokens', regexSource: 'SameSite|csrf', flags: 'i' },
      ],
    },
    hints: [
      '`HttpOnly` prevents `document.cookie` theft if XSS ever triggers; `SameSite` mitigates cross-site forged requests.',
    ],
    solution:
      '1. **Cross-Site Scripting (XSS)**: inserting raw `user.bio` via `innerHTML` allows script execution. Render user text with `textContent` or framework auto-escaping (plus input validation and CSP).\n2. **Session Hijacking & CSRF**: add `HttpOnly` (blocks JS `document.cookie` reads), `Secure` (HTTPS-only), and `SameSite=Lax` (or `Strict`) on session cookies alongside anti-CSRF tokens on state-changing requests.',
    solutionExplanation: 'Defense-in-depth combines safe DOM rendering with hardened cookie attributes.',
  },

  // Stage 7: Ethical Hacking and Vulnerability Assessment
  {
    id: 'cyber-t10-p1',
    orderInTopic: 1,
    title: 'Prioritize CVSS Vulnerabilities with Context in an Authorized Lab',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-7',
    topicId: 'cyber-t10',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Triage vulnerability scan findings using authorization scope, CVSS severity, and exposure context.',
    problemStatement:
      'In an authorized training lab scan, you find two issues: (A) CVSS 9.8 remote code execution on an internet-facing web server, and (B) CVSS 5.3 TLS weak-cipher notice on an isolated internal printer. Which do you prioritize first, and why must you never run Nmap or Burp Suite against unowned external targets?',
    instructions: [
      'Prioritize Finding A (CVSS 9.8 RCE + internet-exposed) first.',
      'Explain legal authorization & written scope boundaries: scanning external/unowned systems without explicit permission is illegal and violates ethical hacking rules.',
    ],
    inputLabel: 'Vulnerability prioritization & ethics',
    inputPlaceholder: 'Prioritize A first because... Authorization scope matters because...',
    expectedOutputOrCriteria: 'Prioritizes internet-facing CVSS 9.8 RCE and enforces strict written authorization / owned-lab scope.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Prioritizes CVSS 9.8 internet-facing RCE', regexSource: '9\\.8|rce|internet', flags: 'i' },
        { label: 'Emphasizes written authorization / legal scope', regexSource: 'authoriz|permission|legal|scope|owned', flags: 'i' },
      ],
    },
    hints: [
      'Risk = Severity × Exposure/Exploitability; ethical testing strictly requires written permission and defined scope.',
    ],
    solution:
      'Prioritize Finding A immediately: a CVSS 9.8 Remote Code Execution flaw exposed to the public internet carries critical active-exploitation risk compared to a medium-severity isolated printer finding. Always test strictly on owned systems or authorized training labs with explicit written authorization and scope—scanning unowned third-party infrastructure is unauthorized and illegal.',
    solutionExplanation: 'Effective vulnerability management pairs CVSS + exposure triage with uncompromising legal/ethical discipline.',
  },
  {
    id: 'cyber-t10-p2',
    orderInTopic: 2,
    title: 'Construct an Authorized Lab Nmap Service Version Scan',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-7',
    topicId: 'cyber-t10',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Use Nmap flags safely inside an owned training subnet to enumerate open TCP ports and service versions.',
    problemStatement:
      'Write an Nmap command targeting your owned lab host `192.168.56.101` that performs a TCP SYN scan (`-sS`) and probes open port service versions (`-sV`).',
    instructions: [
      'Combine `-sS`, `-sV`, and target `192.168.56.101`.',
    ],
    starterPrompt: '# Authorized lab scan against 192.168.56.101\n',
    inputLabel: 'Lab Nmap command',
    inputPlaceholder: 'nmap -sS -sV 192.168.56.101',
    expectedOutputOrCriteria: 'Valid nmap -sS -sV 192.168.56.101 command.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Invokes nmap', regexSource: '^\\s*(sudo\\s+)?nmap\\s+', flags: '' },
        { label: 'Includes -sS and -sV flags', regexSource: '(?=.*-sS)(?=.*-sV)', flags: '' },
        { label: 'Targets owned lab IP 192.168.56.101', regexSource: '192\\.168\\.56\\.101', flags: '' },
      ],
    },
    hints: [
      '`nmap -sS -sV 192.168.56.101` discovers open ports and software versions to check against known CVEs.',
    ],
    solution: 'nmap -sS -sV 192.168.56.101',
    solutionExplanation: 'Identifying exact service banners (`-sV`) in authorized labs lets you map open ports to outdated vulnerable versions.',
  },

  // Stage 8: Security Monitoring and Logs
  {
    id: 'cyber-t11-p1',
    orderInTopic: 1,
    title: 'Correlate SIEM Alert Logs to Separate False Positives from IoCs',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-8',
    topicId: 'cyber-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Investigate authentication + network alerts to distinguish benign maintenance from genuine Indicators of Compromise (IoCs).',
    problemStatement:
      'A SIEM fires two alerts at 02:15 UTC:\n- Alert 1: `42 failed SSH logins` for `root` from an unfamiliar external Tor exit IP followed by `Accepted publickey` for `deploy` and outbound curl to an unknown IP.\n- Alert 2: Automated backup service ran scheduled `rsync` from `10.0.2.15` to `10.0.3.20` inside the change window.\nClassify which is a true positive IoC vs. false positive and explain your next triage steps.',
    instructions: [
      'Identify Alert 1 as a likely true-positive compromise (brute force -> successful login -> anomalous outbound connection).',
      'Identify Alert 2 as a likely false positive (expected internal backup schedule) after verifying the change ticket.',
    ],
    inputLabel: 'SIEM alert triage',
    inputPlaceholder: 'Alert 1 is a true positive IoC... Alert 2 is a false positive...',
    expectedOutputOrCriteria: 'Distinguishes true positive Alert 1 (IoC chain) from false positive Alert 2 and notes verification steps.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Flags Alert 1 as true positive / real threat', regexSource: 'alert\\s*1.*(true positive|compromise|ioc|malicious|escalat)', flags: 'is' },
        { label: 'Flags Alert 2 as false positive / benign', regexSource: 'alert\\s*2.*(false positive|benign|scheduled|expected)', flags: 'is' },
      ],
    },
    hints: [
      'Look at failed logins followed immediately by a successful login and suspicious outbound transfer.',
    ],
    solution:
      'Alert 1 is a **true positive** containing clear Indicators of Compromise (external brute force from a Tor IP followed by unexpected `deploy` login and suspicious outbound transfer)—isolate the host/revoke credentials and escalate immediately. Alert 2 matches a scheduled internal backup between known servers (`10.0.2.15` -> `10.0.3.20`) and is a **false positive** once confirmed against the maintenance schedule.',
    solutionExplanation: 'Correlating authentication and outbound network logs cuts alert fatigue while catching real compromises early.',
  },
  {
    id: 'cyber-t11-p2',
    orderInTopic: 2,
    title: 'Identify High-Value Indicators of Compromise (IoCs) in Logs',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-8',
    topicId: 'cyber-t11',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Distinguish actionable host/network IoCs from routine benign noise.',
    problemStatement:
      'Review four log observables: (A) SHA-256 hash of a verified ransomware binary, (B) User\'s normal screen resolution `1920x1080`, (C) Known malicious command-and-control (C2) domain, (D) Standard HTTP 200 GET `/favicon.ico`. Which two letters are actionable **Indicators of Compromise (IoCs)**?',
    instructions: [
      'Reply ONLY with the two letters separated by a comma (e.g. A, C).',
    ],
    inputLabel: 'IoC letters',
    inputPlaceholder: 'e.g., A, C',
    expectedOutputOrCriteria: 'Identifies malware SHA-256 hash and C2 domain as IoCs.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['A, C', 'A,C', 'A C', 'C, A', 'C,A'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'IoCs are forensic artifacts like malicious file hashes, C2 IPs/domains, or unauthorized persistence keys.',
    ],
    solution: 'A, C',
    solutionExplanation: 'Malware file hashes (A) and command-and-control domains (C) are concrete IoCs used to hunt threats across endpoints and SIEM logs.',
  },

  // Stage 9: Cryptography Fundamentals
  {
    id: 'cyber-t12-p1',
    orderInTopic: 1,
    title: 'Match Cryptographic Primitives to Confidentiality, Integrity, and Passwords',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-9',
    topicId: 'cyber-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Apply symmetric encryption (AES), asymmetric PKI/TLS, and salted password hashing properly.',
    problemStatement:
      'Choose the right cryptographic mechanism for each requirement and explain why:\n1. Encrypting 50 GB of database backups at rest.\n2. Storing user login passwords in a database.\n3. Authenticating a web server\'s identity and establishing a session key over the internet (HTTPS/TLS).',
    instructions: [
      'Assign AES (symmetric encryption) for fast bulk backup encryption.',
      'Assign salted slow hashing (`Argon2` / `bcrypt`)—NOT reversible encryption—for passwords.',
      'Assign Asymmetric PKI/X.509 certificates + TLS handshake for server identity and symmetric session-key exchange.',
    ],
    inputLabel: 'Cryptography selection',
    inputPlaceholder: '1. Symmetric AES... 2. Salted hash (Argon2/bcrypt)... 3. Asymmetric PKI / TLS...',
    expectedOutputOrCriteria: 'Matches AES to bulk encryption, salted hash (Argon2/bcrypt) to passwords, and PKI/TLS to HTTPS.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses symmetric encryption (AES) for bulk storage', regexSource: 'aes|symmetric', flags: 'i' },
        { label: 'Uses salted password hashing (bcrypt/Argon2)', regexSource: 'hash.*(salt|bcrypt|argon2)|(salt|bcrypt|argon2)', flags: 'is' },
        { label: 'Uses asymmetric PKI/certificates/TLS for HTTPS', regexSource: 'asymmetric|pki|certificate|tls', flags: 'i' },
      ],
    },
    hints: [
      'Passwords should never be decrypted—only verified against a one-way salted hash.',
    ],
    solution:
      '1. **Symmetric encryption (AES-256)**: fast and ideal for encrypting large 50 GB backups at rest.\n2. **One-way salted adaptive hashing (`Argon2id` or `bcrypt`)**: prevents recovering plaintext passwords even if the database leaks.\n3. **Asymmetric cryptography + PKI (X.509 certificates) in TLS**: proves server identity and safely negotiates a shared symmetric session key.',
    solutionExplanation: 'Using hashing where one-way verification is needed and hybrid asymmetric+symmetric crypto in TLS prevents classic crypto flaws.',
  },
  {
    id: 'cyber-t12-p2',
    orderInTopic: 2,
    title: 'Verify Digital Signature Goals (Integrity + Authenticity)',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-9',
    topicId: 'cyber-t12',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Clarify which key signs vs. verifies a digital signature in asymmetric PKI.',
    problemStatement:
      'When Alice signs a software release manifest so anyone can verify it came from Alice and was not tampered with, which key does Alice use to **create** the signature: `Alice private key` or `Alice public key`?',
    instructions: [
      'Reply ONLY with `Alice private key` or `Alice public key`.',
    ],
    inputLabel: 'Signing key',
    inputPlaceholder: 'Alice private key',
    expectedOutputOrCriteria: 'Identifies Alice private key as the signing key.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['Alice private key', 'private key', "Alice's private key"],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Only Alice possesses her private key; everyone else uses her public key to verify.',
    ],
    solution: 'Alice private key',
    solutionExplanation: 'Alice signs with her **private key** (proving authenticity and integrity), and anyone uses Alice\'s **public key** to verify the signature.',
  },

  // Stage 10: Penetration Testing Methodology
  {
    id: 'cyber-t13-p1',
    orderInTopic: 1,
    title: 'Write a Concise Penetration Test Finding Report with Remediation',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-10',
    topicId: 'cyber-t13',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 9,
    learningObjective: 'Document authorized pentest vulnerabilities with clear reproduction steps, impact, remediation, and retesting.',
    problemStatement:
      'In an authorized staging pentest, you discover an Insecure Direct Object Reference (IDOR): changing `/api/invoices/1042` to `/api/invoices/1043` returns another customer\'s PDF invoice using your own normal session token. Draft a structured pentest finding report entry.',
    instructions: [
      'Include Title & Severity, Authorized Scope/Endpoint, Safe Reproduction Steps, Business Impact, Server-Side Fix, and Retesting verification step.',
    ],
    inputLabel: 'Pentest finding report',
    inputPlaceholder: 'Title: Broken Object Level Authorization (IDOR)... Impact: ... Remediation: ... Retest: ...',
    expectedOutputOrCriteria: 'Structured pentest report covering severity, impact, reproduction, authorization fix, and retest.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'States clear title (IDOR / Broken Object Level Authorization) and severity rating',
        'Documents safe, non-destructive proof-of-concept reproduction steps within authorized staging scope',
        'Explains confidentiality/privacy impact (cross-customer invoice exposure)',
        'Recommends server-side ownership verification (`invoice.ownerId === req.user.id`) and retesting after fix',
      ],
    },
    hints: [
      'Developers fix findings fast when reports include exact HTTP endpoints, root cause, and a clear retest criterion.',
    ],
    solution:
      '**Title**: Broken Object Level Authorization (IDOR) on `/api/invoices/:id` (High)\n**Reproduction**: Authenticated as User A in authorized staging, requesting `GET /api/invoices/1043` (owned by User B) returns HTTP 200 and User B\'s invoice PDF.\n**Impact**: Any authenticated user can enumerate and exfiltrate all customers\' financial invoices.\n**Remediation**: Enforce server-side ownership checks (`WHERE id = ? AND customer_id = ?`) and return 403/404 for unauthorized IDs.\n**Retest**: Re-run the cross-account request after deployment to confirm HTTP 403/404.',
    solutionExplanation: 'Actionable pentest reports end with verifiable remediation and retesting steps.',
  },
  {
    id: 'cyber-t13-p2',
    orderInTopic: 2,
    title: 'Identify Out-of-Scope Targets During Rules of Engagement Review',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-10',
    topicId: 'cyber-t13',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Respect penetration testing Rules of Engagement (RoE), third-party boundaries, and escalation.',
    problemStatement:
      'Your Rules of Engagement authorize black-box testing on `https://staging-app.client.example` only (no DoS/load attacks and no third-party SaaS providers). During reconnaissance, you find a link to a third-party hosted helpdesk (`client.zendesk.com`) and production `app.client.example`. What must you NOT test and how should you handle it?',
    instructions: [
      'Exclude both production `app.client.example` and third-party `client.zendesk.com` immediately.',
      'Document only in-scope staging assets and request written amendment before touching anything outside RoE.',
    ],
    inputLabel: 'Rules of Engagement boundary answer',
    inputPlaceholder: 'Stop and exclude both... Only test staging-app.client.example unless written authorization expands scope...',
    expectedOutputOrCriteria: 'Excludes out-of-scope production and third-party SaaS domains unless written RoE amendment is signed.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Excludes production and third-party SaaS', regexSource: 'production|app\\.client|zendesk|third-party', flags: 'i' },
        { label: 'Requires written RoE authorization to expand scope', regexSource: 'written|authorization|rules of engagement|roe|scope', flags: 'i' },
      ],
    },
    hints: [
      'Even if a domain belongs to the same company, testing outside written RoE breaks authorization.',
    ],
    solution:
      'Do **not** scan or test `app.client.example` (production) or `client.zendesk.com` (third-party SaaS). Strictly limit all testing to `https://staging-app.client.example` as defined in the Rules of Engagement, and note any out-of-scope discoveries to the client contact unless explicit written authorization updates the scope.',
    solutionExplanation: 'Staying rigidly inside written Rules of Engagement protects both client uptime and the tester legally.',
  },

  // Stage 11: Advanced Network and Web Security
  {
    id: 'cyber-t14-p1',
    orderInTopic: 1,
    title: 'Apply Zero Trust Architecture Principles to Replace Implicit LAN Trust',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-11',
    topicId: 'cyber-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Design Zero Trust controls ("never trust, always verify") across network, identity, and API boundaries.',
    problemStatement:
      'A legacy company relies on a single perimeter VPN: once connected to the office LAN, any laptop can reach internal HR APIs without device health checks or service-to-service authentication. Explain how **Zero Trust Architecture** fixes this.',
    instructions: [
      'Apply "never trust, always verify" on every request regardless of network location.',
      'Include continuous identity/device posture checks, micro-segmentation, least-privilege IAM, and mTLS/authenticated internal APIs.',
    ],
    inputLabel: 'Zero Trust architecture redesign',
    inputPlaceholder: 'Zero Trust removes implicit LAN trust by verifying every user, device, and API call...',
    expectedOutputOrCriteria: 'Applies verify-explicitly, least privilege, micro-segmentation, and authenticated API/device checks.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'States never trust / verify every request', regexSource: 'never trust|always verify|explicitly|every request', flags: 'i' },
        { label: 'Includes micro-segmentation & least privilege', regexSource: 'micro-?segment|least privilege', flags: 'i' },
        { label: 'Enforces authenticated APIs / device posture / mTLS', regexSource: 'device|mtls|identity|token|iam', flags: 'i' },
      ],
    },
    hints: [
      'Zero Trust treats the internal LAN as potentially untrusted just like the public internet.',
    ],
    solution:
      'Zero Trust eliminates implicit trust based on VPN or LAN IP location ("never trust, always verify"). Enforce per-request authentication and authorization using strong identity + MFA, verify device security posture, apply micro-segmentation between internal workloads, and require mutual TLS (mTLS) / scoped short-lived tokens on every internal API call.',
    solutionExplanation: 'Zero Trust stops attackers from pivoting across internal networks after compromising a single endpoint.',
  },
  {
    id: 'cyber-t14-p2',
    orderInTopic: 2,
    title: 'Harden a REST API Against BOLA, Rate Abuse, and Mass Assignment',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-11',
    topicId: 'cyber-t14',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 8,
    learningObjective: 'Identify OWASP API Security flaws (mass assignment, missing rate limits, BOLA) and enforce strict schemas.',
    problemStatement:
      'An Express endpoint handles profile updates with:\n```js\napp.patch(\'/api/users/:id\', authMiddleware, async (req, res) => {\n  await User.update(req.params.id, req.body);\n  res.json({ ok: true });\n});\n```\nIdentify two severe security flaws in this API handler and describe how to fix both.',
    instructions: [
      'Flag BOLA/IDOR: `req.params.id` is never verified against `req.user.id`.',
      'Flag Mass Assignment: spreading raw `req.body` lets an attacker pass `{"role": "admin"}`; whitelist allowed fields explicitly (e.g., `displayName`, `bio`).',
    ],
    inputLabel: 'API security audit fix',
    inputPlaceholder: '1. Missing ownership check (BOLA/IDOR)... 2. Mass assignment via raw req.body...',
    expectedOutputOrCriteria: 'Identifies missing req.user.id ownership check (BOLA) and mass assignment via raw req.body.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies BOLA/IDOR ownership check missing', regexSource: 'bola|idor|ownership|req\\.user\\.id', flags: 'i' },
        { label: 'Identifies Mass Assignment & whitelists fields', regexSource: 'mass assignment|whitelist|allowlist|role|req\\.body', flags: 'i' },
      ],
    },
    hints: [
      'What happens if a normal user sends `PATCH /api/users/1` with body `{"role": "admin"}`?',
    ],
    solution:
      '1. **BOLA / IDOR**: `authMiddleware` checks login, not ownership—verify `req.params.id === req.user.id` (or admin authorization) before updating.\n2. **Mass Assignment**: passing raw `req.body` lets attackers overwrite sensitive attributes like `role: "admin"` or `isVerified: true`; explicitly allowlist safe editable fields (`displayName`, `bio`) and validate with a schema.',
    solutionExplanation: 'Checking both object ownership and field allowlists closes two of the top OWASP API Top 10 risks.',
  },

  // Stage 12: Security Operations Center
  {
    id: 'cyber-t15-p1',
    orderInTopic: 1,
    title: 'Triage and Escalate a Multi-Stage Phishing-to-Execution SOC Alert',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-12',
    topicId: 'cyber-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Perform SOC L1 log correlation across email, EDR, and proxy logs and escalate cleanly.',
    problemStatement:
      'As an L1 SOC analyst, you see correlated logs within 4 minutes on `WIN-LAPTOP-19`: (1) user opened an email attachment `invoice.docm`, (2) `WINWORD.EXE` spawned `powershell.exe -EncodedCommand ...`, and (3) host contacted `185.220.101.9` on port `443`. Assign priority, map two MITRE ATT&CK tactics, and outline your immediate L1 escalation actions.',
    instructions: [
      'Assign High/Critical priority (active post-exploitation execution + C2).',
      'Map tactics such as Initial Access (phishing attachment), Execution (`powershell.exe`), and Command & Control.',
      'Contain/isolate the host via EDR, preserve logs/timestamps, and escalate to Tier 2 / Incident Response with clear documentation.',
    ],
    inputLabel: 'SOC L1 triage & escalation note',
    inputPlaceholder: 'Priority: High/Critical... MITRE ATT&CK: Initial Access, Execution, C2... Actions: ...',
    expectedOutputOrCriteria: 'Rates High/Critical, cites MITRE ATT&CK tactics, isolates host via EDR, and escalates cleanly.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Prioritizes High or Critical', regexSource: 'high|critical|p1|sev1', flags: 'i' },
        { label: 'Maps MITRE ATT&CK tactics', regexSource: 'initial access|execution|command and control|c2|mitre', flags: 'i' },
        { label: 'Contains/isolates host and escalates to L2/IR', regexSource: 'isolat|contain|escalat', flags: 'i' },
      ],
    },
    hints: [
      'Office macros (`WINWORD.EXE`) spawning encoded `powershell.exe` followed by external traffic is a classic active intrusion chain.',
    ],
    solution:
      '**Priority**: Critical / High (confirmed active execution chain).\n**MITRE ATT&CK Mapping**: Initial Access (Spearphishing Attachment), Execution (`powershell.exe` spawned by Word), and Command & Control (outbound traffic to `185.220.101.9`).\n**L1 Actions**: Isolate `WIN-LAPTOP-19` via EDR to stop C2, lock/reset the user\'s session tokens, document correlated timestamps and hashes, and escalate immediately to Tier 2 / Incident Response.',
    solutionExplanation: 'Fast log correlation and containment at L1 stops lateral movement before ransomware or exfiltration occurs.',
  },
  {
    id: 'cyber-t15-p2',
    orderInTopic: 2,
    title: 'Write a Complete SOC Escalation Handoff Summary',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-12',
    topicId: 'cyber-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Produce structured, evidence-backed SOC tickets that Tier 2 responders can act on immediately.',
    problemStatement:
      'Write a concise Tier 1 -> Tier 2 SOC escalation ticket template populated for a suspected credential stuffing + anomalous login incident.',
    instructions: [
      'Include Incident Summary & Severity, Affected User/Host/IPs with UTC timestamps, Correlated Log Evidence, Containment Already Taken, and Recommended Next Steps.',
    ],
    inputLabel: 'SOC escalation ticket',
    inputPlaceholder: 'Severity: ...\nTimeline (UTC): ...\nAffected Assets: ...\nContainment Taken: ...',
    expectedOutputOrCriteria: 'Contains severity, UTC timeline, affected assets/observables, evidence, and containment actions.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'States clear severity rating and concise one-line summary',
        'Lists affected account, hostnames, source IPs, and exact UTC timestamps',
        'Summarizes correlated evidence across auth/SIEM/EDR sources',
        'Documents containment actions already completed (e.g., session revocation, IP block) and asks clear next actions for Tier 2',
      ],
    },
    hints: [
      'Always use UTC timestamps so logs across global cloud regions align unambiguously.',
    ],
    solution:
      '**Severity**: High | **Summary**: Successful anomalous login for `j.patel@corp.example` after 120 failed attempts from unfamiliar ASN.\n**Affected**: `j.patel@corp.example`, source IP `203.0.113.77`, M365 SSO.\n**Timeline (UTC)**: 04:10–04:13 brute-force failures; 04:14 login success + inbox rule creation.\n**Containment Taken**: Revoked active sessions, disabled account temporarily, preserved SSO & audit logs.\n**Next Steps for Tier 2**: Audit mailbox rules, check OAuth app grants, and verify MFA enrollment.',
    solutionExplanation: 'Structured UTC handoffs save crucial minutes during live security incidents.',
  },

  // Stage 13: Incident Response and Digital Forensics
  {
    id: 'cyber-t16-p1',
    orderInTopic: 1,
    title: 'Sequence the Incident Response Lifecycle & Evidence Preservation',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-13',
    topicId: 'cyber-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Follow NIST IR phases and maintain forensic Chain of Custody without destroying volatile evidence.',
    problemStatement:
      'A compromised Linux application server is actively exfiltrating files. An engineer suggests: "Just wipe and reinstall the OS right now so we do not waste time." Why should you preserve forensic images and volatile memory **before** wiping, and what is **Chain of Custody**?',
    instructions: [
      'Explain that wiping prematurely destroys root-cause evidence, persistence mechanisms, and scope proof (containment first, then forensic capture before eradication/recovery).',
      'Define Chain of Custody (documented log of who collected, handled, hashed, and stored evidence to preserve integrity).',
    ],
    inputLabel: 'IR & Chain of Custody answer',
    inputPlaceholder: 'Contain via network isolation first rather than wiping... Preserving memory/disk images... Chain of Custody...',
    expectedOutputOrCriteria: 'Advises network containment + volatile/disk capture before eradication and defines Chain of Custody + hashing.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Advises containment/capture before wiping', regexSource: 'isolat|contain|before wiping|destroy.*evidence|root cause', flags: 'i' },
        { label: 'Explains Chain of Custody and cryptographic hashing', regexSource: 'chain of custody.*(hash|integrity|who|transfer|log)|custody', flags: 'is' },
      ],
    },
    hints: [
      'If you wipe without finding *how* the attacker entered, the patched replacement server gets compromised again tomorrow.',
    ],
    solution:
      'Instead of wiping immediately, isolate the server from the network (Containment), capture volatile RAM and a bit-for-bit disk snapshot alongside cryptographic SHA-256 hashes, and only then eradicate and rebuild from trusted images. Without forensic preservation you lose proof of the entry vector and scope of exfiltrated data. **Chain of Custody** is the chronological audit trail documenting every person who collected, transferred, or stored evidence along with integrity hashes.',
    solutionExplanation: 'Preserving evidence and Chain of Custody ensures incidents lead to permanent root-cause fixes and legally defensible records.',
  },
  {
    id: 'cyber-t16-p2',
    orderInTopic: 2,
    title: 'Verify Forensic Evidence Integrity with Hashing',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-13',
    topicId: 'cyber-t16',
    difficulty: 'Advanced',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Apply cryptographic hashing to prove forensic disk acquisitions remained unaltered.',
    problemStatement:
      'When imaging a suspect drive for digital forensics, should investigators run their analysis tools directly on the **original physical disk** or on a verified **hash-matched forensic copy** (`Original` or `Copy`)?',
    instructions: [
      'Reply ONLY with `Copy` or `Original`.',
    ],
    inputLabel: 'Forensic analysis target',
    inputPlaceholder: 'Copy',
    expectedOutputOrCriteria: 'Identifies working strictly on a verified copy.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['Copy', 'Hash-matched forensic copy', 'Forensic copy'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Analyzing a disk can update file access timestamps (`atime`) unless you work from a read-only verified copy.',
    ],
    solution: 'Copy',
    solutionExplanation: 'Investigators write-block the original evidence, compute SHA-256 hashes, and perform all analysis strictly on a verified **Copy**.',
  },

  // Stage 14: Cloud and Infrastructure Security
  {
    id: 'cyber-t17-p1',
    orderInTopic: 1,
    title: 'Apply the Cloud Shared Responsibility Model (IaaS vs. SaaS)',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-14',
    topicId: 'cyber-t17',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Clarify customer vs. cloud provider security duties across OS patching, IAM, and storage buckets.',
    problemStatement:
      'A company deploys an Ubuntu VM (IaaS) and leaves an S3 object storage bucket configured with `Public Read` access containing customer invoices; they also skip Ubuntu OS security updates for 8 months, claiming "the cloud provider secures our cloud." Under the **Shared Responsibility Model**, who is responsible for the public bucket and OS patches?',
    instructions: [
      'State clearly that the **customer** is responsible for S3 bucket permissions/data security, IAM, and guest OS patching on IaaS VMs.',
      'Clarify that the cloud provider secures the physical data centers, hardware, network fabric, and hypervisor ("security OF the cloud").',
    ],
    inputLabel: 'Shared Responsibility assessment',
    inputPlaceholder: 'The customer is responsible for... The cloud provider is responsible for...',
    expectedOutputOrCriteria: 'Assigns bucket config, IAM, and IaaS OS patching to customer vs physical/hypervisor to cloud provider.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Assigns bucket/data & IaaS OS patching to customer', regexSource: 'customer.*(bucket|patch|os|iam|config)', flags: 'is' },
        { label: 'Assigns physical/hypervisor to cloud provider', regexSource: 'provider.*(physical|hardware|hypervisor|infrastructure)', flags: 'is' },
      ],
    },
    hints: [
      'Cloud providers secure *of* the cloud; customers secure *in* the cloud.',
    ],
    solution:
      'Under the Shared Responsibility Model, the **customer** is fully responsible for securing what they deploy *in* the cloud—including S3 bucket access policies, encryption, IAM permissions, and patching the guest Ubuntu OS on IaaS VMs. The **cloud provider** secures *of* the cloud: physical facilities, hardware, host hypervisors, and underlying network infrastructure.',
    solutionExplanation: 'Misunderstanding the Shared Responsibility Model causes the most common cloud breaches: misconfigured storage and unpatched VMs.',
  },
  {
    id: 'cyber-t17-p2',
    orderInTopic: 2,
    title: 'Remediate an Overly Permissive Cloud IAM Policy',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-14',
    topicId: 'cyber-t17',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Replace wildcard IAM permissions (`*`) with least-privilege actions and scoped resources.',
    problemStatement:
      'A cloud microservice only needs to **read** objects from one bucket `arn:aws:s3:::invoices-prod/*`, yet its IAM policy grants `"Action": "*", "Resource": "*"`. Write the corrected least-privilege JSON `Statement` object granting ONLY `s3:GetObject` on `arn:aws:s3:::invoices-prod/*`.',
    instructions: [
      'Set `"Effect": "Allow"`.',
      'Set `"Action": "s3:GetObject"` (or `["s3:GetObject"]`).',
      'Set `"Resource": "arn:aws:s3:::invoices-prod/*"`.',
    ],
    starterPrompt: '{\n  "Effect": "Allow",\n  "Action": "...",\n  "Resource": "..."\n}',
    inputLabel: 'Least-privilege IAM Statement JSON',
    inputPlaceholder: '{\n  "Effect": "Allow",\n  "Action": "s3:GetObject",\n  "Resource": "arn:aws:s3:::invoices-prod/*"\n}',
    expectedOutputOrCriteria: 'Grants Allow s3:GetObject strictly on arn:aws:s3:::invoices-prod/*.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Allows s3:GetObject', regexSource: 's3:GetObject', flags: '' },
        { label: 'Scopes to invoices-prod/*', regexSource: 'arn:aws:s3:::invoices-prod/\\*', flags: '' },
      ],
      forbiddenPatterns: [
        { label: 'Must not leave Action "*" wildcard', regexSource: '"Action"\\s*:\\s*"\\*"', flags: '' },
      ],
    },
    hints: [
      'Avoid wildcard `*` on both Action and Resource—scope down to the exact S3 read action and bucket ARN.',
    ],
    solution:
      '{\n  "Effect": "Allow",\n  "Action": "s3:GetObject",\n  "Resource": "arn:aws:s3:::invoices-prod/*"\n}',
    solutionExplanation: 'Scoped IAM roles guarantee that even if a microservice is compromised, attackers cannot delete databases or spin up resources.',
  },

  // Stage 15: Security Governance and Professional Practices
  {
    id: 'cyber-t18-p1',
    orderInTopic: 1,
    title: 'Select Risk Treatment Options for Identified Business Risks',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-15',
    topicId: 'cyber-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Apply the four risk treatment strategies (Mitigate, Transfer, Avoid, Accept) cleanly.',
    problemStatement:
      'Match each decision to **Mitigate**, **Transfer**, **Avoid**, or **Accept**:\n1. Decommissioning an unpatchable legacy FTP service instead of exposing it.\n2. Purchasing cyber-liability insurance for residual breach costs.\n3. Enabling MFA and patching software to lower likelihood.\n4. Documenting executive sign-off on a low-impact, low-likelihood UI banner risk whose fix costs 50x the exposure.',
    instructions: [
      'Map 1 -> Avoid, 2 -> Transfer, 3 -> Mitigate, 4 -> Accept.',
    ],
    inputLabel: 'Risk treatment mapping',
    inputPlaceholder: '1. Avoid... 2. Transfer... 3. Mitigate... 4. Accept...',
    expectedOutputOrCriteria: 'Correctly maps Avoid, Transfer, Mitigate, and Accept.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps 1 to Avoid', regexSource: '1\\.?.*avoid', flags: 'is' },
        { label: 'Maps 2 to Transfer', regexSource: '2\\.?.*transfer', flags: 'is' },
        { label: 'Maps 3 to Mitigate', regexSource: '3\\.?.*mitigate', flags: 'is' },
        { label: 'Maps 4 to Accept', regexSource: '4\\.?.*accept', flags: 'is' },
      ],
    },
    hints: [
      'Stopping a risky activity altogether = Avoid; insuring against financial loss = Transfer.',
    ],
    solution:
      '1. **Avoid**: eliminating the risky legacy FTP service removes the threat surface completely.\n2. **Transfer**: cyber insurance shifts financial exposure to a third party.\n3. **Mitigate**: MFA and patching reduce likelihood/impact.\n4. **Accept**: formally documenting low residual risk when remediation cost outweighs exposure.',
    solutionExplanation: 'Risk governance aligns technical security investments with business cost and appetite.',
  },
  {
    id: 'cyber-t18-p2',
    orderInTopic: 2,
    title: 'Design a Coordinated Vulnerability Disclosure & Audit Policy',
    domainId: 'cybersecurity',
    stageId: 'cyber-stage-15',
    topicId: 'cyber-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Establish ethical vulnerability reporting channels, SLA remediation tracking, and ISO 27001 governance alignment.',
    problemStatement:
      'Outline a lightweight corporate **Vulnerability Disclosure & Governance Policy** aligned with ISO 27001 practices so external researchers and internal audits can report and verify fixes responsibly.',
    instructions: [
      'Include a clear reporting channel (`security.txt` / dedicated inbox), safe-harbor rules for good-faith non-destructive research, severity-based remediation SLAs, and audit evidence of retesting.',
    ],
    inputLabel: 'Governance & disclosure policy outline',
    inputPlaceholder: '- Reporting channel & safe harbor...\n- Triage & SLAs...\n- Audit verification...',
    expectedOutputOrCriteria: 'Covers reporting intake, safe harbor/scope, remediation SLAs, and ISO 27001 audit evidence.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Publishes a clear vulnerability intake channel (`security.txt` / encrypted contact) and acknowledgment SLA',
        'Defines ethical scope and safe harbor for good-faith, non-destructive testing without data exfiltration',
        'Assigns risk-based remediation SLAs (e.g., Critical 7d, High 30d) and tracks exceptions formally',
        'Maintains audit-ready evidence (tickets, patch logs, retest sign-off) aligned with ISO 27001 continuous improvement',
      ],
    },
    hints: [
      'Think of how organizations invite responsible reports without encouraging unauthorized data exfiltration.',
    ],
    solution:
      '1. **Intake & Safe Harbor**: Publish `/.well-known/security.txt` with a dedicated contact and clear good-faith boundaries (no DoS, no data exfiltration).\n2. **Triage & SLAs**: Acknowledge reports within 48 hours; assign CVSS + context remediation SLAs (Critical <= 7 days, High <= 30 days).\n3. **Governance & Audit**: Track risk exceptions, store patch/retest evidence for ISO 27001 audits, and run recurring security awareness training.',
    solutionExplanation: 'Clear governance policies bridge technical security operations, legal ethics, and compliance audits.',
  },
];
