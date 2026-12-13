/* ==========================================================================
   YASH JANGID PORTFOLIO - SINGLE SOURCE OF TRUTH (FUTURE-PROOF DATA STORE)
   ==========================================================================
   To update your portfolio in the future (new internships, projects, skills,
   or education), edit ONLY this file. The UI, Resume IDE (JSON/Python/YAML),
   Project Modals, Terminal Simulators, and Yash AI Assistant update
   automatically from these structures.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Yash Jangid",
    initials: "YJ",
    headerSubtitle: "AI/ML ENGINEER",
    role: "AI/ML Engineer | Python Developer",
    statusPill: "Active Agent Architect",
    homeBadge: "BIT Mesra AI & ML Scholar",
    photo: "WhatsApp Image 2026-06-01 at 09.48.12.jpeg",
    resumeUrl: "Yash_Jangid_Resume (3).pdf",
    summary:
      "AI/ML Engineer and Python Developer with hands-on experience building production-ready artificial intelligence systems, agentic pipelines, and scalable back-end integrations. Proficient in LangChain, LangGraph, OpenAI API, Retrieval-Augmented Generation (RAG), LLMs, NLP, prompt engineering, REST APIs, PostgreSQL, and full-stack development. Currently pursuing B.Tech. in Artificial Intelligence and Machine Learning at BIT Mesra.",
    availability:
      "Open to AI/ML Engineer, Agentic Systems, and Python Developer internships, freelance engagements, and full-time roles."
  },

  contact: {
    email: "yashjangid458@gmail.com",
    phone: "+91-7014695677",
    phoneDisplay: "+91 70146 95677",
    location: "Jaipur, Rajasthan, India",
    github: "https://github.com/yashjangid458",
    linkedin: "https://linkedin.com/in/yashjangid458",
    formEndpoint: "https://formsubmit.co/ajax/8f77df90ad51ac34f65186ec26b8142b"
  },

  skills: [
    {
      id: "languages",
      title: "Programming Languages",
      icon: "code",
      items: [
        { name: "Python", level: 95 },
        { name: "C Programming", level: 80 },
        { name: "SQL", level: 88 }
      ]
    },
    {
      id: "ai-ml",
      title: "AI & Machine Learning",
      icon: "cube",
      items: [
        { name: "LangChain & LangGraph", level: 92 },
        { name: "RAG & Hybrid Retrieval (BM25 + RRF)", level: 94 },
        { name: "OpenAI API & LLMs", level: 95 },
        { name: "Prompt Engineering & Validation", level: 94 },
        { name: "NLP & Vector Embeddings", level: 90 }
      ]
    },
    {
      id: "backend",
      title: "Back-End & Infrastructure",
      icon: "server",
      items: [
        { name: "REST APIs & Python SDKs", level: 92 },
        { name: "Next.js & Web Development", level: 86 },
        { name: "GitHub Actions (YAML) & CI/CD", level: 88 },
        { name: "Semantic Caching (Redis + Memory)", level: 90 }
      ]
    },
    {
      id: "databases",
      title: "Databases & Graph Stores",
      icon: "database",
      items: [
        { name: "PostgreSQL & Vector Databases", level: 90 },
        { name: "Supabase (pgvector)", level: 90 },
        { name: "Neo4j Graph Traversal", level: 86 },
        { name: "MySQL", level: 85 }
      ]
    },
    {
      id: "swe",
      title: "Software Engineering",
      icon: "layers",
      items: [
        { name: "Object-Oriented Programming (OOP)", level: 92 },
        { name: "Modular & Singleton Architecture", level: 90 },
        { name: "Clean Code & Agile Development", level: 88 }
      ]
    },
    {
      id: "tools",
      title: "Tools & Developer Ecosystem",
      icon: "terminal",
      items: [
        { name: "Git & GitHub", level: 92 },
        { name: "OpenAI SDK & Python SDK", level: 92 },
        { name: "Jupyter Notebooks & VS Code", level: 90 }
      ]
    }
  ],

  experience: [
    {
      id: "asvix-intern",
      role: "AI Engineering Intern",
      company: "Asvix Innovations LLP",
      type: "Internship",
      duration: "May 2026 - Jul 2026",
      metrics: [
        "3 Prod LLM & RAG Pipelines",
        "78% Latency Drop (1.2-1.7s)",
        "40-60% Session Cost Savings",
        "+15-20% Retrieval Relevance"
      ],
      highlights: [
        "Shipped 3 production LLM integrations and RAG pipelines; engineered prompt validation layers with 10+ constraints reducing hallucinations to near-zero via JSON confidence scoring.",
        "Optimized RAG generation latency from 7.6-9.3s to 1.2-1.7s (78% improvement) through singleton model caching pattern, eliminating 13-second initialization overhead per request.",
        "Implemented semantic caching layer (Redis + LocalMemoryCache) reducing LLM API costs by 100% for cached queries; typical user savings: 40-60% per-session cost reduction.",
        "Engineered hybrid retrieval architecture combining vector search, BM25 keyword matching, and Neo4j graph traversal with Reciprocal Rank Fusion; increased retrieval relevance by 15-20%."
      ],
      tags: [
        "Python",
        "RAG",
        "Prompt Validation",
        "Redis",
        "LocalMemoryCache",
        "BM25",
        "Neo4j",
        "Reciprocal Rank Fusion"
      ]
    }
  ],

  education: [
    {
      id: "bit-mesra",
      degree: "Bachelor of Technology (B.Tech.) in Artificial Intelligence and Machine Learning",
      institution: "BIT Mesra, Ranchi, Jharkhand, India",
      duration: "2023 - Present",
      details: "Pursuing undergraduate engineering specialization in Artificial Intelligence & Machine Learning."
    },
    {
      id: "st-thomas",
      degree: "Senior Secondary Certificate (Class XII)",
      institution: "St. Thomas Sr. Sec. School, Jaipur, Rajasthan, India",
      duration: "2022",
      details: "Completed senior secondary education with a strong foundation in mathematics and computer science."
    }
  ],

  coursework: [
    "Data Structures and Algorithms",
    "Object-Oriented Programming",
    "Database Management Systems",
    "Machine Learning",
    "Artificial Intelligence",
    "Software Engineering"
  ],

  projects: [
    {
      id: "agentic-pdf",
      title: "Agentic PDF Analysis System",
      icon: "file",
      repoUrl: "https://github.com/yashjangid458/project-1-ai-pdf-chatbot-langchain-main",
      shortDescription:
        "Multi-node Retrieval Graph with dynamic query routing to a vector database or direct LLM response, real-time streaming, and persistent multi-turn conversation context built with clean OOP separation of concerns.",
      tags: ["Python", "LangChain", "LangGraph", "Supabase", "PostgreSQL", "OpenAI API", "Next.js"],
      simulatorTitle: "Agentic System Architecture",
      simulatorBtnLabel: "Explain System",
      simulatorPlaceholder: "> Press \"Explain System\" to review the architectural pipeline audit...",
      simulatorSteps: [
        { text: "[INIT] Bootstrapping Stateful Multi-Node Agent Ingestion & Document Parser.", delay: 280 },
        { text: "   -> Architecture: OOP-compliant modular Python REST API with clean separation of concerns.", delay: 240 },
        { text: "   -> Status: Hierarchical document segments indexed for context-aware lookup.", delay: 240 },
        { text: "[EMBED] Generating Vector Embeddings via OpenAI API.", delay: 340 },
        { text: "   -> Vector Store: Batch payloads indexed into Supabase (PostgreSQL + pgvector).", delay: 260 },
        { text: "[ROUTER] Instantiating LangGraph Multi-Node Retrieval State Router.", delay: 340 },
        { text: "   -> Routing: [CategorizeQuery] -> [DirectLLMResponse] or [RetrieveVectorContext] -> [StreamAnswer].", delay: 280 },
        { text: "   -> Memory: Persistent multi-turn conversation state delivered to Next.js front-end.", delay: 260 },
        { text: "[VERIFIED] Full-stack Agentic PDF pipeline verified with real-time streaming and stateful context.", delay: 340, className: "log-success" }
      ],
      modalTitle: "Agentic PDF System // Tech Specs",
      modalOverview:
        "A production-ready, multi-node retrieval graph system built with LangGraph and LangChain to parse documents, route queries dynamically, and maintain persistent multi-turn conversation context.",
      modalArchitecture: [
        {
          label: "Multi-Node Retrieval Graph",
          text: "Uses LangGraph to route user prompts dynamically between vector database retrieval and direct LLM responses based on query intent."
        },
        {
          label: "Vector Storage & Embeddings",
          text: "Generates embeddings with the OpenAI API and persists document chunks inside Supabase (PostgreSQL + pgvector) for fast semantic search."
        },
        {
          label: "Full-Stack OOP Delivery",
          text: "Pairs a responsive Next.js front-end with a modular, OOP-structured Python REST API back-end supporting real-time streaming and clean separation of concerns."
        }
      ]
    },
    {
      id: "github-reviewer",
      title: "AI-Powered GitHub Code Reviewer",
      icon: "cube",
      repoUrl: "https://github.com/yashjangid458/project-2-openai-pr-reviewer-main",
      shortDescription:
        "Automated pull request review GitHub Action powered by direct OpenAI API calls. Features an interactive developer comment feedback loop, Quiet Mode CI/CD noise reduction, and strict data governance.",
      tags: ["Python", "OpenAI API", "GitHub Actions", "REST APIs", "Git", "CI/CD"],
      simulatorTitle: "CI/CD Pipeline Architecture",
      simulatorBtnLabel: "Explain Action",
      simulatorPlaceholder: "> Press \"Explain Action\" to review the automated verification hooks...",
      simulatorSteps: [
        { text: "[TRIGGER] CI/CD Pipeline triggered on GitHub webhook: 'pull_request.opened'.", delay: 280 },
        { text: "   -> Runner: Isolated GitHub Actions environment analyzing git-diff deltas.", delay: 240 },
        { text: "[AUDIT] Executing Python PR Review Engine via direct OpenAI API calls.", delay: 340 },
        { text: "   -> Prompting: Optimised prompts for concise, high-utility review feedback across SDLC.", delay: 260 },
        { text: "[GOVERNANCE] Applying Quiet Mode noise suppression & strict data privacy routing.", delay: 300 },
        { text: "   -> Feedback Loop: Responding interactively to developer comments within PR threads.", delay: 260 },
        { text: "[VERIFIED] Automated pull request summary and inline review cycle completed cleanly.", delay: 340, className: "log-success" }
      ],
      modalTitle: "GitHub PR Auditor // Specs",
      modalOverview:
        "An automated CI/CD GitHub Action written in Python that reviews pull requests via direct OpenAI API calls, replies interactively in PR comment threads, and suppresses low-signal alerts with Quiet Mode.",
      modalArchitecture: [
        {
          label: "GitHub Actions CI/CD Integration",
          text: "Automatically triggered on pull request events to parse diffs, summarize changes, and streamline software development lifecycle reviews."
        },
        {
          label: "Interactive PR Thread Feedback Loop",
          text: "Responds directly to developer replies inside pull request threads while enforcing Quiet Mode to eliminate redundant CI/CD notification noise."
        },
        {
          label: "Strict Data Governance",
          text: "Routes code diffs exclusively through direct OpenAI API calls with optimised prompts designed for concise, high-utility engineering feedback."
        }
      ]
    }
  ],

  chatbot: {
    welcomeMessage:
      "Hello! I am Yash AI, synced live with Yash Jangid's latest resume. Ask me about his AI Engineering internship at Asvix Innovations LLP, hybrid RAG work, projects, skills, or education!",
    suggestions: [
      { label: "Asvix Internship", prompt: "Tell me about his AI Engineering internship at Asvix" },
      { label: "Projects", prompt: "Tell me about his projects" },
      { label: "Skills", prompt: "What are his top technical skills?" },
      { label: "Hiring?", prompt: "Are you open to roles?" }
    ]
  }
};
