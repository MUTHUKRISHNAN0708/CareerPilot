import { TopicPracticeExercise } from './types';

export const CLOUD_DEVOPS_PRACTICE_EXERCISES: TopicPracticeExercise[] = [
  // Stage 1: Computer and Operating System Fundamentals
  {
    id: 'cloud-devops-t1-p1',
    orderInTopic: 1,
    title: 'Diagnose CPU vs. RAM vs. Disk Bottlenecks on a Build Server',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-1',
    topicId: 'cloud-devops-t1',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Relate CPU, RAM/swap, and storage I/O symptoms to server sizing and resource limits.',
    problemStatement:
      'A CI build node freezes during Docker image compilation: available RAM drops to 50 MB, Linux swap usage hits 100%, and disk I/O spikes while CPU sits at 18%. Which hardware resource is the primary bottleneck and why?',
    instructions: [
      'Identify **RAM (memory)** exhaustion causing heavy swap thrashing on disk.',
      'Explain why upgrading RAM (or capping parallel build workers) fixes the thrashing even though CPU is idle at 18%.',
    ],
    inputLabel: 'Resource bottleneck diagnosis',
    inputPlaceholder: 'Primary bottleneck is RAM... Swap thrashing causes disk I/O wait while CPU sits idle...',
    expectedOutputOrCriteria: 'Identifies RAM exhaustion / swap thrashing and proposes increasing RAM or limiting build memory.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies RAM / memory exhaustion', regexSource: '\\bram\\b|memory', flags: 'i' },
        { label: 'Explains swap thrashing / disk paging', regexSource: 'swap|thrash|paging', flags: 'i' },
      ],
    },
    hints: [
      'When physical RAM fills up, the OS swaps memory pages to slower disk storage, leaving the CPU waiting on I/O.',
    ],
    solution:
      'The primary bottleneck is **RAM (memory)**. Exhausting physical RAM forces the OS to thrash pages back and forth to slow disk swap space, spiking disk I/O while the CPU sits mostly idle waiting on memory pages. Fix it by sizing the VM with more RAM or limiting concurrent build jobs.',
    solutionExplanation: 'Distinguishing CPU-bound vs. memory-swap-bound symptoms avoids throwing extra vCPUs at an out-of-memory problem.',
  },
  {
    id: 'cloud-devops-t1-p2',
    orderInTopic: 2,
    title: 'Distinguish Absolute vs. Relative Paths in CLI Workflows',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-1',
    topicId: 'cloud-devops-t1',
    difficulty: 'Beginner',
    format: 'output_prediction',
    estimatedMinutes: 5,
    learningObjective: 'Navigate OS directories accurately using absolute (`/`) vs. relative (`..`) paths.',
    problemStatement:
      'Your shell current working directory is `/home/devops/app/src`. After running `cd ../config`, what is the exact full directory path printed by `pwd`?',
    instructions: [
      'Enter ONLY the exact resulting directory path (e.g. `/home/devops/...`).',
    ],
    inputLabel: 'Resulting pwd path',
    inputPlaceholder: 'e.g., /home/devops/app/config',
    expectedOutputOrCriteria: 'Exact path /home/devops/app/config.',
    validation: {
      kind: 'exact_output',
      expectedValues: ['/home/devops/app/config'],
      caseSensitive: true,
      normalizeWhitespace: true,
    },
    hints: [
      '`..` moves up one parent directory from `src` to `app`, then enters `config`.',
    ],
    solution: '/home/devops/app/config',
    solutionExplanation: '`..` resolves up one directory from `/home/devops/app/src` to `/home/devops/app`, then enters `config`.',
  },

  // Stage 2: Networking Fundamentals
  {
    id: 'cloud-devops-t2-p1',
    orderInTopic: 1,
    title: 'Trace DNS, HTTP/HTTPS, and Port Routing for a Web API',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-2',
    topicId: 'cloud-devops-t2',
    difficulty: 'Beginner',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Trace how DNS records, public IPs, and TCP ports `80`/`443` connect clients to cloud web services.',
    problemStatement:
      'You point `api.myapp.example` via a DNS `A` record to `203.0.113.10`, where Nginx listens on TCP port `443` (HTTPS) and proxies to Node.js on `127.0.0.1:3000`. Explain why external browsers reach your app on `https://api.myapp.example` without typing `:3000`, and what happens if port `443` is blocked on the firewall.',
    instructions: [
      'Explain DNS resolving `api.myapp.example` to `203.0.113.10` and HTTPS defaulting to port `443`.',
      'Explain Nginx reverse-proxying local `:3000`, and note that blocking `443` causes connection timeouts from external clients.',
    ],
    inputLabel: 'DNS & port routing explanation',
    inputPlaceholder: 'DNS resolves to 203.0.113.10... HTTPS defaults to port 443... Nginx proxies to 3000...',
    expectedOutputOrCriteria: 'Explains DNS A-record resolution, default HTTPS port 443, reverse proxy to 3000, and firewall timeout.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains DNS A-record IP lookup', regexSource: 'dns.*203\\.0\\.113\\.10|a\\s*record', flags: 'is' },
        { label: 'Mentions HTTPS default port 443 & reverse proxy', regexSource: '443.*3000|reverse proxy', flags: 'is' },
        { label: 'Notes firewall timeout if 443 blocked', regexSource: 'timeout|unreachable|refused|block', flags: 'i' },
      ],
    },
    hints: [
      'HTTPS browsers implicitly connect to TCP port 443 unless another port is specified.',
    ],
    solution:
      'Browsers query DNS to resolve `api.myapp.example` to `203.0.113.10` and automatically connect to TCP port `443` for `https://`. Nginx terminates TLS on `443` and reverse-proxies requests locally to `127.0.0.1:3000`. If port `443` is blocked by a firewall, external clients fail with a connection timeout.',
    solutionExplanation: 'Reverse proxying on `443` keeps app ports internal while giving users clean HTTPS URLs.',
  },
  {
    id: 'cloud-devops-t2-p2',
    orderInTopic: 2,
    title: 'Check Service Listening Ports with `ss` or `curl`',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-2',
    topicId: 'cloud-devops-t2',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Verify HTTP endpoints and headers from the CLI during cloud connectivity debugging.',
    problemStatement:
      'Write a `curl` command that fetches ONLY HTTP response headers (`-I` or `--head`) from `https://api.myapp.example/health` to quickly inspect the HTTP status code without downloading a body.',
    instructions: [
      'Use `curl -I https://api.myapp.example/health` (or `curl --head ...`).',
    ],
    starterPrompt: '# Inspect HTTP response headers with curl\n',
    inputLabel: 'curl header check command',
    inputPlaceholder: 'curl -I https://api.myapp.example/health',
    expectedOutputOrCriteria: 'Uses curl -I or --head targeting https://api.myapp.example/health.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        'curl -I https://api.myapp.example/health',
        'curl --head https://api.myapp.example/health',
      ],
      caseSensitive: true,
      normalizeWhitespace: true,
    },
    hints: [
      '`-I` (capital i) performs an HTTP HEAD request and prints status and headers.',
    ],
    solution: 'curl -I https://api.myapp.example/health',
    solutionExplanation: '`curl -I` rapidly checks TLS handshake, redirects, and HTTP status codes in terminal troubleshooting.',
  },

  // Stage 3: Linux Administration
  {
    id: 'cloud-devops-t3-p1',
    orderInTopic: 1,
    title: 'Write a Linux Shell Script Checking Disk Usage & Service Health',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-3',
    topicId: 'cloud-devops-t3',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Automate routine Linux service status inspection using `systemctl` in a bash script.',
    problemStatement:
      'Write a short bash script starting with `#!/usr/bin/env bash` (or `#!/bin/bash`) that checks whether `nginx` is active using `systemctl is-active --quiet nginx`; if not, print `"nginx down"` and run `systemctl restart nginx`.',
    instructions: [
      'Start with a bash shebang (`#!/bin/bash` or `#!/usr/bin/env bash`).',
      'Check `if ! systemctl is-active --quiet nginx; then`.',
      'Echo a message and restart `nginx` with `systemctl restart nginx`.',
    ],
    starterPrompt: '#!/bin/bash\n# Check nginx service and restart if inactive\n',
    inputLabel: 'Bash service watchdog script',
    inputPlaceholder: '#!/bin/bash\nif ! systemctl is-active --quiet nginx; then ...',
    expectedOutputOrCriteria: 'Bash script checking systemctl is-active --quiet nginx and restarting if down.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Starts with bash shebang', regexSource: '^#!.*bash', flags: 'm' },
        { label: 'Checks systemctl is-active nginx', regexSource: 'systemctl\\s+is-active.*nginx', flags: '' },
        { label: 'Restarts nginx with systemctl restart', regexSource: 'systemctl\\s+restart\\s+nginx', flags: '' },
      ],
    },
    hints: [
      '`systemctl is-active --quiet nginx` exits with code `0` when active and non-zero otherwise.',
    ],
    solution:
      '#!/bin/bash\nif ! systemctl is-active --quiet nginx; then\n  echo "nginx down - restarting"\n  systemctl restart nginx\nfi',
    solutionExplanation: 'Exit-code conditionals paired with `systemctl` form the foundation of reliable Linux ops scripts.',
  },
  {
    id: 'cloud-devops-t3-p2',
    orderInTopic: 2,
    title: 'Fix Linux Ownership and Service Port Diagnostics',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-3',
    topicId: 'cloud-devops-t3',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Update directory ownership cleanly with `chown -R` after deploying web files as root.',
    problemStatement:
      'Static assets in `/var/www/app` are owned by `root:root`, preventing the `www-data` web worker from reading/writing uploads. Write the exact Linux command to recursively change ownership of `/var/www/app` to user `www-data` and group `www-data`.',
    instructions: [
      'Use `chown -R www-data:www-data /var/www/app` (with optional `sudo`).',
    ],
    starterPrompt: '# Fix recursive ownership on /var/www/app\n',
    inputLabel: 'Linux chown command',
    inputPlaceholder: 'sudo chown -R www-data:www-data /var/www/app',
    expectedOutputOrCriteria: 'Uses chown -R www-data:www-data /var/www/app.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses chown -R recursively', regexSource: 'chown\\s+(-R|-r)\\s+www-data:www-data\\s+/var/www/app', flags: '' },
      ],
    },
    hints: [
      'Remember `-R` applies ownership recursively to subdirectories and files.',
    ],
    solution: 'sudo chown -R www-data:www-data /var/www/app',
    solutionExplanation: 'Recursive `chown` ensures service accounts like `www-data` own deployed directories cleanly without resorting to unsafe `chmod 777`.',
  },

  // Stage 4: Git and GitHub
  {
    id: 'cloud-devops-t4-p1',
    orderInTopic: 1,
    title: 'Execute a Clean Feature Branch, Commit, and Push Git Workflow',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-4',
    topicId: 'cloud-devops-t4',
    difficulty: 'Beginner',
    format: 'code_challenge',
    estimatedMinutes: 7,
    learningObjective: 'Isolate changes on feature branches and push to GitHub for Pull Request review.',
    problemStatement:
      'Write the sequence of three Git commands to: (1) create and switch to a branch named `feat/healthcheck`, (2) stage and commit all changes with message `"Add healthcheck endpoint"`, and (3) push the branch to `origin`.',
    instructions: [
      'Create/checkout `feat/healthcheck` (`git checkout -b` or `git switch -c`).',
      'Stage and commit (`git add` + `git commit -m`).',
      'Push (`git push -u origin feat/healthcheck` or `git push origin feat/healthcheck`).',
    ],
    starterPrompt: '# 1. Create branch feat/healthcheck\n# 2. Stage & commit\n# 3. Push to origin\n',
    inputLabel: 'Git workflow commands',
    inputPlaceholder: 'git switch -c feat/healthcheck\ngit add .\ngit commit -m "Add healthcheck endpoint"\ngit push -u origin feat/healthcheck',
    expectedOutputOrCriteria: 'Creates branch feat/healthcheck, stages + commits with message, and pushes to origin.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Creates & checks out feat/healthcheck', regexSource: 'git\\s+(checkout\\s+-b|switch\\s+-c)\\s+feat/healthcheck', flags: '' },
        { label: 'Commits with -m message', regexSource: 'git\\s+commit\\s+.*-m\\s+[\'"]Add healthcheck endpoint[\'"]', flags: '' },
        { label: 'Pushes branch to origin', regexSource: 'git\\s+push\\s+.*origin\\s+feat/healthcheck', flags: '' },
      ],
    },
    hints: [
      'Using `git push -u origin feat/healthcheck` sets upstream tracking for future pulls/pushes.',
    ],
    solution:
      'git switch -c feat/healthcheck\ngit add .\ngit commit -m "Add healthcheck endpoint"\ngit push -u origin feat/healthcheck',
    solutionExplanation: 'Feature branches + Pull Requests keep `main` deployable and trigger automated CI checks before merge.',
  },
  {
    id: 'cloud-devops-t4-p2',
    orderInTopic: 2,
    title: 'Resolve a Git Merge Conflict Safely',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-4',
    topicId: 'cloud-devops-t4',
    difficulty: 'Beginner',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Interpret `<<<<<<<`, `=======`, `>>>>>>>` conflict markers and complete a merge cleanly.',
    problemStatement:
      'After running `git merge main`, `config.env` displays:\n```\n<<<<<<< HEAD\nPORT=3000\n=======\nPORT=8080\n>>>>>>> main\n```\nYou decide the app must use `PORT=8080`. Describe the exact file edit and the two Git commands needed to finish the merge.',
    instructions: [
      'Remove all three conflict marker lines (`<<<<<<<`, `=======`, `>>>>>>>`) leaving only `PORT=8080`.',
      'Stage the resolved file with `git add config.env` and complete with `git commit`.',
    ],
    inputLabel: 'Merge conflict resolution steps',
    inputPlaceholder: 'Edit config.env to leave only PORT=8080 (remove markers), then run git add config.env && git commit...',
    expectedOutputOrCriteria: 'Removes conflict markers leaving PORT=8080, stages with git add, and commits.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Removes conflict markers leaving PORT=8080', regexSource: 'PORT=8080', flags: '' },
        { label: 'Mentions removing conflict markers', regexSource: 'marker|<<<<<<<|=======', flags: 'i' },
        { label: 'Stages with git add and commits', regexSource: 'git\\s+add.*git\\s+commit', flags: 's' },
      ],
    },
    hints: [
      'Leaving `<<<<<<< HEAD` in a config file will crash the app even if Git commits it!',
    ],
    solution:
      'Edit `config.env` to delete `<<<<<<< HEAD`, `PORT=3000`, `=======`, and `>>>>>>> main`, leaving strictly `PORT=8080`. Then mark the conflict resolved and finish the merge:\n\n```bash\ngit add config.env\ngit commit -m "Resolve PORT merge conflict"\n```',
    solutionExplanation: 'Resolving conflicts cleanly by stripping all markers and staging before committing keeps history accurate.',
  },

  // Stage 5: Cloud Computing Fundamentals
  {
    id: 'cloud-devops-t5-p1',
    orderInTopic: 1,
    title: 'Compare IaaS, PaaS, and SaaS Control vs. Management Trade-offs',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-5',
    topicId: 'cloud-devops-t5',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Match workloads accurately to IaaS, PaaS, and SaaS service models.',
    problemStatement:
      'Classify each workload into **IaaS**, **PaaS**, or **SaaS** and state one reason why:\n1. Deploying a Node.js web API where the cloud platform handles OS patching, runtime, and scaling while you push source code.\n2. Running custom kernel-level firewall software on a virtual Linux server you manage.\n3. Using cloud-hosted company email and calendar.',
    instructions: [
      'Map 1 -> PaaS, 2 -> IaaS, 3 -> SaaS.',
    ],
    inputLabel: 'Cloud service model classification',
    inputPlaceholder: '1. PaaS... 2. IaaS... 3. SaaS...',
    expectedOutputOrCriteria: 'Correctly classifies PaaS, IaaS, and SaaS with OS/runtime/control justification.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps 1 to PaaS', regexSource: '1\\.?.*paas', flags: 'is' },
        { label: 'Maps 2 to IaaS', regexSource: '2\\.?.*iaas', flags: 'is' },
        { label: 'Maps 3 to SaaS', regexSource: '3\\.?.*saas', flags: 'is' },
      ],
    },
    hints: [
      'Higher abstraction (SaaS) reduces ops maintenance; lower abstraction (IaaS) gives full OS control.',
    ],
    solution:
      '1. **PaaS**: manages OS and runtime infrastructure so developers deploy code quickly.\n2. **IaaS**: gives full virtual server and OS/kernel control when custom networking or low-level configuration is required.\n3. **SaaS**: ready-to-use software consumed directly by end users with zero server management.',
    solutionExplanation: 'Choosing PaaS when you do not need OS-level customization dramatically lowers operational toil.',
  },
  {
    id: 'cloud-devops-t5-p2',
    orderInTopic: 2,
    title: 'Design Multi-AZ Resilience Using Regions and Availability Zones',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-5',
    topicId: 'cloud-devops-t5',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Explain why spreading instances across Availability Zones protects against data-center failures.',
    problemStatement:
      'A web startup launches two identical app servers and a primary + standby database inside `us-east-1a` only. Why does putting both servers in one **Availability Zone (AZ)** still leave a single point of failure, and how do **Regions** differ from **AZs**?',
    instructions: [
      'Explain that an AZ is an isolated data center facility (independent power/cooling/networking) within a Region.',
      'Recommend distributing app servers and database standby across at least two AZs (`us-east-1a` and `us-east-1b`), while keeping low latency within the same Region.',
    ],
    inputLabel: 'Region vs Availability Zone design',
    inputPlaceholder: 'Putting both servers in us-east-1a fails if that AZ goes down... Regions contain multiple AZs...',
    expectedOutputOrCriteria: 'Explains AZ data-center isolation vs geographical Region and spreads replicas across multiple AZs.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains AZ independence within a Region', regexSource: 'availability zone|az.*data center|isolated', flags: 'i' },
        { label: 'Spreads instances across multiple AZs', regexSource: 'multiple.*az|two.*az|us-east-1b|multi-az', flags: 'i' },
      ],
    },
    hints: [
      'A Region (e.g. `us-east-1`) is a geographic area containing multiple physically separated Availability Zones (`1a`, `1b`, `1c`).',
    ],
    solution:
      'An **Availability Zone (AZ)** represents one or more isolated physical data centers with independent power and networking inside a broader geographic **Region**. Placing both servers in `us-east-1a` fails completely if that facility loses power or fiber. Distribute app instances behind a load balancer and enable a Multi-AZ database standby across at least two AZs (`us-east-1a` and `us-east-1b`) for high availability without cross-region latency.',
    solutionExplanation: 'Multi-AZ deployment is the standard building block for fault-tolerant cloud applications.',
  },

  // Stage 6: Cloud Platform Fundamentals
  {
    id: 'cloud-devops-t6-p1',
    orderInTopic: 1,
    title: 'Use Cloud CLI and IAM Roles Safely Instead of Long-Lived Root Keys',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-6',
    topicId: 'cloud-devops-t6',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Apply IAM least-privilege roles and short-lived credentials instead of root accounts or permanent admin keys.',
    problemStatement:
      'An engineer generates an AWS **root account** access key and pastes it into a shared EC2 script that lists S3 objects (`aws s3 ls`). Explain two major IAM security mistakes here and how **IAM Roles** fix them.',
    instructions: [
      'Never use the root account for programmatic/daily tasks—create scoped IAM users/roles instead.',
      'Attach an **IAM Instance Role** with least-privilege S3 permissions so temporary credentials rotate automatically without hardcoded keys.',
    ],
    inputLabel: 'Cloud IAM & CLI security fix',
    inputPlaceholder: '1. Never use root access keys... 2. Attach a least-privilege IAM Role...',
    expectedOutputOrCriteria: 'Forbids root keys/hardcoded credentials and assigns a least-privilege IAM Role.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Forbids root account access keys', regexSource: 'root', flags: 'i' },
        { label: 'Recommends IAM Role with temporary credentials', regexSource: 'iam\\s+role|instance\\s+role|role', flags: 'i' },
        { label: 'Applies least privilege', regexSource: 'least[- ]privilege', flags: 'i' },
      ],
    },
    hints: [
      'Compute instances should assume temporary IAM Roles rather than storing static `.csv` API keys on disk.',
    ],
    solution:
      '1. Never create programmatic access keys on the cloud **root account**, which holds unrestricted billing and account-deletion powers.\n2. Never paste static keys into scripts. Attach a least-privilege **IAM Role** directly to the EC2/cloud instance so the Cloud CLI automatically fetches short-lived, auto-rotating credentials scoped strictly to `s3:ListBucket` / `s3:GetObject`.',
    solutionExplanation: 'IAM Roles eliminate static credential leaks across virtual machines and CI runners.',
  },
  {
    id: 'cloud-devops-t6-p2',
    orderInTopic: 2,
    title: 'Automate Cloud Storage Inspection via Cloud CLI Command',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-6',
    topicId: 'cloud-devops-t6',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 6,
    learningObjective: 'Query cloud resources consistently using Cloud CLI syntax (`aws s3 ls` / `gsutil` / `az`).',
    problemStatement:
      'Write the AWS CLI command to recursively list all objects inside an S3 bucket named `prod-app-backups` (`aws s3 ls s3://prod-app-backups --recursive`).',
    instructions: [
      'Include `aws s3 ls`, `s3://prod-app-backups`, and `--recursive`.',
    ],
    starterPrompt: '# Recursively list objects in s3://prod-app-backups\n',
    inputLabel: 'AWS CLI S3 list command',
    inputPlaceholder: 'aws s3 ls s3://prod-app-backups --recursive',
    expectedOutputOrCriteria: 'Valid aws s3 ls s3://prod-app-backups --recursive command.',
    validation: {
      kind: 'exact_output',
      expectedValues: [
        'aws s3 ls s3://prod-app-backups --recursive',
        'aws s3 ls s3://prod-app-backups/ --recursive',
      ],
      caseSensitive: true,
      normalizeWhitespace: true,
    },
    hints: [
      'Pass `--recursive` after the `s3://bucket-name` URI.',
    ],
    solution: 'aws s3 ls s3://prod-app-backups --recursive',
    solutionExplanation: 'Scriptable Cloud CLI commands form the bridge between manual console clicks and automated runbooks.',
  },

  // Stage 7: Cloud Compute and Storage
  {
    id: 'cloud-devops-t7-p1',
    orderInTopic: 1,
    title: 'Select Object vs. Block vs. File Storage for Cloud Workloads',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-7',
    topicId: 'cloud-devops-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Choose Object Storage (S3/GCS), Block Storage (EBS), or Shared File Storage (EFS) per workload.',
    problemStatement:
      'Assign **Object Storage**, **Block Storage**, or **Shared File Storage** to each requirement:\n1. Storing 5 TB of user-uploaded MP4 videos and static assets accessed via HTTP URLs.\n2. Attaching a low-latency OS boot volume and PostgreSQL data disk to a single VM.\n3. Mounting one shared POSIX directory simultaneously across 6 auto-scaled Linux web servers.',
    instructions: [
      'Map 1 -> Object Storage, 2 -> Block Storage, 3 -> Shared File Storage.',
    ],
    inputLabel: 'Cloud storage selection',
    inputPlaceholder: '1. Object Storage... 2. Block Storage... 3. Shared File Storage...',
    expectedOutputOrCriteria: 'Correctly maps Object (S3), Block (EBS), and Shared File (EFS/NFS) storage.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Maps 1 to Object storage', regexSource: '1\\.?.*object', flags: 'is' },
        { label: 'Maps 2 to Block storage', regexSource: '2\\.?.*block', flags: 'is' },
        { label: 'Maps 3 to File/NFS/EFS storage', regexSource: '3\\.?.*(file|efs|nfs)', flags: 'is' },
      ],
    },
    hints: [
      'S3/GCS = Object; EBS = Block disk for one VM; EFS/NFS = shared multi-VM file system.',
    ],
    solution:
      '1. **Object Storage (S3/GCS/Blob)**: cost-effective, infinitely scalable HTTP access for large unstructured MP4 files.\n2. **Block Storage (EBS/Persistent Disk)**: high-IOPS low-latency attached virtual disk for OS volumes and databases.\n3. **Shared File Storage (EFS/Azure Files)**: POSIX NFS mount shared concurrently by multiple EC2/VM instances.',
    solutionExplanation: 'Selecting the right cloud storage tier optimizes latency, durability, and monthly storage cost.',
  },
  {
    id: 'cloud-devops-t7-p2',
    orderInTopic: 2,
    title: 'Verify Snapshots vs. Ephemeral Instance Store Backups',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-7',
    topicId: 'cloud-devops-t7',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 6,
    learningObjective: 'Avoid losing data on ephemeral instance storage and configure automated snapshot backups.',
    problemStatement:
      'A developer stores uploaded invoices on a VM\'s local ephemeral instance store (`/mnt/ephemeral`) with no snapshots or external storage, and stops/terminates the VM during maintenance—losing every invoice. Explain why ephemeral storage lost the data and how to redesign persistence safely.',
    instructions: [
      'Explain that ephemeral instance store is tied to the physical host and wiped on stop/termination.',
      'Recommend storing user uploads in durable Object Storage (S3/GCS) with versioning and enabling automated snapshots for persistent block disks.',
    ],
    inputLabel: 'Persistence & backup fix',
    inputPlaceholder: 'Ephemeral storage wipes on stop/termination... Move uploads to Object Storage and enable snapshots...',
    expectedOutputOrCriteria: 'Explains ephemeral data loss on stop/termination and moves uploads to durable Object Storage + automated snapshots.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains ephemeral disk resets on stop/terminate', regexSource: 'ephemeral|temporary|stop|terminat|host', flags: 'i' },
        { label: 'Uses Object Storage / persistent disk + snapshots', regexSource: '(object storage|s3|gcs).*(snapshot|version|backup)|(snapshot|backup).*(object storage|s3)', flags: 'is' },
      ],
    },
    hints: [
      'Only root/persistent block volumes survive stop/start, and shared uploads should live outside individual VMs in Object Storage.',
    ],
    solution:
      'Ephemeral instance store lives on temporary local host hardware and is wiped whenever a VM stops or terminates. Store user-uploaded invoices in durable **Object Storage** (S3/Cloud Storage with versioning enabled) so files survive VM replacement, and schedule automated **snapshots** for any persistent database/block volumes.',
    solutionExplanation: 'Decoupling stateful uploads from compute VMs makes instances disposable and auto-scalable.',
  },

  // Stage 8: Cloud Networking and Security
  {
    id: 'cloud-devops-t8-p1',
    orderInTopic: 1,
    title: 'Design Public vs. Private Subnet Routing in a Cloud VPC',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-8',
    topicId: 'cloud-devops-t8',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Place load balancers in public subnets and databases/apps in private subnets with proper route tables.',
    problemStatement:
      'Design a 2-tier VPC architecture for a web API and RDS PostgreSQL database inside `10.0.0.0/16`: specify which resources go in the **Public Subnet** vs. **Private Subnet**, what gateway (`Internet Gateway` vs. `NAT Gateway`) each route table uses for `0.0.0.0/0`, and which **Security Group** rule protects the database.',
    instructions: [
      'Place the Application Load Balancer (and NAT Gateway) in the **Public Subnet** routing `0.0.0.0/0` to the **Internet Gateway (IGW)**.',
      'Place App VMs and RDS DB in **Private Subnets** routing outbound `0.0.0.0/0` (for OS patches) through a **NAT Gateway**—with NO public IPs on the DB.',
      'Configure the DB Security Group to accept TCP `5432` ONLY from the **App Security Group** (not `0.0.0.0/0`).',
    ],
    inputLabel: 'VPC subnet & security group design',
    inputPlaceholder: 'Public subnet (IGW): Load Balancer... Private subnet (NAT): App & DB... DB SG: port 5432 from App SG only...',
    expectedOutputOrCriteria: 'Separates public IGW tier from private NAT tier and chains DB Security Group port 5432 to App SG.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Routes public subnet via Internet Gateway', regexSource: 'public.*internet gateway|igw', flags: 'is' },
        { label: 'Places App/DB in private subnet with NAT', regexSource: 'private.*(db|database|rds).*nat|nat.*private', flags: 'is' },
        { label: 'Restricts DB port 5432 to App Security Group', regexSource: '5432.*security group|security group.*5432', flags: 'is' },
      ],
    },
    hints: [
      'Security Groups can reference another Security Group ID as the source instead of broad CIDR blocks.',
    ],
    solution:
      '- **Public Subnet** (`0.0.0.0/0 -> Internet Gateway`): hosts the Application Load Balancer and NAT Gateway.\n- **Private Subnets** (`0.0.0.0/0 -> NAT Gateway` for outbound updates only): hosts backend app instances and the PostgreSQL RDS database (with public access disabled).\n- **Security Groups**: ALB accepts `443` from `0.0.0.0/0`; App SG accepts app port only from ALB SG; Database SG accepts TCP `5432` strictly from App SG.',
    solutionExplanation: 'Public load balancers + private compute/database subnets + chained Security Groups form the standard secure cloud VPC pattern.',
  },
  {
    id: 'cloud-devops-t8-p2',
    orderInTopic: 2,
    title: 'Debug a Private Subnet Outbound apt-get Timeout',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-8',
    topicId: 'cloud-devops-t8',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 6,
    learningObjective: 'Troubleshoot VPC route table and NAT Gateway placement mistakes.',
    problemStatement:
      'An EC2 instance in a private subnet needs to run `apt update` over the internet. You deployed a NAT Gateway in the **same private subnet** and pointed `0.0.0.0/0 -> nat-gw` in the private route table, yet `apt update` still hangs. What is wrong with the NAT Gateway placement?',
    instructions: [
      'Explain that a NAT Gateway must sit inside a **public subnet** (which routes `0.0.0.0/0` to an Internet Gateway) so its traffic can reach the internet.',
    ],
    inputLabel: 'NAT Gateway placement fix',
    inputPlaceholder: 'The NAT Gateway was placed in a private subnet... Move it into a public subnet with an IGW route...',
    expectedOutputOrCriteria: 'Moves NAT Gateway into a public subnet with route to the Internet Gateway.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Places NAT Gateway in a public subnet', regexSource: 'public\\s+subnet', flags: 'i' },
        { label: 'References Internet Gateway route', regexSource: 'internet gateway|igw', flags: 'i' },
      ],
    },
    hints: [
      'A NAT Gateway inside a private subnet has no path to the Internet Gateway itself!',
    ],
    solution:
      'A NAT Gateway placed inside a private subnet cannot reach the internet itself. Move the NAT Gateway into a **public subnet** whose route table points `0.0.0.0/0` to the **Internet Gateway**, while keeping the private subnet\'s `0.0.0.0/0` route pointing to that NAT Gateway.',
    solutionExplanation: 'Remember: NAT Gateways always live in public subnets on behalf of private subnets.',
  },

  // Stage 9: Docker and Container Fundamentals
  {
    id: 'cloud-devops-t9-p1',
    orderInTopic: 1,
    title: 'Write a Clean Node.js Dockerfile with Layer Caching',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-9',
    topicId: 'cloud-devops-t9',
    difficulty: 'Intermediate',
    format: 'code_challenge',
    estimatedMinutes: 9,
    learningObjective: 'Author a Dockerfile copying `package*.json` before source code to maximize Docker layer caching.',
    problemStatement:
      'Write a `Dockerfile` for a Node 20 app using `FROM node:20-alpine`, setting `WORKDIR /app`, copying `package*.json` first and running `npm ci --omit=dev` (or `npm install`), then copying the rest of the code (`COPY . .`), exposing port `3000`, and running `CMD ["node", "server.js"]`.',
    instructions: [
      'Copy `package*.json` and install dependencies BEFORE `COPY . .`.',
      'Include `WORKDIR /app`, `EXPOSE 3000`, and `CMD ["node", "server.js"]`.',
    ],
    starterPrompt: 'FROM node:20-alpine\n# Complete cache-friendly Dockerfile',
    inputLabel: 'Dockerfile',
    inputPlaceholder: 'FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev...',
    expectedOutputOrCriteria: 'Cache-ordered Dockerfile copying package*.json -> npm ci/install -> COPY . . -> EXPOSE -> CMD.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Starts from node:20-alpine', regexSource: 'FROM\\s+node:20', flags: '' },
        { label: 'Sets WORKDIR /app', regexSource: 'WORKDIR\\s+/app', flags: '' },
        { label: 'Copies package*.json before npm install/ci', regexSource: 'COPY\\s+package.*RUN\\s+npm\\s+(ci|install).*COPY\\s+\\.\\s+\\.', flags: 's' },
        { label: 'Defines CMD', regexSource: 'CMD\\s+\\[', flags: '' },
      ],
    },
    hints: [
      'Putting `COPY . .` before `RUN npm ci` invalidates the dependency cache on every single code edit.',
    ],
    solution:
      'FROM node:20-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\nCOPY . .\nEXPOSE 3000\nCMD ["node", "server.js"]',
    solutionExplanation: 'Ordering Dockerfile instructions from least-frequently changed (OS, dependencies) to most-frequently changed (source code) speeds builds dramatically.',
  },
  {
    id: 'cloud-devops-t9-p2',
    orderInTopic: 2,
    title: 'Connect App + Postgres Containers with Docker Compose & Named Volumes',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-9',
    topicId: 'cloud-devops-t9',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Persist database files across container restarts with named volumes and Docker DNS service names.',
    problemStatement:
      'In a `docker-compose.yml` running `api` and `db` (`postgres:16-alpine`), (1) what hostname should `api` use in `DATABASE_URL` instead of `localhost`, and (2) why must `db` mount a named volume like `pgdata:/var/lib/postgresql/data`?',
    instructions: [
      'Specify `db` (the Compose service name) as the hostname instead of `localhost`.',
      'Explain that container layers are ephemeral—without a named volume, `docker compose down` deletes all database rows.',
    ],
    inputLabel: 'Docker Compose networking & volume answer',
    inputPlaceholder: 'Use hostname "db"... Named volume pgdata persists data across container restarts/rebuilds...',
    expectedOutputOrCriteria: 'Uses service name db for DNS and explains named volume persistence.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Compose service name db instead of localhost', regexSource: 'service name|\\bdb\\b.*localhost|localhost.*\\bdb\\b', flags: 'is' },
        { label: 'Explains named volume persistence across container recreation', regexSource: 'volume.*(persist|preserv|ephemeral|down|lost|delete)', flags: 'is' },
      ],
    },
    hints: [
      'Each container has its own network namespace, so `localhost` inside `api` points only to `api`!',
    ],
    solution:
      '1. `api` must connect to hostname `db` (Docker Compose\'s internal DNS resolves service names on the shared bridge network), because `localhost` inside `api` refers only to the `api` container itself.\n2. Container file systems are ephemeral and destroyed when containers are replaced; mounting a named volume (`pgdata:/var/lib/postgresql/data`) preserves database records across restarts and upgrades.',
    solutionExplanation: 'Docker service DNS and named volumes make multi-container stacks reproducible and safe.',
  },

  // Stage 10: Application Deployment
  {
    id: 'cloud-devops-t10-p1',
    orderInTopic: 1,
    title: 'Configure an Nginx Reverse Proxy with HTTPS Redirect',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-10',
    topicId: 'cloud-devops-t10',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Proxy public HTTPS web traffic cleanly to an internal application port and forward client headers.',
    problemStatement:
      'Write the core `location /` Nginx reverse-proxy directives forwarding incoming traffic for `app.example.com` to a Node.js server listening on `http://127.0.0.1:3000` while preserving the original `Host` header.',
    instructions: [
      'Include `proxy_pass http://127.0.0.1:3000;`.',
      'Include `proxy_set_header Host $host;`.',
    ],
    starterPrompt: 'location / {\n  # Forward to Node.js on port 3000\n}',
    inputLabel: 'Nginx location block',
    inputPlaceholder: 'location / {\n  proxy_pass http://127.0.0.1:3000;\n  proxy_set_header Host $host;\n}',
    expectedOutputOrCriteria: 'Configures proxy_pass http://127.0.0.1:3000 and proxy_set_header Host $host.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Proxies to http://127.0.0.1:3000', regexSource: 'proxy_pass\\s+http://127\\.0\\.0\\.1:3000;', flags: '' },
        { label: 'Preserves Host header', regexSource: 'proxy_set_header\\s+Host\\s+\\$host;', flags: '' },
      ],
    },
    hints: [
      'Remember trailing semicolons `;` on every Nginx directive!',
    ],
    solution:
      'location / {\n  proxy_pass http://127.0.0.1:3000;\n  proxy_set_header Host $host;\n  proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n  proxy_set_header X-Forwarded-Proto $scheme;\n}',
    solutionExplanation: 'Nginx handles TLS termination, compression, and static caching while forwarding real client headers to backend services.',
  },
  {
    id: 'cloud-devops-t10-p2',
    orderInTopic: 2,
    title: 'Debug a 502 Bad Gateway Error After Deployment',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-10',
    topicId: 'cloud-devops-t10',
    difficulty: 'Intermediate',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Diagnose common deployment failures (`502 Bad Gateway`, missing env vars, localhost bind mismatch).',
    problemStatement:
      'Right after deploying an app behind Nginx, users get `HTTP 502 Bad Gateway`. Explain two likely root causes and the exact two Linux commands (`systemctl`/`journalctl` or `ss`) you run on the server to find why Nginx cannot reach the upstream app.',
    instructions: [
      'Note causes: upstream backend service crashed (e.g., missing env var `DATABASE_URL`) or is listening on the wrong port.',
      'Check app logs (`journalctl -u myapp -n 50` or container logs) and listening sockets (`ss -tulpn` / `curl localhost:3000`).',
    ],
    inputLabel: '502 Bad Gateway troubleshooting',
    inputPlaceholder: '502 means Nginx could not reach upstream... Inspect logs with journalctl and ports with ss -tulpn...',
    expectedOutputOrCriteria: 'Identifies upstream crash/port mismatch and checks service logs + listening sockets.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Explains upstream process down or wrong port', regexSource: 'upstream|crashed|not running|wrong port|env', flags: 'i' },
        { label: 'Inspects logs and sockets', regexSource: '(journalctl|logs).*(ss\\s|netstat|curl|systemctl)|(ss\\s|curl).*(journalctl|logs)', flags: 'is' },
      ],
    },
    hints: [
      '`502` means the reverse proxy (Nginx) IS running, but the backend app behind it failed or refused the connection.',
    ],
    solution:
      '`502 Bad Gateway` means Nginx is up, but the upstream backend process is unreachable—commonly because the app crashed on startup (e.g., missing environment variable) or listens on a different port than `proxy_pass`. Run `journalctl -u myapp -n 50` (or `docker logs`) to read the crash traceback, and `ss -tulpn` / `curl -i http://127.0.0.1:3000` to verify whether the app is actually listening.',
    solutionExplanation: 'Checking upstream logs and bound sockets separates Nginx proxy issues from backend crashes immediately.',
  },

  // Stage 11: CI/CD Fundamentals
  {
    id: 'cloud-devops-t11-p1',
    orderInTopic: 1,
    title: 'Write a GitHub Actions CI Workflow Running Lint, Tests, and Build',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-11',
    topicId: 'cloud-devops-t11',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Automate pull-request verification gates in `.github/workflows/ci.yml`.',
    problemStatement:
      'Complete a GitHub Actions YAML workflow that triggers on `push` and `pull_request` to `main`, runs on `ubuntu-latest`, checks out code (`actions/checkout@v4`), installs dependencies (`npm ci`), and runs `npm test` and `npm run build`.',
    instructions: [
      'Specify `on: [push, pull_request]` (or mapping targeting `main`).',
      'Use `runs-on: ubuntu-latest` and `actions/checkout@v4`.',
      'Run `npm ci`, `npm test`, and `npm run build`.',
    ],
    starterPrompt: 'name: CI\non:\n  # Trigger on push & pull_request\njobs:\n  build:\n    # Add runs-on and steps',
    inputLabel: 'GitHub Actions YAML',
    inputPlaceholder: 'name: CI\non: [push, pull_request]\njobs:\n  build:\n    runs-on: ubuntu-latest...',
    expectedOutputOrCriteria: 'Valid GitHub Actions workflow triggering on push/PR with checkout, npm ci, npm test, npm run build.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Triggers on push and pull_request', regexSource: 'push.*pull_request|pull_request.*push', flags: 'is' },
        { label: 'Runs on ubuntu-latest', regexSource: 'runs-on:\\s*ubuntu-latest', flags: '' },
        { label: 'Checks out repo with actions/checkout', regexSource: 'actions/checkout', flags: '' },
        { label: 'Runs npm ci, test, and build', regexSource: 'npm ci.*npm test.*npm run build', flags: 's' },
      ],
    },
    hints: [
      'Use `npm ci` instead of `npm install` in CI so builds match `package-lock.json` deterministically.',
    ],
    solution:
      'name: CI\non:\n  push:\n    branches: [main]\n  pull_request:\n    branches: [main]\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with:\n          node-version: 20\n      - run: npm ci\n      - run: npm test\n      - run: npm run build',
    solutionExplanation: 'Automated CI gates catch broken tests and build errors on every pull request before code reaches deployment.',
  },
  {
    id: 'cloud-devops-t11-p2',
    orderInTopic: 2,
    title: 'Design Safe Continuous Delivery vs. Continuous Deployment Rollbacks',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-11',
    topicId: 'cloud-devops-t11',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Distinguish Continuous Delivery vs. Continuous Deployment and automate safe release rollbacks.',
    problemStatement:
      'Contrast **Continuous Delivery** vs. **Continuous Deployment**, and explain how **immutable versioned image tags** (e.g., `:v1.4.2` or Git SHA instead of `:latest`) plus health checks enable a 30-second rollback after a bad production release.',
    instructions: [
      'Contrast Continuous Delivery (manual approval gate before prod) vs. Continuous Deployment (every passing commit ships automatically).',
      'Explain why immutable tags (`:git-sha`) let orchestration/CD redeploy the exact previous working artifact immediately.',
    ],
    inputLabel: 'CD & rollback strategy',
    inputPlaceholder: 'Continuous Delivery keeps a manual gate... Immutable tags allow...',
    expectedOutputOrCriteria: 'Distinguishes Delivery vs Deployment and explains immutable tags + health-check rollback.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Contrasts manual approval in Continuous Delivery vs auto deploy', regexSource: 'manual|approval', flags: 'i' },
        { label: 'Explains immutable image tags vs :latest', regexSource: 'immutable|sha|tag|latest', flags: 'i' },
        { label: 'Explains fast rollback on failed health check', regexSource: 'rollback|health', flags: 'i' },
      ],
    },
    hints: [
      'If every release uses `:latest`, rolling back is ambiguous because `:latest` was overwritten!',
    ],
    solution:
      '**Continuous Delivery** ensures every commit is tested and production-ready with an explicit manual approval gate before production release, whereas **Continuous Deployment** automatically ships every green pipeline build to production. Tagging containers with immutable Git SHAs or semver tags (never mutable `:latest`) and gating traffic swaps on `/health` readiness checks lets you roll back to the exact prior healthy release in seconds.',
    solutionExplanation: 'Immutable artifacts and automated readiness probes make production rollbacks predictable under pressure.',
  },

  // Stage 12: Infrastructure as Code and Monitoring
  {
    id: 'cloud-devops-t12-p1',
    orderInTopic: 1,
    title: 'Define an S3 Bucket Resource in Terraform and Inspect `terraform plan`',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-12',
    topicId: 'cloud-devops-t12',
    difficulty: 'Intermediate',
    format: 'architecture_config',
    estimatedMinutes: 9,
    learningObjective: 'Declare cloud infrastructure declaratively in HCL and preview changes before applying.',
    problemStatement:
      'Write a Terraform HCL `resource "aws_s3_bucket" "logs"` block creating a bucket named `"careerpilot-prod-logs"` and state the three sequential Terraform CLI commands to initialize providers, preview changes safely, and create the resource.',
    instructions: [
      'Write `resource "aws_s3_bucket" "logs" { bucket = "careerpilot-prod-logs" }`.',
      'List `terraform init`, `terraform plan`, and `terraform apply`.',
    ],
    starterPrompt: 'resource "aws_s3_bucket" "logs" {\n  # bucket name\n}\n# Commands: ...',
    inputLabel: 'Terraform HCL & CLI workflow',
    inputPlaceholder: 'resource "aws_s3_bucket" "logs" { bucket = "careerpilot-prod-logs" }\nterraform init -> terraform plan -> terraform apply',
    expectedOutputOrCriteria: 'Valid aws_s3_bucket HCL block plus init, plan, apply workflow.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines aws_s3_bucket resource', regexSource: 'resource\\s+"aws_s3_bucket"\\s+"logs"', flags: '' },
        { label: 'Sets bucket name', regexSource: 'bucket\\s*=\\s*"careerpilot-prod-logs"', flags: '' },
        { label: 'Sequences init, plan, apply', regexSource: 'terraform\\s+init.*terraform\\s+plan.*terraform\\s+apply', flags: 's' },
      ],
    },
    hints: [
      'Always inspect `terraform plan` before `apply` so unexpected resource deletions are caught beforehand.',
    ],
    solution:
      'resource "aws_s3_bucket" "logs" {\n  bucket = "careerpilot-prod-logs"\n}\n\n# Workflow:\n# 1. terraform init\n# 2. terraform plan\n# 3. terraform apply',
    solutionExplanation: 'Declarative IaC + `terraform plan` prevents manual console drift and lets teams code-review infrastructure changes.',
  },
  {
    id: 'cloud-devops-t12-p2',
    orderInTopic: 2,
    title: 'Connect Logs, Metrics, and Traces During Incident Investigation',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-12',
    topicId: 'cloud-devops-t12',
    difficulty: 'Intermediate',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Correlate the three pillars of observability (metrics, distributed traces, structured logs) when debugging latency spikes.',
    problemStatement:
      'An alert fires: `"Checkout p95 latency jumped from 180ms to 4.2s"`. Explain how you use **Metrics**, **Distributed Traces**, and **Structured Logs** together—in order—to pinpoint the slow database query or failing external API.',
    instructions: [
      'Start with **Metrics** (dashboards/alerts show *what* degraded and *when*).',
      'Inspect a **Distributed Trace** (spans show *which* microservice or DB call spent 4.0s).',
      'Query **Structured Logs** by `trace_id` / `request_id` to see the exact error message or SQL context (*why*).',
    ],
    inputLabel: 'Observability triage workflow',
    inputPlaceholder: '1. Metrics alert reveals... 2. Distributed traces isolate... 3. Logs filtered by trace_id explain...',
    expectedOutputOrCriteria: 'Uses Metrics (what/when) -> Traces (where/which span) -> Logs (why/error details).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses Metrics for symptom/threshold detection', regexSource: 'metric', flags: 'i' },
        { label: 'Uses Distributed Traces/spans to locate bottleneck', regexSource: 'trace|span', flags: 'i' },
        { label: 'Uses Logs/trace_id for root-cause details', regexSource: 'log', flags: 'i' },
      ],
    },
    hints: [
      'Metrics tell you *something is slow*; Traces tell you *which hop is slow*; Logs tell you *why that hop failed*.',
    ],
    solution:
      '1. **Metrics** confirm when p95 latency spiked and whether CPU, DB connections, or error rates rose alongside it.\n2. **Distributed Traces** visualize the end-to-end request waterfall across services and reveal which span (e.g., `POST /payments` or a DB query) consumed 4.0s.\n3. **Structured Logs** filtered by that `trace_id` expose the exact error stack trace, timeout, or unindexed query parameters explaining why.',
    solutionExplanation: 'Correlating metrics, traces, and logs shrinks Mean Time to Resolution (MTTR) from hours to minutes.',
  },

  // Stage 13: Kubernetes Fundamentals
  {
    id: 'cloud-devops-t13-p1',
    orderInTopic: 1,
    title: 'Author a Kubernetes Deployment & ClusterIP Service Manifest',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-13',
    topicId: 'cloud-devops-t13',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 10,
    learningObjective: 'Wire a Kubernetes `Deployment` (`replicas: 3`) to a `Service` using matching label selectors.',
    problemStatement:
      'Write a Kubernetes YAML snippet defining a `Deployment` named `web-api` (`replicas: 3`, label `app: web-api`, container port `8080`) AND a `Service` (`ClusterIP`) selecting `app: web-api` forwarding port `80` to `targetPort: 8080`.',
    instructions: [
      'Include `kind: Deployment` with `replicas: 3`, matching `selector.matchLabels.app: web-api`, and `template.metadata.labels.app: web-api`.',
      'Include `kind: Service` with `selector: app: web-api`, `port: 80`, and `targetPort: 8080`.',
    ],
    starterPrompt: 'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\n# Complete Deployment and Service YAML',
    inputLabel: 'Kubernetes Deployment + Service YAML',
    inputPlaceholder: 'apiVersion: apps/v1\nkind: Deployment...',
    expectedOutputOrCriteria: 'Valid Deployment (3 replicas, app: web-api) + Service (port 80 -> targetPort 8080).',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Defines Deployment with replicas: 3', regexSource: 'kind:\\s*Deployment.*replicas:\\s*3', flags: 's' },
        { label: 'Matches label app: web-api', regexSource: 'app:\\s*web-api', flags: '' },
        { label: 'Defines Service routing port 80 to targetPort 8080', regexSource: 'kind:\\s*Service.*port:\\s*80.*targetPort:\\s*8080', flags: 's' },
      ],
    },
    hints: [
      'Separate multiple manifests in one YAML file with `---`.',
    ],
    solution:
      'apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: web-api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: web-api\n  template:\n    metadata:\n      labels:\n        app: web-api\n    spec:\n      containers:\n        - name: web-api\n          image: ghcr.io/example/web-api:1.0.0\n          ports:\n            - containerPort: 8080\n---\napiVersion: v1\nkind: Service\nmetadata:\n  name: web-api-svc\nspec:\n  type: ClusterIP\n  selector:\n    app: web-api\n  ports:\n    - port: 80\n      targetPort: 8080',
    solutionExplanation: 'Services provide stable virtual DNS and load balancing across ephemeral Pod IPs managed by a Deployment.',
  },
  {
    id: 'cloud-devops-t13-p2',
    orderInTopic: 2,
    title: 'Debug a Kubernetes Pod Stuck in CrashLoopBackOff',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-13',
    topicId: 'cloud-devops-t13',
    difficulty: 'Advanced',
    format: 'debugging',
    estimatedMinutes: 7,
    learningObjective: 'Inspect Pod events, previous container logs, and ConfigMap/Secret mounts using `kubectl`.',
    problemStatement:
      'Running `kubectl get pods` shows `web-api-7d9f` in `CrashLoopBackOff`. Give the two `kubectl` diagnostic commands to view (1) Kubernetes events/exit reason and (2) logs from the crashed container instance (`--previous`).',
    instructions: [
      'Use `kubectl describe pod web-api-7d9f`.',
      'Use `kubectl logs web-api-7d9f --previous`.',
    ],
    starterPrompt: '# 1. Inspect pod events & exit status\n# 2. Read logs from crashed previous container\n',
    inputLabel: 'kubectl troubleshooting commands',
    inputPlaceholder: 'kubectl describe pod web-api-7d9f\nkubectl logs web-api-7d9f --previous',
    expectedOutputOrCriteria: 'Uses kubectl describe pod and kubectl logs --previous.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses kubectl describe pod', regexSource: 'kubectl\\s+describe\\s+pod\\s+web-api-7d9f', flags: '' },
        { label: 'Uses kubectl logs --previous', regexSource: 'kubectl\\s+logs\\s+.*web-api-7d9f.*--previous|kubectl\\s+logs\\s+--previous\\s+web-api-7d9f', flags: '' },
      ],
    },
    hints: [
      'Because a restarting container hasn\'t emitted much yet, `--previous` reads logs from the container right before it exited.',
    ],
    solution:
      'kubectl describe pod web-api-7d9f\nkubectl logs web-api-7d9f --previous',
    solutionExplanation: '`describe pod` reveals OOMKilled/ConfigMap errors and liveness probe failures, while `logs --previous` shows the app stack trace before exit.',
  },

  // Stage 14: Advanced Containerization
  {
    id: 'cloud-devops-t14-p1',
    orderInTopic: 1,
    title: 'Write a Multi-Stage Dockerfile Running as Non-Root User',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-14',
    topicId: 'cloud-devops-t14',
    difficulty: 'Advanced',
    format: 'code_challenge',
    estimatedMinutes: 10,
    learningObjective: 'Shrink production container images and attack surface using multi-stage builds and a non-root `USER`.',
    problemStatement:
      'Write a 2-stage Dockerfile for a TypeScript Node app: Stage 1 (`AS builder`) runs `npm ci` and `npm run build` producing `/app/dist`; Stage 2 starts from `node:20-alpine`, copies only `/app/dist` and production `node_modules` using `COPY --from=builder`, and switches to non-root `USER node` before `CMD`.',
    instructions: [
      'Name the first stage `FROM node:20-alpine AS builder`.',
      'Copy built artifacts into the runtime stage using `COPY --from=builder`.',
      'Drop root privileges with `USER node`.',
    ],
    starterPrompt: 'FROM node:20-alpine AS builder\n# Complete multi-stage Dockerfile with non-root USER node',
    inputLabel: 'Multi-stage Dockerfile',
    inputPlaceholder: 'FROM node:20-alpine AS builder\n...\nFROM node:20-alpine\nCOPY --from=builder...\nUSER node...',
    expectedOutputOrCriteria: 'Uses AS builder, COPY --from=builder, and USER node in second stage.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses named builder stage', regexSource: 'FROM\\s+.*AS\\s+builder', flags: 'i' },
        { label: 'Copies artifacts via --from=builder', regexSource: 'COPY\\s+--from=builder', flags: '' },
        { label: 'Runs as non-root USER', regexSource: 'USER\\s+node', flags: '' },
      ],
    },
    hints: [
      'Leaving TypeScript compilers and devDependencies out of the final image cuts size and CVEs drastically.',
    ],
    solution:
      'FROM node:20-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build && npm prune --omit=dev\n\nFROM node:20-alpine\nWORKDIR /app\nCOPY --from=builder /app/package*.json ./\nCOPY --from=builder /app/node_modules ./node_modules\nCOPY --from=builder /app/dist ./dist\nUSER node\nCMD ["node", "dist/server.js"]',
    solutionExplanation: 'Multi-stage builds + `USER node` produce small, hardened production container images.',
  },
  {
    id: 'cloud-devops-t14-p2',
    orderInTopic: 2,
    title: 'Set Container CPU/Memory Limits and `.dockerignore` Hygiene',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-14',
    topicId: 'cloud-devops-t14',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Prevent noisy-neighbor node crashes with container resource limits and keep secrets out of images with `.dockerignore`.',
    problemStatement:
      'Two issues appeared in container production review: (1) `.env` and `node_modules` and `.git` are getting bundled into the Docker build context, and (2) one memory-leaking container consumed all node RAM, crashing healthy containers on the same host. How do `.dockerignore` and container `requests`/`limits` fix these?',
    instructions: [
      'List `.env`, `.git`, and `node_modules` in `.dockerignore` so secrets and bloat never enter the Docker daemon context.',
      'Configure memory/CPU resource `limits` (and `requests`) so one leaky container is bounded/OOM-isolated without starving the host.',
    ],
    inputLabel: 'Container hygiene & resource bounds',
    inputPlaceholder: '1. Add .env, .git, node_modules to .dockerignore... 2. Set memory/CPU requests and limits...',
    expectedOutputOrCriteria: 'Uses .dockerignore to exclude .env/.git/node_modules and enforces memory/CPU limits.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Uses .dockerignore for .env/.git/node_modules', regexSource: '(?=.*\\.dockerignore)(?=.*(\\.env|\\.git|node_modules))', flags: 'is' },
        { label: 'Sets CPU/memory resource limits', regexSource: 'limits|memory.*limit|requests', flags: 'i' },
      ],
    },
    hints: [
      'Think of `.dockerignore` like `.gitignore` specifically for `docker build` contexts.',
    ],
    solution:
      '1. Add `.env`, `.git`, and `node_modules` to `.dockerignore` so private local secrets are never baked into image layers and build contexts stay fast.\n2. Set explicit container `resources.requests` and `resources.limits` (CPU and memory) in Compose/Kubernetes so a memory leak triggers an isolated container OOM restart rather than starving neighboring workloads on the node.',
    solutionExplanation: '`.dockerignore` prevents accidental secret leaks, while resource limits protect cluster stability.',
  },

  // Stage 15: Cloud Architecture and Design
  {
    id: 'cloud-devops-t15-p1',
    orderInTopic: 1,
    title: 'Design an Auto-Scaled, Fault-Tolerant Multi-Tier Architecture',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-15',
    topicId: 'cloud-devops-t15',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Combine stateless horizontal scaling, load balancing, and Multi-AZ databases for high availability.',
    problemStatement:
      'An e-commerce API currently stores user shopping carts in local Node.js server memory (`const carts = {}`) on a single large VM (`8 vCPU`). Why does adding a Load Balancer + Auto Scaling Group break shopping carts, and how do you redesign for **horizontal auto scaling** and **fault tolerance**?',
    instructions: [
      'Explain that in-memory state is lost or inconsistent across multiple scaled instances ("sticky" sessions still break during scale-in/crashes).',
      'Externalize shared cart/session state to Redis (managed cache) or database so app servers become stateless behind the Load Balancer across multiple AZs.',
    ],
    inputLabel: 'Stateless horizontal scaling redesign',
    inputPlaceholder: 'In-memory state breaks horizontal scaling... Move cart state to Redis so API instances are stateless...',
    expectedOutputOrCriteria: 'Identifies stateful-instance problem and externalizes state to Redis/DB for stateless Multi-AZ scaling.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Identifies stateful in-memory cart flaw', regexSource: 'state|in-memory|stateless', flags: 'i' },
        { label: 'Externalizes state to Redis / managed DB', regexSource: 'redis|cache|database', flags: 'i' },
        { label: 'Scales behind Load Balancer across AZs', regexSource: 'load balancer|auto scaling|multi-az|availability zone', flags: 'i' },
      ],
    },
    hints: [
      'Horizontal scaling works seamlessly only when any healthy instance can serve any incoming request.',
    ],
    solution:
      'In-memory `carts` tie user state to one specific VM, so subsequent requests routed by the Load Balancer to another instance lose the cart—and instance crashes wipe active carts. Move session/cart state into a shared managed store like **Redis** (or PostgreSQL), making API nodes completely **stateless** so an Auto Scaling Group + Load Balancer can scale horizontally across multiple Availability Zones seamlessly.',
    solutionExplanation: 'Making application tiers stateless unlocks elastic auto scaling and zero-downtime rolling replacements.',
  },
  {
    id: 'cloud-devops-t15-p2',
    orderInTopic: 2,
    title: 'Define RPO/RTO Targets & Disaster Recovery Backup Testing',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-15',
    topicId: 'cloud-devops-t15',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Establish concrete RPO/RTO objectives, cross-region backups, and periodic restore drills.',
    problemStatement:
      'A production SaaS database takes automated snapshots every 24 hours stored only in the same region, and nobody has tested restoring one in 2 years. Outline a Disaster Recovery plan defining **RPO**, **RTO**, cross-region replication, and automated backup verification.',
    instructions: [
      'Explain how 24-hour snapshots mean up to 24 hours of lost data (RPO = 24h) unless continuous transaction-log/WAL archiving is enabled.',
      'Include cross-region encrypted backup copies, target RTO restoration drills, and documented rollback/failover runbooks.',
    ],
    inputLabel: 'Disaster Recovery & backup plan',
    inputPlaceholder: 'RPO & RTO targets: ...\nCross-region backups: ...\nRestore verification drills: ...',
    expectedOutputOrCriteria: 'Covers RPO/RTO definitions, cross-region replication/PITR, and scheduled restore drills.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Defines concrete RPO (acceptable data-loss window, tightened via continuous WAL/PITR backups) and RTO (acceptable recovery time)',
        'Replicates encrypted snapshots/backups to a secondary geographic region for regional outage survival',
        'Schedules automated restore-verification drills into an isolated staging environment (untested backups are unreliable)',
        'Documents step-by-step failover and rollback procedures for on-call responders',
      ],
    },
    hints: [
      'An untested backup is a hypothesis—automated restore drills prove your RTO is real.',
    ],
    solution:
      '1. **RPO & PITR**: Enable continuous WAL/transaction-log archiving alongside daily snapshots to shrink RPO from 24 hours to minutes.\n2. **Cross-Region Durability**: Replicate encrypted backups to a secondary geographic region.\n3. **RTO & Verification Drills**: Set a clear RTO (e.g., < 30 minutes) and run automated monthly restore tests into a staging cluster to verify integrity.\n4. **Runbooks**: Keep tested IaC scripts and DNS failover steps ready for incidents.',
    solutionExplanation: 'Verified restores and clear RPO/RTO targets protect businesses when major regional outages strike.',
  },

  // Stage 16: Cloud Security and Reliability
  {
    id: 'cloud-devops-t16-p1',
    orderInTopic: 1,
    title: 'Replace Plaintext Container Env Secrets with a Secrets Manager',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-16',
    topicId: 'cloud-devops-t16',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 8,
    learningObjective: 'Protect database passwords and API keys using cloud Secrets Manager, KMS encryption, and rotation.',
    problemStatement:
      'A team puts `DB_PASSWORD=supersecret` directly inside `deployment.yaml` committed to Git and prints `process.env` during startup debugging. Identify both security failures and describe the secure cloud secrets workflow.',
    instructions: [
      'Never commit plaintext secrets to Git (or base64 Kubernetes manifests alone, since base64 is encoding, not encryption) and never log `process.env`.',
      'Store secrets encrypted at rest via Cloud KMS / Secrets Manager, inject at runtime via scoped IAM permissions, and rotate credentials regularly.',
    ],
    inputLabel: 'Secrets management remediation',
    inputPlaceholder: 'Never commit secrets to Git or log env vars... Store in Secrets Manager encrypted with KMS...',
    expectedOutputOrCriteria: 'Flags Git secret exposure + startup logging, moves secrets to Secrets Manager + KMS + rotation.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Stops committing secrets to Git & logging env vars', regexSource: 'git.*(log|print)|never log|commit.*secret', flags: 'is' },
        { label: 'Uses Secrets Manager / Vault + encryption / rotation', regexSource: 'secrets manager|vault|kms|rotat', flags: 'i' },
      ],
    },
    hints: [
      'Even after deleting a secret from Git HEAD, it stays forever in Git commit history unless rotated!',
    ],
    solution:
      '1. Immediately rotate `DB_PASSWORD` (deleting it from future commits does not erase Git history) and remove `console.log(process.env)`.\n2. Store secrets encrypted at rest with KMS inside a dedicated **Secrets Manager** (AWS Secrets Manager / GCP Secret Manager / Vault), grant the workload\'s IAM Role read-only access to that single secret, and enable automatic credential rotation.',
    solutionExplanation: 'Centralized encrypted secrets with runtime IAM injection eliminate secret sprawl in Git and logs.',
  },
  {
    id: 'cloud-devops-t16-p2',
    orderInTopic: 2,
    title: 'Design a Blameless Post-Incident Review & Reliability Action Plan',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-16',
    topicId: 'cloud-devops-t16',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 7,
    learningObjective: 'Run blameless postmortems focused on systemic safeguards rather than blaming individuals.',
    problemStatement:
      'An engineer accidentally ran a production schema script against the wrong database environment during a manual SSH session, causing a 25-minute outage. Draft a brief **blameless postmortem** summary with systemic corrective actions.',
    instructions: [
      'Avoid blaming the engineer; ask why the system allowed a manual SSH script to hit production unguarded.',
      'Propose concrete technical guardrails (CI/CD-only migrations, peer review, separate prod credentials/IAM boundaries, automated alerts).',
    ],
    inputLabel: 'Blameless postmortem summary',
    inputPlaceholder: 'Impact: 25m outage...\nRoot causes: Manual SSH access & shared credentials...\nAction items: ...',
    expectedOutputOrCriteria: 'Focuses on systemic safeguards (CI/CD migrations, IAM separation, staging test) without blaming individuals.',
    validation: {
      kind: 'self_review',
      rubricChecklist: [
        'Documents incident impact, timeline, and contributing systemic factors blamelessly',
        'Eliminates direct manual SSH prod mutations by automating schema migrations through reviewed CI/CD pipelines',
        'Separates staging and production IAM permissions/credentials cleanly',
        'Adds automated pre-flight checks, alerts, and tested backup recovery improvements',
      ],
    },
    hints: [
      'Human error is a symptom—system design determines whether a single typo causes an outage.',
    ],
    solution:
      '**Impact**: 25-minute production outage.\n**Systemic Root Cause**: Direct manual SSH mutation was permitted without environment guardrails or automated CI/CD checks.\n**Corrective Actions**: (1) Disable direct production DB writes from developer shells—run migrations strictly via peer-reviewed CI/CD pipelines; (2) isolate staging vs. production IAM credentials and visual prompts; (3) test migration scripts automatically against staging backups first.',
    solutionExplanation: 'Blameless postmortems convert painful outages into permanent engineering guardrails.',
  },

  // Stage 17: Advanced DevOps Automation and Cloud Optimization
  {
    id: 'cloud-devops-t17-p1',
    orderInTopic: 1,
    title: 'Refactor Repeated Terraform Resources into a Reusable Module',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-17',
    topicId: 'cloud-devops-t17',
    difficulty: 'Advanced',
    format: 'architecture_config',
    estimatedMinutes: 8,
    learningObjective: 'Parameterize infrastructure across staging and production using Terraform modules and remote state locking.',
    problemStatement:
      'Your team copy-pastes 120 lines of VPC + App + DB Terraform HCL separately for `dev`, `staging`, and `prod`, causing configuration drift and accidental state overwrites when two engineers run `apply` together. How do **Terraform Modules** and **Remote State with Locking** solve both issues?',
    instructions: [
      'Encapsulate the shared pattern into a reusable module parameterized by `variables.tf` (`environment`, `instance_type`, `min_replicas`).',
      'Store `terraform.tfstate` in encrypted remote storage (e.g., S3 + state locking) rather than local laptops.',
    ],
    inputLabel: 'Terraform modules & remote state answer',
    inputPlaceholder: 'Extract shared HCL into a Terraform module with input variables... Use remote backend with state locking...',
    expectedOutputOrCriteria: 'Uses reusable Terraform modules with variables and remote backend state locking.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Extracts reusable Terraform module with variables', regexSource: 'module.*variable|variable.*module', flags: 'is' },
        { label: 'Uses remote state backend with locking', regexSource: 'remote\\s+state|backend|lock', flags: 'i' },
      ],
    },
    hints: [
      'Think DRY (Don\'t Repeat Yourself) for infrastructure code + concurrency safety for team state files.',
    ],
    solution:
      'Extract the 120-line stack into a versioned **Terraform module** parameterized via `variables.tf` (`environment`, `instance_type`, `db_tier`) so `dev`, `staging`, and `prod` stay consistent with environment-appropriate sizing. Configure a **remote backend** (such as encrypted S3 with state locking) so concurrent `terraform apply` runs never corrupt `terraform.tfstate`.',
    solutionExplanation: 'Modules + locked remote state allow teams to scale IaC safely across multiple environments.',
  },
  {
    id: 'cloud-devops-t17-p2',
    orderInTopic: 2,
    title: 'Optimize Cloud Spend Without Sacrificing Reliability (FinOps)',
    domainId: 'cloud-devops',
    stageId: 'cloud-devops-stage-17',
    topicId: 'cloud-devops-t17',
    difficulty: 'Advanced',
    format: 'scenario_response',
    estimatedMinutes: 7,
    learningObjective: 'Identify idle cloud waste, right-size compute, apply storage lifecycle policies, and set billing alerts.',
    problemStatement:
      'A monthly cloud invoice jumped 3x due to: (1) over-provisioned `16 vCPU` staging VMs running 24/7 at 4% CPU, (2) 8 TB of 2-year-old raw debug logs sitting in hot Standard S3 storage, and (3) unattached EBS volumes left behind after deleted VMs. Recommend four concrete FinOps cost optimizations.',
    instructions: [
      'Right-size oversized staging VMs and schedule off-hours shutdown (nights/weekends).',
      'Apply S3 lifecycle rules transitioning old logs to Archive/Glacier or expiring them.',
      'Delete orphaned unattached EBS volumes and configure cloud budget/anomaly billing alerts.',
    ],
    inputLabel: 'Cloud FinOps optimization plan',
    inputPlaceholder: '1. Right-size & schedule staging VMs... 2. S3 lifecycle policy... 3. Clean orphaned disks & set billing alerts...',
    expectedOutputOrCriteria: 'Covers right-sizing/off-hours schedules, S3 lifecycle tiering, orphaned volume cleanup, and budget alerts.',
    validation: {
      kind: 'pattern_checks',
      requiredPatterns: [
        { label: 'Right-sizes or schedules non-prod VMs', regexSource: 'right-?siz|schedul|stop.*night|off-hours|idle', flags: 'i' },
        { label: 'Applies storage lifecycle tiering/expiration', regexSource: 'lifecycle|glacier|archive|cold|expir', flags: 'i' },
        { label: 'Removes orphaned volumes & adds billing alerts', regexSource: '(unattached|orphan).*(alert|budget)|(alert|budget).*(unattached|orphan)', flags: 'is' },
      ],
    },
    hints: [
      'Non-production servers rarely need to run 168 hours a week when engineers only work ~45 hours.',
    ],
    solution:
      '1. **Compute right-sizing & scheduling**: downsize staging VMs from 16 vCPU to match actual 4% utilization and auto-stop non-prod environments nights and weekends (plus Reserved/Savings Plans for steady prod).\n2. **Storage lifecycle policies**: transition logs older than 30 days to Glacier/Archive and expire expired debug logs.\n3. **Orphan cleanup**: delete unattached EBS volumes and unused elastic IPs.\n4. **Cost monitoring**: tag resources by team/env and configure Cloud Billing budget & anomaly alerts.',
    solutionExplanation: 'FinOps practices cut waste aggressively while keeping production performance and availability intact.',
  },
];
