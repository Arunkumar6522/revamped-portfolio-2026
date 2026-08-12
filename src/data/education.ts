export type TimelineItem = {
  period: string;
  role: string;
  description: string;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: TimelineItem[] = [
  {
    period: "Jun 2024 – Present",
    role: "Associate UI/UX Designer at Sunware Technologies, Chennai",
    description:
      "Designed responsive web and mobile interfaces in Figma, built developer-friendly Auto Layout component systems, produced wireframes & interactive prototypes, and collaborated with product teams to align UX decisions.",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "Nov 2021 – Jun 2023",
    role: "Master of Computer Applications (MCA) – S.A. Engineering College",
    description:
      "Anna University. Specialized in computer applications, software engineering principles, design patterns, and human-computer interaction.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: "Jun 2018 – Jun 2021",
    role: "Bachelor of Science in Computer Science – Annai Violet Arts & Science College",
    description:
      "Madras University. Core computer science fundamentals, web design principles, UI concepts, and database management.",
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];

