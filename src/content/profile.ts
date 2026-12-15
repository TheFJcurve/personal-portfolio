import type { Profile } from "./types";

export const profile = {
  name: "Sargun Singh Bhatti",
  role: "Software Developer",
  headline: "Computer Science at the University of Waterloo",
  quote:
    "Life is a story waiting to be told. There is beauty in mathematics and fascination in nature. The goal is to live to our fullest.",
  email: "sargunbhatti27@gmail.com",
  photo: { src: "/images/sargun.jpg", alt: "Portrait of Sargun Singh Bhatti", width: 800, height: 800 },
  socials: [
    { label: "GitHub", href: "https://github.com/TheFJcurve" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sargun-singh-bhatti/" },
    { label: "Devpost", href: "https://devpost.com/sargunbhatti27" },
    { label: "Instagram", href: "https://www.instagram.com/sargun.s.bhatti/" },
  ],
  resume: "/sargun-bhatti-soft-dev.pdf",
  siteUrl: "https://sargun.ca",
} as const satisfies Profile;
