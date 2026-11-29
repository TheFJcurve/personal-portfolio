import type { SkillGroup } from "./types";

export const skillGroups = [
  {
    id: "full-stack",
    title: "Full Stack Development",
    skills: ["TypeScript", "React", "Next.js", "Node.js", "Express", "FastAPI", "Flask", "GraphQL"],
  },
  {
    id: "cloud-infra",
    title: "Cloud & Infrastructure",
    skills: ["AWS (SQS, RDS, EKS, Textract)", "Docker", "Kubernetes", "Helm", "GitHub Actions", "Linux"],
  },
  {
    id: "data",
    title: "Data Management",
    skills: ["PostgreSQL", "Redis", "MongoDB", "MySQL", "Snowflake", "SQLite", "Pandas", "NumPy"],
  },
  {
    id: "software",
    title: "Software Development",
    skills: ["Python", "C/C++", "Java", "Kotlin", "Bash", "Git", "JUnit", "pytest"],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    skills: ["Kotlin", "Android Studio", "Swift", "Xcode", "Firebase", "React Native"],
  },
  {
    id: "ai-data-science",
    title: "AI & Data Science",
    skills: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "LangGraph", "MCP", "LLMs", "CNNs"],
  },
] as const satisfies readonly SkillGroup[];
