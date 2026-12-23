import type {
  CertificationItem,
  EducationItem,
  GitHubFallbackRepo,
  ProjectCategory,
  ProjectItem,
  ResearchItem,
  SkillCategory,
} from "@/types/portfolio";

export const SITE_CONFIG = {
  name: "Vejju Sasi Kiran Yasaswi",
  shortName: "Yasaswi",
  monogram: "SY",
  headline: "Computer Science Undergraduate & Aspiring Software Engineer",
  intro:
    "Final-year CSE student at Amrita Vishwa Vidyapeetham building intelligent systems across Deep Reinforcement Learning, AI/LLMs, cybersecurity, and scalable full-stack software.",
  aboutParagraphs: [
    "I am a B.Tech Computer Science Engineering undergraduate at Amrita Vishwa Vidyapeetham (2023–2027, CGPA 7.9) with strong foundations in Python, Data Structures & Algorithms, NLP, and modern software engineering.",
    "My work spans adaptive cloud scheduling with Deep Reinforcement Learning, privacy-preserving cryptographic verification using zero-knowledge proofs, multi-agent threat detection, and local LLM-powered developer tools. I enjoy turning research concepts into working, benchmarked systems.",
    "Currently, I am deepening my skills in Data Science, Large Language Models, and distributed cloud infrastructure while preparing for software engineering and AI/ML roles.",
  ],
  roles: [
    "Software Engineer",
    "AI / ML Developer",
    "Deep RL & Cloud Researcher",
    "Cybersecurity Builder",
    "Full-Stack Developer",
  ],
  location: "Rajamahendravaram, Andhra Pradesh · Coimbatore, Tamil Nadu",
  email: "sasikiranyasaswivejju@gmail.com",
  phone: "+91 9000375325",
  githubUsername: "Sasi-Kiran-Yasaswi-Vejju",
  githubUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju",
  linkedinUrl:
    "https://www.linkedin.com/in/sasi-kiran-yasaswi-vejju-b22086293/",
  leetcodeUrl: "https://leetcode.com/u/sasikiranyasaswivejju/",
  availability: "Open to SWE & AI/ML Internships / Full-Time Roles",
};

