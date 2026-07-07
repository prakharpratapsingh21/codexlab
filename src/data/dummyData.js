// Dummy data simulating CMS content for CODEXLAB
// All images use high-quality, professional technology stock photos

export const dummyCourses = [
  {
    id: "c1",
    slug: "full-stack-web-development",
    title: "Full-Stack Web Development Bootcamps",
    shortDescription: "Master HTML5, CSS3, JavaScript, Next.js, Node.js, and MongoDB. Build and deploy production-scale SaaS products.",
    description: "Our flagship program is meticulously crafted to transform you into an industry-ready full-stack software engineer. You will learn modern frontend frameworks, backend architecture, database modeling, and DevOps workflows. Through hands-on building of real-world products, you'll gain the confidence to lead engineering teams.",
    duration: "24 Weeks",
    level: "Beginner to Advanced",
    category: "Software Development",
    rating: 4.8,
    reviewsCount: 312,
    enrolledCount: 1450,
    price: "₹69,990",
    originalPrice: "₹99,990",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800",
    highlights: ["20+ Real Projects", "1-on-1 Mentorship", "Placement Guarantee", "Access to Alumni Network"],
    outcomes: [
      "Build dynamic single page and server-side rendered applications.",
      "Design and deploy scalable REST APIs and GraphQL microservices.",
      "Integrate authentication, payments (Stripe/Razorpay), and databases.",
      "Optimize application performance and deploy to Vercel/AWS."
    ],
    curriculum: [
      { week: "Weeks 1-4", topics: ["JavaScript Fundamentals", "Advanced DOM Manipulation", "ES6+ and Async Programming"] },
      { week: "Weeks 5-8", topics: ["React Core Concepts", "State Management (Redux/Zustand)", "Tailwind CSS & Responsive Layouts"] },
      { week: "Weeks 9-12", topics: ["Next.js App Router", "Server Components & Server Actions", "SEO & Core Web Vitals"] },
      { week: "Weeks 13-18", topics: ["Node.js & Express", "MongoDB & SQL Databases", "RESTful API Design & Auth"] },
      { week: "Weeks 19-24", topics: ["Capstones", "CI/CD Pipelines", "Mock Interviews & Resume Review"] }
    ],
    instructor: {
      name: "Siddharth Sharma",
      role: "Ex-Lead Engineer at Microsoft",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150",
      bio: "Siddharth has spent a decade building scalable web infrastructures and mentoring developers worldwide."
    },
    tools: ["Next.js", "React", "Node.js", "MongoDB", "PostgreSQL", "GitHub", "Vercel", "Tailwind"],
    projects: [
      { name: "SaaS Project Manager", description: "A multi-tenant project dashboard with live web socket updates, subtasks, and calendar integration." },
      { name: "DevCommerce Engine", description: "A high-performance headless e-commerce store with full payment gateway integration and dashboard." }
    ],
    certification: "CODEXLAB Certified Full Stack Web Developer",
    eligibility: "No prior coding experience required. Basic analytical skills recommended.",
    faqs: [
      { question: "Is this bootcamp suitable for complete beginners?", answer: "Yes! We start from the absolute basics of programming and gradually move to advanced concepts." },
      { question: "Will I get job placement assistance?", answer: "Absolutely. We offer resume preparation, mock interviews, and direct referrals to over 150 hiring partners." }
    ]
  },
  {
    id: "c2",
    slug: "advanced-data-science-ai",
    title: "Advanced Data Science & AI",
    shortDescription: "Learn Python, SQL, Machine Learning, Deep Learning, and Generative AI. Deploy AI models to production environments.",
    description: "Dive deep into the world of data engineering, predictive modeling, and artificial intelligence. Understand the math behind machine learning, construct deep neural networks, and learn to leverage OpenAI APIs and LLM fine-tuning to build next-generation applications.",
    duration: "28 Weeks",
    level: "Intermediate",
    category: "Data Science & AI",
    rating: 4.9,
    reviewsCount: 184,
    enrolledCount: 920,
    price: "₹79,990",
    originalPrice: "₹1,19,990",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
    highlights: ["Solve 15+ Case Studies", "GPU Cloud Credits Provided", "Weekly Live Code Alongs", "Industry-Grade Portfolio"],
    outcomes: [
      "Perform complex statistical analysis and data visualization.",
      "Train, tune, and deploy machine learning models.",
      "Understand neural networks, computer vision, and NLP.",
      "Implement LangChain and build custom AI chat agents."
    ],
    curriculum: [
      { week: "Weeks 1-6", topics: ["Python for Data Science", "Pandas, NumPy, and Data Wrangling", "Exploratory Data Analysis"] },
      { week: "Weeks 7-12", topics: ["Linear Algebra & Statistics", "Supervised & Unsupervised Machine Learning", "Scikit-Learn"] },
      { week: "Weeks 13-18", topics: ["Deep Learning Fundamentals", "TensorFlow & PyTorch", "Neural Network Architecture"] },
      { week: "Weeks 19-24", topics: ["Natural Language Processing", "Large Language Models & LangChain", "Retrieval-Augmented Generation (RAG)"] },
      { week: "Weeks 25-28", topics: ["Model Deployment with FastAPI", "Dockerizing Models", "Capstone Project Review"] }
    ],
    instructor: {
      name: "Dr. Ananya Iyer",
      role: "Ex-Senior Data Scientist at Uber",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150",
      bio: "Dr. Ananya holds a PhD in Machine Learning and specializes in deep learning deployments in transport tech."
    },
    tools: ["Python", "TensorFlow", "PyTorch", "FastAPI", "SQL", "Docker", "Jupyter", "Hugging Face"],
    projects: [
      { name: "Predictive Housing Analytics", description: "Real estate price prediction model accounting for spatial metrics and economic fluctuations." },
      { name: "Enterprise PDF QA Agent", description: "Custom RAG bot parsing financial statements and delivering contextual citations." }
    ],
    certification: "CODEXLAB Certified AI & Data Scientist",
    eligibility: "Basic programming understanding in any language. Familiarity with high school mathematics.",
    faqs: [
      { question: "Do you provide GPU servers?", answer: "Yes, student accounts receive active GPU credits on Google Colab / Paperspace for deep learning modules." }
    ]
  },
  {
    id: "c3",
    slug: "ui-ux-design-specialization",
    title: "UI/UX Design Specialization",
    shortDescription: "Master Figma, User Research, Wireframing, Prototyping, and Micro-interactions. Design apps that users love.",
    description: "Learn UX psychology and modern UI design practices. You will perform user research, map user journeys, create high-fidelity prototypes on Figma, design design systems, and build beautiful micro-animations using Framer and After Effects. Transition your creative thoughts into commercial products.",
    duration: "16 Weeks",
    level: "Beginner",
    category: "Design",
    rating: 4.7,
    reviewsCount: 228,
    enrolledCount: 1100,
    price: "₹45,990",
    originalPrice: "₹65,990",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800",
    highlights: ["10 Figma Case Studies", "Design Critiques from Experts", "Portfolio Website Build", "UI Micro-interactions Workshop"],
    outcomes: [
      "Perform professional user research and competitor analysis.",
      "Construct wireframes, user flows, and interactive mockups.",
      "Design advanced responsive design systems in Figma.",
      "Understand accessibility standards (WCAG) and UX psychology."
    ],
    curriculum: [
      { week: "Weeks 1-4", topics: ["UX Research & Methodologies", "User Personas & Journey Maps", "Information Architecture"] },
      { week: "Weeks 5-8", topics: ["Figma Essentials", "Auto-layout, Components & Variants", "Grid Systems & Responsive UI"] },
      { week: "Weeks 9-12", topics: ["Visual Design Principles", "Typography & Color Theory", "Building Scalable Design Systems"] },
      { week: "Weeks 13-16", topics: ["High-Fidelity Prototyping", "Micro-animations", "Portfolio Reviews & Freelance Pitching"] }
    ],
    instructor: {
      name: "Marcus Aurelius",
      role: "Product Designer at Stripe",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150",
      bio: "Marcus is passionate about minimal UI and interactive systems. He has shaped Stripe's dashboard interactions."
    },
    tools: ["Figma", "Adobe XD", "Miro", "Framer", "Lottie Files", "Notion"],
    projects: [
      { name: "FinTech Neo-Bank App", description: "A conceptual redesign of mobile banking focusing on split expenses and automated savings." },
      { name: "AgriTech Marketplace Portal", description: "B2B web interface for farmers to trade crops, featuring complex datagrides and visual tracking." }
    ],
    certification: "CODEXLAB certified Lead UX Designer",
    eligibility: "Open to anyone. A keen eye for visual aesthetics is helpful.",
    faqs: [
      { question: "Is coding required for UI/UX?", answer: "No coding is required. We focus purely on research, wireframing, prototyping, and visual design systems." }
    ]
  },
  {
    id: "c4",
    slug: "cyber-security-ethical-hacking",
    title: "Cyber Security & Ethical Hacking",
    shortDescription: "Learn Network Security, Penetration Testing, OWASP Top 10, Cryptography, and Digital Forensics.",
    description: "Equip yourself with the skills to safeguard critical infrastructures against sophisticated cyber-attacks. Explore ethical hacking, run penetration testing inside simulated sandboxes, decipher encryption mechanisms, and acquire hands-on experience in vulnerability assessment.",
    duration: "20 Weeks",
    level: "Beginner to Intermediate",
    category: "Cyber Security",
    rating: 4.8,
    reviewsCount: 156,
    enrolledCount: 780,
    price: "₹59,990",
    originalPrice: "₹89,990",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=800",
    highlights: ["Hands-on CTF Competitions", "Voucher for CEH Exam", "Simulated Threat Sandboxes", "Malware Analysis Labs"],
    outcomes: [
      "Conduct web application penetration testing using Burp Suite.",
      "Understand threat modeling, network reconnaissance, and firewalls.",
      "Identify OWASP Top 10 vulnerabilities and perform patch testing.",
      "Set up security operations center (SOC) monitoring and logging."
    ],
    curriculum: [
      { week: "Weeks 1-4", topics: ["Linux Administration", "Networking Protocols & Wireshark", "Introduction to Ethical Hacking"] },
      { week: "Weeks 5-8", topics: ["Network Reconnaissance", "Nmap, Metasploit, & Scanning Vulnerabilities"] },
      { week: "Weeks 9-12", topics: ["Web Application Pentesting", "XSS, SQL Injection, CSRF", "Burp Suite Advanced"] },
      { week: "Weeks 13-16", topics: ["Active Directory Security", "Privilege Escalation", "Wireless Hacking"] },
      { week: "Weeks 17-20", topics: ["Incident Response", "Digital Forensics", "CTF Challenges & Certification Prep"] }
    ],
    instructor: {
      name: "Rohit Deshmukh",
      role: "Certified Ethic Hacker & Consultant",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150",
      bio: "Rohit has consulted government intelligence wings and helps banks secure multi-million dollar transaction gateways."
    },
    tools: ["Kali Linux", "Wireshark", "Burp Suite", "Nmap", "Metasploit", "John the Ripper", "Hashcat"],
    projects: [
      { name: "Vulnerable E-Commerce Sandbox", description: "Audit, exploit, and subsequently patch an e-commerce website with multiple security vulnerabilities." },
      { name: "Intrusion Detection Firewall", description: "A automated script detecting port scanning activities and alerting administrators via slack hooks." }
    ],
    certification: "CODEXLAB Certified Information Security Analyst",
    eligibility: "Prior knowledge of basic operating systems and networking concepts is recommended.",
    faqs: [
      { question: "Do we work on actual websites?", answer: "No, we strictly perform testing in controlled sandboxes and mock networks to comply with legal regulations." }
    ]
  },
  {
    id: "c5",
    slug: "cloud-devops-engineering",
    title: "Cloud & DevOps Engineering",
    shortDescription: "Master AWS, Docker, Kubernetes, Terraform, CI/CD, and Site Reliability Engineering.",
    description: "Learn how to build bulletproof web infrastructures. This course focuses on microservices, virtualization, infrastructure-as-code, and automated deployment pipelines that enable continuous integration and rapid product shipping.",
    duration: "22 Weeks",
    level: "Advanced",
    category: "Cloud & Infrastructure",
    rating: 4.9,
    reviewsCount: 142,
    enrolledCount: 650,
    price: "₹74,990",
    originalPrice: "₹1,09,990",
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=800",
    highlights: ["AWS Cloud Credits", "Set up 10+ Pipelines", "Production-scale Capstone", "Kubernetes Hands-On Labs"],
    outcomes: [
      "Manage scalable cloud architecture on Amazon Web Services (AWS).",
      "Deploy containerized applications using Docker and Kubernetes.",
      "Write automated scripts with Terraform for Infrastructure-as-Code.",
      "Establish monitoring frameworks with Prometheus and Grafana."
    ],
    curriculum: [
      { week: "Weeks 1-5", topics: ["AWS Cloud Fundamentals", "IAM, VPC, EC2, RDS, & S3 Setup", "Cloud Security"] },
      { week: "Weeks 6-10", topics: ["Containerization with Docker", "Docker Compose", "Multi-stage Builds"] },
      { week: "Weeks 11-15", topics: ["Kubernetes Orchestration", "Pods, Deployments, Services, Helm Charts"] },
      { week: "Weeks 16-19", topics: ["Terraform (IaC)", "CI/CD using GitHub Actions & Jenkins", "GitOps Git Workflow"] },
      { week: "Weeks 20-22", topics: ["Monitoring & Logging (ELK, Prometheus, Grafana)", "SRE Principles", "Capstone project"] }
    ],
    instructor: {
      name: "Jean-Pierre",
      role: "Ex-SRE Lead at Netflix",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150",
      bio: "Jean-Pierre built microservice deployments at scale during Netflix's expansion and is an active open-source contributor."
    },
    tools: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus", "Grafana", "Jenkins"],
    projects: [
      { name: "Highly-Available Node Cluster", description: "Configuring a multi-zone AWS VPC with load balancers, auto-scaling groups, and database replication." },
      { name: "Zero-Downtime GitOps Pipeline", description: "Automated container pipeline compiling, testing, and promoting builds to GKE using ArgoCD." }
    ],
    certification: "CODEXLAB Certified DevOps Specialist",
    eligibility: "Familiarity with software development, git version control, and scripting basics.",
    faqs: [
      { question: "Is AWS certification included?", answer: "While we align our syllabus with AWS SysOps/DevOps Engineer exams, the exam vouchers are purchased separately." }
    ]
  },
  {
    id: "c6",
    slug: "mobile-app-development-react-native",
    title: "Mobile App Development (React Native)",
    shortDescription: "Build native iOS and Android apps with React Native, Expo, Redux Toolkit, and App Store deployment.",
    description: "Bridge the gap between mobile platforms. Master React Native and Expo to build high-performance, native-looking mobile applications with a single codebase. Learn gestures, push notifications, offline storage, and app store submissions.",
    duration: "18 Weeks",
    level: "Intermediate",
    category: "Software Development",
    rating: 4.7,
    reviewsCount: 115,
    enrolledCount: 520,
    price: "₹49,990",
    originalPrice: "₹79,990",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800",
    highlights: ["Build 6 Mobile Apps", "Expo EAS Workflows", "Publish to iOS/Android Stores", "Native APIs Access Integration"],
    outcomes: [
      "Build fluid cross-platform apps using React Native and JavaScript.",
      "Utilize native device features like Camera, GPS, and Gyroscope.",
      "Configure offline syncing and secure local databases (SQLite/WatermelonDB).",
      "Deploy apps to Apple App Store and Google Play Store."
    ],
    curriculum: [
      { week: "Weeks 1-4", topics: ["React Native Basics", "Expo Ecosystem", "Flexbox Layouts & Styling"] },
      { week: "Weeks 5-8", topics: ["Navigation (React Navigation)", "Handling Inputs & Forms", "State Management (Redux/Zustand)"] },
      { week: "Weeks 9-12", topics: ["Native APIs Access", "Push Notifications Setup", "Offline Data Caching"] },
      { week: "Weeks 13-16", topics: ["Performance Profiling", "Native Modules Bridge", "Expo Application Services (EAS)"] },
      { week: "Weeks 17-18", topics: ["App Store & Play Store Submissions", "Beta Testing with TestFlight", "Final Portfolio Review"] }
    ],
    instructor: {
      name: "Vikram Malhotra",
      role: "Mobile Architect at Gojek",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150",
      bio: "Vikram has shipped over 25 apps, scaling to millions of daily rides and food delivery operations."
    },
    tools: ["React Native", "Expo", "Redux", "Zustand", "SQLite", "EAS", "Xcode", "Android Studio"],
    projects: [
      { name: "Live Fitness Tracker", description: "Realtime GPS tracking, workout logging, and step-counter sync using Apple HealthKit and Google Fit." },
      { name: "QuickBuy Mobile App", description: "Full e-commerce platform with native gestures, animated cart, and apple pay integration." }
    ],
    certification: "CODEXLAB Certified Mobile App Developer",
    eligibility: "Solid grasp of JavaScript and React concepts is required.",
    faqs: [
      { question: "Do I need a Mac to build iOS apps?", answer: "Expo EAS lets you trigger iOS builds on cloud servers, meaning you can develop for iOS even using a Windows machine." }
    ]
  },
  {
    id: "c7",
    slug: "blockchain-smart-contracts",
    title: "Blockchain & Smart Contracts",
    shortDescription: "Build decentralized applications (dApps) with Ethereum, Solidity, Web3.js, and Hardhat.",
    description: "Enter the decentralized economy. Learn cryptography, consensus mechanisms, and write bulletproof Solidity smart contracts. Build, test, and deploy dApps integrating Web3 wallets and decentralized protocols.",
    duration: "20 Weeks",
    level: "Advanced",
    category: "Web3 & Blockchain",
    rating: 4.6,
    reviewsCount: 88,
    enrolledCount: 390,
    price: "₹69,990",
    originalPrice: "₹99,990",
    image: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?q=80&w=800",
    highlights: ["Smart Contract Audits", "Deploy to Testnets", "Build DeFi Protocols", "NFT Collection Launchpad"],
    outcomes: [
      "Understand decentralized consensus and cryptography mechanics.",
      "Write secure, gas-optimized Solidity smart contracts.",
      "Utilize Hardhat and Foundry to test smart contracts.",
      "Develop complete Web3 frontend dApps with React."
    ],
    curriculum: [
      { week: "Weeks 1-4", topics: ["Blockchain Basics", "Cryptography Foundations", "Ethereum Virtual Machine (EVM)"] },
      { week: "Weeks 5-9", topics: ["Solidity Programming", "Variables, Mappings, Functions", "Gas Optimization Techniques"] },
      { week: "Weeks 10-13", topics: ["Testing Contracts", "Hardhat, Foundry, Mocha/Chai", "Smart Contract Security & Hacks"] },
      { week: "Weeks 14-17", topics: ["Web3 Frontend Integration", "Ethers.js, Wagmi, WalletConnect", "Building DeFi Interfaces"] },
      { week: "Weeks 18-20", topics: ["ERC-20, ERC-721, ERC-1155 Standards", "IPFS Storage", "Capstone dApp Launch"] }
    ],
    instructor: {
      name: "Nikhil Kamath",
      role: "Founder, Web3 Labs",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150",
      bio: "Nikhil is a core blockchain auditor who has secured over $40M in smart contracts."
    },
    tools: ["Solidity", "Hardhat", "Foundry", "Ethers.js", "Web3.js", "IPFS", "MetaMask", "Remix"],
    projects: [
      { name: "DeFi Yield Aggregator", description: "Yield-optimizing smart contract depositing tokens into lending pools to maximize interest return." },
      { name: "Decentralized Voting System", description: "Secure ballot smart contract with anonymous voting and automated ledger verification." }
    ],
    certification: "CODEXLAB Certified Blockchain Architect",
    eligibility: "Familiarity with general backend web architecture and basic cryptographic primitives.",
    faqs: [
      { question: "Will we create a cryptocurrency?", answer: "Yes, you will learn to build custom ERC-20 tokens and deploy them on Ethereum test networks." }
    ]
  },
  {
    id: "c8",
    slug: "generative-ai-engineering",
    title: "Generative AI Engineering",
    shortDescription: "Build AI agents, custom GPTs, and RAG architectures using LLMs, LangChain, VectorDBs, and Python.",
    description: "Enter the forefront of artificial intelligence. Master prompt engineering, LangChain workflows, vector database storage, and agentic frameworks. Create functional AI applications that automate data discovery and operational tasks.",
    duration: "14 Weeks",
    level: "Intermediate to Advanced",
    category: "Data Science & AI",
    rating: 4.9,
    reviewsCount: 96,
    enrolledCount: 430,
    price: "₹54,990",
    originalPrice: "₹79,990",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?q=80&w=800",
    highlights: ["Build 5 AI Agents", "Embeddings & Fine-tuning Labs", "Vector Database Integrations", "Production API Deployment"],
    outcomes: [
      "Design prompt templates and manage context windows.",
      "Implement Retrieval Augmented Generation (RAG) pipelines.",
      "Store and query embeddings in Pinecone and ChromaDB.",
      "Build autonomous agents with memory, search, and tool execution."
    ],
    curriculum: [
      { week: "Weeks 1-3", topics: ["Intro to LLMs", "Prompt Engineering Paradigms", "OpenAI & Anthropic APIs"] },
      { week: "Weeks 4-6", topics: ["LangChain & LlamaIndex Basics", "Chains & Prompts Orchestration"] },
      { week: "Weeks 7-9", topics: ["Vector Search", "ChromaDB, Pinecone, FAISS", "Data Chunking & Embedding Strategies"] },
      { week: "Weeks 10-12", topics: ["Agentic Frameworks", "CrewAI, AutoGen, Agent Memory, Tool Invocation"] },
      { week: "Weeks 13-14", topics: ["Deploying AI Apps", "FastAPI, Streamlit, Vercel Serverless Server", "Final Project Pitch"] }
    ],
    instructor: {
      name: "Sarah Jenkins",
      role: "Ex-AI Architect at OpenAI",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150",
      bio: "Sarah built API tools at OpenAI and consults large enterprises on custom AI agent adoption."
    },
    tools: ["LangChain", "LlamaIndex", "Pinecone", "ChromaDB", "FastAPI", "OpenAI", "CrewAI", "Python"],
    projects: [
      { name: "Legal Document Analyst", description: "An automated compliance agent parsing 100-page lease agreements and flagging anomalous terms." },
      { name: "Autonomous Market Researcher", description: "Agent searching search engines, formatting reports, and compiling competitor analyses autonomously." }
    ],
    certification: "CODEXLAB Certified GenAI Systems Architect",
    eligibility: "Solid Python programming knowledge. Basic web stack understanding.",
    faqs: [
      { question: "Are API tokens included?", answer: "Yes, students receive credits to complete the exercises, capped at standard developer usage." }
    ]
  }
];

