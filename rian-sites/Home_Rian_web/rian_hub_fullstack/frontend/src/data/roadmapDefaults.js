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
// Cada entrada: [num, título, duração, sub-fases]
// sub-fase: [nome, itens]
const P = [
  ['Phase 0', 'Mathematical Foundations', '4 weeks', [
    ['Core Mathematics', [
      '+Linear algebra: vectors, matrices, eigenvalues',
      '+Statistics: mean, variance, distributions',
      '+Discrete math: sets, logic, basic graph theory',
      'Solve 5 linear algebra problems on Khan Academy',
      'Project: Jupyter notebook with NumPy + Matplotlib',
      'Publish notebook on GitHub / Google Colab',
    ]],
  ]],

  ['Phase 1', 'IT Foundations', '4-6 weeks', [
    ['1.1 Hardware & Computer Science', ['+CPU, RAM, GPU, storage', '+Binary and hexadecimal', '+Von Neumann architecture', 'Project: Ubuntu VM in VirtualBox']],
    ['1.2 Operating Systems & Virtualization', ['+Kernel, processes, memory, file systems', '+Linux CLI mastery (pipes, grep, sed, awk)', '+Windows × Linux × macOS comparison', 'Other hypervisors (VMware, Proxmox)', 'Dual-boot Linux', 'System administration: apt, systemd, journalctl']],
    ['1.3 Terminal and Bash', ['+Navigation, permissions, processes', '+First Bash scripts', 'Backup script to .tar.gz', 'OverTheWire Bandit (10+ levels)']],
    ['1.4 Internet and Networking', ['+OSI and TCP/IP models', '+IP addressing and subnetting', '+HTTP/HTTPS, DNS, TCP', 'Wireshark traffic analysis', 'Project: Document a home network setup']],
    ['1.5 Programming Logic', ['+Variables, control structures, OOP basics', '+Async/await and error handling', '+Basic data structures', 'CLI to-do list app']],
    ['1.6 Embedded (Optional)', ['Arduino / ESP32 basics', 'Sensors and actuators', 'Small IoT project']],
  ]],

  ['Phase 2', 'Core Programming Skills', '8-10 weeks', [
    ['2.1 Data Structures & Algorithms', ['Master Big-O analysis', 'Arrays, Strings, Two Pointers, Sliding Window', 'Linked Lists, Stacks, Queues, Hash Maps', 'Trees, BST, Heaps, Graphs (DFS/BFS)', 'Binary Search variations + Sorting', 'Complete Blind 75', 'Complete NeetCode 150', '50+ LeetCode Medium under interview conditions']],
    ['2.2 Git & GitHub', ['+Init, commit, branch, merge, push/pull', '+.gitignore and professional README', 'Contribute to an open-source project', 'Pull Request workflow']],
  ]],

  ['Phase 3', 'Front-End Web Development', '6-8 weeks', [
    ['3.1 HTML, CSS & JavaScript', ['+Semantic HTML + accessibility', '+Flexbox and Grid', '+DOM manipulation and events', '+Fetch API + async/await', 'Responsive portfolio project']],
    ['3.2 React & Next.js', ['+Components, props, useState, useEffect', '+React Router', 'Next.js basics', 'Tailwind CSS', 'react-hook-form + Zod', 'Deploy to Vercel']],
  ]],

  ['Phase 4', 'Back-End Development', '6-8 weeks', [
    ['4.1 Node.js + Express', [
      '+Express server with MVC structure',
      '+Middlewares (cors, helmet, morgan)',
      '+JWT authentication',
      '+BCrypt password hashing',
      '+Validation (Zod)',
      '+File uploads (Multer)',
      'API tests with Jest + Supertest',
    ]],
    ['4.2 TypeScript for Back-End', [
      '+Set up a Node.js project with TypeScript',
      '+Define interfaces and types for API data',
      '+Create typed Express routes and middleware',
      'Integrate TypeScript with Prisma or Mongoose',
      'Project: Convert to-do list API to TypeScript',
    ]],
    ['4.3 Java + Spring Boot', [
      'Spring Initializr + project structure',
      'REST Controllers',
      'Services + Repositories',
      'Spring Security + JWT',
      'Jakarta Validation',
      'JUnit + MockMvc tests',
      'Project: Rebuild To-Do API in Spring Boot',
    ]],
    ['4.4 C# + ASP.NET Core', [
      'ASP.NET Core project with controllers and services',
      'Middleware (CORS, HTTPS, logging)',
      'Data Annotations / FluentValidation',
      'JWT authentication',
      'xUnit + WebApplicationFactory tests',
      'Project: Rebuild To-Do API in ASP.NET Core',
    ]],
    ['4.5 Python + Django', [
      'Django + DRF (views, models, serializers)',
      'django-cors-headers',
      'JWT with djangorestframework-simplejwt',
      'Django TestCase + APIClient',
      'Project: Rebuild To-Do API in Django',
    ]],
  ]],

  ['Phase 5', 'Databases', '6-8 weeks', [
    ['5.1 MongoDB & Mongoose', [
      'MongoDB Atlas setup',
      'Mongoose schema + model',
      'CRUD with Mongoose',
      'Indexes for performance',
      'Project: Add MongoDB to your to-do API',
    ]],
    ['5.2 PostgreSQL & Prisma', [
      'Schema with tables and relationships',
      'CRUD with SQL',
      'Prisma project with schema.prisma',
      'Prisma Client CRUD',
      'Migrations with npx prisma migrate',
      'Prisma Studio',
      'Project: Migrate to-do API to PostgreSQL with Prisma',
    ]],
  ]],

  ['Phase 6', 'Data Science & AI', '8-10 weeks', [
    ['6.1 Data Science & Analysis', [
      'Python (Pandas, NumPy, Matplotlib, Seaborn)',
      'SQL queries for data extraction',
      'Statistical analysis (mean, median, hypothesis)',
      'Visualizations (bar charts, scatter plots)',
      'Clean a dataset with Pandas',
      'Jupyter / Power BI dashboard',
      'Project: Kaggle dataset + Jupyter dashboard',
    ]],
    ['6.2 Artificial Intelligence', [
      'Train a model with scikit-learn',
      'Neural network with TensorFlow or PyTorch',
      'NLP with Hugging Face Transformers + LangChain',
      'AI ethics and bias mitigation',
      'Project: Text classifier with Hugging Face',
    ]],
  ]],

  ['Phase 7', 'Platform-Specific Development', '8-10 weeks', [
    ['7.0 Desktop (Electron)', ['Electron app with UI', 'Access the file system', 'Project: Desktop version of your to-do app']],
    ['7.1 Mobile (Flutter)', ['Flutter project setup', 'Multi-screen app with navigation + API', 'Mobile to-do app linked to your API', 'Project: Share app on a Flutter subreddit']],
    ['7.2 Games (Unity)', ['2D platformer: movement, physics, animations', 'Build a simple 2D game level', 'C# script for Unity (player movement)', 'Physics: collisions, gravity', 'Build and export a simple game', 'Project: Share game on Unity forums']],
    ['7.3 Hardware (Arduino)', ['Control an LED', 'Read sensor data (temperature)', 'Project: Weather station with Arduino']],
  ]],

  ['Phase 8', 'DevOps & Cloud Infrastructure', '6-8 weeks', [
    ['8.1 Docker & Kubernetes', [
      'Dockerfile for a Node.js app',
      'Build and run a container',
      'docker-compose app + database',
      'Deploy a Dockerized app to Google Cloud',
      'Volumes for persistent data',
      'Kubernetes (pods, deployments, services)',
      'Project: Containerize + deploy with Kubernetes',
    ]],
    ['8.2 Cloud (AWS / GCP / Azure)', [
      'Free tier accounts: AWS, GCP, Azure',
      'CLI tools: AWS CLI, gcloud, Azure CLI',
      'Deploy "Hello World" static site',
      'Deploy Node.js backend to EC2',
      'Static site on S3 + CloudFront',
      'Serverless API (Lambda + API Gateway + DynamoDB)',
      'Deploy Node.js API to Cloud Run (GCP)',
      'Cloud SQL PostgreSQL to backend',
      'IAM (roles, service accounts)',
      'Project: Deploy a full-stack app to the cloud',
    ]],
  ]],

  ['Phase 9', 'Security', '6-8 weeks', [
    ['9.1 Security Fundamentals', [
      'Core security concepts',
      'CIA triad',
      'Encryption (TLS/SSL, symmetric/asymmetric)',
      'Vulnerabilities (XSS, CSRF, SQL injection)',
      'Project: Report on a recent data breach',
    ]],
    ['9.2 Security Implementation', [
      'JWT authentication in your to-do API',
      'Security headers (helmet) + rate limiting',
      'Test with OWASP ZAP',
      'Project: Secure your to-do API with JWT + HTTPS',
    ]],
    ['9.3 Security Advanced', [
      'Pentest with Metasploit',
      'Secure a Docker container',
      'Project: Security audit of your to-do app',
    ]],
  ]],

  ['Phase 10', 'Testing & Software Architecture', '6-8 weeks', [
    ['10.1 Automated Testing', [
      'Unit tests with Jest',
      'API routes with Supertest',
      'Mocks with jest.mock()',
      'Test coverage',
      'TDD for a new feature',
      'Automate tests with GitHub Actions',
      'Project: Unit tests for a simple web app',
    ]],
    ['10.2 Clean Architecture & Design Patterns', [
      'REST API with proper status codes',
      'MVC or Clean Architecture structure',
      'DTOs for data validation',
      'API docs with Swagger or Postman',
      'Patterns: Singleton, Factory, Strategy, Repository',
      'Project: Refactor API using Clean Architecture',
    ]],
  ]],

  ['Phase 11', 'Advanced DevOps & Automation', '4-6 weeks', [
    ['11.1 CI/CD with GitHub Actions', [
      'Pipeline: lint + test + build',
      'Deploy to staging',
      'Deploy to production',
      'Status badge in README',
    ]],
    ['11.2 Advanced DevOps', [
      'Kubernetes basics',
      'Deploy with Helm',
      'Terraform (IaC)',
      'Prometheus + Grafana monitoring',
      'Centralized logging with Loki or ELK',
    ]],
  ]],

  ['Phase 12', 'Emerging Technologies', '8-10 weeks', [
    ['12.1 Blockchain', ['Smart contract with Solidity', 'Deploy to Ethereum testnet', 'Project: Voting dApp']],
    ['12.2 Quantum Computing', ['Quantum gates and circuits', 'Quantum program with Qiskit', 'Project: Grover\'s algorithm simulation']],
    ['12.3 Virtual Reality', ['3D graphics basics (OpenGL, WebGL)', 'Unity/Unreal for VR', 'Project: VR game or immersive simulation']],
  ]],

  ['Phase 13', 'Career Preparation & Integration Projects', '6-8 weeks', [
    ['13.1 Career Skills', [
      'GitHub portfolio (3-5 projects)',
      'Tech resume for your chosen track',
      'Mock interviews on Pramp',
      'Project: Polish your to-do app into a portfolio piece',
    ]],
    ['13.2 Integration Projects', [
      'Full-Stack Web: e-commerce app (React, Next.js, Node.js, PostgreSQL, Docker, GCP)',
      'Data Science/AI: AI-powered recommendation system',
      'Game Development: 3D game with Unity',
      'Emerging Tech: blockchain to-do app with smart contracts',
      'Community: Present at a local hackathon',
    ]],
    ['13.3 Freelancing Skills', [
      'Profiles on Upwork and Fiverr with portfolio',
      'Proposal for a sample freelance project',
      'Research high-demand skills on LinkedIn',
      'Project: Pitch your to-do app as a freelance service',
    ]],
    ['13.4 Certifications & Interviews', [
      'AWS Certified Developer – Associate',
      'CompTIA Security+',
      'Mock interviews on Pramp',
      'Project: Add certifications to LinkedIn and portfolio',
    ]],
    ['13.5 Integration Projects (Global Clients)', [
      'Full-Stack Web: e-commerce app (Next.js, Node.js, PostgreSQL, Docker, AWS Lambda)',
      'AI: AI chatbot with LangChain',
      'Blockchain: blockchain to-do app',
      'Project: Deploy your e-commerce app and pitch it on Upwork',
    ]],
  ]],
]

/** fase -> sub-fases -> itens, no formato salvo no MongoDB */
export const defaultRoadmap = () =>
  P.map(([num, t, w, subs]) => ({
    num, t, w, o: 0,
    s: subs.map(([st, items]) => ({
      t: st,
      i: items.map((x) => ({ t: x.replace(/^\+/, ''), d: x[0] === '+' ? 1 : 0 })),
    })),
  }))