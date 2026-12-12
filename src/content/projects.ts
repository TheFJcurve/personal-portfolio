import type { Project } from "./types";

export const projects = [
  {
    slug: "home-server",
    title: "Personal Home Server",
    where: "Personal project",
    links: [{ label: "Source on GitHub", href: "https://github.com/TheFJcurve/self-hosting" }],
    tagline: "A self-hosted private cloud: 15 Docker Compose stacks, about 45 containers, one Arch Linux box.",
    stack: "Arch Linux, Docker Compose, NVIDIA Container Toolkit, CUDA, Bash, PostgreSQL, Redis, Prometheus, Grafana, Loki, Authentik",
    architecture:
      "15 independently deployable stacks, each on its own Docker bridge network. All traffic enters through one reverse proxy that joins only the networks it needs, with Authentik sign-on in front.",
  },
  {
    slug: "jenga",
    title: "JENGA",
    where: "Hack the North 2026",
    links: [
      { label: "Devpost", href: "https://devpost.com/software/something-jn51e3" },
      { label: "GitHub", href: "https://github.com/TheFJcurve/JENGA" },
    ],
    tagline: "An evidence-backed ledger of construction progress and delays for large transit projects.",
    stack: "Next.js, React Flow, React Three Fiber, Zustand, FastAPI, LangGraph, NetworkX, PostgreSQL with pgvector and TimescaleDB",
    architecture:
      "A LangGraph pipeline checks every claim and ends in a deterministic arbiter with an auditable rule order. A NetworkX DAG computes the critical path, and delays land in an append-only ledger.",
  },
  {
    slug: "algorithmic-trading",
    title: "Algorithmic Trading Software",
    where: "Waterloo Quant Science Club",
    links: [{ label: "GitHub", href: "https://github.com/UWQSC/UWQSC" }],
    tagline: "A modular Python platform for researching and backtesting trading strategies, from a CLI or a dashboard.",
    stack: "Python 3.12, pandas, NumPy, PyArrow, SQLite, Streamlit, Altair, uv",
    architecture:
      "A Polylith monorepo of eight components and two deployable bases, the CLI and the dashboard. Strategies implement one interface and register through a decorator, so the engine never changes.",
  },
  {
    slug: "resume-generator",
    title: "Resume Generator",
    where: "Personal project",
    links: [
      { label: "Try it", href: "https://resume.sargun.ca" },
      { label: "Watch the demo", href: "https://www.youtube.com/watch?v=Y5AyvSvuX9s" },
    ],
    tagline: "Role-specific LaTeX resumes in minutes, built from reusable sections. A command line tool first, then a web app.",
    stack: "TypeScript, React, Vite, TanStack Query, React Hook Form, Node.js, Express, MongoDB, LaTeX, Docker",
    architecture:
      "A React client turns structured resume data into escaped LaTeX in its own service layer. An Express REST API stores resumes in MongoDB and compiles PDFs with TeX Live.",
  },
  {
    slug: "p2p-file-sharing",
    title: "Peer-to-Peer File Sharing",
    where: "Hack the Hill 2024, Ciena Challenge",
    links: [{ label: "Devpost", href: "https://devpost.com/software/ciena-p2p-file-sharing-challenge" }],
    stack: "Python, Flask, UDP sockets, threads, Next.js. Unit tests with coverage, and CI that fails below a Pylint score of 7.0.",
  },
  {
    slug: "cpp-monopoly",
    title: "C++ Monopoly",
    where: "CS 246, full marks",
    links: [],
    stack: "C++ and XWindows, built with object-oriented design.",
  },
  {
    slug: "parivartan",
    title: "Parivartan: Car Security Simplified",
    where: "4th nationally, Vigyantram finale at IIT Bombay",
    links: [{ label: "Devpost", href: "https://devpost.com/software/parivartan-car-security-simplified" }],
    stack: "Python, OpenCV, Raspberry Pi, fingerprint and smart-card readers, GSM module.",
  },
  {
    slug: "klimacc",
    title: "Klimacc",
    where: "High school final project",
    links: [{ label: "Devpost", href: "https://devpost.com/software/klimacc-one-click-to-sustainability" }],
    stack: "Python, Tkinter, MySQL, OpenWeatherMap API, Twilio, Matplotlib.",
  },
] as const satisfies readonly Project[];
