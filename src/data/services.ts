export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: string[];
  expanded: boolean;
};

export const services: Service[] = [
  {
    id: "service-1",
    title: "Brand Identity Design",
    description:
      "Creating cohesive brand identities that communicate clearly and stand out. From logos and visual systems to brand guidelines that ensure consistency across all touchpoints.",
    tags: ["Logo Design", "Visual Identity", "Brand Guidelines", "Typography"],
    images: ["/assets/images/section/service-1.svg", "/assets/images/section/service-2.svg"],
    expanded: true,
  },
  {
    id: "service-2",
    title: "UI/UX & Product Design",
    description:
      "Designing intuitive interfaces and user experiences that make products work beautifully. From wireframes and prototypes to polished UI designs ready for development.",
    tags: ["User Research", "Wireframing", "UI Design", "Prototyping"],
    images: ["/assets/images/section/service-3.svg", "/assets/images/section/service-4.svg"],
    expanded: false,
  },
  {
    id: "service-3",
    title: "Web & Digital Design",
    description:
      "Building websites and digital assets that help brands show up online. Marketing pages, landing pages, social media assets, and everything in between.",
    tags: ["Web Design", "Landing Pages", "Marketing Assets", "Social Media"],
    images: ["/assets/images/section/service-5.svg", "/assets/images/section/service-6.svg"],
    expanded: false,
  },
];
