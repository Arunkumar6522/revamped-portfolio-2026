export type TechItem = {
  name: string;
  duty: string;
  image: { light: string; dark?: string; width: number; height: number };
  progress: number;
};

export const techStack: TechItem[] = [
  {
    name: "Brand Identity Design",
    duty: "Logos, Visual Systems & Brand Guidelines",
    image: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
    progress: 95,
  },
  {
    name: "UI/UX Design",
    duty: "Interfaces, User Flows & Prototyping",
    image: { light: "/assets/images/section/tech-3.svg", width: 29, height: 28 },
    progress: 90,
  },
  {
    name: "Figma & Design Tools",
    duty: "Design Systems, Components & Handoff",
    image: {
      light: "/assets/images/section/tech-2.svg",
      dark: "/assets/images/section/tech-2_dark.svg",
      width: 18,
      height: 28,
    },
    progress: 95,
  },
  {
    name: "Web Design",
    duty: "Responsive Websites & Landing Pages",
    image: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
    progress: 85,
  },
  {
    name: "Digital & Marketing Design",
    duty: "Social Media, Ads & Growth Assets",
    image: { light: "/assets/images/section/tech-3.svg", width: 29, height: 28 },
    progress: 80,
  },
];
