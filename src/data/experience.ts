export type ExperienceItem = {
  period: string;
  role: string;
  description: string;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const experienceItems: ExperienceItem[] = [
  {
    period: "Apr 2025 – Present",
    role: "Product Designer at Sunware Technologies, Chennai",
    description:
      "Leading user experience design and user-centered design initiatives. Creating intuitive product interfaces, conducting user research, and collaborating with engineering teams to deliver impactful digital solutions.",
    icon: { light: "/assets/images/logo/sunware.png", width: 32, height: 32 },
  },
  {
    period: "Jun 2024 – Apr 2025",
    role: "Software Engineer Trainee at Sunware Technologies, Chennai",
    description:
      "Developed applications using Python, Flask, and 6+ other technologies. Built backend services, APIs, and contributed to full-stack development projects while gaining hands-on experience in software engineering practices.",
    icon: { light: "/assets/images/logo/sunware.png", width: 32, height: 32 },
  },
  {
    period: "Apr 2024 – Jun 2024",
    role: "Software Developer Intern at Sunware Technologies, Chennai",
    description:
      "Started career journey as an intern, learning foundational software development skills. Contributed to team projects while gaining exposure to professional development workflows and best practices.",
    icon: { light: "/assets/images/logo/sunware.png", width: 32, height: 32 },
  },
];
