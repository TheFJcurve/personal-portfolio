import type { Project } from "./types";

export const projects = [
  {
    slug: "home-server",
    title: "Personal Home Server",
    tagline: "A self-hosted private cloud: 15 Docker Compose stacks, ~45 containers, one Arch Linux box.",
    motivation:
      "Replace paid cloud services with infrastructure I own, keep control of my data, and get hands-on with production-style networking, identity, observability, backups and GPU workloads.",
    context: "Personal project",
    team: "solo",
    period: { start: "2025-12", end: "present" },
    description:
      "Photo library, file storage and office suite, password manager, Git hosting with CI, media streaming, private LLM chat, workflow automation, DNS filtering and monitoring, all on an i7-10750H with 62 GB RAM, a GTX 1660 Ti and ~4.5 TB across four drives. Everything is version-controlled as infrastructure as code.",
    features: [
      {
        items: [
          { title: "Reverse proxy & isolation", body: "Nginx Proxy Manager handles routing and Let's Encrypt TLS; each stack sits on its own Docker bridge network." },
          { title: "Single sign-on", body: "Authentik is the central identity provider, with a proxy outpost in front of services." },
          { title: "Observability", body: "Prometheus scrapes host, container, GPU and app metrics every 15 s; Promtail ships logs to Loki; Grafana ties it together." },
          { title: "Reliability", body: "Uptime Kuma for availability and Scrutiny for S.M.A.R.T. drive health." },
          { title: "Backups", body: "Kopia takes deduplicated snapshots of photos, passwords, Nextcloud, Forgejo and config (after Duplicati proved unreliable on restore)." },
          { title: "Shared GPU", body: "One GPU serves Jellyfin transcoding, Immich ML via CUDA and local LLM inference with Ollama." },
          { title: "AI photo management", body: "Immich with CLIP semantic search and InsightFace recognition, embeddings in PostgreSQL via VectorChord." },
          { title: "Private AI assistant", body: "Open WebUI on Ollama, with SearXNG for private search and Crawl4AI for page extraction." },
          { title: "Developer platform", body: "Forgejo Git hosting with an isolated Docker-in-Docker Actions runner and a GitHub mirroring script." },
        ],
      },
    ],
    stack: [
      { category: "Infrastructure", items: ["Arch Linux", "Docker", "Docker Compose", "NVIDIA Container Toolkit", "CUDA", "Bash"] },
      { category: "Networking & security", items: ["Nginx Proxy Manager", "Let's Encrypt", "Authentik", "Pi-hole", "Vaultwarden"] },
      { category: "Observability", items: ["Prometheus", "Grafana", "Loki", "Promtail", "cAdvisor", "Uptime Kuma", "Scrutiny"] },
      { category: "Data", items: ["PostgreSQL", "MariaDB", "Redis", "Valkey", "VectorChord", "Kopia"] },
      { category: "AI", items: ["Ollama", "Open WebUI", "SearXNG", "CLIP", "InsightFace"] },
    ],
    links: [{ label: "GitHub", href: "https://github.com/TheFJcurve/self-hosting", kind: "github" }],
    featured: true,
  },
  {
    slug: "jenga",
    title: "JENGA",
    tagline: "An evidence-backed ledger of construction progress and delays for large transit projects.",
    motivation:
      "Large transit projects lose years and billions because nobody can reliably verify progress claims or prove whose delay caused which slip. Toronto's Eglinton Crosstown LRT was our motivating example.",
    context: "Hackathon",
    event: "Hack the North 2026",
    team: "team",
    period: { start: "2026-09", end: "2026-09" },
    description:
      "A Jira-style tracking and verification platform that turns a project plan into a dependency graph pinned to the blueprint. A multi-stage AI agent checks each contractor update against the evidence, computes the schedule impact and records who is responsible. When evidence is insufficient, it refuses to guess and says exactly which field record it needs.",
    features: [
      {
        items: [
          { title: "Agentic verification", body: "A LangGraph pipeline runs authorship checks, media analysis, historical memory, a pace check and a deterministic arbiter with an auditable rule order." },
          { title: "Critical Path engine", body: "A NetworkX DAG computes float, the critical path and how delays cascade downstream." },
          { title: "Blueprint-locked graph & 3D twin", body: "React Flow places work packages on the blueprint; a React Three Fiber site model shares the same Zustand store." },
          { title: "Delay attribution ledger", body: "An append-only record ties every slip to its evidence and responsible party." },
          { title: "Autonomous procurement", body: "Detects material shortages, drafts a bill of materials and creates a real purchase order on Zip's staging environment." },
          { title: "Earned value analytics", body: "TimescaleDB rollups produce planned-vs-verified S-curves, SPI and a projected finish date." },
          { title: "Supply-line radar", body: "Ontario 511 road events and OSRM routes flag closures near deliveries; it caught a real overnight QEW closure during testing." },
        ],
      },
    ],
    contributions: [
      "Originated the core product ideas and led planning.",
      "Designed the system architecture and set up the initial project framework.",
      "Directed implementation with Claude Code, turning plans into scoped pull requests and reviewing results.",
      "Delivered the Eglinton Crosstown dependency graph, the delay visualization and the UI overhaul.",
      "Integrated teammates' work into main and resolved merge conflicts.",
    ],
    stack: [
      { category: "Frontend", items: ["TypeScript", "Next.js", "React", "React Flow", "React Three Fiber", "MapLibre GL", "Zustand", "Tailwind CSS"] },
      { category: "Backend", items: ["Python", "FastAPI", "Pydantic", "NetworkX", "SQLAlchemy"] },
      { category: "AI & agents", items: ["LangGraph", "OpenAI GPT-4o", "Google Gemini", "GPTZero", "Backboard"] },
      { category: "Data", items: ["PostgreSQL", "pgvector", "TimescaleDB"] },
      { category: "Integrations", items: ["Zip API", "Browserbase", "OSRM", "Ontario 511"] },
    ],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/something-jn51e3", kind: "devpost" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/JENGA", kind: "github" },
      { label: "Team repo", href: "https://github.com/RajanChavada/JENGA", kind: "github" },
    ],
    featured: true,
  },
  {
    slug: "algorithmic-trading",
    title: "Algorithmic Trading Software",
    tagline: "A modular Python platform for researching and backtesting trading strategies.",
    motivation:
      "Give the UW Quantitative Analysis Stocks Club a shared platform to develop strategies and evaluate them on historical market data.",
    context: "University club (UWQSC)",
    team: "team",
    period: { start: "2025-01", end: "present" },
    description:
      "Covers market data ingestion, strategy execution, portfolio accounting, performance analysis and visualization through a CLI and a Streamlit dashboard. I consolidated two legacy repositories into a single Polylith monorepo while preserving their Git history. Research and simulation only; it places no live trades.",
    features: [
      {
        items: [
          { title: "Polylith monorepo", body: "Eight components and two deployable bases with dependency boundaries checked in CI." },
          { title: "Pluggable strategies", body: "Strategies implement a common interface and register through a decorator, appearing in the CLI and dashboard automatically." },
          { title: "Incremental data pipeline", body: "Pulls Yahoo Finance prices into SQLite, fetching only missing date windows." },
          { title: "Backtesting engine", body: "Replays markets snapshot by snapshot, tracking cash, shares and equity, and logs every decision for auditing." },
          { title: "Parameter sweeps", body: "Ranks strategies across parameter grids by return, max drawdown and trade count." },
          { title: "Engineering practices", body: "75 automated tests, GitHub Actions for boundaries, coverage and Pylint, and commit hooks linking work to issues." },
        ],
      },
    ],
    contributions: [
      "Set up the original repository, onboarding docs, PR process, commit hooks and review notifications.",
      "Implemented the Simple Moving Average strategy and scaffolded the Hidden Markov Model strategy.",
      "Consolidated the legacy repos into the monorepo and built the storage, market data, sentiment, backtesting and CLI components.",
    ],
    stack: [
      { category: "Language & data", items: ["Python 3.12", "pandas", "NumPy", "PyArrow", "SQLite", "yfinance"] },
      { category: "Interface", items: ["Streamlit", "Altair", "argparse"] },
      { category: "Tooling & CI", items: ["Polylith", "uv", "pytest", "Pylint", "GitHub Actions"] },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/UWQSC/UWQSC", kind: "github" },
      { label: "Legacy trading repo", href: "https://github.com/UWQSC/algorithmic-trading", kind: "github" },
      { label: "Legacy backtesting repo", href: "https://github.com/UWQSC/backtesting-framework", kind: "github" },
    ],
    featured: true,
  },
  {
    slug: "resume-generator",
    title: "Resume Generator",
    tagline: "Polished, role-specific LaTeX resumes in minutes, built from reusable sections.",
    motivation:
      "Tailoring a resume for every job is repetitive, and LaTeX has a steep learning curve.",
    context: "Personal project",
    team: "solo",
    period: { start: "2023-10", end: "2024-01" },
    description:
      "Started as a Bash CLI that assembles LaTeX resumes from reusable components, then rebuilt as a full-stack web app so anyone can fill in structured forms, reuse sections from earlier resumes and download a server-compiled PDF.",
    features: [
      {
        heading: "Version 1: Command line tool",
        items: [
          { title: "Modular CLI", body: "Seven Bash scripts behind one entry point to create, update, delete and drop resumes." },
          { title: "Ten component types", body: "Heading, education, experience, projects, skills and more, generated from prompts or imported from other resumes." },
          { title: "Safe by default", body: "Argument validation, distinct exit codes and confirmation before destructive operations." },
        ],
      },
      {
        heading: "Version 2: Full-stack web app",
        items: [
          { title: "Guided forms", body: "React and TypeScript forms for every section, converted to escaped LaTeX client-side." },
          { title: "REST API", body: "Node.js and Express for resume CRUD and LaTeX-to-PDF conversion, modelled in MongoDB." },
          { title: "Component import", body: "Reuse a section from any saved resume in a new one." },
          { title: "Containerized", body: "Docker image with a full TeX Live install and a non-root user, published to Docker Hub." },
        ],
      },
    ],
    stack: [
      { category: "Frontend", items: ["TypeScript", "React", "Vite", "Chakra UI", "TanStack Query", "React Hook Form"] },
      { category: "Backend", items: ["Node.js", "Express", "MongoDB", "Mongoose", "node-latex"] },
      { category: "Other", items: ["LaTeX", "Bash", "Docker", "Render", "DigitalOcean"] },
    ],
    links: [
      { label: "Website", href: "https://resume.sargun.ca", kind: "website" },
      { label: "Video demo", href: "https://www.youtube.com/watch?v=Y5AyvSvuX9s", kind: "video" },
      { label: "Web app repo", href: "https://github.com/TheFJcurve/resume-generator-app", kind: "github" },
      { label: "CLI repo", href: "https://github.com/TheFJcurve/Resume-Generator", kind: "github" },
    ],
    featured: true,
  },
  {
    slug: "p2p-file-sharing",
    title: "Peer-to-Peer File Sharing",
    tagline: "Serverless, resumable file sharing between devices on a local network.",
    motivation:
      "Centralized services see everything you send and fail when the server goes down. We also wanted to learn networking from the ground up.",
    context: "Hackathon",
    event: "Hack the Hill 2024 · Ciena Challenge",
    team: "team",
    period: { start: "2024-09", end: "2024-12" },
    description:
      "Every node is both client and server. Nodes discover each other automatically, and files are split into hashed blocks described by a metadata file, so transfers resume after a disruption instead of starting over.",
    features: [
      {
        items: [
          { title: "Peer discovery", body: "Each node broadcasts a UUID announce message over UDP; listeners record peers." },
          { title: "File tokenization", body: "Files split into 512-byte indexed blocks with a .hackthehill metadata file holding everything needed to rebuild them." },
          { title: "Content-addressed requests", body: "Files are requested by the hash of their metadata file." },
          { title: "Resumable transfers", body: "The receiver tracks reconstruction progress and continues after a disruption." },
          { title: "Concurrency", body: "Announcing, discovery and listening each run on their own daemon thread." },
        ],
      },
    ],
    contributions: [
      "Wrote the first file tokenizer and P2P client during the hackathon.",
      "Afterwards, made the server work on macOS and Linux, centralized configuration and refactored the backend.",
      "Added unit tests with coverage and GitHub Actions for tests and Pylint; the codebase scored 9.42 after the refactor.",
    ],
    stack: [
      { category: "Backend", items: ["Python", "Flask", "UDP sockets", "threading"] },
      { category: "Frontend", items: ["TypeScript", "Next.js", "Tailwind CSS", "shadcn/ui"] },
      { category: "Testing & CI", items: ["unittest", "coverage", "Pylint", "GitHub Actions"] },
    ],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/ciena-p2p-file-sharing-challenge", kind: "devpost" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/hack-the-hill-p2p", kind: "github" },
      { label: "Team repo", href: "https://github.com/asterbot/hack-the-hill-p2p", kind: "github" },
    ],
    featured: false,
  },
  {
    slug: "cpp-monopoly",
    title: "C++ Monopoly",
    tagline: "Monopoly implemented in C++ with object-oriented design and an XWindows UI.",
    context: "University course (CS 246)",
    team: "team",
    period: { label: "University of Waterloo · 2B term" },
    description:
      "A complete Monopoly game built for the University of Waterloo's CS 246 Object-Oriented Software Development course.",
    features: [
      {
        items: [
          { title: "Object-oriented design", body: "A Monopoly game implemented in C++ using object-oriented programming." },
          { title: "Game logic & UI", body: "Implemented the game logic and the UI using XWindows." },
          { title: "Tooling", body: "Used Git for version control and Linux for development." },
        ],
      },
    ],
    stack: [{ category: "Tech", items: ["C++", "Object-Oriented Programming", "Algorithms", "XWindows", "Linux", "Git"] }],
    links: [],
    award: "Full marks in CS 246",
    featured: false,
    notes: ["Source can't be shared due to academic integrity rules."],
  },
  {
    slug: "parivartan",
    title: "Parivartan: Car Security Simplified",
    tagline: "A low-cost add-on that brings biometric ignition locks and theft alerts to any car.",
    motivation:
      "Advanced car security is usually only found in luxury cars. Parivartan works where heavier systems can't.",
    context: "High school (10th grade)",
    event: "Vigyantram National Level Championship",
    team: "team",
    period: { label: "10th grade · published January 2021" },
    description:
      "A Raspberry Pi prototype that only lets the car start once the driver proves who they are, with a fingerprint plus a smart driving licence or QR code. It sends SMS theft alerts and detects people or pets locked inside a parked car.",
    features: [
      {
        items: [
          { title: "Two-factor authentication", body: "Fingerprint plus a smart driving licence or QR code before the car will drive." },
          { title: "Fingerprint on the licence", body: "The driver's 512-byte fingerprint template is written to a smart card over PC/SC and matched against the live scan." },
          { title: "Theft alerts", body: "After three failed attempts, a GSM module texts the owner with the car's number plate." },
          { title: "Locked-in detection", body: "A PIR sensor watches the cabin after the car stops and sends an SMS if someone is inside." },
        ],
      },
    ],
    stack: [
      { category: "Software", items: ["Python", "OpenCV", "pyzbar", "PyFingerprint", "pyscard"] },
      { category: "Hardware", items: ["Raspberry Pi", "Pi Camera", "Fingerprint sensor", "Smart card reader", "GSM module", "PIR sensor"] },
    ],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/parivartan-car-security-simplified", kind: "devpost" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/Parivartan", kind: "github" },
    ],
    award: "4th place nationally, Vigyantram grand finale at IIT Bombay",
    featured: false,
  },
  {
    slug: "gamehub",
    title: "GameHub",
    tagline: "A responsive React website to browse, search and filter games.",
    context: "Personal project",
    team: "solo",
    description: "A game discovery site powered by the RAWG API.",
    features: [
      {
        items: [
          { title: "Responsive UI", body: "A beautiful and responsive website to browse games." },
          { title: "Sort, search & filter", body: "Implemented sorting, searching and filtering of games." },
          { title: "RAWG API", body: "Integrated the RAWG API to fetch games and their details." },
        ],
      },
    ],
    stack: [{ category: "Tech", items: ["React", "TypeScript", "Chakra UI", "REST APIs"] }],
    links: [
      { label: "Website", href: "https://react-project-rosy-six.vercel.app/", kind: "website" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/react-project", kind: "github" },
    ],
    featured: false,
  },
  {
    slug: "klimacc",
    title: "Klimacc: One Click to Sustainability",
    tagline: "Check local weather, see disaster warnings and find renewable energy that suits your area.",
    motivation: "Raise climate awareness with practical, local information.",
    context: "High school (12th grade final project)",
    team: "solo",
    period: { start: "2021-07", end: "2021-07" },
    description:
      "A Python desktop app with a Tkinter interface. Users sign in, enter a location, and get a forecast from OpenWeatherMap with plotted trends, natural disaster flags and suggested renewable energy sources.",
    features: [
      {
        items: [
          { title: "Accounts", body: "MySQL-backed sign up and login, with password reset by SMS one-time password through Twilio." },
          { title: "Disaster warnings", body: "Rules flag possible heat waves, storms and wildfire risk from the forecast." },
          { title: "Renewable suggestions", body: "Compares local conditions to thresholds for solar, wind, biomass and geothermal energy." },
          { title: "Graphs", body: "Matplotlib charts of temperature, humidity, wind speed and pressure." },
        ],
      },
    ],
    stack: [{ category: "Tech", items: ["Python", "Tkinter", "MySQL", "OpenWeatherMap API", "Twilio", "Matplotlib"] }],
    links: [
      { label: "Devpost", href: "https://devpost.com/software/klimacc-one-click-to-sustainability", kind: "devpost" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/Klimacc", kind: "github" },
    ],
    featured: false,
  },
] as const satisfies readonly Project[];
