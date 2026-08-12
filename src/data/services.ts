export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: string[];
  expanded: boolean,
};

export const services: Service[] = [
  {
    id: "service-1",
    title: "UI/UX & Product Design",
    description:
      "Crafting intuitive, accessible, and high-converting web and mobile interfaces. I design user-centered product flows and interactive Figma prototypes that simplify complex enterprise systems.",
    tags: ["Figma Prototyping", "User Flows", "Responsive Design", "Accessibility"],
    images: ["/assets/images/section/service-1.jpg", "/assets/images/section/service-2.jpg"],
    expanded: true,
  },
  {
    id: "service-2",
    title: "Design Systems & Auto Layout",
    description:
      "Building scalable design systems with developer-friendly Auto Layouts, reusable UI components, and design token guidelines to accelerate product handoff and eliminate rework.",
    tags: ["Design Systems", "Auto Layout", "Component Libraries", "Dev Handoff"],
    images: ["/assets/images/section/service-3.jpg", "/assets/images/section/service-4.jpg"],
    expanded: false,
  },
  {
    id: "service-3",
    title: "UX Research & Workflows",
    description:
      "Conducting usability research, benchmarking domain workflows, and designing role-driven (RBAC) permission interfaces tailored to user needs and business objectives.",
    tags: ["User Research", "Domain Benchmarking", "RBAC Workflows", "Analytics"],
    images: ["/assets/images/section/service-5.jpg", "/assets/images/section/service-6.jpg"],
    expanded: false,
  },
];