export const dummyBootcamps = [
  {
    id: "b1",
    slug: "mern-stack-cohort-12",
    title: "MERN Stack Live Bootcamp",
    shortDescription: "Interactive, mentor-led cohort building production-grade web products over weekends.",
    description: "Our intensive weekend MERN Stack cohort is built for busy professionals and students. You will participate in live weekend classes, write code on our custom cloud platform, and review pull requests with seasoned developers.",
    duration: "12 Weeks",
    schedule: "Sat & Sun, 4:00 PM - 7:00 PM IST",
    mode: "Live Online",
    live: true,
    price: "₹34,990",
    originalPrice: "₹49,990",
    nextCohort: "August 15, 2026",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=800",
    syllabus: ["MongoDB Database Schema & Aggregation Framework", "Express Middleware & Backend Security", "React State Hooks & Performance Optimizations", "Node.js Event Loop & Scalable HTTP Server", "CI/CD & Deploying to AWS"],
    instructor: "Amit Verma (Ex-Tech Lead at Swiggy)",
    tools: ["MongoDB", "Express", "React", "Node.js", "Redux", "Docker", "Render"]
  },
  {
    id: "b2",
    slug: "devops-kubernetes-live",
    title: "DevOps & Cloud Orchestration Cohort",
    shortDescription: "Zero-to-One live training on orchestrating Kubernetes clusters and infrastructure automation.",
    description: "This advanced cohort guides you through virtualization, cluster design, container orchestration, and multi-tenant security. Perfect for engineers aiming to transition to SRE and cloud architect roles.",
    duration: "10 Weeks",
    schedule: "Tue & Thu, 8:00 PM - 10:00 PM IST",
    mode: "Live Online",
    live: true,
    price: "₹39,990",
    originalPrice: "₹59,990",
    nextCohort: "September 1, 2026",
    image: "https://images.unsplash.com/photo-1542744094-3a31f103e35f?q=80&w=800",
    syllabus: ["Linux Internals & Advanced Bash Scripting", "Dockerizing Monoliths and Microservices", "Kubernetes Multi-Node Clusters & Scaling Policies", "Infrastructure-as-Code with Terraform", "Monitoring Stacks (Grafana & Prometheus)"],
    instructor: "Karan Singh (Senior Cloud Architect at Oracle)",
    tools: ["Docker", "Kubernetes", "AWS", "Terraform", "GitHub Actions", "Grafana", "Prometheus"]
  },
  {
    id: "b3",
    slug: "nextjs-mastery-intensive",
    title: "Next.js 16 Production Cohort",
    shortDescription: "Master Server Components, Server Actions, App Router, and caching mechanisms in-depth.",
    description: "Stay ahead of the curve. Learn the breaking features of Next.js 16, React Server Components, hydration optimization, and Vercel edge deployment strategies. We will build three scalable web applications.",
    duration: "6 Weeks",
    schedule: "Sat & Sun, 10:00 AM - 1:00 PM IST",
    mode: "Live Online",
    live: true,
    price: "₹19,990",
    originalPrice: "₹29,990",
    nextCohort: "August 20, 2026",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=800",
    syllabus: ["React Server Components (RSC) vs Client Components", "Data Fetching, Caching, and Hydration Mechanics", "Server Actions and Form Optimistic States", "Edge Middleware & Dynamic Route Rendering", "Vercel Analytics & Speed Audits"],
    instructor: "Prakhar Pratap (Next.js Architect)",
    tools: ["Next.js", "React 19", "Tailwind CSS", "Vercel", "Zustand", "Prisma"]
  },
  {
    id: "b4",
    slug: "data-analytics-tableau-sql",
    title: "Data Analytics & Business Intelligence",
    shortDescription: "Live training on SQL query optimization, Excel analytics, Tableau dashboards, and data storytelling.",
    description: "Learn to convert messy business raw datasets into actionable executive insights. Master SQL joins, index optimizations, Tableau storyboards, and predictive sales forecasting models in live group sessions.",
    duration: "8 Weeks",
    schedule: "Mon & Wed, 7:00 PM - 9:00 PM IST",
    mode: "Live Online",
    live: true,
    price: "₹24,990",
    originalPrice: "₹34,990",
    nextCohort: "August 28, 2026",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800",
    syllabus: ["Advanced SQL (Subqueries, Window Functions, Indexing)", "Business Data Cleansing & ETL Pipeline design", "Tableau Dashboard Customization & Filters", "Data Storytelling & Executive Pitch Prep", "Advanced Excel Dashboards & Macros"],
    instructor: "Neha Gupta (Ex-Business Analyst at Amazon)",
    tools: ["SQL Server", "Tableau", "Excel", "PowerBI", "Python Pandas", "Jupyter"]
  },
  {
    id: "b5",
    slug: "ui-ux-design-critique-cohort",
    title: "UI/UX Design Portfolio Cohort",
    shortDescription: "Build, refine, and present 3 premium design case studies. Get active industry feedback.",
    description: "This is a pure hands-on studio program. You will receive active design briefs weekly, iterate on mockups, undergo design reviews, and build an exceptional portfolio website.",
    duration: "8 Weeks",
    schedule: "Sat, 2:00 PM - 6:00 PM IST",
    mode: "Hybrid",
    live: false,
    price: "₹29,990",
    originalPrice: "₹39,990",
    nextCohort: "September 5, 2026",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=800",
    syllabus: ["Deconstructing Tech Giants' Design Systems", "Responsive Typography & Micro-grids in Figma", "A/B Testing Methodologies & UX Audits", "Framer Micro-interactions & Lottie Animations", "Portfolio Construction and Resume Alignment"],
    instructor: "Sarah Jenkins (Lead Designer at Razorpay)",
    tools: ["Figma", "Framer", "Lottie", "FigJam", "Miro"]
  },
  {
    id: "b6",
    slug: "cyber-security-defense-cohort",
    title: "Cyber Security Defense & SOC Operations",
    shortDescription: "Live cyber defense training. Build defensive security, monitor SIEM, and analyze malware.",
    description: "Learn defensive cybersecurity strategies. Build security operations center (SOC) infrastructures, analyze system logs, detect intrusions, and construct automated response playbooks in active cyber exercises.",
    duration: "12 Weeks",
    schedule: "Fri & Sun, 7:00 PM - 9:00 PM IST",
    mode: "Live Online",
    live: true,
    price: "₹39,990",
    originalPrice: "₹59,990",
    nextCohort: "September 12, 2026",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800",
    syllabus: ["SOC Architectures & SIEM Deployment (Splunk/ELK)", "Intrusion Analysis & Incident Handling Protocols", "Log Aggregation & Threat Hunting Queries", "Malware Reverse Engineering & Sandboxing", "Automated Incident Playbooks Development"],
    instructor: "Aditya Roy (Cyber Architect at CrowdStrike)",
    tools: ["Splunk", "ELK Stack", "Wireshark", "Suricata", "Yara", "Ghidra"]
  }
];

