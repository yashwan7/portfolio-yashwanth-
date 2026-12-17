export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Backend' | 'Cloud' | 'AI / ML' | 'Full Stack';
  techStack: string[];
  githubUrl: string;
  liveDemoUrl: string;
  demoVideoUrl?: string; // YouTube or MP4 link
  image: string; // Add project image
  screenshots: string[];
  hardwareImage?: string; // Embedded hardware prototype photo
  status: 'Production' | 'Active Development' | 'Hackathon Winner' | 'Completed';
  highlights: string[];
  // Replace project comments:
  // Upload project image here
  // Add project video here
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: 'Hackathons' | 'Cloud' | 'AI' | 'Programming' | 'Competitive Coding';
  thumbnail: string;
  credentialUrl: string;
  downloadUrl?: string;
  // Upload certificate here
}

export interface Achievement {
  id: string;
  title: string;
  subtitle: string;
  organization: string;
  date: string;
  type: 'Award' | 'Hackathon' | 'Competition' | 'Recognition';
  description: string;
  image?: string;
  link?: string;
  // Upload award image here
}

export interface TechItem {
  name: string;
  category: 'Backend' | 'Frontend' | 'AI' | 'Cloud' | 'DevOps' | 'Database' | 'Programming Languages' | 'Tools';
  icon: string;
  level: string; // e.g. 'Advanced', 'Proficient', 'Experienced'
  experience: string; // e.g. '2+ Years', 'Built Production API'
}

export interface PhotoGalleryItem {
  id: string;
  title: string;
  category: 'Hackathons' | 'Awards' | 'Speaking' | 'Winning Moments';
  image: string;
  date: string;
  description: string;
  // Upload photo here
}

export const PERSONAL_INFO = {
  name: "Yashwanth S N",
  roles: ["Edge AI & TinyML Engineer", "Backend Systems Developer", "Cloud Native Builder"],
  tagline: "9x Hackathon Winner engineering Edge AI, TinyML embedded networks, and scalable backend systems.",
  bio: "B.E. Computer & Communication Engineering student at KSIT Bengaluru (8.52 CGPA) and 9x National Hackathon Winner leading Team IZANAGI. I build offline-first Edge AI & INT8 TinyML systems on embedded hardware (NXP FRDM-MCXN236, ESP32), self-healing RF/mesh networks, and resilient cloud-native backends.",
  email: "yashwanth.gowda.sn7@gmail.com",
  phone: "+91 8310033121",
  location: "Bangalore, India",
  degree: "B.E. Computer & Communication Engineering (KSIT)",
  github: "https://github.com/yashwan7",
  leetcode: "https://leetcode.com/u/yashwanth_sn/",
  linkedin: "https://www.linkedin.com/in/yashwanthgowdasn",
  instagram: "https://www.instagram.com/yashwanth_sn777/",
  twitter: "https://x.com/yashwanth07_02",
  resumeUrl: "/resume.pdf",
};

export const STATS = [
  { id: 1, label: "LeetCode Solved", value: 270, suffix: "+", highlight: "Problem Solving" },
  { id: 2, label: "HACKFEST 2026", value: 1, suffix: "st Prize", highlight: "102 Teams" },
  { id: 3, label: "MLH Hackday", value: 1, suffix: "st Prize", highlight: "850+ Participants" },
  { id: 4, label: "EcoSpark 2026", value: 3, suffix: "rd Place", highlight: "Hackathon Podia" },
  { id: 5, label: "Suzlon Award", value: 2026, suffix: " Winner", highlight: "Young Brilliance" },
  { id: 6, label: "Academic CGPA", value: 8.52, suffix: "/10", isDecimal: true, highlight: "Engineering Excellence" },
];

export const TECH_STACK: TechItem[] = [
  // Backend
  { name: "Java", category: "Programming Languages", icon: "SiOpenjdk", level: "Advanced", experience: "Core OOP, Concurrency & High Performance Architecture" },
  { name: "Python", category: "Programming Languages", icon: "SiPython", level: "Advanced", experience: "AI Pipeline scripting, Data Processing & FastAPI" },
  { name: "JavaScript", category: "Programming Languages", icon: "SiJavascript", level: "Proficient", experience: "ES6+, Async I/O, Node & Frontend Logic" },
  { name: "SQL", category: "Programming Languages", icon: "SiPostgresql", level: "Advanced", experience: "Complex Queries, Indexing & Performance Tuning" },
  
  { name: "Spring Boot", category: "Backend", icon: "SiSpringboot", level: "Advanced", experience: "Enterprise Microservices, REST APIs & Security" },
  { name: "Spring Cloud Gateway", category: "Backend", icon: "SiSpring", level: "Advanced", experience: "Rate limiting, Circuit Breaking & Service Routing" },
  { name: "FastAPI / Node.js", category: "Backend", icon: "SiFastapi", level: "Proficient", experience: "High concurrency microservices & WebSockets" },

  // AI
  { name: "LangChain", category: "AI", icon: "SiLangchain", level: "Proficient", experience: "LLM Agentic workflows & Vector DB integration" },
  { name: "RAG & Vector DBs", category: "AI", icon: "SiOpenai", level: "Proficient", experience: "ChromaDB, Pinecone, Hybrid Search & Embeddings" },
  { name: "PyTorch / ML", category: "AI", icon: "SiPytorch", level: "Intermediate", experience: "Fine-tuning models & Predictive Analytics" },

  // Cloud & DevOps
  { name: "Docker", category: "DevOps", icon: "SiDocker", level: "Advanced", experience: "Multi-stage builds, Containerization & Orchestration" },
  { name: "Kubernetes", category: "Cloud", icon: "SiKubernetes", level: "Proficient", experience: "Cluster management, Helm charts & Ingress Routing" },
  { name: "Git", category: "Tools", icon: "SiGit", level: "Advanced", experience: "Branching strategies, Actions & CI/CD Pipelines" },
  { name: "Linux / Unix", category: "Tools", icon: "SiLinux", level: "Advanced", experience: "Shell scripting, System Performance & Server Admin" },

  // Databases
  { name: "Redis", category: "Database", icon: "SiRedis", level: "Advanced", experience: "Caching, Pub/Sub, Distributed Locking & Rate Limiting" },
  { name: "MongoDB", category: "Database", icon: "SiMongodb", level: "Proficient", experience: "Document modeling, Aggregations & Clustering" },
  { name: "MySQL / PostgreSQL", category: "Database", icon: "SiMysql", level: "Advanced", experience: "Schema design, Transactions & ACID compliance" },

  // Frontend
  { name: "React.js", category: "Frontend", icon: "SiReact", level: "Proficient", experience: "State management, Tailwind CSS & Framer Motion" },
  { name: "Tailwind CSS", category: "Frontend", icon: "SiTailwindcss", level: "Advanced", experience: "Responsive glassmorphism & Modern UI Design Systems" },
];

