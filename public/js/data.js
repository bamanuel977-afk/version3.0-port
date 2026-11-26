/* ==========================================================================
   NEXORA Portfolio Data Store
   ========================================================================== */

window.NEXORA_DATA = {
  sections: [
    { id: "home", title: "Home", icon: "🏠", element: "hero-section" },
    { id: "about", title: "About", icon: "👤", element: "about-section" },
    { id: "skills", title: "Skills", icon: "🛠️", element: "skills-section" },
    {
      id: "projects",
      title: "Projects",
      icon: "📁",
      element: "projects-section",
    },
    { id: "journey", title: "Journey", icon: "📍", element: "journey-section" },
    { id: "contact", title: "Contact", icon: "📧", element: "contact-section" },
  ],

  skills: [
    {
      category: "Frontend & 3D Web",
      level: 92,
      items: [
        "React",
        "TypeScript",
        "JavaScript (ES6+)",
        "Three.js",
        "GSAP",
        "HTML5 / CSS3",
        "Tailwind CSS",
      ],
    },
    {
      category: "Backend & APIs",
      level: 88,
      items: [
        "Node.js",
        "Express",
        "Java",
        "Spring Boot",
        "FastAPI",
        "REST APIs",
        "Thymeleaf",
      ],
    },
    {
      category: "Mobile & AI / ML",
      level: 84,
      items: [
        "React Native",
        "Python",
        "TensorFlow",
        "OpenAI API",
        "Firebase",
        "Health APIs",
      ],
    },
    {
      category: "Databases & Cloud",
      level: 86,
      items: [
        "MongoDB",
        "MySQL",
        "SQLite",
        "AWS S3",
        "Docker",
        "Git & GitHub",
        "Vercel",
      ],
    },
  ],

  projects: [
    {
      id: "semanta",
      title: "SEMANTA",
      category: "Full-Stack",
      accentA: "#FF6B6B",
      accentB: "#FF8E53",
      description:
        "A modern e-commerce platform for seasonal fashion rental and subscription services with dynamic catalog filtering and cloud media storage.",
      technologies: ["React", "Node.js", "MongoDB", "AWS"],
      github: "https://github.com/example/semanta",
      live: "https://semanta-rho.vercel.app/",
    },
    {
      id: "wordnest",
      title: "WordNest Dictionary",
      category: "AI / ML",
      accentA: "#61DFFB",
      accentB: "#4ECDC4",
      description:
        "AI-powered dictionary application with interactive learning features, contextual examples, and audio pronunciation guides.",
      technologies: ["React", "TypeScript", "API Integration"],
      github: "https://github.com/example/wordnest",
      live: "https://wordnest.example.com",
    },
    {
      id: "mama-link",
      title: "MAMA-LINK",
      category: "Mobile",
      accentA: "#F06595",
      accentB: "#845EF7",
      description:
        "Maternal health platform connecting expectant mothers with trusted healthcare resources, appointment reminders, and community support.",
      technologies: ["React Native", "Firebase", "Health APIs"],
      github: "https://github.com/example/mama-link",
      live: "https://mama-link.example.com",
    },
    {
      id: "student-management",
      title: "Student Management System",
      category: "Enterprise",
      accentA: "#4ECDC4",
      accentB: "#2ECC71",
      description:
        "Comprehensive student management system for academic institutions featuring records management, attendance tracking, and automated reporting.",
      technologies: ["Java", "Spring Boot", "MySQL", "Thymeleaf", "Maven"],
      github: "https://github.com/example/student-management",
      live: "https://student-management.example.com",
    },
    {
      id: "ai-assistant",
      title: "AI Assistant",
      category: "AI / ML",
      accentA: "#845EF7",
      accentB: "#61DFFB",
      description:
        "Intelligent AI assistant engineered for task automation, smart document processing, and developer workflow optimization.",
      technologies: ["Python", "TensorFlow", "OpenAI API", "FastAPI"],
      github: "https://github.com/example/ai-assistant",
      live: "https://ai-assistant.example.com",
    },
    {
      id: "nike-shoes-market",
      title: "NIKE Shoes Market",
      category: "Full-Stack",
      accentA: "#FF6B6B",
      accentB: "#4ECDC4",
      description:
        "E-commerce storefront for Nike footwear featuring real-time inventory management, cloud assets on AWS S3, and personalized recommendations.",
      technologies: ["React", "Node.js", "MongoDB", "AWS S3", "Express"],
      github: "https://github.com/example/nike-market",
      live: "https://nike-market.example.com",
    },
  ],

  journey: [
    {
      period: "2024 — Present",
      title: "B.Sc. in Software Engineering",
      org: "University Engineering Program",
      description:
        "Focusing on distributed systems, software architecture, algorithms, human-computer interaction, and applied artificial intelligence.",
    },
    {
      period: "2025 — Present",
      title: "Full-Stack & 3D Web Developer",
      org: "NEXORA Independent Projects",
      description:
        "Architected and deployed production web platforms including SEMANTA, WordNest Dictionary, and interactive WebGL portfolio interfaces.",
    },
    {
      period: "2024 — 2025",
      title: "Mobile & Backend Builder",
      org: "Community & Academic Systems",
      description:
        "Developed MAMA-LINK for maternal health outreach and engineered a Spring Boot + MySQL Student Management System.",
    },
    {
      period: "2023 — 2024",
      title: "AI Automation & Cloud Foundations",
      org: "Self-Directed Labs",
      description:
        "Built Python FastAPI microservices integrated with TensorFlow and LLM APIs alongside AWS S3 and MongoDB cloud deployments.",
    },
  ],
};