export const dummyServices = [
  {
    id: "s1",
    slug: "web-development",
    title: "Web Development",
    description: "High-performance Next.js SaaS products, headless e-commerce nodes, and enterprise web solutions built for rapid scale.",
    longDescription: "We build custom web architectures prioritizing speed, SEO visibility, security, and scalability. Our team specializes in headless stacks, Jamstack, and Next.js Server-side applications, offering rich interactions and modular architectures.",
    icon: "FaLaptopCode",
    features: ["Next.js & React Core Stack", "Headless Commerce (Shopify/Stripe)", "Custom CMS Integrations (Sanity/Strapi)", "Speed Optimization & Core Web Vitals Audit"],
    process: ["Requirements Gathering & Wireframing", "Architecture & DB Modeling", "Frontend & Backend Development", "Performance Tuning & Launch"]
  },
  {
    id: "s2",
    slug: "app-development",
    title: "Mobile App Development",
    description: "Cross-platform iOS and Android apps powered by React Native and Expo, featuring offline synchronization and fluid UX.",
    longDescription: "Deploy native mobile applications sharing a single, clean codebase. We handle push notifications, app store deployment compliance, hardware integrations, and offline caching systems to deliver premium mobile experiences.",
    icon: "FaMobileAlt",
    features: ["React Native & Expo Ecosystem", "Offline-First Sync Implementations", "Device Sensors & Camera Integrations", "App Store & Play Store Publishing"],
    process: ["Mobile UX Prototyping", "Core Codebase Setup", "Native Integration & QA", "Store Release & Optimization"]
  },
  {
    id: "s3",
    slug: "ui-ux-design",
    title: "UI UX Design",
    description: "Stunning Figma interfaces, unified design systems, wireframing, and custom micro-animations built around user empathy.",
    longDescription: "We create user experiences backed by visual hierarchy and cognitive science. From user journey mapping to high-fidelity clickable Figma designs, we help you conceptualize products that delight users and drive conversion.",
    icon: "FaPalette",
    features: ["User Research & Journey Mapping", "Figma Interactive Prototypes", "Scalable UI Design Systems", "Micro-animations & Lottie Design"],
    process: ["UX Research & Strategy", "Wireframes & Information Architecture", "High-Fi Visual Design", "Interactive Prototypes & Handoff"]
  },
  {
    id: "s4",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Kubernetes orchestration, automated CI/CD deployment pipelines, infrastructure as code, and SRE management.",
    longDescription: "Scale your startup's infrastructure automatically. We design highly available AWS/GCP setups, establish secure Docker containers, build Kubernetes clusters, and automate workflows with GitHub Actions.",
    icon: "FaCloud",
    features: ["Infrastructure-as-Code (Terraform)", "Docker & Kubernetes Orchestration", "CI/CD Pipeline Automation", "Cloud Security Audits (AWS/GCP)"],
    process: ["Infrastructure Audit", "DevOps Pipeline Architecture", "Cluster Provisioning & Migration", "Monitoring & SRE Alignment"]
  },
  {
    id: "s5",
    slug: "custom-software",
    title: "Custom Software",
    description: "Bespoke database nodes, custom APIs, business intelligence platforms, and workflow automation apps.",
    longDescription: "When off-the-shelf software falls short, we build custom solutions tailored precisely to your operational workflows. We develop CRM, ERP, tracking, and backend automation applications to optimize your productivity.",
    icon: "FaCogs",
    features: ["Bespoke API & Integrations", "Database Architecture (SQL/NoSQL)", "Enterprise ERP/CRM Implementations", "Workflow Automation Scripting"],
    process: ["Operational Workflow Audit", "Software Specifications Handoff", "Agile Iterative Development", "Employee Onboarding & Support"]
  },
  {
    id: "s6",
    slug: "consulting",
    title: "IT Consulting",
    description: "Technical feasibility studies, software architecture audits, scaling strategies, and startup CTO coaching.",
    longDescription: "Get strategic engineering leadership on demand. We help startups audit security, select technology stacks, map engineering roadmaps, and refine backend performance to avoid expensive re-architecting later.",
    icon: "FaLightbulb",
    features: ["Architecture & Security Audits", "CTO-as-a-Service Advisory", "Tech Stack Feasibility Studies", "Legacy Code Migrations Planning"],
    process: ["Discovery & Diagnostic Sessions", "Analytical Assessment Report", "Actionable Tech Roadmap", "Implementation Support"]
  }
];

