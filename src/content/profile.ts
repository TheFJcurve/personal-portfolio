import type { AboutCard, Profile } from "./types";

export const profile = {
  name: "Sargun Singh Bhatti",
  headline: "Computer Science at the University of Waterloo",
  email: "sargunbhatti27@gmail.com",
  bio: [
    "I have a story to tell.",
    "I use technology to make lives easier, so people can focus on what they do best.",
    "Mathematics is a beauty and Nature is fascinating.",
  ],
  photo: {
    src: "/images/sargun.png",
    alt: "Portrait of Sargun Singh Bhatti",
    width: 500,
    height: 500,
  },
  socials: [
    { platform: "github", label: "GitHub", href: "https://github.com/TheFJcurve" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sargun-singh-bhatti/" },
    { platform: "devpost", label: "Devpost", href: "https://devpost.com/sargunbhatti27" },
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/sargun.s.bhatti/" },
    { platform: "email", label: "Email", href: "mailto:sargunbhatti27@gmail.com" },
  ],
  siteUrl: "https://sargun.ca",
} as const satisfies Profile;

export const aboutCards = [
  {
    icon: "work",
    title: "Experience",
    lines: ["4 co-op employers", "CoLab · Paxos Health · Ford", "Two Outstanding evaluations"],
  },
  {
    icon: "education",
    title: "Education",
    lines: [
      "Computer Science, AI Specialization",
      "Statistics and Combinatorics & Optimization Minors",
      "The University of Waterloo",
    ],
  },
  {
    icon: "projects",
    title: "Projects",
    lines: ["10+ projects completed", "7+ frameworks used", "2+ cups of coffee consumed daily"],
  },
  {
    icon: "books",
    title: "Books",
    lines: ["3 short stories completed", "Updates on publishing soon!"],
  },
] as const satisfies readonly AboutCard[];