export const FOCUS_PILLARS = [
  {
    title: "AI, ML & LLMs",
    description:
      "Building ML pipelines, local RAG tools (LocalRQA & CodeScribe), and multi-agent systems backed by Scikit-learn, PyTorch, and Oracle AI Vector Search certification.",
  },
  {
    title: "Cloud & Reinforcement Learning",
    description:
      "Designing adaptive DQN/PPO task schedulers and Auto-SARIMA workload forecasters evaluated against real Azure V2 traces in heterogeneous Docker clusters.",
  },
  {
    title: "Cybersecurity & Cryptography",
    description:
      "Applying AES-256/RSA hybrid encryption, SHA-256 integrity checks, JWT/RBAC, and Circom + Groth16 zero-knowledge proofs for privacy-first verification.",
  },
  {
    title: "Engineering & Research",
    description:
      "Translating academic ideas into reproducible software, from ICCI 2026 accepted RL cloud research to MATLAB robotic collision-safety simulation.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used across coursework, systems, and web builds.",
    icon: "code",
    skills: [
      { name: "Python" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "C" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "MATLAB" },
      { name: "Solidity" },
      { name: "Circom" },
      { name: "Flutter", note: "Resume" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive interfaces, visual dashboards, and interactive explorers.",
    icon: "layout",
    skills: [
      { name: "React" },
      { name: "Vite" },
      { name: "Tailwind CSS" },
      { name: "HTML5 & CSS3" },
      { name: "Bootstrap" },
      { name: "Chart.js" },
      { name: "Lucide Icons" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "REST APIs, authentication middleware, and worker microservices.",
    icon: "server",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "FastAPI" },
      { name: "Uvicorn" },
      { name: "REST APIs" },
      { name: "JWT Authentication" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Document, relational, and embedded telemetry storage.",
    icon: "database",
    skills: [
      { name: "MongoDB" },
      { name: "Mongoose" },
      { name: "SQLite" },
      { name: "PostgreSQL / Supabase", note: "Schema" },
    ],
  },
  {
    id: "aiml",
    title: "AI / Machine Learning",
    description: "Applied ML, forecasting, deep RL, and local RAG systems.",
    icon: "brain",
    skills: [
      { name: "NumPy" },
      { name: "Pandas" },
      { name: "Matplotlib" },
      { name: "Scikit-learn" },
      { name: "PyTorch" },
      { name: "Stable-Baselines3" },
      { name: "Gymnasium" },
      { name: "pmdarima (Auto-SARIMA)" },
      { name: "Seaborn" },
      { name: "NetworkX" },
      { name: "LLMs & Local RAG", note: "Learning" },
      { name: "Data Science", note: "Learning" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud Computing",
    description: "Containerized clusters, trace replay, and cloud app deployments.",
    icon: "cloud",
    skills: [
      { name: "AWS", note: "Beginner" },
      { name: "Docker & Compose", note: "Beginner" },
      { name: "Azure V2 Trace Replay" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "GitHub Pages" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Applied cryptography, privacy proofs, and network security tools.",
    icon: "shield",
    skills: [
      { name: "AES-256 Encryption" },
      { name: "RSA Key Protection" },
      { name: "SHA-256 Hashing" },
      { name: "RBAC & JWT" },
      { name: "Zero-Knowledge Proofs (Groth16)" },
      { name: "Poseidon & Merkle Proofs" },
      { name: "Wireshark" },
      { name: "Packet Tracer" },
    ],
  },
  {
    id: "tools",
    title: "Developer Tools & Tech",
    description: "Engineering, simulation, hardware, and testing utilities.",
    icon: "wrench",
    skills: [
      { name: "Git & GitHub" },
      { name: "StarUML" },
      { name: "Hardhat" },
      { name: "SnarkJS" },
      { name: "pytest" },
      { name: "Robotics System Toolbox" },
      { name: "STM32F4 (Bare-Metal C)" },
      { name: "n8n", note: "Workflow spec" },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "AI / ML",
  "Cloud & RL",
  "Cybersecurity",
  "Robotics & Embedded",
  "Web & Full-Stack",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "adrs-load-balancer",
    title: "Multi-Agent DRL & ADRS Cloud Task Scheduler",
    shortTitle: "ADRS Cloud Scheduler",
    subtitle: "Dual-agent DQN + PPO system for dynamic scheduling in heterogeneous clouds",
    categories: ["AI / ML", "Cloud & RL"],
    featured: true,
    visual: "drl-cloud",
    repoUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/LoadBalancer",
    role: "Group G064 · B.Tech Final-Year Research System",
    context: "Implementation of ICCI 2026 Accepted Paper",
    status: "Active · 118K+ Live Requests Logged",
    summary:
      "A live heterogeneous cloud scheduling system built in Docker from our ICCI 2026 paper on Adaptive-Reward Deep Reinforcement Learning (ADRS). Two learning agents—a DQN dispatcher and a PPO autoscaler guided by Auto-SARIMA workload forecasts—dynamically route and scale CPU, GPU, storage, and IO pools under real Azure Public Dataset V2 traces.",
    problem:
      "Static load-balancing rules (round robin, least connections) struggle with heterogeneous server capabilities and shifting workload bursts, while fixed-weight RL rewards require tedious manual tuning to balance latency, drop rates, and compute cost.",
    solution:
      "Implemented a closed-loop multi-agent system with shared ADRS reward adaptation that automatically increases weights for missed objectives after each episode. Combined a safety-shielded DQN dispatcher, an Auto-SARIMA-informed PPO autoscaler, SQLite request logging, calibrated discrete-event simulators, continual background retraining with hot-swap promotion, and a multi-laptop distributed cluster mode.",
    technologies: [
      "Python",
      "PyTorch",
      "Stable-Baselines3",
      "Gymnasium",
      "pmdarima (Auto-SARIMA)",
      "FastAPI",
      "Docker Compose",
      "SQLite",
    ],
    features: [
      "Dual-agent loop: per-request DQN dispatch with safety shield + 5-second PPO replica autoscaling.",
      "Streams and summarizes real Azure Public Dataset V2 traces (1,160 five-minute windows ≈ 4 days).",
      "Automatic reward-weight tuning via ADRS across latency (p95), drops, and overload/CPU-s goals.",
      "Nonstop continual learning loop with background recalibration, gating, and zero-downtime model swap.",
      "Live web dashboard showing pools, forecast vs. actual load, ADRS weights, and 4-laptop node health.",
    ],
    metrics: [
      { label: "ADRS vs Fixed Weights", value: "58 / 72 wins" },
      { label: "2-Hour Live Run", value: "118,894 reqs" },
      { label: "Auto-SARIMA (t+0)", value: "0.0101 vs 0.0134" },
      { label: "3-Node Test Latency", value: "0.123 s" },
    ],
    architectureNote:
      "Next milestone in progress: running and recalibrating across 4 physical laptops over LAN/Wi-Fi with admission control for peak-burst recovery.",
  },
  {
    id: "cyber-sentinel",
    title: "Cyber-Sentinel: Multi-Agent Threat Detection & Response",
    shortTitle: "Cyber-Sentinel",
    subtitle: "ML intrusion classification paired with cost-optimal A* response planning",
    categories: ["AI / ML", "Cybersecurity"],
    featured: true,
    visual: "cyber-sentinel",
    repoUrl:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Multi-agent-based-cyber-security-threat-detection",
    liveUrl: "https://multi-agent-based-cyber-security-threat.onrender.com",
    demoLabel: "Live Demo",
    role: "Algorithmic Architect & Systems Integrator (Team of 3)",
    context: "Amrita Vishwa Vidyapeetham · 23CSE401",
    status: "Deployed on Render",
    summary:
      "A loosely coupled two-agent cybersecurity system separating perception (Agent 1: supervised ML intrusion detection) from deliberation (Agent 2: symbolic knowledge base and state-space mitigation planning), communicating strictly through typed JSON wire messages.",
    problem:
      "Monolithic detection scripts conflate traffic classification with response policy, making automated mitigation hard to audit, tune for operational disruption, or scale across evolving attack scenarios.",
    solution:
      "Engineered the formal response state-space graph, cost function g(n), and an admissible, consistent heuristic h(n) (verified programmatically via unit tests). Implemented both uninformed BFS and informed A* search, integrated schema-validated JSON messaging between agents, and evaluated brute-force, UDP DoS, and benign traffic scenarios.",
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "NetworkX",
      "HTML / CSS / JS",
      "JSON Messaging",
      "pytest",
    ],
    features: [
      "Agent 1 Random Forest classifier trained on 9,537 network session records with explainable evidence strings.",
      "Agent 2 rule-base mapping CIA triad impact, severity, and composite risk scores (0–100).",
      "Provably admissible and consistent A* heuristic verified across all graph edges with unit tests.",
      "Loose coupling via validated JSON wire payloads (Agent1Message → Agent2Response).",
      "CLI interactive demo and search benchmark dashboard comparing BFS vs. A* side by side.",
    ],
    metrics: [
      { label: "RF Accuracy", value: "88.63%" },
      { label: "Attack Precision", value: "100.00%" },
      { label: "A* Cost Reduction", value: "16.7%" },
      { label: "Nodes Explored", value: "50% fewer" },
    ],
    architectureNote:
      "BFS selects the shallowest 2-hop path at cost 12.0 (8 nodes explored); A* finds the optimal 3-hop path at cost 10.0 (4 nodes explored).",
  },
  {
    id: "prove-once",
    title: "ProveOnce: Zero-Knowledge Eligibility Verification",
    shortTitle: "ProveOnce",
    subtitle: "Privacy-preserving on-chain verification with Circom, Groth16 & Merkle proofs",
    categories: ["Cybersecurity", "Web & Full-Stack"],
    featured: true,
    visual: "prove-once",
    repoUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/ProoveOnce",
    liveUrl: "https://proove-once.vercel.app",
    demoLabel: "Live Demo",
    context: "Cryptographic Web3 Application",
    status: "Deployed on Vercel · 14/14 Tests Passing",
    summary:
      "A zero-knowledge credential platform allowing students to prove eligibility rules (such as CGPA ≥ 7.5 or income thresholds) directly on-chain and receive only a Yes/No result—without revealing raw certificates or personal attributes.",
    problem:
      "Traditional eligibility verification requires uploading sensitive documents (transcripts, income proofs) repeatedly to third parties, creating unnecessary data exposure and privacy risk.",
    solution:
      "Built a 4-phase cryptographic stack using Circom circuits (Groth16 + Poseidon hashing + BabyJubJub signatures), Solidity smart contracts for issuer and commitment registries, a zk-Email DKIM public key registry, an on-chain incremental Merkle tree with per-query nullifiers for unlinkability, and a React + Vite portal.",
    technologies: [
      "Circom",
      "Groth16 / SnarkJS",
      "Solidity",
      "Hardhat",
      "Poseidon Hash",
      "React",
      "Vite",
      "Express",
    ],
    features: [
      "Core eligibility circuit (`eligibility.circom`) with 9,977 constraints and Powers of Tau ceremony.",
      "Anonymous Merkle membership circuit (`eligibility_anonymous.circom`) with depth-8 tree & historical roots.",
      "Per-query nullifiers in `EligibilityVerifierV2.sol` preventing cross-verifier linkability.",
      "Interactive React Student Vault, Issuer Hub, Verifier Portal, and zk-Email `.eml` sandbox.",
      "Comprehensive Hardhat automated test suite covering all core and anonymous flows.",
    ],
    metrics: [
      { label: "Circuit Constraints", value: "9,977" },
      { label: "Merkle Depth", value: "8 levels" },
      { label: "Hardhat Tests", value: "14 passing" },
      { label: "Phases Complete", value: "4 / 4" },
    ],
  },
  {
    id: "cys-doc-portal",
    title: "Secure Placement Drive Document Verification Portal",
    shortTitle: "Secure Doc Portal",
    subtitle: "AES-256 + RSA hybrid encrypted placement document workflow with JWT & RBAC",
    categories: ["Cybersecurity", "Web & Full-Stack"],
    featured: true,
    visual: "doc-verify",
    repoUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/CYS-Project",
    context: "Cyber Security Lab Project · 23CSE313",
    status: "Complete Full-Stack Implementation",
    summary:
      "A secure placement document verification web application ensuring confidentiality, integrity, and role-based access control for student resumes and coordinator reviews.",
    problem:
      "Campus placement drives handle high volumes of student resumes and verification records that can be exposed, tampered with, or accessed without proper authorization in standard upload portals.",
    solution:
      "Engineered a React + Node.js/Express + MongoDB portal implementing AES-256 document encryption with RSA-based AES key protection, SHA-256 digital hashing for tamper verification, Base64 safe storage encoding, and JWT middleware enforcing student and coordinator roles.",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
      "AES-256 & RSA",
      "SHA-256",
    ],
    features: [
      "Authenticated registration and login with bcrypt hashing and JWT-protected REST API routes.",
      "AES-256 document encryption paired with RSA-based AES key protection before storage.",
      "SHA-256 integrity hashing and digital signature verification against document tampering.",
      "Coordinator workflow to inspect resumes, update verification status, and send feedback.",
    ],
  },
  {
    id: "documentor",
    title: "DocuMentor: LocalRQA & CodeScribe",
    shortTitle: "DocuMentor",
    subtitle: "Privacy-first local RAG document QA and LLM-powered Python code commenter",
    categories: ["AI / ML", "Web & Full-Stack"],
    featured: true,
    visual: "documentor",
    repoUrl: "https://github.com/Adith1207/docuMentor",
    liveUrl: "https://youtu.be/B6GYpFTyMNo",
    demoLabel: "Watch Demo",
    context: "Collaborative Project (Featured on Resume)",
    status: "Demo Available",
    summary:
      "A unified, privacy-first AI developer assistant combining LocalRQA (local retrieval-augmented question answering on PDF, TXT, and HTML files) with CodeScribe (automated function-level and inline Python code documentation).",
    problem:
      "Uploading proprietary codebases or sensitive documents to cloud LLM APIs introduces privacy concerns and vendor lock-in, while reading undocumented code slows down onboarding and maintenance.",
    solution:
      "Integrated local retrieval and summarization techniques inspired by the LocalRQA (ACL 2024 Demos) and CodeScribe papers into a web interface that operates without cloud dependencies, returning grounded answers with source passages and context-aware code comments.",
    technologies: [
      "Python",
      "JavaScript",
      "CSS",
      "Local RAG",
      "Open-Source LLMs",
      "Prompt Engineering",
    ],
    features: [
      "Local document ingestion (PDF, TXT, HTML) with grounded answers and source passage retrieval.",
      "CodeScribe module generating structured function-level and inline documentation for Python files.",
      "Privacy-first architecture designed to run locally without external cloud LLM dependencies.",
      "Research-backed design referencing ACL 2024 LocalRQA and scientific-computing CodeScribe papers.",
    ],
  },
  {
    id: "abb-irb120-robotics",
    title: "ABB IRB120: Collision Detection & Safe Motion Planning",
    shortTitle: "ABB IRB120 Safety",
    subtitle: "Real-time 6-DOF CAD mesh collision safety and dynamic obstacle avoidance in MATLAB",
    categories: ["Robotics & Embedded", "AI / ML"],
    featured: true,
    visual: "robotics",
    repoUrl:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/ai-robotics-mathlab-code",
    role: "Scenario 5 Owner · Team 6 (Dynamic Moving Obstacle)",
    context: "Amrita Vishwa Vidyapeetham · 23CSE472",
    status: "Complete · 1 GitHub Star",
    summary:
      "An industrial human-robot collaboration (HRC) safety simulation framework in MATLAB using authentic ABB IRB120 6-DOF CAD collision meshes, evaluating clearance zones, protective stops, and reactive motion planning.",
    problem:
      "In shared industrial workcells, rigid nominal trajectories cannot react safely to unexpected static or moving obstacles crossing the manipulator's workspace.",
    solution:
      "Implemented continuous surface-to-surface clearance checks with tri-color safety zones (Green 100%, Orange 35% deceleration, Red protective stop) and a real-time 3D HUD. Personally implemented Scenario 5: dynamic moving obstacle interception, protective hold, and autonomous resume once clear.",
    technologies: [
      "MATLAB",
      "Robotics System Toolbox",
      "ABB IRB120 (6-DOF)",
      "CAD Collision Meshes",
      "3D Telemetry HUD",
    ],
    features: [
      "Scenario 5 (my contribution): moving obstacle crossing workcell triggering Risk → Stop → Resume.",
      "Tri-color safety monitoring with smooth velocity reduction and emergency protective halt.",
      "Interactive 3D viewport with clearance strip chart and live 6-DOF joint-angle telemetry.",
      "Local joint-space detour planner for occluded static-obstacle scenarios across the 6-scenario suite.",
    ],
    metrics: [
      { label: "Scenario 5 Min Clearance", value: "0.041 m" },
      { label: "Safety Zones", value: "3 states" },
      { label: "Manipulator DOF", value: "6-DOF" },
      { label: "Course Scenarios", value: "6 verified" },
    ],
  },
  {
    id: "nxtwave-growth-engine",
    title: "AI Workshop Growth Engine & Analytics Command Center",
    shortTitle: "Growth Command Center",
    subtitle: "Full-stack React + TypeScript growth platform with viral referrals & funnel analytics",
    categories: ["Web & Full-Stack"],
    featured: false,
    visual: "growth-engine",
    repoUrl:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Nxtwave-Growth-Intern-Command-centre",
    liveUrl: "https://nxtwave-growth-intern-command-centr.vercel.app",
    demoLabel: "Live Demo",
    context: "NxtWave Growth Intern Challenge",
    status: "Deployed on Vercel",
    summary:
      "A full-stack acquisition platform engineered for the NxtWave Growth Intern challenge to target 500 final-year engineering registrations for a free AI workshop within 7 days on a ₹2,000 budget.",
    problem:
      "Paid ad acquisition costs ₹80–₹120 per registration, making standard campaigns unviable on a ₹2,000 budget while generic registration pages suffer from high bounce rates.",
    solution:
      "Designed a value-first flow featuring an interactive AI Project Idea Generator (producing tailored roadmaps before signup), frictionless referral-attributed registration, a campus ambassador leaderboard, a PostgreSQL/Supabase schema, an n8n automation spec, and a `/dashboard` funnel analytics center.",
    technologies: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL / Supabase",
      "n8n",
    ],
    features: [
      "Interactive AI Project Idea Generator delivering instant blueprints and resume bullets.",
      "Shareable referral tracking (`?ref=CODE`) with tiered milestones and campus leaderboard.",
      "Analytics Command Center (`/dashboard`) visualizing 5-stage funnels, pacing, and A/B experiments.",
      "Seedable simulation mode backed by documented PostgreSQL/Supabase SQL schema and n8n webhook specs.",
    ],
  },
  {
    id: "consensus-explorer",
    title: "Blockchain Consensus Algorithms Interactive Explorer",
    shortTitle: "Consensus Explorer",
    subtitle: "Interactive visual guide, simulator, and quiz for 12 blockchain consensus protocols",
    categories: ["Web & Full-Stack"],
    featured: false,
    visual: "consensus",
    repoUrl:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Consensus-Algorithms-Blockchain-",
    liveUrl:
      "https://sasi-kiran-yasaswi-vejju.github.io/Consensus-Algorithms-Blockchain-/",
    demoLabel: "Live Demo",
    context: "Open-Source Educational Web App",
    status: "Live on GitHub Pages",
    summary:
      "A responsive educational platform exploring 12 blockchain consensus algorithms (PoW, PoS, DPoS, PBFT, PoA, PoH, and more) through interactive simulations, Chart.js radar comparisons, and gamified quizzes.",
    problem:
      "Comparing consensus trade-offs across decentralization, scalability, and security from static textbooks makes protocol behavior hard to intuit.",
    solution:
      "Built a client-side ES6 web application featuring a Blockchain Trilemma dashboard, compatibility matrix heatmap, step-by-step animated simulator with live terminal logs (PoW, PoS, DPoS, PBFT, PoA), an event timeline (2008–2024), and a timed 20-question assessment.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "Chart.js 4.4",
      "Bootstrap 5.3",
      "GitHub Pages",
    ],
    features: [
      "Deep dives into 12 consensus mechanisms with real-time search and layer filtering (L0–L3).",
      "Side-by-side radar/bar trilemma charts and clickable compatibility heatmap matrix.",
      "Step-by-step animated simulator with Start/Pause/Step/Reset controls and live log output.",
      "Timed 20-MCQ knowledge quiz with scoring, explanations, and missed-question review.",
    ],
  },
  {
    id: "smart-car-alert",
    title: "Smart Car Accident Alert Box (STM32F4)",
    shortTitle: "Smart Car Alert Box",
    subtitle: "Bare-metal C automotive hazard detection & Bluetooth telemetry system",
    categories: ["Robotics & Embedded"],
    featured: false,
    visual: "smart-car",
    repoUrl:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Smart-Car-Accident-Alert-Box",
    liveUrl: "https://youtu.be/2jkyNM9bu18",
    demoLabel: "Watch Demo",
    context: "Embedded Systems Project",
    status: "Hardware Demo Video Live",
    summary:
      "A bare-metal embedded safety unit built on the STM32F401CCU6 microcontroller integrating inertial, ultrasonic, acoustic, and gas sensors with real-time alerts and Bluetooth communication.",
    problem:
      "Delayed crash and hazard detection increases emergency response time, particularly in single-vehicle collisions or engine-gas failure incidents.",
    solution:
      "Programmed STM32F401CCU6 peripherals directly in C with 1 ms SysTick timing: MPU6050 over I2C1 for motion/impact sensing, HC-SR04 for proximity, analog sound sensor, MQ-2 digital gas input for engine failure, buzzer/LED alarms, and HC-05 Bluetooth UART telemetry.",
    technologies: [
      "C (Bare-Metal)",
      "STM32F401CCU6",
      "MPU6050 (I2C1)",
      "HC-SR04 Ultrasonic",
      "HC-05 Bluetooth",
      "MQ-2 Gas Sensor",
    ],
    features: [
      "Direct register-level STM32F4 driver integration with 1 ms SysTick timer loop.",
      "Multi-sensor fusion across motion (MPU6050), distance (HC-SR04), sound, and gas (MQ-2).",
      "Active buzzer and onboard LED hazard signaling paired with HC-05 Bluetooth alert output.",
    ],
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: "icci-2026-adrs",
    title:
      "Adaptive-Reward Deep Reinforcement Learning for Task Scheduling in Heterogeneous Cloud (ADRS)",
    status: "Accepted",
    venue: "ICCI 2026 (Camera-Ready)",
    year: "2026",
    context: "Group G064 · B.Tech Final-Year Project, Amrita Vishwa Vidyapeetham",
    summary:
      "Proposes an Adaptive-Reward Deep Reinforcement Learning (ADRS) framework for dynamic task scheduling and autoscaling in heterogeneous cloud clusters. Rather than relying on static, manually tuned reward weights, ADRS evaluates multi-objective SLA targets after each episode (latency, drop rate, overload/CPU cost) and adaptively scales weights for missed objectives. Validated with a live Docker cluster replaying real Azure Public Dataset V2 traces across DQN dispatch and Auto-SARIMA-assisted PPO scaling agents.",
    methodologies: [
      "Deep Reinforcement Learning (DQN & PPO)",
      "Adaptive-Reward Shaping (ADRS)",
      "Auto-SARIMA Workload Forecasting",
      "Multi-Agent Scheduling",
      "Azure Public Dataset V2",
      "Calibrated Discrete-Event Simulation",
    ],
    highlights: [
      "ADRS outperformed starting fixed weights in 58 of 72 day-4 test configurations across 3 random seeds, autonomously converging to effective latency weights without manual tuning.",
      "Auto-SARIMA (ARIMA(2,1,0) with Fourier K=4 seasonality) outperformed naive baselines across forecast horizons (t+0 error: 0.0101 vs. 0.0134).",
      "End-to-end live software prototype logged 118,894 requests over a 2-hour nonstop continual-learning run with 21 learning cycles and 5 live model swaps.",
    ],
    repoUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/LoadBalancer",
    paperPlaceholder: "Paper PDF / DOI link — editable placeholder (pending proceedings release)",
  },
  {
    id: "adrs-distributed-ongoing",
    title:
      "Distributed Physical-Cluster Evaluation & Burst-Resilient Control for Multi-Agent ADRS",
    status: "Ongoing",
    venue: "Follow-on Experimental Work (Group G064)",
    year: "2026 – Present",
    context: "Active extension tracked in the LoadBalancer repository",
    summary:
      "Extending the single-host Docker ADRS prototype to a heterogeneous 4-laptop physical cluster (CPU node, GPU-role ML node, Storage/IO node, and Control/Logging node) to study real network latency, calibration drift under overload, and admission control strategies.",
    methodologies: [
      "Distributed Node Agents",
      "Continual Calibration",
      "Load Shedding / Admission Control",
      "PPO vs. DQN Dispatch Baselines",
    ],
    highlights: [
      "Node agent architecture, remote replica control, centralized logging, and network health-check utilities completed and verified on a simulated 3-node setup (0.123 s mean latency, 0 drops).",
      "Next milestones: first physical 4-laptop run, healthy-window recalibration to prevent simulator drift, and multi-seed joint-training evaluation against PPO and tabular Q-learning baselines.",
    ],
    repoUrl: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/LoadBalancer",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "Amrita Vishwa Vidyapeetham",
    degree: "B.Tech in Computer Science Engineering",
    location: "Coimbatore, Tamil Nadu",
    duration: "August 2023 – July 2027",
    scoreLabel: "CGPA",
    scoreValue: "7.9 / 10",
    current: true,
    coursework: [
      "Object-Oriented Programming",
      "Operating Systems",
      "Database Management Systems",
      "Computer Networks",
      "Natural Language Processing",
      "Data Structures and Algorithms",
    ],
  },
  {
    institution: "Tirumala Junior Kalasala",
    degree: "Intermediate (MPC)",
    location: "Rajamahendravaram, Andhra Pradesh",
    duration: "August 2021 – June 2023",
    scoreLabel: "Marks",
    scoreValue: "973 / 1000",
  },
  {
    institution: "Dr KKRs Gowtham EM High School",
    degree: "Secondary School Certificate (SSC)",
    location: "Rajamahendravaram, Andhra Pradesh",
    duration: "December 2020 – August 2021",
    scoreLabel: "Marks",
    scoreValue: "599 / 600",
  },
];

export const CERTIFICATIONS_AND_HONORS: CertificationItem[] = [
  {
    title: "Oracle AI Vector Search Certified Professional",
    issuer: "Oracle",
    kind: "Certification",
    badgeText: "Verified Badge",
    description:
      "Industry certification validating proficiency in AI vector search concepts, embeddings, similarity querying, and vector-powered data retrieval workflows.",
    url: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=79B2C0100575D9686401EE57BAA8AF7FAEDF35B8B132A8E4BABCF3C620D38134",
  },
  {
    title: "Class Representative — CSE",
    issuer: "Amrita Vishwa Vidyapeetham",
    kind: "Leadership",
    period: "2024 – 2025",
    description:
      "Served as liaison between faculty and students, coordinating academic communication, course feedback, and cohort logistics.",
  },
  {
    title: "College-Level Skit — Narrator & Actor",
    issuer: "Amrita Vishwa Vidyapeetham",
    kind: "Honor",
    description:
      "Performed onstage as narrator and actor in a college-level theatrical skit, building stage confidence, storytelling, and team coordination.",
  },
];

/**
 * Snapshot verified on 2026-12-23 from the public GitHub REST API.
 * Used ONLY as a transparent fallback when client browsers hit unauthenticated API rate limits.
 */
export const GITHUB_SNAPSHOT_DATE = "2026-12-23";
export const GITHUB_SNAPSHOT_PROFILE = {
  public_repos: 13,
  followers: 4,
  following: 1,
};

export const GITHUB_SNAPSHOT_REPOS: GitHubFallbackRepo[] = [
  {
    name: "LoadBalancer",
    description:
      "Multi-agent DRL + ADRS for dynamic task scheduling in a heterogeneous cloud (ICCI 2026).",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/LoadBalancer",
    homepage: null,
    pushed_at: "2026-12-23T09:32:39Z",
    fork: false,
  },
  {
    name: "ai-robotics-mathlab-code",
    description:
      "ABB IRB120 collision detection and safe motion planning in MATLAB.",
    language: "MATLAB",
    stargazers_count: 1,
    forks_count: 0,
    html_url:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/ai-robotics-mathlab-code",
    homepage: null,
    pushed_at: "2026-11-02T16:03:09Z",
    fork: false,
  },
  {
    name: "Multi-agent-based-cyber-security-threat-detection",
    description:
      "Cyber-Sentinel: Multi-agent cyber security threat detection and response system.",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    html_url:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Multi-agent-based-cyber-security-threat-detection",
    homepage: "https://multi-agent-based-cyber-security-threat.onrender.com",
    pushed_at: "2026-10-11T16:04:40Z",
    fork: false,
  },
  {
    name: "ProoveOnce",
    description:
      "Zero-knowledge eligibility verification using Circom, Groth16, Poseidon & Solidity.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/ProoveOnce",
    homepage: "https://proove-once.vercel.app",
    pushed_at: "2026-10-18T05:04:17Z",
    fork: false,
  },
  {
    name: "Nxtwave-Growth-Intern-Command-centre",
    description:
      "AI Workshop Growth Engine with viral referrals and funnel analytics.",
    language: "TypeScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Nxtwave-Growth-Intern-Command-centre",
    homepage: "https://nxtwave-growth-intern-command-centr.vercel.app",
    pushed_at: "2026-10-05T16:53:59Z",
    fork: false,
  },
  {
    name: "Consensus-Algorithms-Blockchain-",
    description: "Interactive comparative explorer for 12 blockchain consensus algorithms.",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Consensus-Algorithms-Blockchain-",
    homepage:
      "https://sasi-kiran-yasaswi-vejju.github.io/Consensus-Algorithms-Blockchain-/",
    pushed_at: "2026-07-08T17:32:43Z",
    fork: false,
  },
  {
    name: "CYS-Project",
    description: "Secure Placement Drive Document Verification Portal (AES-256, RSA, JWT).",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
    html_url: "https://github.com/Sasi-Kiran-Yasaswi-Vejju/CYS-Project",
    homepage: null,
    pushed_at: "2026-01-29T16:32:22Z",
    fork: false,
  },
  {
    name: "Smart-Car-Accident-Alert-Box",
    description:
      "Smart Car Accident Alert Box built with STM32F401CCU6 in bare-metal C.",
    language: "C",
    stargazers_count: 0,
    forks_count: 0,
    html_url:
      "https://github.com/Sasi-Kiran-Yasaswi-Vejju/Smart-Car-Accident-Alert-Box",
    homepage: null,
    pushed_at: "2025-10-16T17:03:04Z",
    fork: false,
  },
];

export const LANGUAGE_COLORS: Record<string, string> = {
  Python: "#22d3ee",
  JavaScript: "#facc15",
  TypeScript: "#3b82f6",
  MATLAB: "#f97316",
  C: "#a78bfa",
  HTML: "#fb7185",
  CSS: "#38bdf8",
  Solidity: "#818cf8",
  Circom: "#34d399",
};
