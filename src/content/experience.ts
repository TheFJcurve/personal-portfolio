import type { Experience } from "./types";

export const experiences = [
  {
    id: "colab",
    company: "CoLab Software",
    shortName: "CoLab",
    logo: "/logos/colab.webp",
    role: "Software Developer Co-op",
    location: "St. John's, NL",
    dates: { start: "2026-05", end: "2026-12" },
    recognition: "Outstanding evaluation",
    summary:
      "Owned projects end to end at a Y Combinator Top 100 scaleup and led two of them: pitching the value, writing the architecture doc, planning tickets, building, and presenting to directors.",
    highlights: [
      {
        title: "Enterprise API",
        body: "Added endpoints, including the first to run AI drawing reviews. Led the docs upgrade from Swagger UI to a searchable Scalar portal, then set up the infrastructure to serve them publicly at developer.colabsoftware.com.",
      },
      {
        title: "End-to-end test suite",
        body: "A Bruno suite of 175 requests that boots the whole backend in Docker inside GitHub CI and runs every test as a real user. I taught it in a lunch and learn, and other teams have since grown it to about 230 requests.",
      },
      {
        title: "MCP server",
        body: "Resources, tools and four tiers of tests for the server that lets Claude, Gemini and ChatGPT act in CoLab for a signed-in user, plus usage logging with client and user context, JSON logs and APM tracing in Datadog, and typed error handling with one shared Pydantic response parser across the write tools.",
      },
    ],
    stack: ["Python", "Flask", "PostgreSQL", "Redis", "TypeScript", "React", "Docker", "GitHub Actions", "Bruno", "Scalar", "FastMCP", "Auth0", "Datadog"],
  },
  {
    id: "paxos",
    company: "Paxos Health",
    logo: "/logos/paxos.webp",
    role: "Software Developer Co-op",
    location: "Toronto, ON",
    dates: { start: "2025-09", end: "2025-12" },
    recognition: "Outstanding evaluation",
    summary:
      "Big impact full stack developer at an early stage startup, owning full projects across backend, frontend and infrastructure under HIPAA.",
    highlights: [
      {
        title: "Webhooks to AWS SQS",
        body: "Amazon queues and dead-letter queues across three environments, so concurrent client requests are never dropped.",
      },
      {
        title: "Backend API endpoints",
        body: "Reusable FastAPI endpoints from a client's requirements, from architecture doc to React frontend.",
      },
      {
        title: "Repositories and CI",
        body: "Split the codebase into component repositories with shared packages, plus CI for quality and tests.",
      },
    ],
    stack: ["Python", "FastAPI", "Next.js", "AWS (SQS, RDS, EKS, Textract, Bedrock)", "Kubernetes", "Helm"],
  },
  {
    id: "ford",
    company: "Ford Motor Company of Canada",
    shortName: "Ford",
    logo: "/logos/ford.webp",
    role: "Software Developer Co-op",
    location: "Waterloo, ON",
    dates: { start: "2024-09", end: "2025-04" },
    recognition: "Outstanding evaluation",
    summary:
      "Bluetooth, CarPlay and Android Auto connectivity in the infotainment system, tested on a physical bench over CAN.",
    highlights: [
      {
        title: "Android 12 → 14",
        body: "Proposed and led the upgrade, applying the required API changes and removing deprecated code.",
      },
      {
        title: "Builds in seconds",
        body: "Gradle builds for the Java and Kotlin code cut local builds from about 5 minutes to about 3 seconds.",
      },
      {
        title: "Coverage 50% → 80%",
        body: "JUnit tests on a very large codebase, chosen by which behaviour mattered most.",
      },
    ],
    stack: ["Java", "Kotlin", "Android", "Gradle", "JUnit", "Bluetooth", "CarPlay", "Android Auto"],
  },
  {
    id: "sweat-free-telecom",
    company: "Sweat Free Telecom",
    shortName: "Sweat Free",
    logo: "/logos/sweat-free.webp",
    role: "Mobile Application Developer",
    dates: { start: "2023-06", end: "2023-09" },
    note: "Android update, Jun 2025",
    recognition: "Outstanding evaluation",
    summary:
      "Managed projects start to end: requirements, design, both apps, testing on real devices and the store releases.",
    highlights: [
      {
        title: "Two native apps",
        body: "An iOS app in Swift and UIKit and an Android app in Kotlin, both wrapping the online store with native navigation and sharing.",
      },
      {
        title: "Push notifications",
        body: "Firebase Cloud Messaging and APNs end to end: permissions, registration tokens and notification channels on both platforms.",
      },
      {
        title: "Shipped and maintained",
        body: "Published on Google Play and submitted to the App Store. In 2025 I moved it to Android 16 and added its first unit tests, then released version 1.1.",
      },
    ],
    stack: ["Swift", "UIKit", "WebKit", "Kotlin", "Android SDK", "Firebase Cloud Messaging", "APNs", "JUnit", "Mockito", "Robolectric"],
  },
] as const satisfies readonly Experience[];