export const PROJECTS: Project[] = [
  {
    id: "resq-mesh",
    title: "ResQMesh — Tactical Clinical Triage & Mesh Telemetry",
    shortDescription: "Edge AI & self-healing mesh network for offline tactical clinical triage, TinyML RF link degradation prediction, and verifiable AI.",
    fullDescription: "ResQMesh is an offline-first tactical clinical triage and telemetry network engineered for disaster response and emergency operations when cellular or internet infrastructure completely collapses ('When the network fails, intelligence stays'). Powered by an NXP FRDM-MCXN236 microcontroller running an INT8-quantized TinyML model (CMSIS-NN & TFLM) to predict RF link degradation in 10.3 ms with 91.8% accuracy. Operates across a peer-to-peer, self-healing ESP32 ESP-NOW mesh network with local SPI flash queuing for zero packet loss. Integrates a Dual-Display HUD (0.96\" OLED for RF/GPS link telemetry and 1.8\" TFT for NATO P1–P4 triage vitals), a 4th-order Butterworth DSP filter for EOG eye-gaze patient communication, and tamper-proof cryptographic proofs using HMAC-SHA256 & Content-Defined Chunking (CDC). Edge intelligence is driven by 'Laya', a deterministic safety arbitration layer dispatching between local compact LLMs (Qwen2.5-0.5B & SmolLM2-360M) with zero hallucinations and strict sensor ID validation, synced to a real-time command dashboard.",
    category: "AI / ML",
    techStack: [
      "TinyML",
      "NXP MCXN236",
      "ESP-NOW Mesh",
      "C/C++",
      "FreeRTOS",
      "Qwen2.5 / SmolLM2",
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "HMAC-SHA256",
      "CMSIS-NN"
    ],
    githubUrl: "https://github.com/yashwan7/REsq-mesh",
    liveDemoUrl: "https://dashboard-kvkwyk9is-yashwan7896-7928s-projects.vercel.app",
    demoVideoUrl: "https://youtu.be/If4ojzezvJY?si=mpkNxpJ-IA9ujanh",
    image: "/images/resqmesh-cover.jpg",
    screenshots: [
      "/images/resqmesh-cover.jpg",
      "/images/cert-mlh-hacktoberfest.png"
    ],
    status: "Hackathon Winner",
    highlights: [
      "MLH Hacktoberfest 2026 Overall Winner: Awarded 1st Prize / Overall Winners at Hacktoberfest Hack Day Bengaluru <> KrowdKraft on October 18, 2026 with REsq mesh (Powered by MLH × DEV & DigitalOcean)",
      "Hardware Prototype & Embedded Mesh: Custom-built dual-display tactical node with NXP FRDM-MCXN236 MCU, ESP-NOW radios, OLED link telemetry, and TFT triage HUD (Live Hardware Demo Video)",
      "TinyML Link Degradation Predictor: INT8 quantized model on NXP Cortex-M33 (CMSIS-NN) predicting RF channel failure in 10.3 ms (91.8% accuracy)",
      "Offline Self-Healing ESP-NOW Mesh: Peer-to-peer ad-hoc telemetry routing with local flash queue ensuring zero packet loss in complete blackouts",
      "O3 Verifiable AI & Laya Arbitration: Deterministic safety arbitration layer dispatching between Qwen2.5-0.5B & SmolLM2 with sensor-ID citations and zero hallucinations",
      "Dual-Display Tactical HUD: 0.96\" OLED for radio link & GPS telemetry paired with 1.8\" TFT for NATO P1–P4 clinical triage protocol switching",
      "EOG Eye-Gaze Communication: 4th-order Butterworth DSP filter decoding ocular signals for non-verbal immobilized patient signaling (Call Nurse, Pain, Water)",
      "Cryptographic Telemetry Proof: HMAC-SHA256 packet hashing with Content-Defined Chunking (CDC) deduplication and live interactive radar command dashboard"
    ]
  },
  {
    id: "carbon-mesh",
    title: "CarbonMesh v2 — AI-Powered Carbon Tracking & Reduction",
    shortDescription: "Offline-first carbon intelligence platform with INT8 TinyML on NXP MCXN236, Qwen3-0.6B Ollama reasoning, and HMAC-SHA256 hash-chained ledger.",
    fullDescription: "Secured 1st Place among 102 teams in the GreenTech & Impact track at HACKFEST 2026 (Season 1), a 24-hour National-Level Hackathon hosted by Sai Vidya Institute of Technology, Bengaluru on October 28–29, 2026. Engineered an end-to-end Carbon Footprint Tracking and Reduction Platform integrating an embedded IoT sensor system for live carbon emission telemetry, carbon accounting, threshold alerting, and data-driven sustainability reduction recommendations.",
    category: "Full Stack",
    techStack: [
      "Arduino UNO Q",
      "NXP FRDM-MCXN236",
      "TinyML",
      "INT8 Quantization",
      "Qwen3-0.6B",
      "Ollama",
      "Python",
      "HMAC-SHA256",
      "React.js",
      "Tailwind CSS"
    ],
    githubUrl: "https://github.com/yashwan7/Carbon-Mesh",
    liveDemoUrl: "https://izanagi-t3-11-dashboard-9jvgpilse-yashwan7896-7928s-projects.vercel.app",
    image: "/images/carbonmesh-cover.jpg",
    hardwareImage: "/images/carbonmesh-hardware.jpg",
    screenshots: [
      "/images/carbonmesh-hardware.jpg",
      "/images/carbonmesh-cover.jpg",
      "/images/hackfest-2026-1st-prize.jpg",
      "/images/cert-hackfest-2026.jpg"
    ],
    status: "Hackathon Winner",
    highlights: [
      "1st Place Winners (GreenTech & Impact Track) — Awarded ₹20,000 Cash Prize at HACKFEST 2026 out of 102 teams",
      "Offline-first carbon intelligence using NXP FRDM-MCXN236 & INT8-quantized TinyML model for local relay-based load control",
      "Qwen3-0.6B integration through Ollama for AI-driven carbon reduction insights with deterministic validation",
      "HMAC-SHA256 authentication, monotonic sequence tracking, and SHA-256 hash-chained ledger for tamper-evident records"
    ]
  },
  {
    id: "resilink-grid",
    title: "RESILINK GRID — RF-Based Wireless Communication System",
    shortDescription: "RF-based wireless communication system built in 24 hours; 1st Place Winner among 1,550 teams in the Open Innovation Track at Bits2Wave 2026.",
    fullDescription: "Led Team IZANAGI as Team Lead to 1st Place out of 1,550 teams in the Open Innovation (Hardware) Track at Bits2Wave 2026, a 24-hour National-Level Hackathon organized by IEEE ComSoc, IEEE AP-S & MTT-S at BMS Institute of Technology and Management (BMSIT&M), Bengaluru on November 21–22, 2026. Developed RESILINK GRID, an RF-based wireless communication system, advancing from initial PPT screening into the Top 50 offline finale teams and winning the ₹5,000 cash prize.",
    category: "Full Stack",
    techStack: [
      "RF Wireless Communication",
      "Hardware Prototype",
      "Embedded Systems",
      "Open Innovation"
    ],
    githubUrl: "https://github.com/yashwan7",
    liveDemoUrl: "https://lnkd.in/p/gQPs8Vr5",
    image: "/images/resilink-grid-cover.svg",
    screenshots: [
      "/images/resilink-grid-cover.svg",
      "/images/bits2wave-2026-1st-prize.jpg",
      "/images/cert-bits2wave-2026.jpg"
    ],
    status: "Hackathon Winner",
    highlights: [
      "1st Place Winner (1/1550 Teams) in the Open Innovation Track at Bits2Wave 2026 (₹5,000 Cash Prize)",
      "Team Lead of Team IZANAGI, advancing past initial PPT screening into the Top 50 offline finale teams",
      "Engineered RESILINK GRID, an RF-based wireless communication system built during the 24-hour hackathon at BMSIT&M, Bengaluru"
    ]
  },
  {
    id: "relink-self-healing-network",
    title: "RELINK — Intelligent Self-Healing Device Network",
    shortDescription: "Edge AI self-healing device network with ~0.75 ms INT8 TinyML inference on NXP FRDM-MCXN236 and ESP32 telemetry; 1st Place Winner at Hacker Town 2026.",
    fullDescription: "Engineered with Team IZANAGI at Hacker Town 2026 (Comminent Presents HackerTown), a 24-hour hackathon organized by BMSCE IEEE Student Branch in association with Comminent during IEEE Week 2026 at BMS College of Engineering, Bengaluru on December 12–13, 2026, winning 1st Place in Track 1 (Embedded Systems & Communication) and a ₹15,000 cash prize. Powered by Edge AI and embedded intelligence, RELINK anticipates network degradation and autonomously restores device-to-device connectivity in unreliable communication environments without human intervention.",
    category: "AI / ML",
    techStack: [
      "TinyML",
      "INT8 Quantization",
      "NXP FRDM-MCXN236",
      "ESP32",
      "Edge AI",
      "Python",
      "Wireless Telemetry"
    ],
    githubUrl: "https://github.com/yashwan7",
    liveDemoUrl: "https://lnkd.in/p/g5wEEY7w",
    image: "/images/relink-cover.svg",
    screenshots: [
      "/images/relink-cover.svg",
      "/images/hackertown-2026-1st-prize.jpg",
      "/images/cert-hackertown-2026.jpg"
    ],
    status: "Hackathon Winner",
    highlights: [
      "1st Place Winner in Track 1 (Embedded Systems & Communication) at Hacker Town 2026, BMSCE Bengaluru (₹15,000 Cash Prize)",
      "On-device INT8 TinyML inference running directly on NXP FRDM-MCXN236 with ~0.75 ms sub-millisecond latency",
      "Real-time ESP32 wireless telemetry monitoring RSSI, packet loss, retry rate, latency, and jitter",
      "Automatic disconnection detection and autonomous connectivity restoration without human intervention",
      "100% prediction agreement across 39 validation samples between Python and embedded hardware"
    ]
  },
  {
    id: "anukool-accessibility-platform",
    title: "ANUKOOL — Adaptive Digital Accessibility Platform",
    shortDescription: "AI-powered multi-modal accessibility platform empowering every citizen with Indic voice AI, adaptive motor interfaces & cognitive simplification.",
    fullDescription: "ANUKOOL is a next-generation adaptive digital accessibility and inclusion platform engineered to bridge the digital divide. It empowers citizens across all abilities through Indic voice assistance powered by Sarvam AI (supporting 8+ regional Indian languages), SteadyTap Shield motor tremor stabilization, Tesseract.js real-time document OCR & cognitive summarization, safe banking with scam shield awareness, and an automated WCAG 2.1 AA & GIGW accessibility audit engine.",
    category: "AI / ML",
    techStack: ["Next.js 14", "React.js", "Sarvam AI", "Tesseract.js OCR", "Supabase", "MongoDB Atlas", "Tailwind CSS", "Web Speech API"],
    githubUrl: "https://github.com/yashwan7/git-push-my-luck",
    liveDemoUrl: "https://anukool-nu.vercel.app/",
    image: "/images/anukool-cover.jpg",
    screenshots: [
      "/images/anukool-cover.jpg"
    ],
    status: "Production",
    highlights: [
      "Indic Voice Assistant powered by Sarvam AI supporting 8+ regional Indian languages",
      "Adaptive Vision & Motor Interface with SteadyTap Shield for tremor stabilization",
      "Document OCR & Cognitive Simplifier for instant document breakdown & translation",
      "Safe Banking & Scam Awareness shield protecting vulnerable users from fraud",
      "Automated Accessibility Audit Engine fully aligned with WCAG 2.1 AA & GIGW standards"
    ]
  },
  {
    id: "cloud-native-gateway",
    title: "Cloud Native API Gateway",
    shortDescription: "Secure, scalable, and observable cloud native API Gateway platform to manage, secure, and route microservices with ease.",
    fullDescription: "Architected an enterprise-grade Cloud Native API Gateway platform built on Spring Cloud Gateway, Reactive Netty, Redis, and Kubernetes. Features JWT/RBAC authentication, Redis rate limiting, dynamic routing & load balancing, circuit breaking, and full distributed tracing & observability with Prometheus, Grafana, and Jaeger.",
    category: "Cloud",
    techStack: ["Spring Cloud Gateway", "Redis", "Kubernetes", "Kafka", "Prometheus", "Grafana", "Jaeger"],
    githubUrl: "https://github.com/yashwan7/cloud-native-api-gateway",
    liveDemoUrl: "https://github.com/yashwan7/cloud-native-api-gateway",
    demoVideoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    image: "/images/api-gateway-cover.jpg",
    screenshots: [
      "/images/api-gateway-cover.jpg"
    ],
    status: "Production",
    highlights: [
      "JWT / RBAC Authentication & Authorization security layer",
      "Redis sliding-window rate limiting & distributed caching",
      "Circuit breaking resilience & dynamic microservice route load balancing",
      "Full observability with Prometheus, Grafana & Jaeger distributed tracing"
    ]
  },
  {
    id: "smart-emergency-response-router",
    title: "Smart Emergency Response Router",
    shortDescription: "A real-time intelligent system that prioritizes emergencies fairly and routes patients to the best feasible hospital using live capacity & travel time.",
    fullDescription: "Architected an intelligent, real-time emergency response and hospital capacity routing platform designed to optimize emergency dispatching during critical situations. Built with a Spring Boot backend, React.js frontend, PostgreSQL database, and WebSockets/SSE for real-time live queue telemetry. Employs ESI-inspired 1–5 severity scoring, a starvation-safe Aging Priority Queue, real-time hospital resource checks (ICU beds, ventilators, ER status), Google Maps API for distance & travel time matrix estimation, moving-average/z-score anomaly detection for surge outbreaks, and Twilio automated instant SMS & Call dispatch notifications.",
    category: "Full Stack",
    techStack: ["Spring Boot", "React.js", "PostgreSQL", "WebSocket / SSE", "Google Maps API", "Twilio", "Java", "Tailwind CSS"],
    githubUrl: "https://github.com/yashwan7/smart-emergency-response-router",
    liveDemoUrl: "https://emergenry-router.vercel.app/",
    image: "/images/smart-emergency-router.jpg",
    screenshots: [
      "/images/smart-emergency-router.jpg"
    ],
    status: "Production",
    highlights: [
      "ESI-Inspired Severity Scoring (Levels 1–5) based on vitals & symptoms",
      "Starvation-Safe Aging Priority Queue (Dynamic Priority = Severity + Wait Time)",
      "Smart Hospital Resource Feasibility Check (ICU Beds, Ventilators & ER Status)",
      "Live Google Maps Distance Matrix API Integration for real-time travel times",
      "Surge & Outbreak Anomaly Detection via moving average and z-score metrics",
      "Automated Instant SMS & Call Notifications powered by Twilio API"
    ]
  },
  {
    id: "orthotwin-ai-digital-twin",
    title: "OrthoTwin — AI Patient-Specific Digital Twins",
    shortDescription: "AI-powered digital twin platform for shoulder replacement planning, 3D bone reconstruction from CT scans, and virtual surgical planning.",
    fullDescription: "Developed for Medha Medithon 2026, OrthoTwin is an AI-powered digital twin platform for patient-specific shoulder replacement planning. It transforms routine 2D CT/DICOM scans into high-fidelity 3D bone reconstructions using PyTorch deep learning segmentation and 3D Slicer/VTK. Features a vendor-neutral implant library for comparing implant options in 3D, interactive virtual alignment tools, physics-based Range of Motion (ROM) & impingement risk estimation, and closed-loop Plan vs Post-op surgical deviation analysis.",
    category: "AI / ML",
    techStack: ["Python", "PyTorch", "3D Slicer / VTK", "OpenCV", "FastAPI", "DICOM / NIfTI", "React.js"],
    githubUrl: "https://github.com/yashwan7/OrthoTwin",
    liveDemoUrl: "https://ortho-twin.vercel.app/",
    image: "/images/orthotwin-cover.jpg",
    screenshots: [
      "/images/orthotwin-cover.jpg",
      "/images/cert-techsphere-2026.jpg",
      "/images/techsphere-2026-stage.jpg"
    ],
    status: "Hackathon Winner",
    highlights: [
      "Runner-Up Winner at TechSphere 2026 Web-A-Thon (Veritas Society & CSI, JAIN Faculty of Engineering and Technology)",
      "Deep Learning AI CT Segmentation & 3D Bone Reconstruction (PyTorch & VTK)",
      "Vendor-Neutral Implant Library for comparing multiple implant brands in 3D",
      "Interactive Virtual 3D Planning for sizing, alignment & joint positioning",
      "Physics-based Range of Motion (ROM) & Impingement Risk Estimation",
      "Closed-Loop Plan vs Post-Op CT Deviation Analysis & Clinical Reporting"
    ]
  },
  {
    id: "persistent-memory-ai",
    title: "Persistent Memory AI Assistant",
    shortDescription: "An AI assistant that remembers your conversations across sessions using LangChain, ChromaDB RAG, and Gemini/OpenAI APIs.",
    fullDescription: "Engineered an intelligent AI assistant that remembers conversations across multiple sessions and devices. Built with Python, FastAPI, LangChain orchestration, ChromaDB vector store, RAG context retrieval, and Gemini/OpenAI APIs to deliver contextual, intelligent, and persistent conversations containerized in Docker.",
    category: "AI / ML",
    techStack: ["Python", "FastAPI", "LangChain", "ChromaDB", "RAG", "Gemini API", "OpenAI API", "Docker"],
    githubUrl: "https://github.com/yashwan7/persistent-memory-ai-contextual-assistant",
    liveDemoUrl: "https://github.com/yashwan7/persistent-memory-ai-contextual-assistant",
    demoVideoUrl: "https://youtu.be/mCLoiosbTiI",
    image: "/images/persistent-memory-ai-cover.jpg",
    screenshots: [
      "/images/persistent-memory-ai-cover.jpg"
    ],
    status: "Active Development",
    highlights: [
      "Persistent Memory across multiple sessions and devices",
      "Semantic Search using embeddings & ChromaDB vector store",
      "RAG Powered knowledge retrieval & context-aware answers",
      "Dockerized deployment with Gemini / OpenAI API integration"
    ]
  },
  {
    id: "ecosync-ai",
    title: "EcoSync AI — Smart Composting Platform",
    shortDescription: "IoT + AI based smart composting platform that monitors waste, predicts compost readiness, and helps build a sustainable future.",
    fullDescription: "EcoSync AI won 3rd Place at EcoSpark 2026. It pairs ESP32 sensor hardware with a React.js frontend, Spring Boot backend, MySQL, and Gemini API intelligence to monitor compost status, temperature, moisture, and gas levels in real-time while predicting compost readiness.",
    category: "AI / ML",
    techStack: ["ESP32", "React.js", "Spring Boot", "MySQL", "Gemini API", "Python"],
    githubUrl: "https://github.com/yashwan7/EcoSync-AI",
    liveDemoUrl: "https://github.com/yashwan7/EcoSync-AI",
    demoVideoUrl: "https://youtu.be/OuUeNGgdDLM",
    image: "/images/ecosync-cover.jpg",
    screenshots: [
      "/images/ecosync-cover.jpg",
      "/images/cert-ecospark.png"
    ],
    status: "Hackathon Winner",
    highlights: [
      "3rd Place Winner at EcoSpark 2026 Hackathon",
      "Real-time Temperature, Moisture & Gas telemetry monitoring",
      "AI compost readiness prediction powered by Gemini API",
      "Live hardware sensor OLED & dashboard visualization"
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-hackertown-2026",
    title: "1st Place Winner (Track 1: Embedded & Comm.) — Hacker Town 2026",
    issuer: "BMSCE IEEE Student Branch & Comminent — BMSCE, Bengaluru",
    date: "December 12–13, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-hackertown-2026.jpg",
    credentialUrl: "https://lnkd.in/p/g5wEEY7w",
  },
  {
    id: "cert-techsphere-2026",
    title: "Runner-Up Winner — TechSphere 2026 (Inter-College Competition)",
    issuer: "Veritas Society & CSI, JAIN Faculty of Engineering and Technology",
    date: "December 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-techsphere-2026.jpg",
    credentialUrl: "https://lnkd.in/p/gtJ-maDt",
  },
  {
    id: "cert-bits2wave-2026",
    title: "1st Place Winner (Open Innovation Track) — Bits2Wave 2026",
    issuer: "IEEE ComSoc, AP-S & MTT-S — BMSIT&M, Bengaluru",
    date: "November 21–22, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-bits2wave-2026.jpg",
    credentialUrl: "https://lnkd.in/p/gQPs8Vr5",
  },
  {
    id: "cert-hackfest-2026",
    title: "1st Place Winner (GreenTech & Impact) — HACKFEST 2026",
    issuer: "Sai Vidya Institute of Technology, Bengaluru",
    date: "October 28–29, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-hackfest-2026.jpg",
    credentialUrl: "https://lnkd.in/p/dFiUYEDs",
  },
  {
    id: "cert-mlh-hacktoberfest",
    title: "Overall Winner — MLH Hacktoberfest Hack Day Bengaluru",
    issuer: "Major League Hacking (MLH) × DEV & DigitalOcean",
    date: "October 18, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-mlh-hacktoberfest.png",
    credentialUrl: "https://lnkd.in/p/djTErspb",
  },
  {
    id: "cert-hackering-2",
    title: "Final Round Finalist — Hackering 2.0 (36-Hour National Hackathon)",
    issuer: "RV Institute of Technology and Management (RVITM), Bengaluru",
    date: "October 8–10, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-hackering.jpg",
    credentialUrl: "/certificates/hackering-2.0-certificate.pdf",
    downloadUrl: "/certificates/hackering-2.0-certificate.pdf",
  },
  {
    id: "cert-icarus",
    title: "1st Place Winner — ICARUS CanSat Telemetry Challenge",
    issuer: "RV University (School of Computer Science & Engineering)",
    date: "Sept 2026",
    category: "Competitive Coding",
    thumbnail: "/images/cert-icarus.jpg",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_icarus-python-coding-ugcPost-7511463024059158528-Dxvr/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-gitsetgo",
    title: "2nd Place Winner — GitSetGo! Open Source Relay Race",
    issuer: "RV University (School of Computer Science & Engineering)",
    date: "Sept 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-gitsetgo.jpg",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_gitsetgo-github-opensource-ugcPost-7511451879386599425-9skz/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-codefury-9",
    title: "CodeFury 9.0 — National Level Hackathon Participation",
    issuer: "IEEE UVCE Computer Society, UVCE Bengaluru",
    date: "August 21–23, 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-codefury.jpg",
    credentialUrl: "/certificates/codefury-9-certificate.pdf",
    downloadUrl: "/certificates/codefury-9-certificate.pdf",
  },
  {
    id: "cert-suzlon",
    title: "Suzlon Young Brilliance National Award 2026",
    issuer: "Suzlon Group (The Wind Man Shri Tulsi Tanti Awards)",
    date: "Feb 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-suzlon.png",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_pune-suzlon-pune-ugcPost-7449179125510193152-iYuD/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-ecospark",
    title: "3rd Place Podium Winner — EcoSpark 2026",
    issuer: "KSIT Department of ECE & IEEE Bangalore",
    date: "April 2026",
    category: "Hackathons",
    thumbnail: "/images/cert-ecospark.png",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_iot-esp32-innovation-ugcPost-7449174539848142848-yfiO/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-gdg",
    title: "Top 10 Finalist — GDG TechSprint Hackathon",
    issuer: "Google Developer Groups (GDG) On Campus RV University",
    date: "2025",
    category: "Hackathons",
    thumbnail: "/images/cert-gdg.png",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_ai-hackathon-gdg-ugcPost-7487487333701693442-qIt8/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-impetus",
    title: "IMPETUS 26.0 — Mock Placements Participation",
    issuer: "IEEE UVCE & Powered by HAL (26th Annual National Tech Extravaganza)",
    date: "March 2026",
    category: "Competitive Coding",
    thumbnail: "/images/cert-impetus.png",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_impetus-260-mock-placement-participant-share-7451648726349299712-3Ztk/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-kalpavikas",
    title: "Kalpavikas 1.0 — Ideathon Participation",
    issuer: "RV University (School of Computer Science & Engineering)",
    date: "Oct 2025",
    category: "Hackathons",
    thumbnail: "/images/cert-kalpavikas.png",
    credentialUrl: "https://www.linkedin.com/posts/yashwanthgowdasn_ideathon-innovation-engineering-share-7451657409984507906-VEAJ/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFyQEkQBSJNZwSE70FSJYOewImmJ5FfTVe0",
  },
  {
    id: "cert-leetcode-100",
    title: "270+ LeetCode Milestone & Contest Rating (1587)",
    issuer: "LeetCode",
    date: "2026",
    category: "Competitive Coding",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
    credentialUrl: "https://leetcode.com/u/yashwanth_sn/",
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-hackertown-2026",
    title: "1st Place Winner — Hacker Town 2026 (BMSCE)",
    subtitle: "Track 1: Embedded Systems & Communication (Team IZANAGI) — ₹15,000 Cash Prize",
    organization: "BMSCE IEEE Student Branch × Comminent — BMS College of Engineering, Bengaluru",
    date: "December 12–13, 2026",
    type: "Hackathon",
    description: "Secured 1st Place and a ₹15,000 cash prize in Track 1 (Embedded Systems & Communication) at Comminent Presents HackerTown 2026, a 24-hour hackathon during IEEE Week 2026 at BMS College of Engineering, Bengaluru (9th hackathon victory). With Team IZANAGI (HarshaVardhan & Nitish), built RELINK — an intelligent, self-healing device network running on-device INT8 TinyML inference (~0.75 ms latency) on NXP FRDM-MCXN236 with real-time ESP32 wireless telemetry (RSSI, packet loss, retry rate, latency, jitter) and 100% prediction agreement across 39 validation samples.",
    image: "/images/hackertown-2026-1st-prize.jpg",
    link: "https://lnkd.in/p/g5wEEY7w"
  },
  {
    id: "ach-techsphere-2026",
    title: "Runner-Up Winner — TechSphere 2026",
    subtitle: "Inter-College Technical Competition (4-Round Challenge)",
    organization: "Veritas Society & CSI, JAIN Faculty of Engineering and Technology, Bengaluru",
    date: "December 2026",
    type: "Competition",
    description: "Secured the Runner-Up (Winner Podium) position at TechSphere 2026, an inter-college technical competition organized by the Veritas Society and Computer Society of India (CSI) at JAIN Faculty of Engineering and Technology, Bengaluru. Competed across four rounds: TechQuest (DSA, OS & OSI Model), Website Debugging (identifying and fixing code errors), Web-A-Thon (developed OrthoTwin, an AI-powered medical solution for 3D bone reconstruction from CT scans), and CyberTrace (cybersecurity investigation and USB forensics).",
    image: "/images/techsphere-2026-stage.jpg",
    link: "https://lnkd.in/p/gtJ-maDt"
  },
  {
    id: "ach-bits2wave-2026",
    title: "1st Place Winner (1/1550 Teams) — Bits2Wave 2026",
    subtitle: "Open Innovation Track Winner (Team Lead, IZANAGI) — ₹5,000 Cash Prize",
    organization: "IEEE ComSoc, AP-S & MTT-S — BMSIT&M, Bengaluru",
    date: "November 21–22, 2026",
    type: "Hackathon",
    description: "As Team Lead of Team IZANAGI, led the team to 1st Place out of 1,550 teams in the Open Innovation (Hardware) Track at Bits2Wave 2026, a 24-hour National-Level Hackathon held at BMS Institute of Technology and Management (BMSIT&M), Bengaluru. Developed RESILINK GRID, an RF-based wireless communication system, qualifying through initial PPT screening into the Top 50 teams in the offline finale and winning the ₹5,000 cash prize.",
    image: "/images/bits2wave-2026-1st-prize.jpg",
    link: "https://lnkd.in/p/gQPs8Vr5"
  },
  {
    id: "ach-hackfest-2026",
    title: "1st Place Winner — HACKFEST 2026 (National Hackathon)",
    subtitle: "GreenTech & Impact Track Champions — ₹20,000 Cash Prize (1st among 102 Teams)",
    organization: "Sai Vidya Institute of Technology, Bengaluru",
    date: "October 28–29, 2026",
    type: "Hackathon",
    description: "Secured 1st Place out of 102 competing teams nationwide at HACKFEST 2026 (Season 1), a 24-hour National-Level Hackathon hosted by Sai Vidya Institute of Technology, Bengaluru. Awarded 1st Prize and a ₹20,000 cash prize for developing a Carbon Footprint Tracking and Reduction Platform integrating an embedded IoT hardware system for real-time carbon monitoring, automated emission analytics, and sustainability-focused reduction strategies.",
    image: "/images/hackfest-2026-1st-prize.jpg",
    link: "https://lnkd.in/p/dFiUYEDs"
  },
  {
    id: "ach-mlh-hacktoberfest",
    title: "Overall Winner (1st Prize) — MLH Hacktoberfest Hack Day",
    subtitle: "REsq mesh (Team IZANAGI) — Champion (₹40,000 Prize Package)",
    organization: "Major League Hacking (MLH) × DEV & DigitalOcean",
    date: "October 18, 2026",
    type: "Hackathon",
    description: "Won Overall Winners with REsq mesh at Hacktoberfest Hack Day Bengaluru <> KrowdKraft on October 18, 2026. Competed in MLH Hacktoberfest among ~850 registered participants, qualifying through rigorous offline rounds at Startup Park, Madiwala. Awarded a total prize package worth ₹40,000, including three Arduino Uno Q boards (worth ₹10,000 each), ₹10,000 in cash, ARMORIQ swags, MLH merchandise, and $500 in Sarvam AI credits.",
    image: "/images/mlh-hacktoberfest-1st-prize.png",
    link: "https://lnkd.in/p/djTErspb"
  },
  {
    id: "ach-icarus",
    title: "1st Prize — ICARUS CanSat Telemetry Analysis",
    subtitle: "Podium Champion (Kalpavikas 2.0)",
    organization: "RV University & KSIT",
    date: "2026",
    type: "Competition",
    description: "Secured 1st Prize at ICARUS, an aerospace & computing challenge spanning rapid-fire coding fundamentals, Python telemetry data analysis, and mathematical problem-solving on CanSat flight data.",
    image: "/images/icarus-1st-prize.jpg"
  },
  {
    id: "ach-gitsetgo",
    title: "2nd Prize — GitSetGo! Open Source Relay Race",
    subtitle: "Podium Runner-Up (Kalpavikas 2.0)",
    organization: "RV University & KSIT",
    date: "2026",
    type: "Competition",
    description: "Secured 2nd Prize at GitSetGo!, a high-intensity open-source relay race with 3 rigorous stages: Digital Dictionary, logic & problem-solving, and advanced live GitHub PR/Fork/Fix workflow execution.",
    image: "/images/gitsetgo-2nd-prize.jpg"
  },
  {
    id: "ach-1",
    title: "Suzlon Young Brilliance National Award 2026",
    subtitle: "National Winner (₹15,000 Cash Prize)",
    organization: "Suzlon Energy Group",
    date: "2026",
    type: "Award",
    description: "Awarded top national honor and ₹15,000 cash prize for outstanding engineering innovation, sustainable system design, and technical excellence.",
    image: "/images/stage-suzlon.jpg"
  },
  {
    id: "ach-2",
    title: "3rd Place — EcoSpark 2026 Hackathon",
    subtitle: "National Sustainability Ideathon",
    organization: "KSIT & IEEE Bangalore Section",
    date: "2026",
    type: "Hackathon",
    description: "Secured 3rd place out of competing teams by engineering EcoSync AI, an intelligent ML grid power optimization platform.",
    image: "/images/cert-ecospark.png"
  },
  {
    id: "ach-3",
    title: "Top 10 Rank — GDG TechSprint 2025",
    subtitle: "Google Developer Groups Hackathon",
    organization: "GDG On Campus RV University",
    date: "2025",
    type: "Competition",
    description: "Ranked in the top 10 finalists nationwide for building cloud-native infrastructure tooling and resilient microservice backend systems.",
    image: "/images/cert-gdg.png"
  }
];

export const GALLERY_ITEMS: PhotoGalleryItem[] = [
  {
    id: "gal-hackertown-2026",
    title: "1st Place — Hacker Town 2026 at BMSCE Bengaluru",
    category: "Winning Moments",
    image: "/images/hackertown-2026-1st-prize.jpg",
    date: "Dec 13, 2026",
    description: "Holding the Certificate of Achievement outside BMS College of Engineering, Bengaluru after securing 1st Place and ₹15,000 cash prize in Track 1 at Hacker Town 2026 with RELINK (9th hackathon victory)."
  },
  {
    id: "gal-cert-hackertown-2026",
    title: "Hacker Town 2026 1st Place Winner Certificate",
    category: "Awards",
    image: "/images/cert-hackertown-2026.jpg",
    date: "Dec 12–13, 2026",
    description: "Official Certificate of Achievement for securing First Position and ₹15,000 cash prize in Comminent Presents HackerTown (24-hour hackathon, IEEE Week 2026) at BMS College of Engineering, Bengaluru."
  },
  {
    id: "gal-techsphere-2026",
    title: "Runner-Up — TechSphere 2026 at JAIN University",
    category: "Winning Moments",
    image: "/images/techsphere-2026-stage.jpg",
    date: "Dec 2026",
    description: "Holding the TechSphere 2026 Winner certificates at JAIN Faculty of Engineering and Technology, Bengaluru after competing across TechQuest, Website Debugging, Web-A-Thon (OrthoTwin), and CyberTrace."
  },
  {
    id: "gal-cert-techsphere-2026",
    title: "TechSphere 2026 Winner Certificate",
    category: "Awards",
    image: "/images/cert-techsphere-2026.jpg",
    date: "Dec 2026",
    description: "Official TechSphere 2026 Winner certificate organized by Veritas Society & Computer Society of India (CSI), Faculty of Engineering and Technology, Jain (Deemed-to-be University)."
  },
  {
    id: "gal-bits2wave-2026",
    title: "1st Place (1/1550 Teams) — Bits2Wave 2026 Winners",
    category: "Winning Moments",
    image: "/images/bits2wave-2026-1st-prize.jpg",
    date: "Nov 22, 2026",
    description: "Holding the 1st Place Winners cheque of ₹5,000 and certificate for Team IZANAGI in the Open Innovation Track at Bits2Wave 2026 (24-Hour IEEE National-Level Hackathon) at BMSIT&M, Bengaluru."
  },
  {
    id: "gal-cert-bits2wave-2026",
    title: "Bits2Wave 2026 1st Place Winner Certificate",
    category: "Awards",
    image: "/images/cert-bits2wave-2026.jpg",
    date: "Nov 21–22, 2026",
    description: "Official Certificate of Achievement for securing 1st Place in the Open Innovation (Hardware) Track at Bits2Wave 2026 organized by IEEE ComSoc, AP-S & MTT-S at BMSIT&M, Bengaluru."
  },
  {
    id: "gal-hackfest-2026",
    title: "1st Prize — HACKFEST 2026 Stage Ceremony",
    category: "Winning Moments",
    image: "/images/hackfest-2026-1st-prize.jpg",
    date: "Oct 29, 2026",
    description: "Receiving the 1st Prize Winners cheque of ₹20,000 on stage for the GreenTech & Impact track at HACKFEST 2026 Season 1 (Sai Vidya Institute of Technology, Bengaluru)."
  },
  {
    id: "gal-cert-hackfest-2026",
    title: "HACKFEST 2026 1st Place Winner Certificate",
    category: "Awards",
    image: "/images/cert-hackfest-2026.jpg",
    date: "Oct 28–29, 2026",
    description: "Official Certificate of Achievement for securing 1st Place (Winners) in the GreenTech & Impact track at HACKFEST 2026 Season 1."
  },
  {
    id: "gal-mlh-hacktoberfest",
    title: "1st Prize — MLH Hacktoberfest Hackday Champion",
    category: "Winning Moments",
    image: "/images/mlh-hacktoberfest-1st-prize.png",
    date: "2026",
    description: "Holding the 1st Prize Winner cheque of ₹40,000 with Team IZANAGI at MLH Hacktoberfest Hackday at Startup Park, Madiwala."
  },
  {
    id: "gal-cert-mlh-hacktoberfest",
    title: "MLH Hacktoberfest Overall Winner Certificate",
    category: "Awards",
    image: "/images/cert-mlh-hacktoberfest.png",
    date: "Oct 18, 2026",
    description: "Official Certificate of Achievement for Overall Winners won with REsq mesh at Hacktoberfest Hack Day Bengaluru <> KrowdKraft, powered by MLH x DEV & DigitalOcean."
  },
  {
    id: "gal-cert-hackering",
    title: "Hackering 2.0 National Hackathon Finalist Certificate",
    category: "Awards",
    image: "/images/cert-hackering.jpg",
    date: "Oct 8–10, 2026",
    description: "Certificate of Participation for qualifying to the Final Round of Hackering 2.0, a 36-Hour National-Level Hackathon organized by RV Institute of Technology and Management (RVITM), Bengaluru (Team IZANAGI)."
  },
  {
    id: "gal-icarus",
    title: "1st Prize — ICARUS CanSat Telemetry Challenge",
    category: "Winning Moments",
    image: "/images/icarus-1st-prize.jpg",
    date: "2026",
    description: "Receiving the 1st Prize award on stage at the ICARUS CanSat Telemetry Analysis Challenge during Kalpavikas 2.0."
  },
  {
    id: "gal-gitsetgo",
    title: "2nd Prize — GitSetGo! Open Source Relay Ceremony",
    category: "Winning Moments",
    image: "/images/gitsetgo-2nd-prize.jpg",
    date: "2026",
    description: "Receiving the 2nd Prize on stage for GitSetGo! Open Source Relay Race during Kalpavikas 2.0."
  },
  {
    id: "gal-cert-icarus",
    title: "ICARUS CanSat Telemetry 1st Place Certificate",
    category: "Awards",
    image: "/images/cert-icarus.jpg",
    date: "Sept 2026",
    description: "Official Certificate of Competence for First Place in ICARUS CanSat Telemetry Analysis Challenge awarded by RV University."
  },
  {
    id: "gal-cert-gitsetgo",
    title: "GitSetGo! Open Source Relay 2nd Place Certificate",
    category: "Awards",
    image: "/images/cert-gitsetgo.jpg",
    date: "Sept 2026",
    description: "Official Certificate of Competence for Second Place in GitSetGo! Open Source Relay Race awarded by RV University."
  },
  {
    id: "gal-cert-codefury",
    title: "CodeFury 9.0 Hackathon Participation Certificate",
    category: "Awards",
    image: "/images/cert-codefury.jpg",
    date: "August 2026",
    description: "Certificate of Participation for competing in CodeFury 9.0, the 9th Annual National-Level Hackathon organized by IEEE UVCE Computer Society at UVCE Bengaluru."
  },
  {
    id: "gal-1",
    title: "Suzlon Young Brilliance 2026 Stage Award Ceremony",
    category: "Winning Moments",
    image: "/images/stage-suzlon.jpg",
    date: "2026",
    description: "Receiving the Suzlon Young Brilliance Award trophy & ₹15,000 cash prize on stage during the grand finale ceremony."
  },
  {
    id: "gal-2",
    title: "Suzlon Young Brilliance National Certificate",
    category: "Awards",
    image: "/images/cert-suzlon.png",
    date: "Feb 2026",
    description: "Official Suzlon Young Brilliance Award Certificate presented by Chairman & Managing Director Vinod Tanti."
  },
  {
    id: "gal-3",
    title: "EcoSpark 2026 3rd Place Certificate",
    category: "Hackathons",
    image: "/images/cert-ecospark.png",
    date: "April 2026",
    description: "Certificate of Achievement for securing 3rd Place in 5 Hrs Ideathon at EcoSpark 2026 organized by KSIT ECE & IEEE."
  },
  {
    id: "gal-4",
    title: "GDG TechSprint Hackathon Top 10 Certificate",
    category: "Hackathons",
    image: "/images/cert-gdg.png",
    date: "2025",
    description: "Certificate of Merit for Top 10 Finalist placement at TechSprint Hackathon organized by GDG On Campus RV University."
  }
];
