const MHS_ARCHIVES = {
  prologue: {
    name: "Muhammad Hassaan Bin Saqib",
    latinMotto: "Ex Nihilo Nihil Fit · Scientia et Virtus",
    englishMotto: "Nothing comes from nothing · Through knowledge and excellence",
    title: "Classical Software Architect & Machine Learning Researcher",
    subheading: "Scholar of Software Engineering at FAST-NUCES · Specializing in High-Throughput Distributed Backends, Predictive Machine Learning, & Quantitative Financial Systems",
    institution: "National University of Computer and Emerging Sciences (FAST-NUCES)",
    degree: "Bachelors in Software Engineering (B.S.S.E)",
    graduation: "August, MMXXVII (2027)",
    location: "Lahore, Islamic Republic of Pakistan",
    contact: {
      email: "hassaanbinsaqib03@gmail.com",
      phone: "+92 317 4949123",
      github: "https://github.com/Hassaan-16",
      linkedin: "https://linkedin.com/in/muhammad-hassaan-bin-saqib-/",
      portfolio: "https://portfolio-pi-lovat-21.vercel.app/"
    }
  },

  education: [
    {
      institution: "National University of Computer and Emerging Sciences (FAST-NUCES)",
      degree: "Bachelors in Software Engineering (B.S.S.E)",
      date: "August 2023 - August 2027",
      status: "ACTIVE SCHOLAR",
      location: "Lahore",
      stamp: "FAST-NUCES LAHORE",
      details: "Pursuing rigorous scholarship in algorithms, distributed systems, operating system kernels, relational calculus, and machine learning foundations."
    },
    {
      institution: "International School Lahore",
      degree: "GCE Advanced Level – Computer Science, Physics and Mathematics",
      date: "August 2021 - May 2023",
      status: "COMPLETED",
      location: "Lahore",
      stamp: "International School Lahore - DHA 5, Ring Road Campus",
      details: "Cambridge International A-Levels specializing in Computer Science, Physics, and Advanced Mathematics.",
      award: "100% Merit Scholarship - A levels",
      awardIssuer: "Issued by International School Lahore · Oct 2021",
      awardDesc: "Received 100% Merit Scholarship from the International School Lahore throughout A Levels for exceptional grades."
    },
    {
      institution: "Bahria Town School & College Lahore",
      degree: "GCE Ordinary Level – Computer Sciences",
      date: "August 2007 - July 2021",
      status: "COMPLETED",
      location: "Lahore",
      stamp: "BTSC LAHORE",
      details: "Cambridge International O-Levels with foundational concentration in Computer Sciences and core STEM disciplines.",
      award: "Academic Excellence Award",
      awardIssuer: "Issued by Bahria Town School and College · Aug 2021",
      awardDesc: "The Principal's Honours List for high achieving exceptional grades in O levels."
    }
  ],

  treatises: [
    {
      numeral: "I",
      title: "Formula One Telemetry & Predictive Analytics Engine",
      subtitle: "Lap telemetry pipeline and race outcome prediction using FastF1",
      abstract: "A Python pipeline that pulls lap and sector telemetry from the FastF1 API and trains scikit-learn models to predict podium finishes and championship standings. Includes visual plots for tire degradation and lap pace comparisons.",
      year: "MMXXVI · 2026",
      tech: ["Python", "FastF1 API", "Scikit-Learn", "Pandas", "NumPy", "Matplotlib"],
      repo: "https://github.com/Hassaan-16/FAST-F1-ML"
    },
    {
      numeral: "II",
      title: "JP Morgan Chase & Co. — Quantitative Commodities & Credit Risk Architecture",
      subtitle: "Dynamic Programming Derivative Pricing & Counterparty Default Optimization",
      abstract: "An analytical quantitative treatise engineered to value multi-year Oil & Gas storage contracts over fifteen-year projection horizons. Leveraged dynamic programming paradigms to optimize injection, storage, and withdrawal schedules under volatile stochastic commodity pricing. Implemented rigorous credit default analysis factoring in counterparty creditworthiness to achieve 98% predictive risk accuracy.",
      category: "QUANTITATIVE FINANCE & STOCHASTIC MODELING",
      year: "MMXXVI · 2026",
      metric: "98% PRECISION",
      metricDetail: "Counterparty Default Forecasting",
      tech: ["Python", "Dynamic Programming", "Quant Modeling", "Time-Series Analysis", "Risk Assessment", "Credit Derivatives"],
      repo: "https://github.com/Hassaan-16"
    },
    {
      numeral: "III",
      title: "Intercept — ML-Based Weapon-Target Assignment Research Platform",
      subtitle: "Real-Time 3D Visualization & Reinforcement Learning Research for the WTA Problem",
      abstract: "A research project built to visualize machine learning approaches to the Weapon-Target Assignment (WTA) problem in real time. Simulates integrated air-and-missile defense scenarios using PyTorch PPO reinforcement learning alongside heuristic baselines, backed by a FastAPI server and an interactive Three.js 3D playback console with multi-objective Pareto sweeps and evaluation reporting.",
      category: "REINFORCEMENT LEARNING & SIMULATION",
      year: "MMXXVI · 2026",
      metric: "ACTIVE RESEARCH",
      metricDetail: "Real-Time WTA Visualization",
      tech: ["Python", "PyTorch", "FastAPI", "Three.js", "JavaScript", "Reinforcement Learning", "pytest"],
      repo: "https://github.com/Hassaan-16/Intercept"
    },
    {
      numeral: "IV",
      title: "Autonomous IoT Photo Booth Kiosk & Multi-Threaded Controller",
      subtitle: "Raspberry Pi photo booth controller for hardware capture and printing",
      abstract: "A production photo booth built on a Raspberry Pi 4B running Debian Linux. Uses multi-threaded Python to coordinate Sony IMX708 camera capture, hardware triggers, and local printing workflows with session logging.",
      year: "MMXXV · 2025",
      tech: ["Raspberry Pi 4B", "Debian Linux", "Sony IMX708 Sensors", "Multi-Threading", "Python", "Unix Sockets"],
      repo: "https://github.com/Hassaan-16/Photobooth"
    },
    {
      numeral: "V",
      title: "Sentinel-8 — Offline HMAC One-Time Code Authentication Service",
      subtitle: "Production Auth Code Generator for Offline Photobooth Clients & Printing APIs",
      abstract: "A production authentication service deployed to generate deterministic 8-character HMAC-SHA256 one-time codes for two client photobooth applications. Integrated in an offline verification state using a shared secret and monotonically increasing ledger while connecting to APIs for printing workflows. Features a Node.js backend, Docker support, and an interactive 3D dashboard.",
      category: "APPLIED CRYPTOGRAPHY & PRODUCTION SYSTEMS",
      year: "MMXXVI · 2026",
      metric: "IN PRODUCTION",
      metricDetail: "2 Client Photobooth Apps",
      tech: ["JavaScript", "Node.js", "HMAC-SHA256", "Docker", "HTML/CSS", "REST APIs", "Offline Auth"],
      repo: "https://github.com/Hassaan-16/Sentinel-8",
      live: "https://sentinel-8.vercel.app"
    },
    {
      numeral: "VI",
      title: "BlackIce — AI SOC Copilot",
      subtitle: "Collaborative AI-Assisted Security Operations Copilot",
      abstract: "A collaborative Security Operations Center (SOC) copilot project built to support AI-assisted security monitoring, alert triage, and incident response workflows. Repository link provided for project reference.",
      category: "CYBERSECURITY & AI OPERATIONS",
      year: "MMXXVI · 2026",
      metric: "SOC COPILOT",
      metricDetail: "AI-Assisted SecOps",
      tech: ["AI", "Cybersecurity", "SOC Workflows"],
      repo: "https://github.com/Fatima-Ijaz/BlackIce-AI-SOC-Copilot"
    },
    {
      numeral: "VII",
      title: "Mood Transfer — VGG-19 Guided 3D LUT Color Grading",
      subtitle: "Browser-based photo color grading using TensorFlow.js and VGG-19",
      abstract: "A Digital Image Processing project built with Muhammad Shuja Jamal. Takes a content photo and a mood photo and transfers the palette, warmth, and tone directly in the browser using TensorFlow.js and VGG-19 to tune a 3D LUT and light grid. Supports side-by-side comparisons and .cube LUT export.",
      year: "MMXXVI · 2026",
      tech: ["TypeScript", "TensorFlow.js", "VGG-19", "Python", "CSS", "Vercel"],
      repo: "https://github.com/slider79/mood-transfer",
      live: "https://mood-transfer.vercel.app"
    },
    {
      numeral: "VIII",
      title: "Campus Ride Sharing Platform",
      subtitle: "Full-stack student ride matching web app",
      abstract: "A MERN web app for students to share rides around campus. Built with a React and Redux Toolkit frontend using Google Maps, connected to an Express and MongoDB REST API with JWT authentication.",
      year: "MMXXVI · 2026",
      tech: ["React 19", "Redux Toolkit", "Google Maps API", "Node.js", "Express", "MongoDB", "JWT"],
      repo: "https://github.com/slider79/Campus-Ride-Sharing"
    },
    {
      numeral: "IX",
      title: "Trinity — Aviation Academy Enterprise CRM",
      subtitle: "Training, CRM, and exam portal for EASA Part-66 and Part-145",
      abstract: "A web platform for Trinity Aviation Academy covering EASA Part-66 modules and Part-145/Part-M recurrent certifications. Includes public, student, and admin portals built with React 19, Vite, and Bootstrap 5.",
      year: "MMXXVI · 2026",
      tech: ["React 19", "Vite", "Bootstrap 5", "JavaScript", "CSS", "REST APIs"],
      repo: "https://github.com/Hassaan-16/Trinity---CRM",
      live: "https://trinity-crm-three.vercel.app"
    },
    {
      numeral: "X",
      title: "ANON — Anonymous Campus Rumor Mesh",
      subtitle: "Anonymous campus messaging app with verified .edu onboarding",
      abstract: "A campus messaging app built around anonymous posting with .edu email verification, WebSocket updates, rate limiting, and community-based post verification. Uses React 18, Node.js, Express, and SQLite.",
      year: "MMXXV · 2025",
      tech: ["React 18", "Node.js", "Express", "WebSockets", "SQLite", "Tailwind CSS", "JWT", "Cryptography"],
      repo: "https://github.com/shobiShinobi/ANON-"
    },
    {
      numeral: "XI",
      title: "Predictive Bank Marketing & Customer Acquisition Engine",
      subtitle: "Customer term-deposit subscription prediction pipeline",
      abstract: "A scikit-learn classification pipeline trained on banking marketing data to predict whether a customer will subscribe to a long-term deposit. Compares preprocessing, scaling, and encoding steps focused on improving recall.",
      year: "MMXXV · 2025",
      tech: ["Scikit-Learn", "Python", "Pandas", "Dimensionality Reduction", "Feature Normalization"],
      repo: "https://github.com/Hassaan-16"
    },
    {
      numeral: "XII",
      title: "Dynamic Electricity Consumption Planner & Load Optimizer",
      subtitle: "Appliance scheduling utility to lower peak-hour electricity costs",
      abstract: "A Python desktop utility that schedules household and appliance run times outside peak tariff hours using a load-shifting heuristic to reduce overall electricity bills.",
      year: "MMXXV · 2025",
      tech: ["Python", "Optimization Algorithms", "Desktop GUI", "Applied Mathematics", "Energy Telemetry"],
      repo: "https://github.com/Hassaan-16"
    }
  ],

  annals: [
    {
      numeral: "I",
      role: "Backend Software Engineering Intern",
      institution: "Cogent Labs",
      period: "June, 2026 – Present",
      location: "Lahore, Pakistan",
      treatise: "Architected DocSphere, an enterprise-grade subscription SaaS platform from its foundational schema using Django and Django REST Framework (DRF). Formulated secure JSON Web Token (JWT) cryptographic authentication, custom Role-Based Access Control (RBAC) permission matrices, and programmatic Stripe subscription billing pipelines. Containerized backend services via Docker and configured Celery distributed background task queues with Sentry telemetry for resilient production stability."
    },
    {
      numeral: "II",
      role: "Campus Ambassador",
      institution: "Devsinc",
      period: "June, 2026 – Present",
      location: "FAST-NUCES",
      treatise: "Drafted an architectural software proposal targeting public sector operational inefficiencies and anti-corruption mitigation, modeled to diminish institutional exploitation risks by up to 60%. Emerged as a distinguished finalist from an elite cohort of 200 ambassadors nationwide, successfully defending the system proposal before the executive Devsinc panel."
    },
    {
      numeral: "III",
      role: "Independent Data Processing & Feature Engineer",
      institution: "Upwork Global Marketplace",
      period: "June, 2025 – June, 2026",
      location: "Global Remote",
      treatise: "Executed high-throughput web harvesting, structural normalization, and dimensional feature engineering across heterogeneous data sources. Prepared rigorously sanitized, mathematically sound analytical corpuses for commercial machine learning models, stochastic simulations, and executive decision dashboards."
    },
    {
      numeral: "IV",
      role: "Head Event Management",
      institution: "ACM - NUCES Lahore",
      period: "Sep 2026 – Present",
      location: "FAST-NUCES",
      bullets: [
        "Managing a department of over 20 individuals, delegating tasks to drive event success."
      ]
    },
    {
      numeral: "V",
      institution: "NUCES FinTech Society",
      totalTenure: "1 yr 1 mo",
      location: "Lahore, Punjab, Pakistan",
      positions: [
        {
          role: "Assistant Vice President",
          period: "Jun 2026 – Present",
          duration: "4 mos",
          bullets: [
            "Commanding executive operations, strategic communications, and corporate positioning for the NUCES FinTech Society."
          ]
        },
        {
          role: "Head of Public Relations",
          employmentType: "Full-time",
          period: "Sep 2025 – Jun 2026",
          duration: "10 mos",
          location: "Lahore, Punjab, Pakistan",
          bullets: [
            "Managed public relations and affairs of the NUCES FinTech Society.",
            "Improved the marketability of the 1st ever FAST-NUCES FinTech Summit, improving profitability up to 4X.",
            "Headed a department of 40 people, facilitating registration and resource allocation."
          ]
        }
      ]
    },
    {
      numeral: "VI",
      institution: "Google Developer Student Clubs",
      totalTenure: "2 yrs 1 mo",
      employmentType: "Full-time",
      location: "Lahore, Punjab, Pakistan",
      positions: [
        {
          role: "Head Outreach",
          period: "Oct 2024 – Sep 2025",
          duration: "1 yr",
          bullets: [
            "Responsible for networking in the industry and extending invitations to corporations and individuals on behalf of Google Developers Student Club FAST-NUCES Lahore.",
            "Contacting and setting up seminars in collaboration with guest speakers to provide insightful information to the wider student body at FAST-NUCES."
          ]
        },
        {
          role: "Associate",
          period: "Sep 2023 – Oct 2024",
          duration: "1 yr 2 mos",
          bullets: [
            "Served as part of Information and Coordination Team.",
            "Worked with the university administration and Google Developers society to host multiple guest seminars.",
            "Initiated team building activities on campus boosting student morale and productivity.",
            "Proposed and engineered innovative solutions to problems faced by the student body on campus."
          ]
        }
      ]
    },
    {
      numeral: "VII",
      role: "Ambassador",
      institution: "Lahore University of Management Sciences (LUMS)",
      period: "Dec 2024 – Jan 2025",
      duration: "2 mos",
      location: "Lahore, Pakistan",
      bullets: [
        "Ambassador for LUMS Sports Fest (LSF) by LUMS Sports Society.",
        "Increased LSF reach and awareness across university cohorts.",
        "Facilitated delegate registration, onboarding logistics, and attendee operations."
      ]
    },
    {
      numeral: "VIII",
      role: "Associate",
      institution: "Voice Debating Society NUCES",
      period: "Nov 2023 – Jun 2024",
      duration: "8 mos",
      location: "Lahore, Punjab, Pakistan",
      bullets: [
        "Associate - Voice MUN Wing.",
        "Delegate for National Level Parliamentary debates.",
        "DISEC / UNSC foreign relations and international security discourse."
      ]
    }
  ],

  academies: [
    {
      institution: "PwC US",
      credential: "Cyber Security Consulting Job Simulation",
      date: "September 8, MMXXVI · 2026",
      domain: "Completed a comprehensive job simulation focusing on a cybersecurity risk assessment for PwC, determining control gaps, documenting Test of Design and Operating Effectiveness, and presenting findings.",
      badge: "JOB SIMULATION",
      coursesCount: null,
      bullets: [
        "Completed a job simulation focused on a cybersecurity risk assessment for PwC",
        "Determined if controls were missing from a process and identified risks associated with those gaps",
        "Completed a Test of Design and Operating Effectiveness documentation",
        "Created a one-slide summary to present findings"
      ]
    },
    {
      institution: "Postman Academy",
      credential: "API Fundamentals Expert Certification",
      date: "January, MMXXVI · 2026",
      domain: "API Architecture, Protocol Design & Automated Integration Testing with Collections, Monitors, and Mock Servers.",
      badge: "API EXPERT",
      coursesCount: null
    },
    {
      institution: "IBM Corporation",
      credential: "Data Science Professional Working Specialization",
      date: "June, MMXXV · 2025",
      domain: "Exhaustive professional curriculum spanning data science methodology, Python programming, SQL, data analysis, data visualization, machine learning models, and applied data science capstone.",
      badge: "10-COURSE SPECIALIZATION",
      coursesCount: "10 Courses"
    },
    {
      institution: "Stanford Online",
      credential: "Machine Learning Specialization",
      date: "June, MMXXV · 2025",
      domain: "Advanced mathematical curriculum led by Andrew Ng covering Supervised Machine Learning (Regression & Classification), Advanced Learning Algorithms (Deep Neural Networks & Decision Trees), and Unsupervised Learning & Recommenders.",
      badge: "3-COURSE SPECIALIZATION",
      coursesCount: "3 Courses"
    },
    {
      institution: "DeepLearning.AI",
      credential: "Generative AI for Software Development",
      date: "January, MMXXV · 2025",
      domain: "Three-course specialized curriculum covering AI-powered software workflows, architectural paradigms, prompt engineering, and LLM configuration management.",
      badge: "3-COURSE SPECIALIZATION",
      coursesCount: "3 Courses"
    },
    {
      institution: "ISC2 International",
      credential: "Certified in Cybersecurity (CC)",
      date: "August, MMXXIV · 2024",
      domain: "The Certified in Cybersecurity (CC) credential from ISC2 proves foundational cybersecurity knowledge across security principles, business continuity, access controls, network defense, and security operations.",
      badge: "CERTIFIED CYBERSECURITY",
      coursesCount: null,
      domains: [
        "Domain 1: Security Principles",
        "Domain 2: Business Continuity (BC), Disaster Recovery (DR) & Incident Response Concepts",
        "Domain 3: Access Controls Concepts",
        "Domain 4: Network Security",
        "Domain 5: Security Operations"
      ]
    }
  ],

  compendium: {
    languages: [
      { name: "Python", proficiency: "Architectural & Scientific" },
      { name: "Java", proficiency: "Enterprise Systems & OOP" },
      { name: "JavaScript / TypeScript", proficiency: "Async & Full-Stack" },
      { name: "SQL", proficiency: "Relational Queries & Optimization" },
      { name: "C / C++", proficiency: "High-Performance Systems" },
      { name: "HTML / CSS", proficiency: "Semantic Modern Web" },
      { name: "Assembly x86", proficiency: "Low-Level Machine Execution" },
      { name: "VB.net", proficiency: "Enterprise Desktop Solutions" }
    ],
    frameworks: [
      { name: "Django & DRF", proficiency: "RESTful SaaS Architectures" },
      { name: "Spring Boot", proficiency: "Enterprise Microservices" },
      { name: "React", proficiency: "Reactive Component Trees" },
      { name: "Node.js", proficiency: "Event-Driven Backends" },
      { name: "Angular", proficiency: "Single-Page Enterprise Apps" },
      { name: "TensorFlow", proficiency: "Deep Learning Tensor Graphs" },
      { name: "Scikit-learn", proficiency: "Statistical Machine Learning" },
      { name: "NumPy", proficiency: "Vectorized Linear Algebra" },
      { name: "Pandas", proficiency: "DataFrame Manipulation" },
      { name: "Matplotlib & Seaborn", proficiency: "Statistical Visualizations" },
      { name: "JUnit", proficiency: "Automated Unit Testing" },
      { name: "Selenium", proficiency: "Browser Automation & QA" },
      { name: "BeautifulSoup", proficiency: "HTML Parsing & Web Scraping" },
      { name: "WinForms", proficiency: "Windows Desktop Applications" },
      { name: "Qt", proficiency: "Cross-Platform GUI Framework" },
      { name: "CUPS", proficiency: "Linux Print Spooling Architecture" },
      { name: "Kivy", proficiency: "Cross-Platform Python Apps" }
    ],
    databases: [
      { name: "PostgreSQL", proficiency: "ACID Relational Architectures" },
      { name: "MongoDB", proficiency: "Document Store NoSQL Schemas" },
      { name: "SQLite", proficiency: "Embedded Local Databases" }
    ],
    infrastructure: [
      { name: "Docker", proficiency: "Containerized Workloads" },
      { name: "Kubernetes", proficiency: "Cluster Orchestration" },
      { name: "Git & GitHub", proficiency: "Distributed Version Control" },
      { name: "CI / CD Pipelines", proficiency: "Automated Build & Deployment" },
      { name: "Vercel", proficiency: "Edge Deployment Platform" },
      { name: "Netlify", proficiency: "Static & Serverless Hosting" },
      { name: "Postman", proficiency: "API Testing & Automated Suites" },
      { name: "N8N", proficiency: "Workflow Node Automation" }
    ],
    cloud_ai: [
      { name: "Google Vertex AI", proficiency: "Managed Cloud ML Pipelines" },
      { name: "IBM Watson X", proficiency: "Enterprise AI & Foundation Models" },
      { name: "Hugging Face", proficiency: "Model Hub & Transformers" },
      { name: "Kaggle", proficiency: "Competitive Machine Learning" },
      { name: "Google Colab", proficiency: "Cloud Accelerated Notebooks" },
      { name: "Jupyter", proficiency: "Interactive Data Research" }
    ],
    observability: [
      { name: "Sentry (Error Logging)", proficiency: "Real-Time Crash Telemetry" },
      { name: "Structured Logging", proficiency: "Diagnostic Trace Auditing" },
      { name: "Silk Query Analysis & Optimisation", proficiency: "SQL Query Profiling" },
      { name: "Application Performance Monitoring", proficiency: "APM Telemetry & Metrics" }
    ],
    security: [
      { name: "OWASP Top 10", proficiency: "Web Vulnerability Remediation" },
      { name: "JWT Authentication", proficiency: "Cryptographic Token Handshakes" },
      { name: "API Endpoint Security", proficiency: "Throttling, CORS & Validation" },
      { name: "CSRF/XSS Mitigation", proficiency: "Defensive Web Architecture" },
      { name: "Role-Based Access Control (RBAC)", proficiency: "Granular Permission Matrices" },
      { name: "Secrets Management", proficiency: "Environment Isolation & Vaults" }
    ],
    networking: [
      { name: "Cisco Packet Tracer", proficiency: "Network Topology & Routing Labs" },
      { name: "Wireshark", proficiency: "Packet Inspection & Forensics" },
      { name: "Debian", proficiency: "Hardened Linux Server Core" },
      { name: "Arch", proficiency: "Rolling Release Workstation" },
      { name: "Ubuntu", proficiency: "Production Linux Environments" },
      { name: "Raspberry Pi", proficiency: "ARM Single-Board Embedded" }
    ],
    tools_agile: [
      { name: "ClickUp", proficiency: "Agile Task & Sprint Management" },
      { name: "Jira", proficiency: "Enterprise Issue Tracking" },
      { name: "Trello", proficiency: "Kanban Board Workflows" },
      { name: "Maze", proficiency: "User Experience Validation" },
      { name: "UML", proficiency: "System Architectural Diagrams" },
      { name: "Agile/Scrum", proficiency: "Iterative Sprint Ceremonies" },
      { name: "Project Documentation", proficiency: "Engineering Architecture Docs" },
      { name: "Technical Writing", proficiency: "RFCs, Whitepapers & Specs" },
      { name: "Microsoft Office", proficiency: "Executive Reporting" },
      { name: "Adobe Photoshop", proficiency: "Digital Graphic Assets" },
      { name: "Canva", proficiency: "Visual Presentations" }
    ],
    services: [
      { name: "Web Scraping", proficiency: "High-Throughput Scraping & ETL" },
      { name: "Data Preprocessing", proficiency: "Sanitization & Feature Normalization" },
      { name: "Model Training & Fine-tuning", proficiency: "Hyperparameter Optimization" },
      { name: "Full-Stack Web Development", proficiency: "End-to-End Scalable Applications" },
      { name: "Database Administration", proficiency: "Schema Design, Indices & Profiling" },
      { name: "Network Administration", proficiency: "Protocols, Topologies & Packet Forensics" },
      { name: "UI/UX Research & Development", proficiency: "User-Centric Prototyping" },
      { name: "IT Audit", proficiency: "Security & Compliance Audits" },
      { name: "Software Design & Architecture", proficiency: "SOLID Principles & Clean Code" }
    ],
    soft_skills: [
      { name: "Communication & Presentation", proficiency: "Executive & Technical Briefings" },
      { name: "Negotiation", proficiency: "Deal Structuring & Consensus" },
      { name: "Debating", proficiency: "National Parliamentary Debates" },
      { name: "Problem Solving", proficiency: "Analytical Root Cause Resolution" },
      { name: "Stakeholder Management and Negotiation", proficiency: "Corporate Alignment" },
      { name: "Cross-Team Collaboration", proficiency: "Multi-Functional Alignment" },
      { name: "Risk Assessment", proficiency: "Quantitative Threat Scoring" }
    ]
  }
};

if (typeof window !== 'undefined') {
  window.MHS_ARCHIVES = MHS_ARCHIVES;
}
if (typeof globalThis !== 'undefined') {
  globalThis.MHS_ARCHIVES = MHS_ARCHIVES;
}