export const dummyTestimonials = [
  {
    id: "t1",
    name: "Priyanka Sen",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120",
    role: "Software Engineer",
    company: "Google",
    course: "Full-Stack Web Development",
    rating: 5,
    text: "The Full-Stack bootcamp at CODEXLAB was a game-changer. The curriculum is dense and structured. In 6 months, I built complex SaaS projects that directly helped me crack my technical interview at Google."
  },
  {
    id: "t2",
    name: "Rohan Das",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=120",
    role: "Data Analyst",
    company: "Paytm",
    course: "Data Analytics Bootcamp",
    rating: 5,
    text: "The live SQL and Tableau classes were brilliant. Neha mam is a phenomenal instructor. The mock interview sessions and portfolio evaluations gave me the confidence to switch careers seamlessly."
  },
  {
    id: "t3",
    name: "Sarah Jenkins",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=120",
    role: "UI Designer",
    company: "Razorpay",
    course: "UI/UX Design Specialization",
    rating: 5,
    text: "Figma features, design systems, auto-layout — they cover it all. The mentorship sessions and live design critiques from Marcus helped me understand how design actually functions inside high-growth tech companies."
  },
  {
    id: "t4",
    name: "Akash Sharma",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=120",
    role: "DevOps Engineer",
    company: "Cognizant",
    course: "Cloud & DevOps Engineering",
    rating: 5,
    text: "Terraform modules and Kubernetes clusters were explained so simply. The hands-on labs on AWS credits were extremely useful. Now I manage automated deployment infrastructure at my current company."
  },
  {
    id: "t5",
    name: "Kabir Mehta",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120",
    role: "Lead Front-end Developer",
    company: "Swiggy",
    course: "Next.js 16 Production Cohort",
    rating: 5,
    text: " Renders, Hydration, edge caching — this is next level. The Next.js cohort answered complex caching questions that I faced in development. Highly recommended for junior devs wanting to level up."
  },
  {
    id: "t6",
    name: "Deepika Padukone",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120",
    role: "Security Consultant",
    company: "Wipro",
    course: "Cyber Security & Ethical Hacking",
    rating: 4,
    text: "The threat labs are incredibly detailed. Getting to run pen-tests on OWASP vulnerabilities and set up firewalls helped me pivot my career into cybersecurity. Excellent support team."
  },
  {
    id: "t7",
    name: "Aman Goel",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=120",
    role: "AI Engineer",
    company: "Zomato",
    course: "Generative AI Engineering",
    rating: 5,
    text: "Building autonomous multi-agent crews with CrewAI and setting up RAG with Pinecone was super fun. The content is fresh and perfectly up-to-date with modern API standards."
  },
  {
    id: "t8",
    name: "Jessica Alwi",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=120",
    role: "Mobile App Engineer",
    company: "Flipkart",
    course: "Mobile App Development (React Native)",
    rating: 5,
    text: "Expo EAS configurations, apple and android store submissions, gesture handling... everything was explained with real code. The course helped me build a premium portfolio app."
  }
];

