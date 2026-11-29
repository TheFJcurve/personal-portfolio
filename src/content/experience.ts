import type { Experience } from "./types";

export const experiences = [
  {
    id: "colab",
    company: "CoLab Software",
    companyUrl: "https://www.colabsoftware.com/",
    companyBlurb:
      "Design review platform for engineering teams, with AI agents (AutoReview) that check CAD and drawings against an organization's standards and lessons learned.",
    role: "Software Developer Co-op",
    location: "St. John's, NL",
    dates: { start: "2026-05", end: "2026-12" },
    coopTerms: ["COOP5", "COOP6"],
    summary:
      "Owned projects end to end: pitching the value, writing the architecture doc, planning tickets, building, presenting to directors and running test and application-security sessions.",
    highlights: [
      {
        title: "Enterprise API endpoints",
        body: "Built backend endpoints in Python with GraphQL and Flask-RESTful over PostgreSQL and Redis for files, workspaces, roles, permissions, users and AutoReview requests, plus the matching frontend toggles and Auth0 single-user-auth permission wiring.",
      },
      {
        title: "End-to-end test suite",
        body: "Created a Bruno E2E suite that spins up Redis, PostgreSQL, the backend, async workers and an AWS mock in a Docker network inside GitHub CI, running every test as a real user. Added a Retool dashboard and alerting workflow for test health, and ran a lunch & learn on it.",
      },
      {
        title: "Enterprise API documentation",
        body: "Led an auto-generated, always-current API reference rendered with Scalar, refactoring the OpenAPI generator to document filters, sorting, errors, required features and permissions. Reviewed every security edge case with application security.",
      },
      {
        title: "MCP server",
        body: "Built CoLab's MCP server for agents like Claude, Gemini and ChatGPT: tools, resources and templates with permission checks and validation, backed by unit, contract, integration and end-to-end test suites.",
      },
      {
        title: "AI-assisted workflow",
        body: "Used Claude Code and custom skills to prototype competing architectures, turn meeting transcripts into Linear tickets, and review code before raising PRs.",
      },
    ],
    stack: ["Python", "GraphQL", "Flask", "PostgreSQL", "Redis", "TypeScript", "React", "Docker", "Auth0", "Bruno", "MCP"],
    tools: ["Linear", "Notion", "Retool", "Datadog", "Slack"],
  },
  {
    id: "paxos",
    company: "Paxos Health",
    companyUrl: "https://www.paxoshealth.com/",
    companyBlurb:
      "AI-powered patient access for medtech, lab diagnostics and DME: building cases, drafting documents and handling complex reimbursement workflows.",
    role: "Software Developer Co-op",
    location: "Toronto, ON",
    dates: { start: "2025-09", end: "2025-12" },
    coopTerms: ["COOP4"],
    summary:
      "One of four developers at an early-stage startup, owning full projects across backend, frontend and infrastructure under HIPAA constraints.",
    highlights: [
      {
        title: "Repository structure & CI",
        body: "Split the codebase into component repositories with shared packages, cleaned up code smells, and added GitHub CI for code quality and unit tests.",
      },
      {
        title: "Webhooks → Amazon SQS",
        body: "Replaced webhook events with SQS queues and dead-letter queues across development, staging and production with scoped IAM, so concurrent client requests are never dropped.",
      },
      {
        title: "Backend API endpoints",
        body: "Turned a client's requirements into reusable FastAPI endpoints, wrote the architecture doc, wired them to the React frontend, and secured them with permission checks and tests.",
      },
      {
        title: "Cloud & AI",
        body: "Maintained RDS and EKS, used AWS Textract for document extraction, and worked with Gemini and AWS Bedrock within HIPAA requirements.",
      },
    ],
    stack: ["Python", "FastAPI", "TypeScript", "Next.js", "React", "AWS (SQS, RDS, EKS, Textract, Bedrock)", "Kubernetes", "Helm", "PostgreSQL", "Snowflake"],
    tools: ["Notion", "Slack", "GitHub Actions"],
    recognition: "Outstanding evaluation",
  },
  {
    id: "ford",
    company: "Ford Motor Company of Canada",
    companyUrl: "https://www.ford.ca/",
    role: "Software Developer Co-op",
    location: "Waterloo, ON",
    dates: { start: "2024-09", end: "2025-04" },
    coopTerms: ["COOP2", "COOP3"],
    summary:
      "Built and maintained Bluetooth, CarPlay and Android Auto connectivity in the infotainment system: calls, messages, notifications and navigation across connection states, tested on a physical bench over CAN.",
    highlights: [
      {
        title: "Android 12 → 14 migration",
        body: "Proposed and led the upgrade, applying the required and recommended API changes and removing deprecated code.",
      },
      {
        title: "Gradle-based development",
        body: "Enabled Gradle builds for the Java/Kotlin code, cutting local build times from about 5 minutes with Soong to about 3 seconds.",
      },
      {
        title: "CarPlay state machines",
        body: "Fixed bugs in and redesigned the CarPlay connection state machine to be leaner and more intuitive, contributing UX proposals in architecture meetings.",
      },
      {
        title: "Test coverage 50% → 80%",
        body: "Raised JUnit coverage on a very large codebase by deciding which behaviour mattered most and writing the tests.",
      },
      {
        title: "CarPlay certification",
        body: "Learned Apple's CarPlay certification programme and ran the test suite to support QA.",
      },
    ],
    stack: ["Java", "Kotlin", "Android", "Gradle", "JUnit", "Bluetooth", "CarPlay", "Android Auto", "CAN"],
    tools: ["Android Studio", "Jira", "Confluence", "Teams"],
    recognition: "Outstanding evaluation",
  },
  {
    id: "sweat-free-apparel",
    company: "Sweat Free Apparel",
    coopTerms: ["COOP1"],
    highlights: [],
    stack: [],
  },
] as const satisfies readonly Experience[];

export type ExperienceId = (typeof experiences)[number]["id"];
