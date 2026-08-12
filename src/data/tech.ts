export type TechItem = {
  name: string;
  duty: string;
  image: { light: string; dark?: string; width: number; height: number };
  progress: number;
};

export const techStack: TechItem[] = [
  {
    name: "Figma & FigJam",
    duty: "Design Systems, Auto Layout, Plugins & Prototyping",
    image: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
    progress: 95,
  },
  {
    name: "Adobe Illustrator & Photoshop",
    duty: "Visual & Graphic Design",
    image: { light: "/assets/images/section/tech-3.svg", width: 29, height: 28 },
    progress: 85,
  },
  {
    name: "Framer",
    duty: "Interactive Motion & Web Prototyping",
    image: {
      light: "/assets/images/section/tech-2.svg",
      dark: "/assets/images/section/tech-2_dark.svg",
      width: 18,
      height: 28,
    },
    progress: 75,
  },
  {
    name: "Hotjar, Google Analytics & Mixpanel",
    duty: "Usability Research & Product Analytics",
    image: { light: "/assets/images/section/tech-1.svg", width: 19, height: 28 },
    progress: 80,
  },
  {
    name: "Miro, Notion, Slack & Confluence",
    duty: "User Workflows & Team Collaboration",
    image: { light: "/assets/images/section/tech-3.svg", width: 29, height: 28 },
    progress: 90,
  },
];

