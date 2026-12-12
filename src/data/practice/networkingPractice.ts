import { TopicPracticeExercise } from './types';

export const NETWORKING_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Computer Hardware and Operating System Fundamentals
  {
    id: 'net-infra-t1-p1',
    orderInTopic: 1,
    title: 'Inspect Network Interfaces & Hardware Diagnostics Across Windows/Linux',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-1',
    topicId: 'net-infra-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Relate NIC hardware, drivers, CPU/RAM health, and OS network utilities to workstation support.',
    problemStatement:
      'A desktop workstation fails to connect to the office network after a BIOS/driver update. You confirm the Ethernet wall jack works with another laptop. List the hardware/OS checks you run—including checking link lights, NIC driver status, and OS network status commands on Windows and Linux.',
    instructions: [
      'Check physical Ethernet cable / NIC link LED lights and OS Device Manager / NIC status.',
      'Mention OS commands (`ipconfig` on Windows, `ip link` / `ip addr` on Linux) to verify interface state.',
    ],
    inputLabel: 'Workstation NIC troubleshooting steps',
    inputPlaceholder: '1. Check NIC link LEDs and cable seating... 2. Verify driver... 3. Run ipconfig / ip addr...',
    expectedOutputOrCriteria: 'Checks NIC LEDs/cable, driver status, and Windows/Linux IP interface commands.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Checks physical NIC LED / cable / driver', regexSource: 'led|link light|driver|nic', flags: 'i' },
        { label: 'Uses Windows ipconfig and Linux ip addr/ifconfig', regexSource: 'ipconfig.*(ip addr|ip link|ifconfig)|(ip addr|ip link|ifconfig).*ipconfig', flags: 'is' },
      ],
    },
    hints: [
      'Start at Physical/Driver checks before blaming upper-layer switches or routers.',
    ],
    solution:
      '1. Inspect the NIC link LEDs and reseat/test the patch cable.\n2. Check OS driver status (Device Manager in Windows or `lspci`/`dmesg` in Linux) to confirm the NIC did not get disabled by the update.\n3. Run `ipconfig /all` (Windows) or `ip addr` / `ip link` (Linux) to check whether the interface is UP and assigned an IP address.',
    solutionExplanation: 'Checking physical link lights and OS interface status prevents replacing healthy switches unnecessarily.',
  },
  {
    id: 'net-infra-t1-p2',
    orderInTopic: 2,
    title: 'Identify Core Motherboard & Server Hardware Roles',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-1',
    topicId: 'net-infra-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Match hardware components (NIC, RAM, PSU, Storage) to their infrastructure role.',
    problemStatement:
      'Which physical expansion card/interface on a server motherboard provides the RJ-45 Ethernet or SFP+ fiber port connecting the host to a switch: `NIC`, `GPU`, `BIOS`, or `CMOS`?',
    instructions: [
      'Reply ONLY with the exact acronym (`NIC`).',
    ],
    inputLabel: 'Hardware component acronym',
    inputPlaceholder: 'NIC',
    expectedOutputOrCriteria: 'Identifies Network Interface Card (NIC).',
    validation: {
      kind: 'exact_output',
      expectedValues: ['NIC', 'Network Interface Card'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Stands for Network Interface Card.',
    ],
    solution: 'NIC',
    solutionExplanation: 'The **NIC** (Network Interface Card) carries the burned-in MAC address and physical transceiver linking a device to a network.',
  },

  // Stage 2: Networking Fundamentals
  {
    id: 'net-infra-t2-p1',
    orderInTopic: 1,
    title: 'Distinguish LAN vs. WAN and Select Switch vs. Router Roles',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-2',
    topicId: 'net-infra-t2',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Differentiate LAN/WAN scope and explain what switches, routers, and access points each do.',
    problemStatement:
      'A company connects 40 office PCs on Floor 2 and links that office across cities to a headquarters branch over a fiber ISP circuit. Which device connects the 40 local PCs inside the office LAN, which device connects the office LAN to the cross-city WAN, and which device provides Wi-Fi?',
    instructions: [
      'Assign **Switch** to connecting local PCs inside the office LAN.',
      'Assign **Router** to forwarding packets between the office LAN and the remote WAN.',
      'Assign **Wireless Access Point (AP)** to providing Wi-Fi.',
    ],
    inputLabel: 'Network device & LAN/WAN roles',
    inputPlaceholder: 'Switch connects the LAN... Router connects LAN to WAN... Access Point provides Wi-Fi...',
    expectedOutputOrCriteria: 'Maps Switch to LAN, Router to WAN/inter-network routing, and Access Point to wireless.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps Switch to local LAN PCs', regexSource: 'switch.*lan|lan.*switch', flags: 'is' },
        { label: 'Maps Router to WAN / inter-network', regexSource: 'router.*wan|wan.*router', flags: 'is' },
        { label: 'Maps Access Point to Wi-Fi', regexSource: 'access point|ap', flags: 'i' },
      ],
    },
    hints: [
      'Switches forward frames locally; routers connect distinct IP networks across LAN/WAN boundaries.',
    ],
    solution:
      'A **Switch** connects the 40 local PCs inside the office **LAN**. A **Router** connects that office LAN across the ISP fiber circuit (**WAN**) to headquarters. A **Wireless Access Point (AP)** bridges wireless Wi-Fi clients onto the wired LAN.',
    solutionExplanation: 'Knowing exact boundaries between switches, routers, and APs clarifies every physical network diagram.',
  },
  {
    id: 'net-infra-t2-p2',
    orderInTopic: 2,
    title: 'Identify Resilient Star vs. Mesh Topologies',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-2',
    topicId: 'net-infra-t2',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Compare Star, Bus, Ring, and Mesh topology single-point-of-failure characteristics.',
    problemStatement:
      'In which physical topology does every node connect directly to multiple neighbors (or every other node) so that cutting one link still leaves alternate paths active: `Bus`, `Ring`, `Star`, or `Mesh`?',
    instructions: [
      'Reply ONLY with the single topology name (`Mesh`).',
    ],
    inputLabel: 'Fault-tolerant topology name',
    inputPlaceholder: 'Mesh',
    expectedOutputOrCriteria: 'Identifies Mesh topology.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['Mesh', 'Full Mesh', 'Partial Mesh'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Core enterprise backbones use redundant links resembling a web or net.',
    ],
    solution: 'Mesh',
    solutionExplanation: '**Mesh** topologies provide redundant point-to-point links so single cable or switch failures fail over automatically.',
  },

  // Stage 3: OSI and TCP/IP Models
  {
    id: 'net-infra-t3-p1',
    orderInTopic: 1,
    title: 'Map Protocols and Devices to OSI Layers 1–7',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-3',
    topicId: 'net-infra-t3',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 6,
    learningObjective: 'Map Layer 2 Switches, Layer 3 Routers/IP, Layer 4 TCP/UDP, and Layer 7 HTTP accurately.',
    problemStatement:
      'Give the OSI Layer numbers (1–7) for each item in order, separated by commas: `Ethernet Switch (MAC), IP Router, TCP/UDP, HTTP/DNS` (for example: `2, 3, 4, 7`).',
    instructions: [
      'Reply ONLY with the four OSI layer numbers separated by commas.',
    ],
    inputLabel: 'OSI Layer numbers',
    inputPlaceholder: 'e.g., 2, 3, 4, 7',
    expectedOutputOrCriteria: 'Exact OSI layers 2, 3, 4, 7.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['2, 3, 4, 7', '2,3,4,7', '2 3 4 7'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Data Link = 2 (MAC/Switch), Network = 3 (IP/Router), Transport = 4 (TCP/UDP), Application = 7 (HTTP/DNS).',
    ],
    solution: '2, 3, 4, 7',
    solutionExplanation: 'Mapping hardware and protocols to Layers 2 (Data Link), 3 (Network), 4 (Transport), and 7 (Application) structures troubleshooting.',
  },
  {
    id: 'net-infra-t3-p2',
    orderInTopic: 2,
    title: 'Trace Encapsulation PDUs from Application to Wire',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-3',
    topicId: 'net-infra-t3',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Describe encapsulation and decapsulation using exact Protocol Data Units (Segments, Packets, Frames, Bits).',
    problemStatement:
      'Trace how an HTTP response is **encapsulated** down the TCP/IP / OSI stack on a sender and **decapsulated** on the receiver, naming the PDU at Transport (L4), Network (L3), Data Link (L2), and Physical (L1).',
    instructions: [
      'Name Segment (L4 TCP header + ports), Packet (L3 IP header + src/dst IP), Frame (L2 Ethernet header + MAC + FCS trailer), and Bits (L1).',
      'Explain briefly how the receiver strips headers in reverse order (decapsulation).',
    ],
    inputLabel: 'Encapsulation & PDU sequence',
    inputPlaceholder: 'L7 Data -> L4 Segment -> L3 Packet -> L2 Frame -> L1 Bits...',
    expectedOutputOrCriteria: 'Traces Segment -> Packet -> Frame -> Bits and reverse decapsulation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Lists Segment, Packet, Frame, and Bits in order', regexSource: 'segment.*packet.*frame.*bit', flags: 'is' },
        { label: 'Mentions headers / decapsulation at receiver', regexSource: 'header|strip|decapsulat', flags: 'i' },
      ],
    },
    hints: [
      'Mnemonic from top to bottom: Data -> Segments -> Packets -> Frames -> Bits.',
    ],
    solution:
      'On the sender, application data is wrapped at Layer 4 with TCP ports into a **Segment**, wrapped at Layer 3 with source/destination IP addresses into a **Packet**, wrapped at Layer 2 with MAC addresses and FCS into a **Frame**, and transmitted at Layer 1 as **Bits**. The receiver performs **decapsulation** in reverse, verifying and stripping each header from Layer 1 up to Layer 7.',
    solutionExplanation: 'Understanding encapsulation clarifies why routers rewrite Layer 2 MAC headers at every hop while preserving Layer 3 IP headers.',
  },

  // Stage 4: IP Addressing Fundamentals
  {
    id: 'net-infra-t4-p1',
    orderInTopic: 1,
    title: 'Diagnose a Misconfigured Subnet Mask & Default Gateway',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-4',
    topicId: 'net-infra-t4',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Troubleshoot host connectivity failures caused by wrong default gateway or subnet mask settings.',
    problemStatement:
      'An office subnet is `192.168.10.0/24` (`255.255.255.0`) with router gateway `192.168.10.1`. PC-A is statically configured as IP `192.168.10.45`, mask `255.255.255.0`, and gateway `192.168.20.1`. PC-A can ping `192.168.10.50` on the same floor, but cannot reach `8.8.8.8` or websites. Explain why and fix the setting.',
    instructions: [
      'Explain that local LAN traffic stays inside `192.168.10.0/24` without needing a router, whereas internet traffic needs a reachable Default Gateway inside the same subnet.',
      'Change Default Gateway from `192.168.20.1` to `192.168.10.1`.',
    ],
    inputLabel: 'Gateway misconfiguration fix',
    inputPlaceholder: 'Same-subnet pings bypass the gateway... Default Gateway 192.168.20.1 is unreachable; change to 192.168.10.1...',
    expectedOutputOrCriteria: 'Explains local vs off-subnet routing and corrects gateway to 192.168.10.1.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains local subnet vs external gateway routing', regexSource: 'same subnet|local|gateway|off-subnet|router', flags: 'i' },
        { label: 'Changes Default Gateway to 192.168.10.1', regexSource: '192\\.168\\.10\\.1', flags: '' },
      ],
    },
    hints: [
      'Can PC-A reach a gateway (`192.168.20.1`) that sits on a completely different subnet?',
    ],
    solution:
      'PC-A can ping `192.168.10.50` directly at Layer 2 because both share the `192.168.10.0/24` subnet. Reaching `8.8.8.8` requires sending packets to the Default Gateway, which fails because `192.168.20.1` is outside PC-A\'s local subnet. Fix PC-A\'s Default Gateway to `192.168.10.1`.',
    solutionExplanation: 'A host\'s Default Gateway must always live inside its own local IP subnet.',
  },
  {
    id: 'net-infra-t4-p2',
    orderInTopic: 2,
    title: 'Identify RFC 1918 Private IPv4 Addresses',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-4',
    topicId: 'net-infra-t4',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Distinguish RFC 1918 private IPv4 ranges from public internet IPv4 addresses.',
    problemStatement:
      'Look at these four IPv4 addresses: (A) `172.20.14.8`, (B) `8.8.4.4`, (C) `10.120.0.5`, (D) `172.35.1.10`. Which two letters are **RFC 1918 private IPv4 addresses**?',
    instructions: [
      'Reply ONLY with the two letters separated by a comma (e.g. A, C).',
      'Watch `172.16.0.0 – 172.31.255.255` bounds carefully!',
    ],
    inputLabel: 'Private IPv4 letters',
    inputPlaceholder: 'e.g., A, C',
    expectedOutputOrCriteria: 'Identifies 172.20.14.8 (172.16-31) and 10.120.0.5 (10.x).',
    validation: {
      kind: 'exact_output',
      expectedValues: ['A, C', 'A,C', 'A C', 'C, A', 'C,A'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Remember `172.16.0.0/12` stops at `172.31.255.255`—so `172.35.x.x` is public!',
    ],
    solution: 'A, C',
    solutionExplanation: '`172.20.14.8` sits inside `172.16.0.0–172.31.255.255`, and `10.120.0.5` sits inside `10.0.0.0/8`. Both `8.8.4.4` and `172.35.1.10` are public.',
  },

  // Stage 5: Network Protocols and Services
  {
    id: 'net-infra-t5-p1',
    orderInTopic: 1,
    title: 'Trace the DHCP DORA Lease Process & NAT Translation',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-5',
    topicId: 'net-infra-t5',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain the four DHCP DORA packets and how NAT/PAT lets private LAN hosts share one public IP.',
    problemStatement:
      'When a laptop plugs into an office Ethernet switch, how does **DHCP** automatically assign its IP (`DORA` steps), and how does **NAT/PAT** on the edge router let 50 private `192.168.1.x` laptops browse the internet through a single public IP?',
    instructions: [
      'Name all 4 DHCP steps: **Discover**, **Offer**, **Request**, **Acknowledge (ACK)**.',
      'Explain that PAT (Port Address Translation / NAT overload) maps internal private IP:port pairs to distinct source ports on the router\'s single public IP.',
    ],
    inputLabel: 'DHCP DORA & PAT explanation',
    inputPlaceholder: 'DHCP uses Discover, Offer, Request, Acknowledge... PAT maps private IP:port pairs...',
    expectedOutputOrCriteria: 'Names Discover, Offer, Request, Acknowledge and explains PAT source-port translation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Names DHCP DORA steps', regexSource: 'discover.*offer.*request.*acknowledg', flags: 'is' },
        { label: 'Explains NAT/PAT source port mapping', regexSource: '(pat|nat|port).*public|public.*(pat|port)', flags: 'is' },
      ],
    },
    hints: [
      'DORA = Discover (client broadcast) -> Offer -> Request -> Acknowledge.',
    ],
    solution:
      'The client broadcasts **DHCP Discover**, servers reply with **Offer**, the client sends **Request**, and the server confirms with **Acknowledge (ACK)** containing IP, subnet mask, gateway, and DNS. When private `192.168.1.x` hosts browse external sites, the router\'s **PAT (NAT overload)** rewrites each connection\'s source IP to the single public WAN IP using unique source TCP/UDP port numbers so return replies map back to the right laptop.',
    solutionExplanation: 'DHCP and PAT automate IP management and conserve public IPv4 addresses on nearly every network.',
  },
  {
    id: 'net-infra-t5-p2',
    orderInTopic: 2,
    title: 'Replace Insecure Telnet/FTP with Encrypted SSH/SFTP',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-5',
    topicId: 'net-infra-t5',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Map secure protocol replacements (`SSH`, `HTTPS`) and their TCP ports (`22`, `443`).',
    problemStatement:
      'To replace cleartext `Telnet (23)` and `HTTP (80)` with encrypted equivalents, state the two secure protocol names and their default TCP ports formatted as `PROTOCOL (PORT), PROTOCOL (PORT)` (e.g. `SSH (22), HTTPS (443)`).',
    instructions: [
      'Reply ONLY with `SSH (22), HTTPS (443)`.',
    ],
    inputLabel: 'Secure protocol replacements',
    inputPlaceholder: 'SSH (22), HTTPS (443)',
    expectedOutputOrCriteria: 'Exact secure protocol and port mapping.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['SSH (22), HTTPS (443)', 'SSH (22),HTTPS (443)', 'SSH 22, HTTPS 443'],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'SSH replaces Telnet on port 22; HTTPS replaces HTTP on port 443.',
    ],
    solution: 'SSH (22), HTTPS (443)',
    solutionExplanation: 'Always use **SSH (22)** instead of Telnet and **HTTPS (443)** instead of HTTP so passwords and configs stay encrypted.',
  },

  // Stage 6: Network Troubleshooting Fundamentals
  {
    id: 'net-infra-t6-p1',
    orderInTopic: 1,
    title: 'Walk the Bottom-Up Connectivity Troubleshooting Ladder',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-6',
    topicId: 'net-infra-t6',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Apply systematic bottom-up troubleshooting using loopback, gateway, remote IP, and DNS pings.',
    problemStatement:
      'A user says "the internet doesn\'t work." Outline a fast 4-step diagnostic test sequence from the local host outward (`127.0.0.1` -> Default Gateway -> External IP `8.8.8.8` -> Hostname `example.com` + `traceroute`) and explain what each test proves if it fails.',
    instructions: [
      'Include loopback (`127.0.0.1`), local Default Gateway ping, public IP ping (`8.8.8.8`), and DNS/hostname lookup (`nslookup`/`ping example.com`) or `traceroute`.',
    ],
    inputLabel: 'Structured troubleshooting sequence',
    inputPlaceholder: '1. Check cable & ping 127.0.0.1... 2. Ping gateway... 3. Ping 8.8.8.8... 4. nslookup/traceroute...',
    expectedOutputOrCriteria: 'Follows systematic loopback -> gateway -> public IP -> DNS/traceroute diagnostic sequence.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Tests loopback or local interface first', regexSource: '127\\.0\\.0\\.1|loopback|cable|interface', flags: 'i' },
        { label: 'Pings Default Gateway then external IP', regexSource: 'gateway.*(8\\.8\\.8\\.8|external|public)', flags: 'is' },
        { label: 'Checks DNS and traceroute', regexSource: 'dns|nslookup|dig|traceroute', flags: 'i' },
      ],
    },
    hints: [
      'Testing `127.0.0.1` -> gateway -> `8.8.8.8` -> DNS narrows down exactly which hop failed.',
    ],
    solution:
      '1. Verify physical link/Wi-Fi and `ping 127.0.0.1` (confirms local TCP/IP stack).\n2. `ping <Default Gateway>` (if it fails, the issue is local VLAN/switch/cable/DHCP).\n3. `ping 8.8.8.8` (if gateway works but this fails, check router NAT/WAN uplink; use `traceroute 8.8.8.8` to spot where packets drop).\n4. `nslookup example.com` (if `8.8.8.8` works but names fail, fix DNS servers).',
    solutionExplanation: 'Structured hop-by-hop isolation replaces guesswork with repeatable network diagnostics.',
  },
  {
    id: 'net-infra-t6-p2',
    orderInTopic: 2,
    title: 'Interpret Traceroute Output to Locate a Routing Hop Outage',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-6',
    topicId: 'net-infra-t6',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Read `traceroute` / `tracert` hop latencies and `* * *` timeouts accurately.',
    problemStatement:
      'Running `traceroute 198.51.100.25` prints:\n`1  192.168.1.1  1.2 ms`\n`2  10.240.0.1   8.4 ms`\n`3  * * *`\n`4  * * *`\nWhat happens at Hop 3 onward, and what are the two common explanations for `* * *`?',
    instructions: [
      'Note that packets either drop beyond Hop 2 (routing/firewall/outage) OR Hop 3+ routers block ICMP Time Exceeded replies even if traffic passes.',
    ],
    inputLabel: 'Traceroute analysis',
    inputPlaceholder: 'Starting at Hop 3, replies timed out (* * *). Either packets are dropped/blackholed after Hop 2 OR...',
    expectedOutputOrCriteria: 'Identifies hop-3 timeout/drop vs intermediate firewall ICMP suppression.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies packet drop / routing failure at Hop 3', regexSource: 'hop\\s*3|after hop\\s*2|drop|outage|unreachable', flags: 'i' },
        { label: 'Notes ICMP/TTL firewall rate-limiting possibility', regexSource: 'icmp|firewall|block|rate-limit|suppressed', flags: 'i' },
      ],
    },
    hints: [
      'Always distinguish a real outage (all subsequent hops fail AND destination is unreachable) from a middle router that merely ignores ICMP.',
    ],
    solution:
      'At Hop 3 onward, no ICMP Time Exceeded responses returned (`* * *`). Because all subsequent hops time out too, traffic is likely being dropped or misrouted after `10.240.0.1` (Hop 2)—or an upstream firewall blocks all ICMP diagnostic probes.',
    solutionExplanation: 'Understanding `* * *` patterns prevents misdiagnosing intentional firewall ICMP drops as broken links.',
  },

  // Stage 7: Switching Fundamentals
  {
    id: 'net-infra-t7-p1',
    orderInTopic: 1,
    title: 'Configure Access vs. 802.1Q Trunk Switch Ports for VLANs',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-7',
    topicId: 'net-infra-t7',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Configure Cisco-style access ports for end hosts and trunk ports carrying multiple tagged VLANs between switches.',
    problemStatement:
      'In a switch lab (Packet Tracer / GNS3), port `Gi0/1` connects to an HR workstation in **VLAN 20**, and port `Gi0/24` uplinks to another switch carrying **VLANs 10 and 20**. Write the interface commands configuring `Gi0/1` as an access port in VLAN 20 and `Gi0/24` as a trunk allowing VLANs 10,20.',
    instructions: [
      'Under `interface Gi0/1`: `switchport mode access` and `switchport access vlan 20`.',
      'Under `interface Gi0/24`: `switchport mode trunk` and `switchport trunk allowed vlan 10,20`.',
    ],
    starterPrompt: 'interface Gi0/1\n  ! Access port for VLAN 20\ninterface Gi0/24\n  ! Trunk port for VLANs 10,20',
    inputLabel: 'Switch VLAN configuration',
    inputPlaceholder: 'interface Gi0/1\n  switchport mode access\n  switchport access vlan 20...',
    expectedOutputOrCriteria: 'Configures access vlan 20 on Gi0/1 and trunk allowed vlan 10,20 on Gi0/24.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Sets Gi0/1 as access mode VLAN 20', regexSource: 'switchport mode access.*switchport access vlan 20', flags: 'is' },
        { label: 'Sets Gi0/24 as trunk mode allowing 10,20', regexSource: 'switchport mode trunk.*switchport trunk allowed vlan.*10.*20', flags: 'is' },
      ],
    },
    hints: [
      'Access ports belong to a single untagged VLAN; 802.1Q trunks tag frames for multiple VLANs across switch links.',
    ],
    solution:
      'interface Gi0/1\n  switchport mode access\n  switchport access vlan 20\n!\ninterface Gi0/24\n  switchport mode trunk\n  switchport trunk allowed vlan 10,20',
    solutionExplanation: 'Segmenting hosts onto VLAN access ports and linking switches over trunks isolates broadcast domains cleanly.',
  },
  {
    id: 'net-infra-t7-p2',
    orderInTopic: 2,
    title: 'Explain How Switches Learn MAC Addresses & Prevent Loops with STP',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-7',
    topicId: 'net-infra-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Trace Layer 2 MAC learning/flooding and explain why Spanning Tree Protocol (STP) prevents broadcast storms.',
    problemStatement:
      'What does a Layer 2 switch do when it receives a frame for an **unknown destination MAC address**, and what happens if two switches are connected with two redundant Ethernet cables **without** Spanning Tree Protocol (STP)?',
    instructions: [
      'Explain that a switch learns the **source** MAC into its CAM/MAC table and **floods** unknown unicast frames out all other ports in that VLAN.',
      'Explain that without STP, redundant Layer 2 links create an endless **broadcast storm** and MAC table instability.',
    ],
    inputLabel: 'Switching & STP behavior',
    inputPlaceholder: 'Switches learn source MAC and flood unknown destinations... Without STP, loops cause broadcast storms...',
    expectedOutputOrCriteria: 'Explains source MAC learning + unknown-unicast flooding and STP broadcast storm prevention.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains source MAC learning & flooding unknown destinations', regexSource: 'learn.*source.*flood|flood', flags: 'is' },
        { label: 'Explains broadcast storm without STP', regexSource: 'broadcast storm|loop', flags: 'i' },
      ],
    },
    hints: [
      'Unlike IP packets, Layer 2 Ethernet frames have NO TTL (Time To Live) field—so loops spin forever!',
    ],
    solution:
      'A switch records the incoming **source** MAC + port in its MAC address table and **floods** frames with an unknown destination MAC out every other active port in that VLAN. Because Ethernet frames lack a TTL, two redundant links without **STP** circulate broadcast/unknown frames endlessly, creating a crippling **broadcast storm** and constant MAC-table flapping; STP blocks redundant loop paths until a link fails.',
    solutionExplanation: 'STP keeps Layer 2 loops safe while preserving automatic failover when a trunk cable fails.',
  },

  // Stage 8: Routing Fundamentals
  {
    id: 'net-infra-t8-p1',
    orderInTopic: 1,
    title: 'Configure a Static Route and Default Route on a Router',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-8',
    topicId: 'net-infra-t8',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Write static IP routes for remote branch subnets and a default gateway route (`0.0.0.0/0`).',
    problemStatement:
      'On Router R1, write two Cisco-style `ip route` commands: (1) reach remote branch `10.50.0.0/24` via next-hop `192.168.12.2`, and (2) send all other unknown traffic (default route `0.0.0.0 0.0.0.0`) to ISP next-hop `203.0.113.1`.',
    instructions: [
      'Write `ip route 10.50.0.0 255.255.255.0 192.168.12.2`.',
      'Write `ip route 0.0.0.0 0.0.0.0 203.0.113.1`.',
    ],
    starterPrompt: '! R1 Static and Default Routes\n',
    inputLabel: 'Router static route commands',
    inputPlaceholder: 'ip route 10.50.0.0 255.255.255.0 192.168.12.2\nip route 0.0.0.0 0.0.0.0 203.0.113.1',
    expectedOutputOrCriteria: 'Valid ip route commands for 10.50.0.0/24 and 0.0.0.0/0.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Configures static route for 10.50.0.0/24', regexSource: 'ip\\s+route\\s+10\\.50\\.0\\.0\\s+255\\.255\\.255\\.0\\s+192\\.168\\.12\\.2', flags: '' },
        { label: 'Configures default route 0.0.0.0 0.0.0.0', regexSource: 'ip\\s+route\\s+0\\.0\\.0\\.0\\s+0\\.0\\.0\\.0\\s+203\\.0\\.113\\.1', flags: '' },
      ],
    },
    hints: [
      'Syntax: `ip route <network> <subnet-mask> <next-hop-ip>`.',
    ],
    solution:
      'ip route 10.50.0.0 255.255.255.0 192.168.12.2\nip route 0.0.0.0 0.0.0.0 203.0.113.1',
    solutionExplanation: 'Routers always pick the **longest prefix match** (`/24` beats `/0`), falling back to the default route only for unknown internet prefixes.',
  },
  {
    id: 'net-infra-t8-p2',
    orderInTopic: 2,
    title: 'Design Router-on-a-Stick Inter-VLAN Routing',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-8',
    topicId: 'net-infra-t8',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain how 802.1Q router subinterfaces (or SVI Layer 3 switches) enable communication between isolated VLANs.',
    problemStatement:
      'Hosts in VLAN 10 (`192.168.10.0/24`) and VLAN 20 (`192.168.20.0/24`) are plugged into a Layer 2 switch and cannot ping each other even across the same switch. Why are they isolated, and how do **Router-on-a-Stick** 802.1Q subinterfaces let them communicate?',
    instructions: [
      'Explain that separate VLANs are isolated Layer 2 broadcast domains requiring Layer 3 routing.',
      'Explain connecting the switch trunk to a router configured with `encapsulation dot1Q 10` (`192.168.10.1`) and `dot1Q 20` (`192.168.20.1`) subinterfaces.',
    ],
    inputLabel: 'Inter-VLAN routing explanation',
    inputPlaceholder: 'Separate VLANs cannot communicate at Layer 2... Configure a trunk to router 802.1Q subinterfaces...',
    expectedOutputOrCriteria: 'Explains VLAN broadcast isolation and Router-on-a-Stick 802.1Q trunk subinterfaces.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains VLANs isolate Layer 2 / require Layer 3 routing', regexSource: 'layer\\s*3|broadcast domain|router', flags: 'i' },
        { label: 'Describes 802.1Q trunk subinterfaces', regexSource: 'subinterface|dot1q|802\\.1q|trunk|svi', flags: 'i' },
      ],
    },
    hints: [
      'Even on the exact same physical switch, packets cannot cross from VLAN 10 to VLAN 20 without passing through a Layer 3 gateway.',
    ],
    solution:
      'Separate VLANs are completely isolated Layer 2 broadcast domains, so traffic between VLAN 10 and VLAN 20 requires Layer 3 routing. Using **Router-on-a-Stick**, connect a trunk port from the switch to a router interface configured with 802.1Q subinterfaces (`Gi0/0.10` with `dot1Q 10` gateway `192.168.10.1` and `Gi0/0.20` with `dot1Q 20` gateway `192.168.20.1`)—or enable SVI interfaces on a Layer 3 switch.',
    solutionExplanation: 'Inter-VLAN routing balances Layer 2 isolation with controlled Layer 3 routing and ACL enforcement.',
  },

  // Stage 9: Subnetting and Network Design
  {
    id: 'net-infra-t9-p1',
    orderInTopic: 1,
    title: 'Calculate Network, Broadcast, and Usable Host Range for /26',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-9',
    topicId: 'net-infra-t9',
    difficulty: 'Intermediate',
    format: 'output_prediction',
    estimatedMinutes: 7,
    learningObjective: 'Calculate CIDR block size, usable host count, network ID, and broadcast address accurately.',
    problemStatement:
      'For the IPv4 subnet `192.168.5.64/26`, state in order separated by commas: `Network Address, First Usable Host, Last Usable Host, Broadcast Address` (for example: `192.168.5.0, 192.168.5.1, 192.168.5.62, 192.168.5.63`).',
    instructions: [
      'Reply ONLY with the four IPv4 addresses separated by commas.',
      'Remember `/26` leaves 6 host bits (`2^6 = 64` total addresses, block size 64).',
    ],
    inputLabel: 'Subnet addresses (Network, First, Last, Broadcast)',
    inputPlaceholder: '192.168.5.64, 192.168.5.65, 192.168.5.126, 192.168.5.127',
    expectedOutputOrCriteria: 'Exact /26 range for 192.168.5.64/26.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        '192.168.5.64, 192.168.5.65, 192.168.5.126, 192.168.5.127',
        '192.168.5.64,192.168.5.65,192.168.5.126,192.168.5.127',
      ],
      caseSensitive: false,
      normalizeWhitespace: true,
    },
    hints: [
      'Starting at `.64` with a block size of `64`, the next subnet starts at `.128`, so broadcast is `.127`.',
    ],
    solution: '192.168.5.64, 192.168.5.65, 192.168.5.126, 192.168.5.127',
    solutionExplanation: '`/26` (`255.255.255.192`) creates blocks of 64 addresses (`62` usable hosts): `.64` network, `.65–.126` usable, `.127` broadcast.',
  },
  {
    id: 'net-infra-t9-p2',
    orderInTopic: 2,
    title: 'Design a Non-Overlapping VLSM IP Plan for Three Subnets',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-9',
    topicId: 'net-infra-t9',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Allocate Variable Length Subnet Masks (VLSM) from largest subnet to smallest without overlap.',
    problemStatement:
      'Using `10.10.1.0/24`, allocate non-overlapping VLSM CIDR subnets for:\n- **Engineering LAN**: needs `50` hosts\n- **HR LAN**: needs `25` hosts\n- **Router-to-Router P2P Link**: needs `2` hosts\nProvide the CIDR block assigned to each.',
    instructions: [
      'Allocate largest requirement first: `/26` (62 usable) for Engineering (`10.10.1.0/26`).',
      'Allocate `/27` (30 usable) for HR (`10.10.1.64/27`).',
      'Allocate `/30` (2 usable) for the P2P link (`10.10.1.96/30`).',
    ],
    inputLabel: 'VLSM CIDR allocation',
    inputPlaceholder: 'Engineering: 10.10.1.0/26\nHR: 10.10.1.64/27\nP2P Link: 10.10.1.96/30',
    expectedOutputOrCriteria: 'Allocates /26, /27, and /30 cleanly without overlap.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Allocates /26 (10.10.1.0/26) for 50 hosts', regexSource: '10\\.10\\.1\\.0/26', flags: '' },
        { label: 'Allocates /27 (10.10.1.64/27) for 25 hosts', regexSource: '10\\.10\\.1\\.64/27', flags: '' },
        { label: 'Allocates /30 (10.10.1.96/30) for P2P link', regexSource: '10\\.10\\.1\\.96/30', flags: '' },
      ],
    },
    hints: [
      'Powers of 2 usable hosts: `/26 -> 62`, `/27 -> 30`, `/30 -> 2`. Always allocate largest to smallest!',
    ],
    solution:
      '- **Engineering (50 hosts)**: `10.10.1.0/26` (62 usable: `.1–.62`)\n- **HR (25 hosts)**: `10.10.1.64/27` (30 usable: `.65–.94`)\n- **P2P Link (2 hosts)**: `10.10.1.96/30` (2 usable: `.97–.98`)',
    solutionExplanation: 'Allocating largest subnets first keeps VLSM boundaries aligned on clean binary boundaries with zero address waste.',
  },

  // Stage 10: Wireless and Enterprise Networking
  {
    id: 'net-infra-t10-p1',
    orderInTopic: 1,
    title: 'Design Enterprise Wi-Fi Security, Channels, and Guest Isolation',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-10',
    topicId: 'net-infra-t10',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Select WPA3-Enterprise vs. WPA2/WPA3-PSK, 2.4 GHz non-overlapping channels, and isolated guest VLANs.',
    problemStatement:
      'An office deploys three adjacent 2.4 GHz Wi-Fi Access Points and wants both a corporate employee SSID and a visitor Guest Wi-Fi SSID. State (1) which 2.4 GHz channels do NOT overlap, (2) which wireless security standard fits corporate employees (`WPA2/WPA3-Enterprise` with RADIUS vs. shared password), and (3) how to isolate Guest Wi-Fi from internal servers.',
    instructions: [
      'Specify 2.4 GHz non-overlapping channels **1, 6, and 11**.',
      'Recommend **WPA2/WPA3-Enterprise (802.1X / RADIUS)** per-user authentication for corporate SSID instead of a shared PSK.',
      'Put the Guest SSID in a separate **Guest VLAN** with firewall/ACL rules blocking RFC 1918 internal subnets.',
    ],
    inputLabel: 'Enterprise Wi-Fi design',
    inputPlaceholder: 'Channels: 1, 6, 11... Corporate auth: WPA3/WPA2-Enterprise... Guest isolation: Guest VLAN + ACL...',
    expectedOutputOrCriteria: 'Uses channels 1, 6, 11, WPA2/WPA3-Enterprise (802.1X/RADIUS), and Guest VLAN isolation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Selects non-overlapping 2.4GHz channels 1, 6, 11', regexSource: '1.*6.*11', flags: '' },
        { label: 'Uses Enterprise 802.1X / RADIUS auth', regexSource: 'enterprise|802\\.1x|radius', flags: 'i' },
        { label: 'Isolates Guest traffic via VLAN & firewall/ACL', regexSource: 'guest.*(vlan|acl|firewall|isolat)', flags: 'is' },
      ],
    },
    hints: [
      'Shared Wi-Fi passwords force you to re-enter keys on every laptop whenever one employee leaves!',
    ],
    solution:
      '1. Assign the three 2.4 GHz APs to non-overlapping channels **1, 6, and 11** (and favor 5/6 GHz for high-capacity coverage).\n2. Configure **WPA2/WPA3-Enterprise (802.1X + RADIUS)** on the corporate SSID so each employee authenticates with individual credentials that can be revoked cleanly.\n3. Map the Guest SSID to an isolated **Guest VLAN** with ACL/firewall rules allowing internet access only while blocking internal corporate subnets.',
    solutionExplanation: 'Non-overlapping channels prevent co-channel interference, while 802.1X and Guest VLANs secure enterprise airwaves.',
  },
  {
    id: 'net-infra-t10-p2',
    orderInTopic: 2,
    title: 'Diagnose Wireless Interference vs. Roaming Dropouts',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-10',
    topicId: 'net-infra-t10',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Troubleshoot sticky-client / co-channel Wi-Fi issues in multi-AP environments.',
    problemStatement:
      'Warehouse staff report full Wi-Fi signal bars near a ceiling Access Point on Channel 3, yet speeds drop to 2 Mbps and laptops hold onto an old AP across the room instead of roaming. Identify two configuration fixes.',
    instructions: [
      'Move APs off overlapping channel 3 onto non-overlapping channels (`1, 6, 11` on 2.4 GHz or clean 5 GHz channels).',
      'Lower overly high AP transmit power (or disable low legacy data rates) so sticky clients roam smoothly to the closer AP.',
    ],
    inputLabel: 'Wi-Fi interference & roaming fix',
    inputPlaceholder: '1. Channel 3 overlaps with 1 and 6... 2. Lower AP transmit power so clients roam...',
    expectedOutputOrCriteria: 'Fixes overlapping channel 3 and lowers high TX power / enables roaming thresholds.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Fixes overlapping channel 3', regexSource: 'channel\\s*3|overlap|1,\\s*6,\\s*11', flags: 'i' },
        { label: 'Lowers TX power or adjusts minimum data rates for roaming', regexSource: 'power|roam|minimum.*rate|5\\s*ghz', flags: 'i' },
      ],
    },
    hints: [
      'High AP transmit power lets a laptop hear a far-away AP loudly—even when the laptop\'s tiny battery antenna cannot shout back!',
    ],
    solution:
      '1. Switch off overlapping Channel 3 onto clean non-overlapping channels (`1, 6, 11` on 2.4 GHz or non-overlapping 5 GHz channels) to stop adjacent-channel interference.\n2. Reduce excessive AP transmit power and disable legacy 1–5.5 Mbps basic rates so "sticky" laptops drop the distant AP early and roam cleanly to the nearest AP.',
    solutionExplanation: 'Proper channel planning and balanced AP transmit power matter far more than cranking power to 100%.',
  },

  // Stage 11: Server Administration
  {
    id: 'net-infra-t11-p1',
    orderInTopic: 1,
    title: 'Diagnose Disk Full vs. Runaway Process on a Linux/Windows Server',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-11',
    topicId: 'net-infra-t11',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 7,
    learningObjective: 'Inspect disk capacity (`df -h`), service state, and resource consumers during server triage.',
    problemStatement:
      'A web server refuses to write new session files or rotate logs. Write the two Linux CLI commands to check (1) human-readable filesystem free space (`df -h`) and (2) which directories inside `/var/log` consume the most disk (`du -sh /var/log/*`).',
    instructions: [
      'Include `df -h`.',
      'Include `du -sh /var/log/*` (or `du -h --max-depth=1 /var/log`).',
    ],
    starterPrompt: '# 1. Check mounted disk usage\n# 2. Inspect /var/log sizes\n',
    inputLabel: 'Server disk diagnostic commands',
    inputPlaceholder: 'df -h\ndu -sh /var/log/*',
    expectedOutputOrCriteria: 'Uses df -h and du -sh /var/log/*.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Checks filesystem usage with df -h', regexSource: 'df\\s+-h', flags: '' },
        { label: 'Inspects /var/log directory sizes with du', regexSource: 'du\\s+.*(/var/log)', flags: '' },
      ],
    },
    hints: [
      '`df` checks overall filesystem blocks; `du` measures directory tree sizes.',
    ],
    solution: 'df -h\ndu -sh /var/log/*',
    solutionExplanation: '`df -h` confirms `/var` or `/` hit 100%, and `du -sh` immediately pinpoints the unrotated log file filling the partition.',
  },
  {
    id: 'net-infra-t11-p2',
    orderInTopic: 2,
    title: 'Manage Linux/Windows User Groups & Least-Privilege File Permissions',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-11',
    topicId: 'net-infra-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Grant shared directory access cleanly via groups rather than individual user ACL overrides or world-writable permissions.',
    problemStatement:
      'Five finance staff need read/write access to `/srv/finance` on a Linux server while engineering users must be denied access. Why is assigning group ownership (`finance` group) + `chmod 770` (or `2770` setgid) better than `chmod 777`?',
    instructions: [
      'Explain that `chmod 777` allows every local/compromised user on the server to read, modify, or delete finance files.',
      'Explain assigning the `finance` group (`chgrp finance /srv/finance`) and `chmod 2770` (owner + finance group rwx, others zero, setgid keeps new files in `finance` group).',
    ],
    inputLabel: 'Group permission strategy',
    inputPlaceholder: 'chmod 777 exposes finance files to everyone... Use group ownership (finance) with chmod 2770/770...',
    expectedOutputOrCriteria: 'Rejects 777 risk and applies finance group ownership + 770/2770 permissions.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains 777 world-writable risk', regexSource: '777.*(every user|everyone|any user|world|all users)', flags: 'is' },
        { label: 'Uses group-based 770/2770 permissions', regexSource: 'group.*(770|2770)|(770|2770).*group', flags: 'is' },
      ],
    },
    hints: [
      'Group-based access control scales as employees join/leave—just add or remove users from the `finance` group.',
    ],
    solution:
      '`chmod 777` makes `/srv/finance` readable, writable, and executable by every user and service account on the server. Instead, create a `finance` group containing only the five staff, set group ownership (`chown root:finance /srv/finance`), and apply `chmod 2770 /srv/finance` so only root and `finance` members have access while new files automatically inherit the `finance` group.',
    solutionExplanation: 'Role-based group permissions work identically in Linux groups and Windows NTFS/Active Directory security groups.',
  },

  // Stage 12: Network Services and Infrastructure Administration
  {
    id: 'net-infra-t12-p1',
    orderInTopic: 1,
    title: 'Fix Multi-Subnet DHCP Failures with a DHCP Relay Agent',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-12',
    topicId: 'net-infra-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Forward broadcast DHCP Discover packets across routed VLANs using a DHCP Relay (`ip helper-address`).',
    problemStatement:
      'Your central DHCP server lives in VLAN 10 (`10.0.10.50`). Hosts in VLAN 10 receive IPs fine, while newly added workstations in VLAN 30 (`10.0.30.0/24`) fail with `169.254.x.x` APIPA addresses. Why do VLAN 30 hosts fail to reach the DHCP server and what router/L3-switch feature fixes it?',
    instructions: [
      'Explain that DHCP Discover is a Layer 2 broadcast (`255.255.255.255`), and routers drop broadcasts at VLAN/subnet boundaries.',
      'Configure a **DHCP Relay Agent** (e.g., `ip helper-address 10.0.10.50`) on VLAN 30\'s router/SVI interface so it forwards requests as unicast to the central DHCP server.',
    ],
    inputLabel: 'DHCP Relay solution',
    inputPlaceholder: 'Routers do not forward DHCP broadcasts across subnets... Configure a DHCP Relay / ip helper-address...',
    expectedOutputOrCriteria: 'Explains router broadcast boundary and configures DHCP Relay (ip helper-address 10.0.10.50).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains routers block L2 DHCP broadcasts', regexSource: 'broadcast.*router|router.*broadcast', flags: 'is' },
        { label: 'Configures DHCP Relay / ip helper-address', regexSource: 'relay|ip helper-address', flags: 'i' },
      ],
    },
    hints: [
      'A single centralized DHCP server can serve dozens of VLANs as long as the router relays Discover broadcasts to it.',
    ],
    solution:
      'Workstations send DHCP Discover as a broadcast, which routers block at the VLAN 30 boundary—so VLAN 30 hosts fall back to `169.254.x.x` APIPA. Configure a **DHCP Relay Agent** (`ip helper-address 10.0.10.50` on the VLAN 30 router subinterface/SVI) to forward DHCP requests via unicast to the central DHCP server with the VLAN 30 gateway IP tagged so the server allocates from the `10.0.30.0/24` pool.',
    solutionExplanation: 'DHCP Relay Agents keep IP address management centralized across multi-VLAN campuses.',
  },
  {
    id: 'net-infra-t12-p2',
    orderInTopic: 2,
    title: 'Map DNS A, CNAME, MX, and PTR Record Functions',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-12',
    topicId: 'net-infra-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Select the right DNS record type (`A`, `CNAME`, `MX`, `PTR`) in internal/external DNS administration.',
    problemStatement:
      'Which DNS record type creates: (1) a hostname-to-IPv4 mapping (`web.corp -> 10.0.1.20`), (2) an alias pointing `www.corp` to `web.corp`, (3) mail server routing for `@corp.example`, and (4) reverse IP-to-hostname lookup?',
    instructions: [
      'Map 1 -> A, 2 -> CNAME, 3 -> MX, 4 -> PTR.',
    ],
    inputLabel: 'DNS record types',
    inputPlaceholder: '1. A record... 2. CNAME... 3. MX... 4. PTR...',
    expectedOutputOrCriteria: 'Correctly maps A, CNAME, MX, and PTR records.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps A, CNAME, MX, PTR cleanly', regexSource: '(?=.*\\bA\\b)(?=.*CNAME)(?=.*\\bMX\\b)(?=.*PTR)', flags: 's' },
      ],
    },
    hints: [
      'Reverse lookup zone uses `PTR`; email routing uses `MX`.',
    ],
    solution:
      '1. **A** record: maps a domain name to an IPv4 address (`AAAA` for IPv6).\n2. **CNAME** record: aliases one hostname to another canonical hostname.\n3. **MX** record: specifies mail exchange servers handling email for the domain.\n4. **PTR** record: provides reverse DNS lookup mapping an IP address back to a hostname.',
    solutionExplanation: 'Accurate DNS records prevent email bounce-backs, broken aliases, and internal service outages.',
  },

  // Stage 13: Network Security Fundamentals
  {
    id: 'net-infra-t13-p1',
    orderInTopic: 1,
    title: 'Write a Router ACL Permitting HTTPS and Denying Telnet',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-13',
    topicId: 'net-infra-t13',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Author extended ACL rules remembering top-down evaluation and the implicit deny at the end.',
    problemStatement:
      'A network admin writes an ACL intending to block Telnet (`23`) to server `10.0.5.10` while allowing all other web traffic, and puts ONLY:\n`deny tcp any host 10.0.5.10 eq 23`\nWithout any `permit` rule afterward, **all** traffic to the server stops! Explain why and write the fixed 2-line extended ACL permitting HTTPS (`443`) to `10.0.5.10` after denying Telnet.',
    instructions: [
      'Explain the **implicit deny any** at the end of every router ACL.',
      'Add `permit tcp any host 10.0.5.10 eq 443` (or `permit ip any any` if appropriate; specifically permit HTTPS `443` to `10.0.5.10`).',
    ],
    starterPrompt: '! Extended ACL 110\ndeny tcp any host 10.0.5.10 eq 23\n! Add permit rule and explain implicit deny',
    inputLabel: 'ACL fix & explanation',
    inputPlaceholder: 'Every ACL ends with an implicit deny any... Add: permit tcp any host 10.0.5.10 eq 443',
    expectedOutputOrCriteria: 'Explains implicit deny and adds permit tcp any host 10.0.5.10 eq 443.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains implicit deny at end of ACL', regexSource: 'implicit.*deny', flags: 'i' },
        { label: 'Denies port 23 and permits port 443', regexSource: 'deny.*23.*permit.*443', flags: 'is' },
      ],
    },
    hints: [
      'ACLs evaluate top-to-bottom and silently drop any packet that matches zero explicit `permit` lines.',
    ],
    solution:
      'Every router ACL ends with an **implicit `deny ip any any`**—so an ACL with only `deny` statements drops 100% of traffic! Add an explicit `permit` rule for allowed services:\n\n```\ndeny tcp any host 10.0.5.10 eq 23\npermit tcp any host 10.0.5.10 eq 443\n```',
    solutionExplanation: 'Checking rule ordering and the implicit deny avoids accidentally cutting off entire subnets during ACL deployments.',
  },
  {
    id: 'net-infra-t13-p2',
    orderInTopic: 2,
    title: 'Compare AAA (RADIUS / TACACS+) and Site-to-Site VPN Roles',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-13',
    topicId: 'net-infra-t13',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Distinguish Authentication, Authorization, and Accounting (`AAA`) protocols and encrypted VPN tunnels.',
    problemStatement:
      'Why should network engineers replace shared local switch enable passwords with centralized **AAA (TACACS+ or RADIUS)**, and what security purpose does a **Site-to-Site IPsec VPN** serve between two offices over the public internet?',
    instructions: [
      'Break down AAA (**Authentication, Authorization, Accounting**) and note per-admin command auditing / central revocation.',
      'Explain that a Site-to-Site IPsec VPN creates an encrypted, authenticated tunnel across untrusted public internet links.',
    ],
    inputLabel: 'AAA and VPN security answer',
    inputPlaceholder: 'AAA stands for Authentication, Authorization, Accounting... TACACS+/RADIUS centralize... IPsec VPN encrypts...',
    expectedOutputOrCriteria: 'Defines AAA, notes central admin auditing/control, and explains IPsec VPN encryption/integrity.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Expands AAA (Authentication, Authorization, Accounting)', regexSource: 'authentication.*authorization.*accounting', flags: 'is' },
        { label: 'Notes central auditing/revocation with TACACS+/RADIUS', regexSource: 'tacacs|radius|audit|central', flags: 'i' },
        { label: 'Explains IPsec VPN encrypted tunnel across internet', regexSource: 'vpn.*(encrypt|tunnel)|ipsec', flags: 'is' },
      ],
    },
    hints: [
      'With a shared switch password, Accounting cannot tell *which* admin ran `shutdown` at 3:00 AM.',
    ],
    solution:
      'Shared local passwords make per-admin accountability impossible. Centralized **AAA (Authentication, Authorization, Accounting)** via **TACACS+** or **RADIUS** authenticates individual admins, enforces role-based command permissions (Authorization), and logs every CLI change per user (Accounting) while allowing instant revocation. A **Site-to-Site IPsec VPN** builds an encrypted, authenticated tunnel so branch traffic traverses the public internet confidentially.',
    solutionExplanation: 'Centralized AAA and encrypted VPN tunnels secure management planes and inter-branch traffic.',
  },

  // Stage 14: Network Monitoring and Management
  {
    id: 'net-infra-t14-p1',
    orderInTopic: 1,
    title: 'Compare SNMP Polling vs. Syslog Event Streaming & Upgrade to SNMPv3',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-14',
    topicId: 'net-infra-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Choose SNMPv3 (encrypted/authenticated metrics) alongside Syslog (device event logs) safely.',
    problemStatement:
      'An enterprise monitors 60 routers and switches using **SNMPv2c** with community string `"public"` and has not configured **Syslog**. Explain (1) what SNMP vs. Syslog each provide, and (2) why SNMPv2c should be upgraded to **SNMPv3**.',
    instructions: [
      'Distinguish SNMP (polling interface counters, bandwidth, CPU, traps) vs. Syslog (pushed timestamped event messages like link up/down, config changes, BGP flaps).',
      'Explain that SNMPv2c transmits plaintext community strings, whereas **SNMPv3** adds authentication and encryption (`authPriv`).',
    ],
    inputLabel: 'Monitoring & SNMPv3 upgrade rationale',
    inputPlaceholder: 'SNMP polls metrics... Syslog streams event logs... SNMPv3 replaces plaintext community strings...',
    expectedOutputOrCriteria: 'Distinguishes SNMP metrics vs Syslog events and requires SNMPv3 auth/encryption.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Distinguishes SNMP metrics vs Syslog events', regexSource: 'snmp.*(metric|counter|bandwidth|poll).*syslog.*(event|log|message)|syslog.*snmp', flags: 'is' },
        { label: 'Upgrades to SNMPv3 for authentication & encryption', regexSource: 'snmpv3.*(encrypt|auth|plaintext|secure)|(encrypt|auth).*snmpv3', flags: 'is' },
      ],
    },
    hints: [
      'SNMPv1/v2c sends the `"public"`/`"private"` community string in cleartext over UDP!',
    ],
    solution:
      '**SNMP** primarily polls structured interface counters, bandwidth utilization, CPU/memory metrics, and traps; **Syslog** pushes real-time timestamped event logs (interface flaps, login failures, config edits) to a central log collector. Upgrade from SNMPv2c—which sends community strings in plaintext—to **SNMPv3 (`authPriv`)** to enforce strong per-user authentication and packet encryption.',
    solutionExplanation: 'Pairing encrypted SNMPv3 metrics with centralized Syslog gives visibility without exposing management secrets.',
  },
  {
    id: 'net-infra-t14-p2',
    orderInTopic: 2,
    title: 'Diagnose Asymmetric Bandwidth Saturation & Interface Errors',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-14',
    topicId: 'net-infra-t14',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Interpret interface utilization, CRC errors, and packet drops to separate congestion from cabling/duplex faults.',
    problemStatement:
      'A 1 Gbps switch uplink shows only **12% bandwidth utilization**, yet users experience frequent TCP retransmissions and slow file copies. Checking interface counters reveals **14,500 CRC input errors** and rising **output drops**. What physical/link fault do CRC errors point to, and how do you fix it?',
    instructions: [
      'Explain that **CRC (Cyclic Redundancy Check)** errors indicate corrupted physical frames—not normal bandwidth congestion.',
      'Inspect/replace faulty patch cables or fiber transceivers (SFP), clean fiber connectors, and verify matching speed/duplex settings (avoiding half/full duplex mismatch).',
    ],
    inputLabel: 'Interface error diagnosis',
    inputPlaceholder: 'CRC errors indicate physical layer corruption... Inspect cable/SFP and speed/duplex mismatch...',
    expectedOutputOrCriteria: 'Identifies physical-layer frame corruption (CRC) and checks cables/SFPs/duplex mismatch.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains CRC indicates physical/frame corruption', regexSource: 'physical|corrupt|cable|sfp|transceiver|duplex', flags: 'i' },
        { label: 'Proposes replacing cable/SFP or fixing duplex', regexSource: 'replace|clean|duplex|cable|sfp', flags: 'i' },
      ],
    },
    hints: [
      'High CRC errors at low utilization mean frames are arriving mangled on the wire.',
    ],
    solution:
      'Rising **CRC input errors** at just 12% utilization point to physical-layer frame corruption rather than capacity congestion. Inspect and replace the damaged Ethernet cable or dirty/failing SFP transceiver, and confirm both ends match **auto-negotiation / full-duplex** (a duplex mismatch also triggers CRC errors and collisions).',
    solutionExplanation: 'Reading interface error counters catches failing cables and duplex mismatches long before links drop completely.',
  },

  // Stage 15: Advanced Routing and Switching
  {
    id: 'net-infra-t15-p1',
    orderInTopic: 1,
    title: 'Compare OSPF (IGP) vs. BGP (EGP) and Design LACP + Gateway Redundancy',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-15',
    topicId: 'net-infra-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Distinguish internal OSPF routing from external internet BGP peering, and apply LACP link aggregation + FHRP failover.',
    problemStatement:
      'An enterprise runs multiple internal subnets across 12 campus routers AND peers with two separate ISPs for internet redundancy. (1) Which dynamic routing protocol (`OSPF` vs. `BGP`) handles internal campus links vs. multi-ISP internet peering? (2) Which protocol bundles two 10G switch uplinks into one logical 20G redundant link (`LACP`), and how does **QoS** protect VoIP calls during congestion?',
    instructions: [
      'Assign **OSPF** inside the campus (IGP, link-state shortest path) and **BGP** for external multi-ISP AS peering (EGP).',
      'Name **LACP (802.3ad / EtherChannel)** for link aggregation and explain **QoS** prioritizing low-latency voice packets ahead of bulk downloads.',
    ],
    inputLabel: 'Advanced routing, LACP & QoS answer',
    inputPlaceholder: 'OSPF handles internal campus routing; BGP handles ISP peering... LACP bundles uplinks... QoS prioritizes voice...',
    expectedOutputOrCriteria: 'Distinguishes OSPF vs BGP, applies LACP link aggregation, and explains QoS voice prioritization.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps OSPF internal vs BGP external ISP', regexSource: 'ospf.*(internal|campus|igp).*bgp.*(isp|external|as)|bgp.*ospf', flags: 'is' },
        { label: 'Names LACP / EtherChannel link aggregation', regexSource: 'lacp|802\\.3ad|etherchannel|link aggregation', flags: 'i' },
        { label: 'Explains QoS prioritizing real-time voice/video', regexSource: 'qos.*(voip|voice|latency|priorit)', flags: 'is' },
      ],
    },
    hints: [
      'OSPF optimizes internal link-state cost; BGP exchanges Autonomous System (AS) prefixes across the internet.',
    ],
    solution:
      '1. Use **OSPF** as the internal gateway protocol (IGP) to rapidly compute shortest paths across the 12 campus routers, and **BGP** (EGP) to exchange AS routing policies with the two external ISPs.\n2. Bundle the two 10G uplinks with **LACP (802.3ad)** so traffic load-balances across both cables and survives a single cable failure.\n3. Enable **QoS** marking/queuing so delay-sensitive VoIP audio receives strict priority over bulk file transfers during congestion.',
    solutionExplanation: 'Combining OSPF, BGP, LACP, and QoS delivers resilient, predictable enterprise transport.',
  },
  {
    id: 'net-infra-t15-p2',
    orderInTopic: 2,
    title: 'Configure an OSPF Router Process Advertising Two Subnets',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-15',
    topicId: 'net-infra-t15',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Configure basic single-area OSPF (`area 0`) using wildcard masks cleanly.',
    problemStatement:
      'On a Cisco router, write the `router ospf 1` configuration advertising `10.1.0.0/24` (`wildcard 0.0.0.255`) and `10.2.0.0/24` (`wildcard 0.0.0.255`) into `area 0`.',
    instructions: [
      'Start with `router ospf 1`.',
      'Include `network 10.1.0.0 0.0.0.255 area 0` and `network 10.2.0.0 0.0.0.255 area 0`.',
    ],
    starterPrompt: 'router ospf 1\n  ! Advertise 10.1.0.0/24 and 10.2.0.0/24 in area 0',
    inputLabel: 'OSPF configuration block',
    inputPlaceholder: 'router ospf 1\n  network 10.1.0.0 0.0.0.255 area 0\n  network 10.2.0.0 0.0.0.255 area 0',
    expectedOutputOrCriteria: 'Configures router ospf 1 with wildcard 0.0.0.255 in area 0 for both networks.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Enters router ospf 1', regexSource: 'router\\s+ospf\\s+1', flags: '' },
        { label: 'Advertises 10.1.0.0 in area 0', regexSource: 'network\\s+10\\.1\\.0\\.0\\s+0\\.0\\.0\\.255\\s+area\\s+0', flags: '' },
        { label: 'Advertises 10.2.0.0 in area 0', regexSource: 'network\\s+10\\.2\\.0\\.0\\s+0\\.0\\.0\\.255\\s+area\\s+0', flags: '' },
      ],
    },
    hints: [
      'Wildcard mask is the bitwise inverse of the subnet mask: `255.255.255.0` -> `0.0.0.255`.',
    ],
    solution:
      'router ospf 1\n  network 10.1.0.0 0.0.0.255 area 0\n  network 10.2.0.0 0.0.0.255 area 0',
    solutionExplanation: 'Every OSPF multi-area network anchors on backbone `area 0` using inverse wildcard masks.',
  },

  // Stage 16: Enterprise Network Design
  {
    id: 'net-infra-t16-p1',
    orderInTopic: 1,
    title: 'Map Devices to the Core, Distribution, and Access Layers',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-16',
    topicId: 'net-infra-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Design hierarchical three-tier campus networks separating edge PoE access, policy aggregation, and high-speed core switching.',
    problemStatement:
      'In the classic 3-tier enterprise campus architecture (**Core**, **Distribution**, **Access**), explain the primary responsibility of each layer and why PoE workstation connections and port-security belong at the **Access** layer rather than the **Core**.',
    instructions: [
      'Define **Access** (endpoint/AP connectivity, PoE, VLAN assignment, port security), **Distribution** (VLAN aggregation, inter-VLAN routing, ACLs/QoS, redundant uplinks), and **Core** (high-speed fault-tolerant packet backbone with minimal ACL overhead).',
    ],
    inputLabel: '3-tier enterprise network architecture',
    inputPlaceholder: 'Access layer connects endpoints/PoE... Distribution handles routing/ACLs... Core provides high-speed backbone...',
    expectedOutputOrCriteria: 'Accurately assigns responsibilities across Access, Distribution, and Core layers.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines Access layer (endpoints/PoE/VLANs)', regexSource: 'access.*(endpoint|poe|workstation|port)', flags: 'is' },
        { label: 'Defines Distribution layer (routing/ACL/aggregation)', regexSource: 'distribution.*(aggregat|routing|acl|policy)', flags: 'is' },
        { label: 'Defines Core layer (high-speed backbone)', regexSource: 'core.*(backbone|high-speed|fast|redundant)', flags: 'is' },
      ],
    },
    hints: [
      'Keep complex filtering policies off the Core so backbone forwarding stays wire-speed.',
    ],
    solution:
      '- **Access Layer**: connects workstations, printers, and Wi-Fi APs with PoE, access VLAN assignment, and port security.\n- **Distribution Layer**: aggregates access switches over redundant uplinks and enforces inter-VLAN routing, ACLs, and QoS policies.\n- **Core Layer**: acts as a fast, ultra-reliable Layer 3 backbone switching traffic rapidly between distribution blocks without complex policy bottlenecks.',
    solutionExplanation: 'Hierarchical 3-tier design makes scaling, redundancy, and troubleshooting predictable as campuses grow.',
  },
  {
    id: 'net-infra-t16-p2',
    orderInTopic: 2,
    title: 'Draft a Campus Network Segmentation, IP Plan & Redundancy Spec',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-16',
    topicId: 'net-infra-t16',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Document an end-to-end enterprise network plan with segmentation, IP allocation, redundancy, and diagrams.',
    problemStatement:
      'Design a concise enterprise network specification for a new 3-floor office (`200` staff, `20` IoT cameras/printers, guest Wi-Fi, and 2 ISP circuits). Cover VLAN segmentation, IP planning, redundant uplinks/gateways, and documentation.',
    instructions: [
      'Include dedicated VLANs + summarized IP blocks (Staff, Voice, IoT/Printers, Guest, Management).',
      'Include redundant Distribution switches, dual ISP uplinks, FHRP/HSRP/VRRP gateway failover, and up-to-date topology/rack diagrams.',
    ],
    inputLabel: 'Enterprise network design document',
    inputPlaceholder: '1. VLAN & IP Plan: ...\n2. Redundancy & Dual ISP: ...\n3. Documentation: ...',
    expectedOutputOrCriteria: 'Covers segmented VLAN/IP plan, distribution/ISP redundancy, FHRP, and topology documentation.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Segments Staff, IoT/Cameras, Guest Wi-Fi, and Network Management into separate VLANs/subnets with ACLs',
        'Assigns clean non-overlapping CIDR blocks sized with growth headroom',
        'Includes redundant switches/LACP uplinks, HSRP/VRRP gateway redundancy, and dual ISP failover',
        'Plans topology diagrams, IPAM/rack port tables, and capacity monitoring',
      ],
    },
    hints: [
      'Never place IoT cameras or Guest laptops in the same subnet as corporate workstations or switch management IPs!',
    ],
    solution:
      '1. **Segmentation & IP Plan** (`10.20.0.0/16`): VLAN 10 Staff (`10.20.10.0/23`), VLAN 20 Voice (`10.20.20.0/24`), VLAN 30 IoT/Printers (`10.20.30.0/24`, restricted ACL), VLAN 40 Guest (`10.20.40.0/24`, internet-only), VLAN 99 Management (`10.20.99.0/24`).\n2. **Redundancy**: Dual access-to-distribution LACP uplinks, HSRP/VRRP virtual gateways, dual firewalls, and dual-ISP failover.\n3. **Documentation**: Maintain L1/L2/L3 topology diagrams, switch port mappings, and IPAM spreadsheets.',
    solutionExplanation: 'Clean IP planning + segmentation + physical redundancy prevent both single-link outages and lateral breaches.',
  },

  // Stage 17: Network Automation
  {
    id: 'net-infra-t17-p1',
    orderInTopic: 1,
    title: 'Write a Python Automation Script to Back Up Switch Configurations',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-17',
    topicId: 'net-infra-t17',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Automate multi-device network config backups safely in Python using SSH libraries (Netmiko) and file output.',
    problemStatement:
      'Write a Python function `backup_configs(devices)` that iterates through a list of Netmiko device dicts (`devices`), opens `ConnectHandler(**dev)`, runs `conn.send_command("show running-config")`, and writes the output to `f"{dev[\'host\']}.cfg"`.',
    instructions: [
      'Loop over `for dev in devices:`.',
      'Use `with ConnectHandler(**dev) as conn:`.',
      'Run `conn.send_command("show running-config")` and write the text to a `.cfg` file.',
    ],
    starterPrompt: 'from netmiko import ConnectHandler\n\ndef backup_configs(devices):\n    # Connect via SSH and save show running-config per device\n    pass',
    inputLabel: 'Python Netmiko backup script',
    inputPlaceholder: 'for dev in devices:\n    with ConnectHandler(**dev) as conn:\n        cfg = conn.send_command("show running-config")...',
    expectedOutputOrCriteria: 'Loops devices, uses ConnectHandler(**dev), executes show running-config, writes host .cfg file.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Loops over devices', regexSource: 'for\\s+dev\\s+in\\s+devices', flags: '' },
        { label: 'Connects with ConnectHandler', regexSource: 'ConnectHandler\\(\\*\\*dev\\)', flags: '' },
        { label: 'Runs show running-config', regexSource: 'send_command\\(\\s*[\'"]show running-config[\'"]\\s*\\)', flags: '' },
        { label: 'Writes output to file', regexSource: 'open\\(.*\\.write\\(', flags: 's' },
      ],
    },
    hints: [
      'Using `with ConnectHandler(**dev) as conn:` guarantees the SSH session closes cleanly even if an error occurs.',
    ],
    solution:
      'from netmiko import ConnectHandler\n\ndef backup_configs(devices):\n    for dev in devices:\n        with ConnectHandler(**dev) as conn:\n            cfg = conn.send_command("show running-config")\n            with open(f"{dev[\'host\']}.cfg", "w") as f:\n                f.write(cfg)',
    solutionExplanation: 'Automated daily SSH/API backups stored in Git let teams spot unauthorized drift and recover failed switches in minutes.',
  },
  {
    id: 'net-infra-t17-p2',
    orderInTopic: 2,
    title: 'Validate Network Changes with Pre/Post Automation Checks',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-17',
    topicId: 'net-infra-t17',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Compare REST/NETCONF APIs vs. CLI scraping and enforce pre/post validation during automated network changes.',
    problemStatement:
      'Why are structured network APIs (RESTCONF / NETCONF returning JSON or XML) far safer for automation than scraping unstructured CLI text, and what should an automated change script verify **before and after** pushing a VLAN update to 40 switches?',
    instructions: [
      'Explain structured JSON/XML data contracts vs. brittle regex CLI text scraping.',
      'Include pre-change backup/baseline snapshot, dry-run/syntax validation, and post-change state verification (e.g., expected BGP/OSPF neighbors, VLANs, and ping tests).',
    ],
    inputLabel: 'Network automation safety answer',
    inputPlaceholder: 'APIs return structured JSON/XML instead of brittle CLI text... Pre/post checks verify...',
    expectedOutputOrCriteria: 'Contrasts structured APIs vs CLI scraping and lists pre-backup + post-validation checks.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Contrasts structured JSON/XML APIs vs CLI scraping', regexSource: 'json|xml|structured|scrap', flags: 'i' },
        { label: 'Includes pre-change backup and post-change validation', regexSource: '(backup|snapshot|pre).*(verify|validat|post)|(verify|validat).*(backup|pre)', flags: 'is' },
      ],
    },
    hints: [
      'A tiny OS upgrade can change one column header in `show interfaces`, breaking regex CLI scrapers—JSON schemas stay consistent.',
    ],
    solution:
      'RESTCONF/NETCONF APIs return structured JSON/XML schemas rather than fragile human-formatted CLI text that breaks across firmware updates. Safe automation runs a **pre-change** config backup and baseline check (neighbor counts, active VLANs), applies the change idempotently, and runs **post-change** validation (confirming OSPF/BGP peers, interface state, and reachability) with automatic rollback on failure.',
    solutionExplanation: 'Pre/post automated verification turns risky bulk network changes into repeatable operations.',
  },

  // Stage 18: Infrastructure Maintenance and Disaster Recovery
  {
    id: 'net-infra-t18-p1',
    orderInTopic: 1,
    title: 'Execute a Zero-Outage Switch Firmware & Security Patch Maintenance',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-18',
    topicId: 'net-infra-t18',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Plan safe maintenance windows, configuration backups, staged patching, and fallback rollbacks.',
    problemStatement:
      'A critical security patch must be applied to two redundant core/distribution switches (`SW-A` and `SW-B`) supporting 400 office employees. Outline a maintenance runbook minimizing downtime and ensuring safe rollback.',
    instructions: [
      'Cover pre-maintenance change approval, off-hours window, verified config backups, and SHA-256 firmware checksum check.',
      'Upgrade one redundant switch (`SW-B`) at a time while `SW-A` carries live traffic, verify health/OSPF/LACP convergence before touching `SW-A`, and document rollback.',
    ],
    inputLabel: 'Switch maintenance runbook',
    inputPlaceholder: '1. Pre-checks & backups...\n2. Rolling upgrade SW-B then SW-A...\n3. Verification & rollback...',
    expectedOutputOrCriteria: 'Sequences change ticket, backups, checksums, rolling one-switch-at-a-time upgrade, verification, and rollback.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Schedules approved maintenance window, notifies stakeholders, and backs up running configs + verifies image checksum',
        'Upgrades one redundant switch (`SW-B`) first while `SW-A` maintains production connectivity',
        'Validates routing/switching convergence, STP/LACP, and connectivity before upgrading `SW-A`',
        'Defines clear rollback trigger and procedure to boot the previous firmware image if checks fail',
      ],
    },
    hints: [
      'Never reboot both redundant switches simultaneously!',
    ],
    solution:
      '1. **Prep**: Schedule an approved off-hours window, back up running configs off-box, verify firmware SHA-256 hash, and stage boot variables.\n2. **Rolling Patch**: Patch and reboot `SW-B` first while `SW-A` carries 100% of traffic; verify `SW-B` OSPF/LACP/STP health before upgrading `SW-A`.\n3. **Rollback Plan**: Retain the previous known-good OS image in flash so `boot system` reverts cleanly if post-upgrade checks fail.',
    solutionExplanation: 'Rolling upgrades across redundant pairs turn major firmware patches into zero-outage events.',
  },
  {
    id: 'net-infra-t18-p2',
    orderInTopic: 2,
    title: 'Distinguish Preventive Maintenance, Disaster Recovery, and Business Continuity',
    domainId: 'networking-infrastructure',
    stageId: 'net-infra-stage-18',
    topicId: 'net-infra-t18',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Differentiate proactive maintenance, technical IT Disaster Recovery (DR), and organizational Business Continuity (BCP).',
    problemStatement:
      'Contrast **Disaster Recovery (DR)** vs. **Business Continuity Planning (BCP)** during a severe building power/ISP outage, and explain why **preventive maintenance** (UPS battery tests, spare optics, log reviews) reduces DR activations.',
    instructions: [
      'Define DR (technical restoration of IT infrastructure, backups, and network services) vs. BCP (keeping essential business operations running through the disruption, e.g., remote work/alternate site).',
      'Explain how preventive maintenance catches failing disks, weak UPS batteries, or overheating fans before outages happen.',
    ],
    inputLabel: 'DR vs BCP & preventive maintenance answer',
    inputPlaceholder: 'DR restores IT systems/data... BCP keeps overall business processes operating... Preventive maintenance...',
    expectedOutputOrCriteria: 'Distinguishes technical DR vs organizational BCP and explains proactive failure prevention.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Distinguishes DR (IT recovery) vs BCP (business operations)', regexSource: '(dr|disaster recovery).*(bcp|business continuity)|(bcp|business continuity).*(dr|disaster recovery)', flags: 'is' },
        { label: 'Explains proactive preventive maintenance checks', regexSource: 'preventive|ups|proactive|before.*fail|hardware', flags: 'i' },
      ],
    },
    hints: [
      'DR brings servers and networks back up; BCP keeps employees serving customers even while the building is offline.',
    ],
    solution:
      '**Disaster Recovery (DR)** focuses on the technical recovery of IT systems, data backups, and network connectivity after an outage. **Business Continuity Planning (BCP)** is broader—ensuring critical business operations keep functioning during the crisis (such as shifting staff to remote VPN/cloud apps while the building is offline). Routine **preventive maintenance** (testing UPS batteries, checking SMART disk alerts, cleaning cooling fans, and verifying backup restores) catches degrading hardware early so minor faults never escalate into full disasters.',
    solutionExplanation: 'Preventive maintenance lowers outage frequency while tested DR and BCP plans protect organizational survival.',
  },
];
