export const profile = {
  name: "Jeet Patel",
  positioning: "AI / Agentic Systems Engineer · Full-Stack AI · Forward Deployed",
  location: "Boston, MA · Open to Relocate",
  email: "jeet2304patel@gmail.com",
  phone: "(617) 735-6465",
  phoneHref: "tel:+16177356465",
  github: "https://github.com/JeetP3108",
  linkedin: "https://linkedin.com/in/jeetpatel3108",
  resumePath: "/Jeet_Patel_Resume.pdf",
  summary:
    "Software Engineer with experience developing Java and Python backend services, distributed systems, enterprise integrations, and AI applications. Combines cloud deployment, performance optimization, and customer-facing technical discovery to deliver reliable solutions.",
  bio: "I build distributed backend systems, MCP and multi-agent workflows, and enterprise integrations — including healthcare AI platforms that shorten case review and cut wasted compute. The work spans Java and Python services, cloud deployment, and customer-facing technical discovery.",
} as const;

export type CaseCategory = "agentic" | "healthcare" | "fullstack";

export type CaseStudy = {
  id: string;
  title: string;
  org: string;
  categories: CaseCategory[];
  summary: string;
  problem: string;
  architecture: { label: string; detail: string }[];
  stack: string[];
  impact: string[];
  github?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    id: "nephroai",
    title: "NephroAI",
    org: "Full-Stack Medical AI Research Workbench",
    categories: ["healthcare", "fullstack"],
    summary:
      "Research-only medical AI workbench: React + TypeScript, Streamlit, and Plotly Dash on one FastAPI inference and validation API, with TensorFlow VGG16, Grad-CAM, PostgreSQL, MLflow, and Prometheus.",
    problem:
      "Kidney CT model exploration needed a research workbench where inference, held-out evaluation, and analytics shared one API. Predictions stay labeled research-only, with no clinical validation, HIPAA, FDA, or GxP claims.",
    architecture: [
      {
        label: "React + TS / Streamlit / Plotly Dash",
        detail:
          "Three independent UIs: React + TypeScript workbench, Streamlit experimentation playground, and Plotly Dash evaluation analytics. Clients call FastAPI and never load models or write the database directly.",
      },
      {
        label: "FastAPI Inference & Validation API",
        detail:
          "Single source of truth for inference, upload validation, and persistence. SQLAlchemy 2.0 models and Alembic migrations own the schema. Uploaded images are validated in memory.",
      },
      {
        label: "TensorFlow VGG16 + Grad-CAM",
        detail:
          "Swappable model adapter with unified 224×224 preprocessing, in-memory Grad-CAM overlays, and a reproducible held-out evaluation runner. Demo Mode never fabricates a heatmap.",
      },
      {
        label: "PostgreSQL + Alembic",
        detail:
          "Production persistence stores prediction and evaluation metadata only. Raw image bytes and Grad-CAM overlays are not retained.",
      },
      {
        label: "MLflow Registry",
        detail:
          "Optional experiment tracking and model registry with research lifecycle tags. Registry presence is not clinical validation.",
      },
      {
        label: "Prometheus + Grafana",
        detail:
          "FastAPI exposes GET /metrics for Prometheus scrape and Grafana dashboards covering HTTP traffic, inference latency, and adapter readiness.",
      },
    ],
    stack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Streamlit",
      "Plotly Dash",
      "TensorFlow",
      "SQLAlchemy 2.0",
      "Alembic",
      "PostgreSQL",
      "VGG16",
      "Grad-CAM",
      "MLflow",
      "Prometheus",
      "Grafana",
      "Playwright",
      "GitHub Actions",
      "Docker Compose",
    ],
    impact: [
      "Built a single-source-of-truth FastAPI backend with SQLAlchemy 2.0 and Alembic migrations serving three independent UIs: a React + TypeScript workbench, a Streamlit experimentation playground, and Plotly Dash evaluation analytics.",
      "Implemented a swappable TensorFlow / VGG16 model adapter with unified 224×224 preprocessing, in-memory Grad-CAM explainability, a reproducible held-out evaluation runner, and MLflow experiment tracking and model registry.",
      "Hardened the research stack with Prometheus + Grafana observability on /metrics, sliding-window rate limiting, strict security headers, zero raw image retention, Playwright E2E, GitHub Actions CI/CD, and one-command Docker Compose.",
      "Framed as a research-only workbench. Predictions are for exploration only and do not claim clinical validation, HIPAA compliance, FDA approval, or GxP certification.",
    ],
    github: "https://github.com/JeetP3108/nephro-ai",
  },
  {
    id: "snoopy",
    title: "Snoopy",
    org: "Blitzy",
    categories: ["agentic"],
    summary:
      "Org-wide custom MCP tool integrating Anthropic Claude with Clay, Gong, HubSpot, Lusha, and Apollo.",
    problem:
      "Enterprise account research was a manual, multi-tool process. Teams needed account intelligence, contact enrichment, and personalized technical outreach without stitching Clay, Gong, HubSpot, Lusha, and Apollo by hand.",
    architecture: [
      { label: "Anthropic Claude", detail: "LLM workflow with context-aware prompts" },
      { label: "Snoopy MCP Tool", detail: "Custom Model Context Protocol tool, rolled out organization-wide" },
      { label: "Account Knowledge Base", detail: "Custom knowledge bases for account intelligence" },
      { label: "Clay, Gong, HubSpot, Lusha, Apollo", detail: "GTM systems connected through the MCP tool" },
      { label: "Enrichment and Outreach", detail: "Contact enrichment and personalized technical outreach" },
    ],
    stack: ["MCP", "Anthropic Claude", "Clay", "Gong", "HubSpot", "Lusha", "Apollo", "Prompt Engineering"],
    impact: [
      "Reduced enterprise account research time from 20 minutes to under 6 minutes.",
      "Integrated custom knowledge bases and context-aware prompts into LLM workflows for account intelligence, contact enrichment, and personalized technical outreach.",
    ],
  },
  {
    id: "nanda",
    title: "Project NANDA",
    org: "MIT Media Lab",
    categories: ["agentic", "healthcare"],
    summary:
      "Multi-agent healthcare assessment platform: 10 agents, FastAPI, LLaMA 3, RAG, and A2A coordination.",
    problem:
      "Manual healthcare case review took about 15 minutes per case, and agent workloads needed coordinated execution without wasting cluster resources.",
    architecture: [
      { label: "Case Intake (FastAPI)", detail: "Healthcare assessment request enters the Python and FastAPI platform" },
      {
        label: "A2A Event Orchestrator (10 Agents · LLaMA 3 + RAG)",
        detail: "Ten agent services coordinate through event-driven A2A communication, with LLaMA 3 and retrieval-augmented assessment",
      },
      { label: "Kubernetes / Akamai Linode", detail: "Dockerized agent services run on Kubernetes and Akamai Linode" },
      {
        label: "Prometheus + Grafana (~45% Compute Waste)",
        detail: "Agent workloads are instrumented to find bottlenecks and cut resource waste by approximately 45%",
      },
      {
        label: "Assessment Output (15 min → under 6 min)",
        detail: "Completed healthcare assessment, with manual case review reduced from 15 minutes to under 6 minutes",
      },
    ],
    stack: [
      "Python",
      "FastAPI",
      "LLaMA 3",
      "RAG",
      "A2A",
      "Docker",
      "Kubernetes",
      "Akamai Linode",
      "Prometheus",
      "Grafana",
    ],
    impact: [
      "Reduced manual case review time from 15 minutes to under 6 minutes.",
      "Reduced resource waste by approximately 45% after instrumenting agent workloads and optimizing utilization.",
    ],
  },
  {
    id: "emate",
    title: "E-Mate",
    org: "AI Research Exploration Platform",
    categories: ["agentic"],
    summary:
      "Semantic document retrieval and knowledge discovery using vector embeddings and modular MCP APIs.",
    problem:
      "Researchers needed a way to retrieve documents semantically and discover related knowledge, with APIs a developer could actually integrate.",
    architecture: [
      { label: "Research Documents", detail: "Research material enters the retrieval workflow" },
      { label: "Vector Embeddings", detail: "Vector embeddings for semantic representation" },
      { label: "Semantic Vector Search", detail: "Semantic document retrieval" },
      { label: "Modular MCP APIs (FastAPI)", detail: "Modular MCP APIs for knowledge discovery" },
      { label: "Developer Documentation", detail: "Developer documentation for the API surface" },
    ],
    stack: ["Python", "FastAPI", "MCP", "Vector Search"],
    impact: [
      "Developed semantic document retrieval and knowledge discovery workflows using vector embeddings and modular MCP APIs, with developer documentation.",
    ],
  },
];

