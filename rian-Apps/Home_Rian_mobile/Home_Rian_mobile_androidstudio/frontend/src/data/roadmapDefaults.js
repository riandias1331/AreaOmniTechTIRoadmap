// status: active | explore | queued
export const NODES = [
  { id: 'math', coord: 'A1', icon: '∑', name: 'Mathematical Foundations', desc: 'Linear algebra, statistics, discrete math — the base for AI and algorithms.', tags: ['Linear Algebra', 'Stats', 'Graphs'], status: 'explore' },
  { id: 'hardware', coord: 'A2', icon: '▣', name: 'Hardware & CS', desc: 'CPU, RAM, binary, von Neumann architecture and basic troubleshooting.', tags: ['CPU', 'Binary', 'Architecture'], status: 'explore' },
  { id: 'os', coord: 'A3', icon: '⌘', name: 'Operating Systems', desc: 'Linux deeply, processes, memory, VMs and system administration.', tags: ['Linux', 'Bash', 'VirtualBox'], status: 'active' },
  { id: 'network', coord: 'B1', icon: '⬡', name: 'Networking', desc: 'OSI/TCP-IP, HTTP, DNS, subnetting, Wireshark and basic security.', tags: ['TCP/IP', 'HTTP', 'Wireshark'], status: 'explore' },
  { id: 'dsa', coord: 'B2', icon: '◈', name: 'DSA & Algorithms', desc: 'Big-O, arrays, trees, graphs, Blind 75 and NeetCode 150.', tags: ['LeetCode', 'Big-O', 'Graphs'], status: 'queued' },
  { id: 'git', coord: 'B3', icon: '⎇', name: 'Git & GitHub', desc: 'Branching, PRs, rebase, conventional commits and open source.', tags: ['Git', 'GitHub', 'PRs'], status: 'active' },
  { id: 'frontend', coord: 'C1', icon: '⬚', name: 'Front-End', desc: 'HTML, CSS, TypeScript, React, Next.js and Tailwind.', tags: ['React', 'Next.js', 'TS'], status: 'active' },
  { id: 'backend', coord: 'C2', icon: '⬡', name: 'Back-End', desc: 'Spring Boot, Node.js, Express, JWT, validation and REST APIs.', tags: ['Spring', 'Node', 'JWT'], status: 'active' },
  { id: 'database', coord: 'C3', icon: '▣', name: 'Databases', desc: 'PostgreSQL, MongoDB, Prisma, Redis and advanced SQL.', tags: ['PostgreSQL', 'MongoDB', 'Prisma'], status: 'queued' },
  { id: 'devops', coord: 'D1', icon: '⚙', name: 'DevOps & Docker', desc: 'Docker, Compose, multi-stage builds, CI/CD and Kubernetes basics.', tags: ['Docker', 'CI/CD', 'K8s'], status: 'explore' },
  { id: 'cloud', coord: 'D2', icon: '☁', name: 'Cloud', desc: 'AWS (EC2, S3, Lambda, RDS), GCP Cloud Run and Azure basics.', tags: ['AWS', 'GCP', 'Terraform'], status: 'queued' },
  { id: 'security', coord: 'D3', icon: '🔒', name: 'Security', desc: 'OWASP Top 10, JWT hardening, Helmet, rate limiting and basic pentest.', tags: ['OWASP', 'JWT', 'ZAP'], status: 'queued' },
  { id: 'ai', coord: 'E1', icon: '◈', name: 'AI & Data Science', desc: 'Python, Pandas, scikit-learn, LangChain, RAG and agents.', tags: ['Python', 'LangChain', 'RAG'], status: 'queued' },
  { id: 'mobile', coord: 'E2', icon: '▣', name: 'Mobile', desc: 'Flutter or Kotlin + Jetpack Compose for cross-platform apps.', tags: ['Flutter', 'Kotlin'], status: 'queued' },
  { id: 'games', coord: 'E3', icon: '▶', name: 'Games', desc: 'Unity + C# — 2D platformers, FPS prototypes and physics.', tags: ['Unity', 'C#'], status: 'queued' },
  { id: 'desktop', coord: 'F1', icon: '▢', name: 'Desktop', desc: 'Electron and Tauri for cross-platform desktop applications.', tags: ['Electron', 'Tauri'], status: 'queued' },
  { id: 'career', coord: 'F2', icon: '★', name: 'Career', desc: 'Portfolio, resume, LinkedIn, mock interviews and freelancing.', tags: ['GitHub', 'LinkedIn', 'Portfolio'], status: 'explore' },
]