export const dummyFAQs = [
  {
    id: "f1",
    question: "Do you offer job placement guarantees?",
    answer: "Yes! Our flagship Full-Stack Development and DevOps cohorts offer a dedicated placement guarantee program, including resume preparation, mock interviews, and direct referral opportunities with 150+ hiring partners."
  },
  {
    id: "f2",
    question: "How are classes conducted for live bootcamps?",
    answer: "All live bootcamps are conducted online via our interactive classroom. Sessions are recorded and available on your portal for lifetime access. You also get 24/7 support in our Discord community."
  },
  {
    id: "f3",
    question: "What is your refund policy?",
    answer: "We offer a 100% refund policy within the first 7 days of course enrollment. No questions asked. Simply email admissions@codexlab.dev, and we will process the refund immediately."
  },
  {
    id: "f4",
    question: "Do you provide certificates upon course completion?",
    answer: "Yes, once you complete all modules, homework assignments, and submit your capstone project, you receive a blockchain-verifiable certification from CODEXLAB to showcase on your resume."
  },
  {
    id: "f5",
    question: "Can I enroll in a course if I don't have a tech background?",
    answer: "Absolutely! Most of our courses (such as Full-Stack Web Development and UI/UX Design) are built from the ground up, requiring zero prior programming or design experience."
  },
  {
    id: "f6",
    question: "How do you deliver custom software development services?",
    answer: "We follow an agile workflow. After diagnostic consultation, we provide scope, wireframes, and timelines. We run weekly demo sprints, and deliver clean, thoroughly tested production code with full documentation."
  },
  {
    id: "f7",
    question: "Is there discount options for corporate group enrollments?",
    answer: "Yes, we offer tailored pricing plans for corporate teams and student groups. Please reach out to info@codexlab.dev for custom quote parameters."
  }
];

