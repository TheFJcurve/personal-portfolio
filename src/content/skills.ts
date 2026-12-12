import type { SkillGroup } from "./types";

export const skillGroups = [
  { title: "Languages", skills: ["Python", "TypeScript", "Java", "Kotlin", "C", "C++", "Bash", "SQL"] },
  { title: "Frameworks", skills: ["React", "Next.js", "FastAPI", "Flask", "GraphQL", "Pydantic", "Node.js", "LangGraph", "PyTorch", "Pandas"] },
  { title: "Cloud and Data", skills: ["AWS (EKS, RDS, SQS, IAM, Bedrock, Textract)", "Docker", "Kubernetes", "Helm", "PostgreSQL", "Redis"] },
  { title: "Tools", skills: ["Claude Code", "GitHub Actions", "Datadog", "Grafana", "Retool", "Bruno", "JUnit", "Pytest", "Gradle", "Auth0"] },
] as const satisfies readonly SkillGroup[];