export const filters: { id: "all" | CaseCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "agentic", label: "Agentic / MCP" },
  { id: "healthcare", label: "Healthcare AI" },
  { id: "fullstack", label: "Full-Stack" },
];

export type Role = {
  company: string;
  title: string;
  location: string;
  dates: string;
  bullets: string[];
};

export const experience: Role[] = [
  {
    company: "Blitzy",
    title: "Business Development Representative, Technical GTM",
    location: "Boston, MA",
    dates: "Aug 2026 – Present",
    bullets: [
      "Independently engineered and rolled out Snoopy organization-wide, a custom Model Context Protocol (MCP) tool integrating Anthropic Claude LLMs with Clay, Gong, HubSpot, Lusha, and Apollo, reducing account research time from 20 minutes to under 6 minutes.",
      "Integrated custom knowledge bases and context-aware prompts into LLM workflows for account intelligence, contact enrichment, and personalized technical outreach.",
      "Scoped AI-assisted development pilots with enterprise engineering leaders and Account Executives, evaluating legacy codebases, cross-repository dependencies, application architecture, and AI governance requirements.",
    ],
  },
  {
    company: "Boston Wholesale Outlet Inc",
    title: "Backend Software Engineer",
    location: "Boston, MA",
    dates: "Apr 2026 – Aug 2026",
    bullets: [
      "Developed MySQL-based synchronization workflows for SKU-level inventory quantities, pricing, and product catalogs across internal applications, the company website, and Amazon Seller Central, supporting 1,000+ SKUs and 350+ weekly orders.",
      "Resolved production defects in marketplace integrations, inventory discrepancies, and order fulfillment through SQL-based data reconciliation, database analysis, and backend debugging, reducing manual reconciliation.",
    ],
  },
  {
    company: "MIT Media Lab, Project NANDA",
    title: "AI Extern",
    location: "Cambridge, MA",
    dates: "Sep 2025 – Dec 2025",
    bullets: [
      "Led development of a 10-agent healthcare assessment platform using Python, FastAPI, LLaMA 3, and RAG, reducing manual case review time from 15 to under 6 minutes.",
      "Designed distributed agent services using Docker, Kubernetes, and Akamai Linode, implementing event-driven task orchestration and agent-to-agent (A2A) communication for coordinated workflow execution.",
      "Instrumented agent workloads using Prometheus and Grafana to identify execution bottlenecks, optimizing resource utilization and reducing resource waste by approximately 45%.",
    ],
  },
  {
    company: "Humanitarians AI",
    title: "AI Software Engineer Co-op",
    location: "Boston, MA",
    dates: "Jan 2025 – Jun 2025",
    bullets: [
      "Engineered Python and FastAPI backend services integrating MCP and Milvus for distributed agent execution and knowledge retrieval, sustaining 99% application uptime.",
      "Implemented semantic retrieval using vector embeddings and cosine similarity to help researchers challenge scientific hypotheses and discover alternative perspectives.",
      "Improved software reliability through Docker-based CI/CD pipelines, automated testing, and peer code reviews, increasing test coverage by 35%.",
    ],
  },
  {
    company: "Institute for Plasma Research (LIGO)",
    title: "Backend Software Engineer Intern",
    location: "Gandhinagar, India",
    dates: "Aug 2022 – Apr 2023",
    bullets: [
      "Implemented multithreaded producer-consumer workflows and batched data buffering in C++ and Python, increasing scientific sensor data ingestion throughput by 42%.",
      "Developed an LSTM time-series anomaly detection pipeline across 100,000+ gravitational-wave sensor records, improving accuracy from 58.5% to 70.8%.",
      "Automated model retraining and experimentation with AWS SageMaker, reducing experimentation time by 25%.",
    ],
  },
  {
    company: "UGVCL",
    title: "Software Engineer (Part-time)",
    location: "Ahmedabad, India",
    dates: "Jun 2020 – Jun 2022",
    bullets: [
      "Developed object-oriented Java services and REST APIs backed by MySQL for electricity billing, payment processing, and customer service requests on a platform serving 3M+ consumers, reducing service-request processing time by 30%.",
      "Implemented the Adapter design pattern to integrate the Bharat Bill Payment System (BBPS) with existing Java billing and payment services, reducing billing mismatches by 35%.",
      "Investigated production payment failures using structured application logs, SQL transaction analysis, and customer-reported incidents, reducing incident-resolution time by 25%.",
    ],
  },
];

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "AI & Agentic Systems",
    items: [
      "LLMs",
      "RAG",
      "MCP",
      "A2A",
      "Function Calling",
      "Agent Memory",
      "Structured Outputs",
      "LLM Evaluation",
      "AI Guardrails",
      "Prompt Engineering",
      "TensorFlow",
      "MLflow",
      "Claude Code",
      "Cursor",
      "Grok",
    ],
  },
  {
    title: "Backend & Distributed Systems",
    items: [
      "Java",
      "Python",
      "C++",
      "Spring Boot",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "OOP",
      "DSA",
      "Design Patterns",
      "Async Programming",
      "SQL",
      "Bash",
      "Fault Tolerance",
      "Load Balancing",
    ],
  },
  {
    title: "Full-Stack & Frontend",
    items: ["React", "TypeScript", "JavaScript", "HTML/CSS"],
  },
  {
    title: "Data & Messaging",
    items: [
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Milvus",
      "Kafka",
      "SQL Optimization",
      "Indexing",
      "ACID",
      "ETL",
    ],
  },
  {
    title: "Cloud / DevOps / Observability",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS Lambda",
      "AWS SageMaker",
      "Azure",
      "Docker",
      "Kubernetes",
      "Linux",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Prometheus",
      "Grafana",
      "Unit/Integration Testing",
      "Postman",
      "Swagger/OpenAPI",
      "Agile/Scrum",
      "Jira",
    ],
  },
];

export const education = [
  {
    school: "Northeastern University",
    credential: "Master's in Data Analytics",
    location: "Boston, MA",
    date: "Dec 2025",
  },
  {
    school: "Dharmsinh Desai University",
    credential: "BE in Computer Engineering",
    location: "",
    date: "May 2023",
  },
];

export const proofPoints = [
  { value: "20m → <6m", label: "Snoopy MCP Research" },
  { value: "10-Agent", label: "MIT Media Lab Platform" },
  { value: "~45%", label: "Compute Waste Cut" },
] as const;

export const navLinks = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#stack", label: "Stack" },
  { href: "#contact", label: "Contact" },
];
