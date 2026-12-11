import { RoadmapStage } from '../../types/careerpilot';
import { buildSkillStage } from './roadmapBuilder';

export const INFRA_SECURITY_ROADMAP_STAGES: RoadmapStage[] = [
  // =========================================================================
  // 7. CYBERSECURITY & ETHICAL HACKING
  // =========================================================================
  buildSkillStage({
    id: 'cyber-stage-1',
    domainId: 'cybersecurity',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Computer and IT Fundamentals',
    objective:
      'Understand how computers work and how operating systems manage hardware and software.',
    modules: [
      {
        id: 'cyber-m1',
        title: 'Stage 1: Computer and IT Fundamentals',
        description:
          'Learn computer hardware, operating systems, processes, file systems, permissions, and basic command-line concepts.',
        topics: [
          {
            id: 'cyber-t1',
            title: 'Computer Hardware and Operating System Fundamentals',
            summary:
              'Understand how computers work and how operating systems manage hardware and software.',
            subtopics: [
              'Computer components.',
              'CPU, RAM, storage, and motherboard.',
              'Operating system fundamentals.',
              'Processes and services.',
              'Files and file systems.',
              'Users and permissions.',
              'Basic command-line concepts.',
              'Windows and Linux introduction.',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-2',
    domainId: 'cybersecurity',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Operating Systems and Linux',
    objective:
      'Learn the basic operations and command-line tools used to manage computer systems.',
    modules: [
      {
        id: 'cyber-m2',
        title: 'Stage 2: Operating Systems and Linux',
        description:
          'Build fluency with Windows basics, Linux terminal commands, permissions, processes, and package management.',
        topics: [
          {
            id: 'cyber-t2',
            title: 'Windows and Linux Fundamentals',
            summary:
              'Learn the basic operations and command-line tools used to manage computer systems.',
            subtopics: [
              'Windows operating system basics.',
              'Windows Command Prompt and PowerShell basics.',
              'Linux distributions.',
              'Linux terminal.',
              'Basic Linux commands.',
              'File and directory management.',
              'Users and groups.',
              'File permissions.',
              'Processes and services.',
              'Package management.',
              'Basic system administration.',
            ],
            prerequisites: ['Computer Hardware and Operating System Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-3',
    domainId: 'cybersecurity',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Networking Fundamentals',
    objective:
      'Understand how computers communicate across networks and how to diagnose common connectivity issues.',
    modules: [
      {
        id: 'cyber-m3',
        title: 'Stage 3: Networking Fundamentals',
        description:
          'Master IP/MAC addresses, DNS, DHCP, TCP/UDP, ports, troubleshooting commands, and Wireshark basics.',
        topics: [
          {
            id: 'cyber-t3',
            title: 'Computer Networking Basics',
            summary:
              'Understand how computers and devices communicate over networks.',
            subtopics: [
              'What is a computer network?',
              'LAN, WAN, and WLAN.',
              'Network devices.',
              'Routers and switches.',
              'IP addresses.',
              'MAC addresses.',
              'DNS and DHCP.',
              'TCP and UDP.',
              'Ports and protocols.',
              'HTTP, HTTPS, and TCP/IP model basics.',
              'Basic network communication.',
            ],
            prerequisites: ['Windows and Linux Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
          {
            id: 'cyber-t4',
            title: 'Network Troubleshooting Fundamentals',
            summary:
              'Learn how to identify and troubleshoot common network connectivity problems.',
            subtopics: [
              'Network connectivity.',
              'Ping and traceroute.',
              'IP configuration.',
              'DNS troubleshooting.',
              'Basic network commands.',
              'Understanding packet loss and latency.',
              'Common network issues.',
              'Packet analysis fundamentals with Wireshark.',
            ],
            prerequisites: ['Computer Networking Basics'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-4',
    domainId: 'cybersecurity',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Cybersecurity Foundations',
    objective:
      'Understand core cybersecurity principles, common threats, ethical responsibilities, and foundational access controls.',
    modules: [
      {
        id: 'cyber-m4',
        title: 'Stage 4: Cybersecurity Foundations',
        description:
          'Learn the CIA triad, threat categories, authentication, MFA, least privilege, firewalls, and security policies.',
        topics: [
          {
            id: 'cyber-t5',
            title: 'Introduction to Cybersecurity',
            summary:
              'Understand the purpose of cybersecurity and the common threats affecting computer systems.',
            subtopics: [
              'What is cybersecurity?',
              'Why cybersecurity matters.',
              'Confidentiality, Integrity, and Availability (CIA triad).',
              'Threats, vulnerabilities, and risks.',
              'Malware and ransomware.',
              'Phishing and social engineering.',
              'Common cyberattack categories.',
              'Security awareness.',
              'Ethical and legal responsibilities.',
            ],
            prerequisites: ['Network Troubleshooting Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
          {
            id: 'cyber-t6',
            title: 'Security Controls and Access Management',
            summary:
              'Learn the basic security mechanisms used to protect systems and information.',
            subtopics: [
              'Authentication and authorization.',
              'Password security.',
              'Multi-factor authentication.',
              'User and role management.',
              'Least privilege principle.',
              'Access control models and IAM concepts.',
              'Firewalls fundamentals.',
              'Antivirus and endpoint protection.',
              'Backup fundamentals.',
              'Security policies.',
              'Security frameworks overview (NIST CSF and CIS Controls).',
            ],
            prerequisites: ['Introduction to Cybersecurity'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-5',
    domainId: 'cybersecurity',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Network and System Security',
    objective:
      'Learn how to defend networks with segmentation, VPNs, and IDS/IPS and harden Linux servers cleanly.',
    modules: [
      {
        id: 'cyber-m5',
        title: 'Stage 5: Network and System Security',
        description:
          'Configure network protections and apply Linux system hardening, SSH security, patching, and log hygiene.',
        topics: [
          {
            id: 'cyber-t7',
            title: 'Network Security Fundamentals',
            summary:
              'Understand how networks are protected from unauthorized access and common attacks.',
            subtopics: [
              'Network security principles.',
              'Firewall configuration concepts.',
              'Network segmentation.',
              'VPN fundamentals.',
              'IDS and IPS.',
              'Secure network protocols.',
              'Wireless security.',
              'Network access control.',
              'Common network security threats.',
              'Network security monitoring.',
            ],
            prerequisites: ['Security Controls and Access Management'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
          {
            id: 'cyber-t8',
            title: 'Linux Security and System Hardening',
            summary:
              'Learn how to secure Linux systems through configuration, permissions, and monitoring.',
            subtopics: [
              'Linux user and group security.',
              'File permission management.',
              'SSH security.',
              'Service management.',
              'Firewall fundamentals.',
              'System updates and patching.',
              'Log files.',
              'Secure configuration.',
              'System hardening principles.',
            ],
            prerequisites: ['Network Security Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-6',
    domainId: 'cybersecurity',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Web Application Security',
    objective:
      'Understand common web application vulnerabilities and the methods used to prevent them.',
    modules: [
      {
        id: 'cyber-m6',
        title: 'Stage 6: Web Application Security',
        description:
          'Master HTTP/HTTPS security, OWASP Top 10, SQL injection, XSS, CSRF, and secure coding practices.',
        topics: [
          {
            id: 'cyber-t9',
            title: 'Web Application Security Fundamentals',
            summary:
              'Understand common web application vulnerabilities and the methods used to prevent them.',
            subtopics: [
              'HTTP and HTTPS security.',
              'Cookies and sessions.',
              'Authentication security.',
              'Access control vulnerabilities.',
              'OWASP Top 10.',
              'SQL injection concepts and prevention.',
              'Cross-Site Scripting (XSS).',
              'Cross-Site Request Forgery (CSRF).',
              'Secure coding fundamentals.',
              'Input validation and output encoding.',
            ],
            prerequisites: ['Linux Security and System Hardening'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-7',
    domainId: 'cybersecurity',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Ethical Hacking and Vulnerability Assessment',
    objective:
      'Learn the authorized security testing process and understand how vulnerabilities are identified in controlled environments.',
    modules: [
      {
        id: 'cyber-m7',
        title: 'Stage 7: Ethical Hacking and Vulnerability Assessment',
        description:
          'Explore legal authorization, vulnerability assessment, Kali Linux, Nmap, and Burp Suite in legal training labs.',
        topics: [
          {
            id: 'cyber-t10',
            title: 'Ethical Hacking Fundamentals',
            summary:
              'Learn the authorized security testing process and understand how vulnerabilities are identified in controlled environments.',
            subtopics: [
              'What is ethical hacking?',
              'Ethical hacking vs malicious hacking.',
              'Legal authorization and scope.',
              'Vulnerability assessment fundamentals.',
              'Vulnerability scanning and severity prioritization (CVSS).',
              'Penetration testing lifecycle.',
              'Testing strictly on owned systems or authorized training labs.',
              'Kali Linux introduction.',
              'Nmap fundamentals in authorized labs.',
              'Burp Suite introduction in training environments.',
              'Vulnerability identification.',
              'Safe reporting and remediation.',
            ],
            prerequisites: ['Web Application Security Fundamentals'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-8',
    domainId: 'cybersecurity',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Security Monitoring and Logs',
    objective:
      'Learn how security events are recorded, monitored, and investigated.',
    modules: [
      {
        id: 'cyber-m8',
        title: 'Stage 8: Security Monitoring and Logs',
        description:
          'Analyze authentication, system, and network logs, Indicators of Compromise, SIEM concepts, and security alerts.',
        topics: [
          {
            id: 'cyber-t11',
            title: 'Security Monitoring and Log Analysis',
            summary:
              'Learn how security events are recorded, monitored, and investigated.',
            subtopics: [
              'System and application logs.',
              'Authentication logs.',
              'Network logs.',
              'Log collection.',
              'Security event monitoring.',
              'Indicators of Compromise (IoCs).',
              'SIEM fundamentals.',
              'Security alerts.',
              'Basic alert investigation.',
              'False positives and false negatives.',
            ],
            prerequisites: ['Ethical Hacking Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-9',
    domainId: 'cybersecurity',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: Cryptography Fundamentals',
    objective:
      'Understand how cryptography protects data during storage and communication.',
    modules: [
      {
        id: 'cyber-m9',
        title: 'Stage 9: Cryptography Fundamentals',
        description:
          'Learn symmetric and asymmetric encryption, hashing, digital signatures, certificates, PKI, and TLS.',
        topics: [
          {
            id: 'cyber-t12',
            title: 'Cryptography and Data Protection',
            summary:
              'Understand how cryptography protects data during storage and communication.',
            subtopics: [
              'Cryptography fundamentals.',
              'Plaintext and ciphertext.',
              'Symmetric encryption.',
              'Asymmetric encryption.',
              'Hashing.',
              'Digital signatures.',
              'Digital certificates.',
              'Public Key Infrastructure (PKI).',
              'TLS fundamentals.',
              'Secure data storage and transmission.',
            ],
            prerequisites: ['Security Monitoring and Log Analysis'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-10',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 10,
    title: 'Stage 10: Penetration Testing Methodology',
    objective:
      'Understand the structured methodology used to assess the security of systems with explicit permission.',
    modules: [
      {
        id: 'cyber-m10',
        title: 'Stage 10: Penetration Testing Methodology',
        description:
          'Plan authorized engagements, validate vulnerabilities safely in controlled labs, report risks, and retest fixes.',
        topics: [
          {
            id: 'cyber-t13',
            title: 'Authorized Penetration Testing',
            summary:
              'Understand the structured methodology used to assess the security of systems with explicit permission.',
            subtopics: [
              'Defining scope and authorization.',
              'Information gathering concepts.',
              'Vulnerability identification.',
              'Risk assessment.',
              'Authorized testing only on owned systems or training labs.',
              'Evidence collection.',
              'Writing penetration testing reports.',
              'Remediation recommendations.',
              'Retesting and verification.',
            ],
            prerequisites: ['Cryptography and Data Protection'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-11',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 11,
    title: 'Stage 11: Advanced Network and Web Security',
    objective:
      'Understand advanced security architecture and techniques used to protect networks and applications.',
    modules: [
      {
        id: 'cyber-m11',
        title: 'Stage 11: Advanced Network and Web Security',
        description:
          'Design defense architectures with Zero Trust, secure APIs, IAM, segmentation, and security reviews.',
        topics: [
          {
            id: 'cyber-t14',
            title: 'Advanced Network and Application Security',
            summary:
              'Understand advanced security architecture and techniques used to protect networks and applications.',
            subtopics: [
              'Network defense architecture.',
              'Secure network segmentation.',
              'Advanced firewall concepts.',
              'Web application security testing.',
              'Secure API fundamentals.',
              'Identity and access management.',
              'Zero Trust fundamentals.',
              'Endpoint security.',
              'Security architecture review.',
            ],
            prerequisites: ['Authorized Penetration Testing'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-12',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 12,
    title: 'Stage 12: Security Operations Center',
    objective:
      'Learn how security operations teams monitor systems, investigate alerts, and respond to potential threats.',
    modules: [
      {
        id: 'cyber-m12',
        title: 'Stage 12: Security Operations Center',
        description:
          'Understand SOC analyst L1 workflows, SIEM dashboards, alert triage, log correlation, and escalation.',
        topics: [
          {
            id: 'cyber-t15',
            title: 'Security Operations Center (SOC) Fundamentals',
            summary:
              'Learn how security operations teams monitor systems, investigate alerts, and respond to potential threats.',
            subtopics: [
              'What is a SOC?',
              'SOC roles and responsibilities.',
              'SOC L1 analyst responsibilities.',
              'SIEM dashboards.',
              'Alert triage.',
              'Log correlation.',
              'Threat intelligence and MITRE ATT&CK basics.',
              'Incident prioritization.',
              'Escalation procedures.',
              'Security incident documentation.',
            ],
            prerequisites: ['Advanced Network and Application Security'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-13',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 13,
    title: 'Stage 13: Incident Response and Digital Forensics',
    objective:
      'Understand how security teams investigate incidents and preserve digital evidence.',
    modules: [
      {
        id: 'cyber-m13',
        title: 'Stage 13: Incident Response and Digital Forensics',
        description:
          'Execute incident identification, containment, evidence preservation, chain of custody, and post-incident reviews.',
        topics: [
          {
            id: 'cyber-t16',
            title: 'Incident Response and Digital Forensics Fundamentals',
            summary:
              'Understand how security teams investigate incidents and preserve digital evidence.',
            subtopics: [
              'Incident response lifecycle.',
              'Incident identification.',
              'Containment and recovery.',
              'Evidence preservation.',
              'Digital forensics fundamentals.',
              'File and system evidence.',
              'Basic forensic investigation concepts.',
              'Chain of custody.',
              'Incident reporting.',
              'Post-incident review.',
            ],
            prerequisites: ['Security Operations Center (SOC) Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-14',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 14,
    title: 'Stage 14: Cloud and Infrastructure Security',
    objective:
      'Understand the security risks and controls associated with cloud platforms and modern infrastructure.',
    modules: [
      {
        id: 'cyber-m14',
        title: 'Stage 14: Cloud and Infrastructure Security',
        description:
          'Apply the shared responsibility model, cloud IAM, storage/network controls, and misconfiguration fixes.',
        topics: [
          {
            id: 'cyber-t17',
            title: 'Cloud Security Fundamentals',
            summary:
              'Understand the security risks and controls associated with cloud platforms and modern infrastructure.',
            subtopics: [
              'Cloud computing security basics.',
              'Shared responsibility model.',
              'Cloud identity and access management.',
              'Cloud network security.',
              'Storage security.',
              'Secure configuration.',
              'Cloud monitoring and logging.',
              'Infrastructure security.',
              'Common cloud security misconfigurations.',
              'Cloud security best practices.',
            ],
            prerequisites: ['Incident Response and Digital Forensics Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cyber-stage-15',
    domainId: 'cybersecurity',
    level: 'Advanced',
    orderIndex: 15,
    title: 'Stage 15: Security Governance and Professional Practices',
    objective:
      'Learn how organizations manage security risks, maintain policies, and follow compliance requirements.',
    modules: [
      {
        id: 'cyber-m15',
        title: 'Stage 15: Security Governance and Professional Practices',
        description:
          'Understand risk management, security policies, audits, ISO 27001, awareness, and professional ethics.',
        topics: [
          {
            id: 'cyber-t18',
            title: 'Security Governance, Risk and Compliance',
            summary:
              'Learn how organizations manage security risks, maintain policies, and follow compliance requirements.',
            subtopics: [
              'Security governance fundamentals.',
              'Risk identification and assessment.',
              'Risk treatment.',
              'Security policies and procedures.',
              'Security audits.',
              'Compliance fundamentals.',
              'Introduction to ISO 27001.',
              'Security awareness programs.',
              'Vulnerability reporting.',
              'Professional ethics and documentation.',
            ],
            prerequisites: ['Cloud Security Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 8. CLOUD COMPUTING & DEVOPS
  // =========================================================================
  buildSkillStage({
    id: 'cloud-devops-stage-1',
    domainId: 'cloud-devops',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Computer and Operating System Fundamentals',
    objective:
      'Learn how computers and operating systems work before moving into cloud technologies.',
    modules: [
      {
        id: 'cloud-devops-m1',
        title: 'Stage 1: Computer and Operating System Fundamentals',
        description:
          'Understand hardware, CPU, RAM, storage, operating systems, files, processes, and the command line.',
        topics: [
          {
            id: 'cloud-devops-t1',
            title: 'Computer and Operating System Fundamentals',
            summary:
              'Learn how computers and operating systems work before moving into cloud technologies.',
            subtopics: [
              'Computer hardware and software',
              'CPU, RAM and storage',
              'Operating system fundamentals',
              'Files, folders and processes',
              'Windows and Linux overview',
              'Command-line introduction',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 2.5,
            suggestedTimeLabel: '2.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-2',
    domainId: 'cloud-devops',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Networking Fundamentals',
    objective: 'Understand how computers and servers communicate.',
    modules: [
      {
        id: 'cloud-devops-m2',
        title: 'Stage 2: Networking Fundamentals',
        description:
          'Learn network basics, LAN/WAN, IP addresses, DNS, HTTP/HTTPS, ports, protocols, and troubleshooting.',
        topics: [
          {
            id: 'cloud-devops-t2',
            title: 'Networking Fundamentals',
            summary: 'Understand how computers and servers communicate.',
            subtopics: [
              'What is a computer network?',
              'LAN, WAN and the internet',
              'IP addresses',
              'DNS fundamentals',
              'HTTP and HTTPS',
              'Ports and protocols',
              'Basic network troubleshooting',
            ],
            prerequisites: ['Computer and Operating System Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-3',
    domainId: 'cloud-devops',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: Linux Administration',
    objective: 'Learn to work with Linux servers using the command line.',
    modules: [
      {
        id: 'cloud-devops-m3',
        title: 'Stage 3: Linux Administration',
        description:
          'Master Linux distributions, terminal commands, users, permissions, services, packages, SSH, and shell scripting.',
        topics: [
          {
            id: 'cloud-devops-t3',
            title: 'Linux Administration',
            summary: 'Learn to work with Linux servers using the command line.',
            subtopics: [
              'Linux distributions',
              'Linux terminal and shell',
              'File and directory management',
              'Basic Linux commands',
              'Users and groups',
              'File permissions',
              'Processes and services',
              'Package management',
              'SSH fundamentals',
              'Basic shell scripting',
            ],
            prerequisites: ['Networking Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-4',
    domainId: 'cloud-devops',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: Git and GitHub',
    objective: 'Understand version control and collaborative development.',
    modules: [
      {
        id: 'cloud-devops-m4',
        title: 'Stage 4: Git and GitHub',
        description:
          'Learn Git repositories, commits, branching, merging, GitHub pull requests, and resolving basic conflicts.',
        topics: [
          {
            id: 'cloud-devops-t4',
            title: 'Git and GitHub',
            summary: 'Understand version control and collaborative development.',
            subtopics: [
              'Version control fundamentals',
              'Git installation and configuration',
              'Repositories',
              'Commit and status',
              'Branching and merging',
              'GitHub repositories',
              'Push, pull and clone',
              'Pull requests',
              'Resolving basic merge conflicts',
            ],
            prerequisites: ['Linux Administration'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-5',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 5,
    title: 'Stage 5: Cloud Computing Fundamentals',
    objective: 'Understand what cloud computing is and how organizations use it.',
    modules: [
      {
        id: 'cloud-devops-m5',
        title: 'Stage 5: Cloud Computing Fundamentals',
        description:
          'Learn on-premises vs cloud, IaaS/PaaS/SaaS, deployment models, regions, availability zones, and elasticity.',
        topics: [
          {
            id: 'cloud-devops-t5',
            title: 'Cloud Computing Fundamentals',
            summary: 'Understand what cloud computing is and how organizations use it.',
            subtopics: [
              'What is cloud computing?',
              'On-premises vs cloud',
              'IaaS, PaaS and SaaS',
              'Public, private and hybrid cloud',
              'Cloud regions and availability zones',
              'Scalability and elasticity',
              'Cloud service models',
            ],
            prerequisites: ['Git and GitHub'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-6',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 6,
    title: 'Stage 6: Cloud Platform Fundamentals',
    objective: 'Learn the major services offered by cloud providers.',
    modules: [
      {
        id: 'cloud-devops-m6',
        title: 'Stage 6: Cloud Platform Fundamentals',
        description:
          'Explore AWS, Microsoft Azure, Google Cloud, consoles, IAM, resource management, and documentation.',
        topics: [
          {
            id: 'cloud-devops-t6',
            title: 'Cloud Platform Fundamentals',
            summary: 'Learn the major services offered by cloud providers.',
            subtopics: [
              'Introduction to AWS',
              'Introduction to Microsoft Azure',
              'Introduction to Google Cloud',
              'Cloud provider accounts and consoles',
              'IAM users, roles, policies, and least privilege',
              'Cloud CLI usage and basic automation scripting',
              'Cloud resource management',
              'Understanding cloud service documentation',
            ],
            prerequisites: ['Cloud Computing Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-7',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Cloud Compute and Storage',
    objective: 'Learn how to create and manage computing and storage resources.',
    modules: [
      {
        id: 'cloud-devops-m7',
        title: 'Stage 7: Cloud Compute and Storage',
        description:
          'Work with virtual machines, instances, object/block/file storage, buckets, databases, backups, and monitoring.',
        topics: [
          {
            id: 'cloud-devops-t7',
            title: 'Cloud Compute and Storage',
            summary: 'Learn how to create and manage computing and storage resources.',
            subtopics: [
              'Virtual machines',
              'Cloud instances',
              'Object storage',
              'Block and file storage',
              'Storage buckets',
              'Basic database services',
              'Backups and snapshots',
              'Compute and storage monitoring',
            ],
            prerequisites: ['Cloud Platform Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-8',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Cloud Networking and Security',
    objective: 'Understand how cloud resources communicate and how they are protected.',
    modules: [
      {
        id: 'cloud-devops-m8',
        title: 'Stage 8: Cloud Networking and Security',
        description:
          'Configure VPCs, subnets, route tables, gateways, firewalls, load balancers, and IAM permissions.',
        topics: [
          {
            id: 'cloud-devops-t8',
            title: 'Cloud Networking and Security',
            summary: 'Understand how cloud resources communicate and how they are protected.',
            subtopics: [
              'Virtual Private Cloud (VPC)',
              'Subnets',
              'Route tables',
              'Internet gateways',
              'Firewalls and security groups',
              'Load balancers',
              'IAM permissions',
              'Basic cloud security practices',
            ],
            prerequisites: ['Cloud Compute and Storage'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-9',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: Docker and Container Fundamentals',
    objective: 'Learn how applications are packaged and run consistently.',
    modules: [
      {
        id: 'cloud-devops-m9',
        title: 'Stage 9: Docker and Container Fundamentals',
        description:
          'Build and run containers using Dockerfiles, images, volumes, networks, and Docker Compose.',
        topics: [
          {
            id: 'cloud-devops-t9',
            title: 'Docker and Container Fundamentals',
            summary: 'Learn how applications are packaged and run consistently.',
            subtopics: [
              'Virtual machines vs containers',
              'Container fundamentals',
              'Docker architecture',
              'Docker images',
              'Docker containers',
              'Dockerfiles',
              'Docker volumes',
              'Docker networks',
              'Docker Compose',
            ],
            prerequisites: ['Cloud Networking and Security'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-10',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 10,
    title: 'Stage 10: Application Deployment',
    objective: 'Learn how to deploy applications to cloud environments.',
    modules: [
      {
        id: 'cloud-devops-m10',
        title: 'Stage 10: Application Deployment',
        description:
          'Deploy apps onto cloud VMs with web servers, environment variables, DNS, HTTPS/SSL, and troubleshooting.',
        topics: [
          {
            id: 'cloud-devops-t10',
            title: 'Application Deployment',
            summary: 'Learn how to deploy applications to cloud environments.',
            subtopics: [
              'Application deployment fundamentals',
              'Web server basics',
              'Environment variables',
              'Application configuration',
              'Deploying applications on virtual machines',
              'Domain names and DNS configuration',
              'HTTPS and SSL/TLS basics',
              'Deployment troubleshooting',
            ],
            prerequisites: ['Docker and Container Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-11',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 11,
    title: 'Stage 11: CI/CD Fundamentals',
    objective: 'Understand how software delivery can be automated.',
    modules: [
      {
        id: 'cloud-devops-m11',
        title: 'Stage 11: CI/CD Fundamentals',
        description:
          'Build automated CI/CD pipelines, run automated tests, and configure GitHub Actions workflows.',
        topics: [
          {
            id: 'cloud-devops-t11',
            title: 'CI/CD Fundamentals',
            summary: 'Understand how software delivery can be automated.',
            subtopics: [
              'Continuous Integration',
              'Continuous Delivery',
              'Continuous Deployment',
              'Build and deployment pipelines',
              'Automated testing in pipelines',
              'GitHub Actions fundamentals',
              'Pipeline troubleshooting',
              'Deployment rollbacks and release safety',
              'Deployment environments',
            ],
            prerequisites: ['Application Deployment'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-12',
    domainId: 'cloud-devops',
    level: 'Intermediate',
    orderIndex: 12,
    title: 'Stage 12: Infrastructure as Code and Monitoring',
    objective: 'Learn to manage infrastructure through code and monitor application health.',
    modules: [
      {
        id: 'cloud-devops-m12',
        title: 'Stage 12: Infrastructure as Code and Monitoring',
        description:
          'Automate cloud resources with IaC and Terraform, and track logs, metrics, and alerts.',
        topics: [
          {
            id: 'cloud-devops-t12',
            title: 'Infrastructure as Code and Monitoring',
            summary:
              'Learn to manage infrastructure through code and monitor application health.',
            subtopics: [
              'Infrastructure as Code (IaC)',
              'Terraform fundamentals',
              'Configuration management basics',
              'Cloud resource automation',
              'Application logs',
              'Metrics and monitoring',
              'Distributed tracing fundamentals (logs, metrics, traces)',
              'Alerts and notifications',
              'Basic incident investigation',
            ],
            prerequisites: ['CI/CD Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-13',
    domainId: 'cloud-devops',
    level: 'Advanced',
    orderIndex: 13,
    title: 'Stage 13: Kubernetes Fundamentals',
    objective: 'Learn how containerized applications are managed at scale.',
    modules: [
      {
        id: 'cloud-devops-m13',
        title: 'Stage 13: Kubernetes Fundamentals',
        description:
          'Understand clusters, nodes, pods, deployments, services, ConfigMaps, Secrets, namespaces, and debugging.',
        topics: [
          {
            id: 'cloud-devops-t13',
            title: 'Kubernetes Fundamentals',
            summary: 'Learn how containerized applications are managed at scale.',
            subtopics: [
              'Container orchestration',
              'Kubernetes architecture',
              'Cluster and node fundamentals',
              'Pods',
              'Deployments',
              'Services',
              'ConfigMaps and Secrets',
              'Namespaces',
              'Basic Kubernetes troubleshooting',
            ],
            prerequisites: ['Infrastructure as Code and Monitoring'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-14',
    domainId: 'cloud-devops',
    level: 'Advanced',
    orderIndex: 14,
    title: 'Stage 14: Advanced Containerization',
    objective: 'Understand how to build efficient and production-ready container environments.',
    modules: [
      {
        id: 'cloud-devops-m14',
        title: 'Stage 14: Advanced Containerization',
        description:
          'Optimize multi-stage Docker builds, registries, container security, resource limits, and networking.',
        topics: [
          {
            id: 'cloud-devops-t14',
            title: 'Advanced Containerization',
            summary:
              'Understand how to build efficient and production-ready container environments.',
            subtopics: [
              'Multi-stage Docker builds',
              'Container image optimization',
              'Container registries',
              'Container security',
              'Resource limits',
              'Container networking',
              'Docker Compose in larger applications',
            ],
            prerequisites: ['Kubernetes Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-15',
    domainId: 'cloud-devops',
    level: 'Advanced',
    orderIndex: 15,
    title: 'Stage 15: Cloud Architecture and Design',
    objective: 'Learn how reliable cloud applications are designed.',
    modules: [
      {
        id: 'cloud-devops-m15',
        title: 'Stage 15: Cloud Architecture and Design',
        description:
          'Design high-availability, fault-tolerant, auto-scaling, multi-tier, and disaster-recoverable cloud architectures.',
        topics: [
          {
            id: 'cloud-devops-t15',
            title: 'Cloud Architecture and Design',
            summary: 'Learn how reliable cloud applications are designed.',
            subtopics: [
              'Cloud architecture fundamentals',
              'High availability',
              'Fault tolerance',
              'Horizontal and vertical scaling',
              'Load balancing and auto scaling',
              'Microservices fundamentals',
              'Multi-tier architecture',
              'Backup verification, rollback, and disaster recovery design',
            ],
            prerequisites: ['Advanced Containerization'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-16',
    domainId: 'cloud-devops',
    level: 'Advanced',
    orderIndex: 16,
    title: 'Stage 16: Cloud Security and Reliability',
    objective: 'Learn to protect and maintain cloud infrastructure.',
    modules: [
      {
        id: 'cloud-devops-m16',
        title: 'Stage 16: Cloud Security and Reliability',
        description:
          'Apply least-privilege IAM, encryption, secrets management, monitoring, incident response, and compliance.',
        topics: [
          {
            id: 'cloud-devops-t16',
            title: 'Cloud Security and Reliability',
            summary: 'Learn to protect and maintain cloud infrastructure.',
            subtopics: [
              'Advanced IAM concepts',
              'Least privilege access',
              'Encryption at rest and in transit',
              'Secrets management',
              'Network security',
              'Security monitoring',
              'Reliability and availability',
              'Incident response fundamentals',
              'Cloud compliance basics',
            ],
            prerequisites: ['Cloud Architecture and Design'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'cloud-devops-stage-17',
    domainId: 'cloud-devops',
    level: 'Advanced',
    orderIndex: 17,
    title: 'Stage 17: Advanced DevOps Automation and Cloud Optimization',
    objective: 'Learn to automate infrastructure operations and improve production environments.',
    modules: [
      {
        id: 'cloud-devops-m17',
        title: 'Stage 17: Advanced DevOps Automation and Cloud Optimization',
        description:
          'Automate CI/CD, reusable Terraform modules, Kubernetes deployments, observability, cost, and performance.',
        topics: [
          {
            id: 'cloud-devops-t17',
            title: 'Advanced DevOps Automation and Cloud Optimization',
            summary:
              'Learn to automate infrastructure operations and improve production environments.',
            subtopics: [
              'Advanced CI/CD workflows',
              'Terraform modules and reusable infrastructure',
              'Configuration automation',
              'Kubernetes deployment automation',
              'Production monitoring and alerting',
              'Log analysis and troubleshooting',
              'Observability and basic request tracing',
              'Cloud billing, cost monitoring, and optimization',
              'Resource optimization',
              'Performance optimization',
              'Infrastructure maintenance',
            ],
            prerequisites: ['Cloud Security and Reliability'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  // =========================================================================
  // 9. NETWORKING & IT INFRASTRUCTURE
  // =========================================================================
  buildSkillStage({
    id: 'net-infra-stage-1',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 1,
    title: 'Stage 1: Computer Hardware and Operating System Fundamentals',
    objective: 'Understand computer components and operating systems.',
    modules: [
      {
        id: 'net-infra-m1',
        title: 'Stage 1: Computer Hardware and Operating System Fundamentals',
        description:
          'Learn computer hardware, CPU, RAM, storage, motherboards, OS fundamentals, Windows, Linux, and basic troubleshooting.',
        topics: [
          {
            id: 'net-infra-t1',
            title: 'Computer Hardware and Operating System Fundamentals',
            summary: 'Understand computer components and operating systems.',
            subtopics: [
              'Computer hardware components',
              'CPU, RAM and storage',
              'Motherboard and peripherals',
              'Operating system fundamentals',
              'Windows basics',
              'Linux introduction',
              'Files and processes',
              'Basic troubleshooting',
            ],
            prerequisites: ['None — starts from zero prior knowledge'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-2',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 2,
    title: 'Stage 2: Networking Fundamentals',
    objective: 'Understand how devices communicate.',
    modules: [
      {
        id: 'net-infra-m2',
        title: 'Stage 2: Networking Fundamentals',
        description:
          'Learn LAN/WAN/MAN types, topologies, routers, switches, modems, access points, and wired vs wireless links.',
        topics: [
          {
            id: 'net-infra-t2',
            title: 'Networking Fundamentals',
            summary: 'Understand how devices communicate.',
            subtopics: [
              'What is computer networking?',
              'Network types: LAN, WAN and MAN',
              'Network topologies',
              'Network devices',
              'Routers and switches',
              'Modems and access points',
              'Wired and wireless networks',
              'Basic network communication',
            ],
            prerequisites: ['Computer Hardware and Operating System Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-3',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 3,
    title: 'Stage 3: OSI and TCP/IP Models',
    objective: 'Understand the structure of network communication.',
    modules: [
      {
        id: 'net-infra-m3',
        title: 'Stage 3: OSI and TCP/IP Models',
        description:
          'Master the 7-layer OSI model, TCP/IP model, encapsulation, decapsulation, data transmission, and protocol mapping.',
        topics: [
          {
            id: 'net-infra-t3',
            title: 'OSI and TCP/IP Models',
            summary: 'Understand the structure of network communication.',
            subtopics: [
              'OSI seven-layer model',
              'Functions of each OSI layer',
              'TCP/IP model',
              'OSI vs TCP/IP',
              'Encapsulation and decapsulation',
              'Data transmission',
              'Basic protocol mapping',
            ],
            prerequisites: ['Networking Fundamentals'],
            estimatedHours: 3,
            suggestedTimeLabel: '3 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-4',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 4,
    title: 'Stage 4: IP Addressing Fundamentals',
    objective: 'Learn how devices are identified on a network.',
    modules: [
      {
        id: 'net-infra-m4',
        title: 'Stage 4: IP Addressing Fundamentals',
        description:
          'Understand IPv4, IPv6, public vs private IPs, static vs dynamic addressing, subnet masks, gateways, and MACs.',
        topics: [
          {
            id: 'net-infra-t4',
            title: 'IP Addressing Fundamentals',
            summary: 'Learn how devices are identified on a network.',
            subtopics: [
              'IPv4 addressing',
              'IPv6 introduction',
              'Public and private IP addresses',
              'Static and dynamic IP addresses',
              'Subnet masks',
              'Default gateways',
              'MAC addresses',
              'Basic subnetting introduction',
            ],
            prerequisites: ['OSI and TCP/IP Models'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-5',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 5,
    title: 'Stage 5: Network Protocols and Services',
    objective: 'Understand commonly used networking protocols.',
    modules: [
      {
        id: 'net-infra-m5',
        title: 'Stage 5: Network Protocols and Services',
        description:
          'Learn TCP, UDP, HTTP/HTTPS, DNS, DHCP, FTP/SFTP, SSH, email protocols, ICMP, and common network ports.',
        topics: [
          {
            id: 'net-infra-t5',
            title: 'Network Protocols and Services',
            summary: 'Understand commonly used networking protocols.',
            subtopics: [
              'TCP and UDP',
              'HTTP and HTTPS',
              'DNS',
              'DHCP',
              'NAT (Network Address Translation) and PAT',
              'FTP and SFTP',
              'SSH',
              'SMTP and email protocols',
              'ICMP',
              'Common network ports',
            ],
            prerequisites: ['IP Addressing Fundamentals'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-6',
    domainId: 'networking-infrastructure',
    level: 'Beginner',
    orderIndex: 6,
    title: 'Stage 6: Network Troubleshooting Fundamentals',
    objective: 'Learn how to identify and solve common connectivity problems.',
    modules: [
      {
        id: 'net-infra-m6',
        title: 'Stage 6: Network Troubleshooting Fundamentals',
        description:
          'Use ping, traceroute, IP configuration commands, DNS checks, and hardware checks to fix connectivity issues.',
        topics: [
          {
            id: 'net-infra-t6',
            title: 'Network Troubleshooting Fundamentals',
            summary: 'Learn how to identify and solve common connectivity problems.',
            subtopics: [
              'Network troubleshooting process',
              'Ping',
              'Traceroute',
              'IP configuration commands',
              'DNS troubleshooting',
              'Connectivity issues',
              'Ethernet cabling, interfaces, and hardware checks',
              'Common network errors',
            ],
            prerequisites: ['Network Protocols and Services'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-7',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 7,
    title: 'Stage 7: Switching Fundamentals',
    objective: 'Understand how devices communicate within local networks.',
    modules: [
      {
        id: 'net-infra-m7',
        title: 'Stage 7: Switching Fundamentals',
        description:
          'Learn Ethernet switching, MAC address tables, VLANs, access and trunk ports, Spanning Tree, and switch configuration.',
        topics: [
          {
            id: 'net-infra-t7',
            title: 'Switching Fundamentals',
            summary: 'Understand how devices communicate within local networks.',
            subtopics: [
              'Ethernet fundamentals',
              'Switch operation',
              'MAC address tables',
              'Managed and unmanaged switches',
              'VLAN fundamentals',
              'Access and trunk ports',
              'Spanning Tree Protocol basics',
              'Switch configuration concepts',
              'Network simulation and lab configuration practice (Packet Tracer / GNS3)',
            ],
            prerequisites: ['Network Troubleshooting Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-8',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 8,
    title: 'Stage 8: Routing Fundamentals',
    objective: 'Learn how data moves between different networks.',
    modules: [
      {
        id: 'net-infra-m8',
        title: 'Stage 8: Routing Fundamentals',
        description:
          'Understand routing tables, static and dynamic routing, default routes, inter-VLAN routing, and troubleshooting.',
        topics: [
          {
            id: 'net-infra-t8',
            title: 'Routing Fundamentals',
            summary: 'Learn how data moves between different networks.',
            subtopics: [
              'Routing fundamentals',
              'Routing tables',
              'Static routing',
              'Dynamic routing introduction',
              'Default routes',
              'Inter-VLAN routing',
              'Router configuration basics',
              'Routing troubleshooting',
            ],
            prerequisites: ['Switching Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-9',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 9,
    title: 'Stage 9: Subnetting and Network Design',
    objective: 'Learn to divide networks and plan IP addressing.',
    modules: [
      {
        id: 'net-infra-m9',
        title: 'Stage 9: Subnetting and Network Design',
        description:
          'Calculate binary masks, CIDR notation, network and broadcast addresses, host ranges, and VLSM subnet plans.',
        topics: [
          {
            id: 'net-infra-t9',
            title: 'Subnetting and Network Design',
            summary: 'Learn to divide networks and plan IP addressing.',
            subtopics: [
              'Binary number basics for networking',
              'Subnet masks',
              'CIDR notation',
              'Network and broadcast addresses',
              'Host ranges',
              'Subnet calculations',
              'VLSM fundamentals',
              'Basic network design',
            ],
            prerequisites: ['Routing Fundamentals'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-10',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 10,
    title: 'Stage 10: Wireless and Enterprise Networking',
    objective: 'Understand wireless networks and business network environments.',
    modules: [
      {
        id: 'net-infra-m10',
        title: 'Stage 10: Wireless and Enterprise Networking',
        description:
          'Configure Wi-Fi standards, access points, SSIDs, wireless encryption, enterprise LANs, and guest networks.',
        topics: [
          {
            id: 'net-infra-t10',
            title: 'Wireless and Enterprise Networking',
            summary: 'Understand wireless networks and business network environments.',
            subtopics: [
              'Wi-Fi fundamentals',
              'Wireless standards',
              'Access point configuration',
              'SSID and authentication',
              'Wireless encryption',
              'Enterprise LAN fundamentals',
              'Guest networks',
              'Basic wireless troubleshooting',
            ],
            prerequisites: ['Subnetting and Network Design'],
            estimatedHours: 3.5,
            suggestedTimeLabel: '3.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-11',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 11,
    title: 'Stage 11: Server Administration',
    objective: 'Learn to manage systems that provide network services.',
    modules: [
      {
        id: 'net-infra-m11',
        title: 'Stage 11: Server Administration',
        description:
          'Administer Windows and Linux servers, users, groups, permissions, remote access, monitoring, and troubleshooting.',
        topics: [
          {
            id: 'net-infra-t11',
            title: 'Server Administration',
            summary: 'Learn to manage systems that provide network services.',
            subtopics: [
              'Server fundamentals',
              'Windows Server introduction',
              'Linux server introduction',
              'User and group management',
              'File and folder permissions',
              'Remote administration',
              'Server monitoring',
              'Basic server troubleshooting',
            ],
            prerequisites: ['Wireless and Enterprise Networking'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-12',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 12,
    title: 'Stage 12: Network Services and Infrastructure Administration',
    objective: 'Understand common services used in organizational networks.',
    modules: [
      {
        id: 'net-infra-m12',
        title: 'Stage 12: Network Services and Infrastructure Administration',
        description:
          'Manage DNS, DHCP, Active Directory, domains, file services, virtualization, backups, and documentation.',
        topics: [
          {
            id: 'net-infra-t12',
            title: 'Network Services and Infrastructure Administration',
            summary: 'Understand common services used in organizational networks.',
            subtopics: [
              'DNS server administration',
              'DHCP server administration',
              'DHCP relay agents and multi-subnet addressing',
              'Active Directory fundamentals',
              'Domain and user management',
              'File and print services',
              'Virtualization fundamentals',
              'Backup fundamentals',
              'Infrastructure documentation',
            ],
            prerequisites: ['Server Administration'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-13',
    domainId: 'networking-infrastructure',
    level: 'Intermediate',
    orderIndex: 13,
    title: 'Stage 13: Network Security Fundamentals',
    objective: 'Learn how to protect network infrastructure.',
    modules: [
      {
        id: 'net-infra-m13',
        title: 'Stage 13: Network Security Fundamentals',
        description:
          'Implement firewalls, ACLs, VPNs, segmentation, authentication, secure protocols, and security monitoring.',
        topics: [
          {
            id: 'net-infra-t13',
            title: 'Network Security Fundamentals',
            summary: 'Learn how to protect network infrastructure.',
            subtopics: [
              'Network security fundamentals',
              'Firewalls',
              'ACLs and basic network traffic control',
              'VPN fundamentals',
              'Network segmentation',
              'AAA concepts and RADIUS / TACACS+ fundamentals',
              'Secure network protocols',
              'Basic network security monitoring',
            ],
            prerequisites: ['Network Services and Infrastructure Administration'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-14',
    domainId: 'networking-infrastructure',
    level: 'Advanced',
    orderIndex: 14,
    title: 'Stage 14: Network Monitoring and Management',
    objective: 'Learn to monitor network health and investigate issues.',
    modules: [
      {
        id: 'net-infra-m14',
        title: 'Stage 14: Network Monitoring and Management',
        description:
          'Track SNMP, Syslog, bandwidth, performance metrics, alerts, log analysis, and network incident response.',
        topics: [
          {
            id: 'net-infra-t14',
            title: 'Network Monitoring and Management',
            summary: 'Learn to monitor network health and investigate issues.',
            subtopics: [
              'Network monitoring fundamentals',
              'SNMP',
              'Syslog',
              'Network performance metrics',
              'Bandwidth monitoring',
              'Network monitoring tools',
              'Log analysis',
              'Alert management',
              'Troubleshooting network incidents',
            ],
            prerequisites: ['Network Security Fundamentals'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-15',
    domainId: 'networking-infrastructure',
    level: 'Advanced',
    orderIndex: 15,
    title: 'Stage 15: Advanced Routing and Switching',
    objective: 'Understand more complex enterprise networking concepts.',
    modules: [
      {
        id: 'net-infra-m15',
        title: 'Stage 15: Advanced Routing and Switching',
        description:
          'Work with advanced VLANs, OSPF, BGP basics, redundancy, failover, link aggregation, and high availability.',
        topics: [
          {
            id: 'net-infra-t15',
            title: 'Advanced Routing and Switching',
            summary: 'Understand more complex enterprise networking concepts.',
            subtopics: [
              'Advanced VLAN concepts',
              'Inter-VLAN routing',
              'OSPF fundamentals',
              'BGP introduction',
              'Redundancy and failover',
              'Link aggregation',
              'High availability',
              'Quality of Service (QoS) traffic prioritization basics',
              'Advanced routing troubleshooting',
            ],
            prerequisites: ['Network Monitoring and Management'],
            estimatedHours: 5,
            suggestedTimeLabel: '5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-16',
    domainId: 'networking-infrastructure',
    level: 'Advanced',
    orderIndex: 16,
    title: 'Stage 16: Enterprise Network Design',
    objective: 'Learn to design reliable networks for organizations.',
    modules: [
      {
        id: 'net-infra-m16',
        title: 'Stage 16: Enterprise Network Design',
        description:
          'Design core/distribution/access architectures, segmentation, IP planning, redundancy, capacity, and diagrams.',
        topics: [
          {
            id: 'net-infra-t16',
            title: 'Enterprise Network Design',
            summary: 'Learn to design reliable networks for organizations.',
            subtopics: [
              'Enterprise network architecture',
              'Core, distribution and access layers',
              'Network segmentation design',
              'IP address planning',
              'Redundancy planning',
              'Wireless network design',
              'Network capacity planning',
              'Documentation and diagrams',
            ],
            prerequisites: ['Advanced Routing and Switching'],
            estimatedHours: 4.5,
            suggestedTimeLabel: '4.5 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-17',
    domainId: 'networking-infrastructure',
    level: 'Advanced',
    orderIndex: 17,
    title: 'Stage 17: Network Automation',
    objective: 'Understand how network administration tasks can be automated.',
    modules: [
      {
        id: 'net-infra-m17',
        title: 'Stage 17: Network Automation',
        description:
          'Use Python basics, APIs, automated configuration backups, scripts, and validation for network management.',
        topics: [
          {
            id: 'net-infra-t17',
            title: 'Network Automation',
            summary: 'Understand how network administration tasks can be automated.',
            subtopics: [
              'Network automation fundamentals',
              'Python basics for networking',
              'Network device configuration automation',
              'APIs for network management',
              'Configuration backups',
              'Automation scripts',
              'Network configuration validation',
            ],
            prerequisites: ['Enterprise Network Design'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),

  buildSkillStage({
    id: 'net-infra-stage-18',
    domainId: 'networking-infrastructure',
    level: 'Advanced',
    orderIndex: 18,
    title: 'Stage 18: Infrastructure Maintenance and Disaster Recovery',
    objective: 'Learn to maintain and recover enterprise infrastructure.',
    modules: [
      {
        id: 'net-infra-m18',
        title: 'Stage 18: Infrastructure Maintenance and Disaster Recovery',
        description:
          'Manage upgrades, patching, backups, disaster recovery, business continuity, incident logs, and preventive checks.',
        topics: [
          {
            id: 'net-infra-t18',
            title: 'Infrastructure Maintenance and Disaster Recovery',
            summary: 'Learn to maintain and recover enterprise infrastructure.',
            subtopics: [
              'Infrastructure maintenance',
              'Hardware and software upgrades',
              'Patch management',
              'Backup and recovery',
              'Disaster recovery fundamentals',
              'Business continuity',
              'Incident documentation',
              'Infrastructure troubleshooting',
              'Preventive maintenance',
            ],
            prerequisites: ['Network Automation'],
            estimatedHours: 4,
            suggestedTimeLabel: '4 hours',
          },
        ],
      },
    ],
  }),
];