// Formato compacto: itens começando com "+" já nascem concluídos.
const P = [
  ['Phase 0 · Mathematical Foundations', '4 weeks', [['Core Mathematics', ['+Linear algebra: vectors, matrices, eigenvalues', '+Statistics: mean, variance, distributions', '+Discrete math: sets, logic, basic graph theory', 'Solve 5 linear algebra problems on Khan Academy', 'Project: Jupyter notebook with NumPy + Matplotlib', 'Publish notebook on GitHub / Google Colab']]]],
  ['Phase 1 · IT Foundations', '4-6 weeks', [
    ['1.1 Hardware & Computer Science', ['+CPU, RAM, GPU, storage', '+Binary and hexadecimal', '+Von Neumann architecture', 'Project: Ubuntu VM in VirtualBox']],
    ['1.2 Operating Systems & Virtualization', ['+Kernel, processes, memory, file systems', '+Linux CLI mastery (pipes, grep, sed, awk)', '+Windows × Linux × macOS comparison', 'Other hypervisors (VMware, Proxmox)', 'Dual-boot Linux', 'System administration: apt, systemd, journalctl']],
    ['1.3 Terminal and Bash', ['+Navigation, permissions, processes', '+First Bash scripts', 'Backup script to .tar.gz', 'OverTheWire Bandit (10+ levels)']],
    ['1.4 Internet and Networking', ['+OSI and TCP/IP models', '+IP addressing and subnetting', '+HTTP/HTTPS, DNS, TCP', 'Wireshark traffic analysis', 'Project: Document a home network setup']],
    ['1.5 Programming Logic', ['+Variables, control structures, OOP basics', '+Async/await and error handling', '+Basic data structures', 'CLI to-do list app']],
    ['1.6 Embedded (Optional)', ['Arduino / ESP32 basics', 'Sensors and actuators', 'Small IoT project']],
  ]],
  ['Phase 2 · Core Programming Skills', '8-10 weeks', [
    ['2.1 Data Structures & Algorithms', ['Master Big-O analysis', 'Arrays, Strings, Two Pointers, Sliding Window', 'Linked Lists, Stacks, Queues, Hash Maps', 'Trees, BST, Heaps, Graphs (DFS/BFS)', 'Binary Search variations + Sorting', 'Complete Blind 75', 'Complete NeetCode 150', '50+ LeetCode Medium under interview conditions']],
    ['2.2 Git & GitHub', ['+Init, commit, branch, merge, push/pull', '+.gitignore and professional README', 'Contribute to an open-source project', 'Pull Request workflow']],
  ]],
  ['Phase 3 · Front-End Web Development', '6-8 weeks', [
    ['3.1 HTML, CSS & JavaScript', ['+Semantic HTML + accessibility', '+Flexbox and Grid', '+DOM manipulation and events', '+Fetch API + async/await', 'Responsive portfolio project']],
    ['3.2 React & Next.js', ['+Components, props, useState, useEffect', '+React Router', 'Next.js basics', 'Tailwind CSS', 'react-hook-form + Zod', 'Deploy to Vercel']],
  ]],
  ['Phase 4 · Back-End Development', '6-8 weeks', [
    ['4.1 Node.js + TypeScript', ['+Express server with MVC structure', '+Middlewares (cors, helmet, morgan)', '+JWT authentication', '+BCrypt password hashing', '+Validation (Zod)', '+File uploads (Multer)', 'API tests with Jest + Supertest']],
    ['4.3 Java + Spring Boot', ['Spring Initializr + project structure', 'REST Controllers', 'Services + Repositories', 'Spring Security + JWT', 'Jakarta Validation', 'JUnit + MockMvc tests', 'Project: Rebuild To-Do API in Spring Boot']],
  ]],
  ['Phase 5 · Databases', '6-8 weeks', [['Databases', ['PostgreSQL + advanced SQL', 'Prisma ORM', 'MongoDB + Mongoose', 'Redis basics', 'Project: Blog using both PostgreSQL and MongoDB']]]],
  ['Phase 6 · Data Science & AI', '8-10 weeks', [['Data Science & AI', ['Python (Pandas, NumPy, Matplotlib)', 'scikit-learn basics', 'LangChain / LlamaIndex', 'RAG systems', 'Simple AI agents', 'Project: Chatbot with RAG + price predictor']]]],
  ['Phase 7 · Platform-Specific', '8-10 weeks', [['Choose 1-2 tracks', ['Mobile: Flutter or Kotlin', 'Desktop: Electron or Tauri', 'Games: Unity + C#', 'Embedded: Arduino / ESP32']]]],
  ['Phase 8 · DevOps & Cloud', '6-8 weeks', [
    ['Docker', ['Dockerfile + multi-stage builds', 'Docker Compose', 'Volumes, networks, optimization']],
    ['Cloud', ['AWS: EC2, S3, Lambda, RDS, IAM, VPC', 'GCP: Cloud Run, Compute Engine, Cloud SQL', 'Basic Terraform', 'Project: Full-stack app deployed with Docker + Cloud']],
  ]],
  ['Phase 9 · Security', '6-8 weeks', [['Security', ['CIA triad + OWASP Top 10', 'Secure JWT + Helmet + Rate limiting', 'OWASP ZAP testing', 'Project: Security audit of your own API']]]],
  ['Phase 10 · Testing & Architecture', '6-8 weeks', [['Testing & Architecture', ['Unit + Integration tests', 'TDD mindset', 'Clean Architecture / layered design', 'Design Patterns (Repository, Factory, Strategy)', 'Swagger / OpenAPI', 'Project: Refactor API to Clean Architecture + >80% coverage']]]],
  ['Phase 11 · Advanced DevOps', '4-6 weeks', [['Advanced DevOps', ['GitHub Actions pipelines', 'Kubernetes basics + Helm', 'Prometheus + Grafana', 'Multi-cloud CI/CD concept']]]],
  ['Phase 12 · Emerging Technologies', '8-10 weeks', [['Emerging', ['Blockchain: Solidity + simple dApp', 'Quantum: Qiskit basics', 'VR concepts (optional)']]]],
  ['Phase 13 · Career Preparation', '6-8 weeks', [['Career', ['GitHub portfolio (6-10 quality projects)', 'Technical resume + LinkedIn', 'Mock interviews', 'Freelancing profiles (Upwork/Fiverr)', 'Key certifications (AWS Cloud Practitioner, etc.)', 'Final project: OmniTech showcase platform']]]],
]

/** fase -> sub-fases -> itens, no formato salvo no MongoDB */
export const defaultRoadmap = () =>
  P.map(([t, w, subs]) => ({
    t, w, o: 0,
    s: subs.map(([st, items]) => ({ t: st, i: items.map((x) => ({ t: x.replace(/^\+/, ''), d: x[0] === '+' ? 1 : 0 })) })),
  }))