export const dummyGallery = [
  { id: "g1", title: "MERN Stack Hackathon", category: "Hackathons", url: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=500" },
  { id: "g2", title: "UI/UX Workshop Session", category: "Workshops", url: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=500" },
  { id: "g3", title: "Placement Celebrations", category: "Placements", url: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=500" },
  { id: "g4", title: "Collaborative Coding Lab", category: "Coding Labs", url: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=500" },
  { id: "g5", title: "Tech Meetup Event 2026", category: "Events", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=500" },
  { id: "g6", title: "Campus Life Chill Zone", category: "Campus Life", url: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=500" },
  { id: "g7", title: "AI Hackathon Winners", category: "Hackathons", url: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=500" },
  { id: "g8", title: "DevOps Architecture Seminar", category: "Workshops", url: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=500" },
  { id: "g9", title: "Mock Interview Prep", category: "Coding Labs", url: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=500" },
  { id: "g10", title: "Annual Graduation Event", category: "Events", url: "https://images.unsplash.com/photo-1525921429624-479b6c294591?q=80&w=500" },
  { id: "g11", title: "Hiring Partners Day", category: "Placements", url: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=500" },
  { id: "g12", title: "Peer-to-Peer Debugging", category: "Campus Life", url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=500" }
];

export const dummyStats = [
  { id: "s_1", label: "Students Trained", value: "15,000", suffix: "+", numericValue: 15000 },
  { id: "s_2", label: "Projects Delivered", value: "120", suffix: "+", numericValue: 120 },
  { id: "s_3", label: "Hiring Partners", value: "150", suffix: "+", numericValue: 150 },
  { id: "s_4", label: "Placement Rate", value: "95", suffix: "%", numericValue: 95 },
  { id: "s_5", label: "Live Courses", value: "8", suffix: "+", numericValue: 8 },
  { id: "s_6", label: "Years Experience", value: "5", suffix: "+", numericValue: 5 }
];
