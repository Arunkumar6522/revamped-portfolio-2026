export type EducationItem = {
  period: string;
  role: string;
  description: string;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: EducationItem[] = [
  {
    period: "Nov 2021 – Jun 2023",
    role: "Master of Computer Applications (MCA) – S.A. Engineering College",
    description: "Anna University. Specialized in computer applications, software engineering principles, design patterns, and human-computer interaction.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: "Jun 2018 – Jun 2021",
    role: "Bachelor of Science in Computer Science – Annai Violet Arts and Science College",
    description: "Madras University. Core computer science fundamentals, web design principles, UI concepts, and database management.",
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];

export type CertificationItem = {
  name: string;
  issuer: string;
  year: number;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const certificationItems: CertificationItem[] = [
  { 
    name: "Figma Essential for UI and UX", 
    issuer: "Udemy", 
    year: 2025,
    icon: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
  },
  { 
    name: "Principles of UX/UI Design", 
    issuer: "Coursera", 
    year: 2023,
    icon: { light: "/assets/images/section/tech-3.svg", width: 29, height: 28 },
  },
  { 
    name: "Diploma in Multimedia & Animations", 
    issuer: "TCSS", 
    year: 2012,
    icon: { light: "/assets/images/section/tech-2.svg", dark: "/assets/images/section/tech-2_dark.svg", width: 18, height: 28 },
  },
];
