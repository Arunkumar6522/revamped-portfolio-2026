export type Work = {
  title: string;
  description: string;
  year: string;
  role: string;
  tags: string[];
  image: string;
  logo: string;
};

export const works: Work[] = [
  {
    title: "Sunware Brand Identity",
    description:
      "Complete brand identity redesign for Sunware Technologies. Developed new visual language, logo system, brand guidelines, and marketing collateral that unified the company's digital presence.",
    year: "2024",
    role: "Brand Designer",
    tags: ["Brand Identity", "Logo Design", "Guidelines", "Visual System"],
    image: "/assets/images/section/work-1.svg",
    logo: "/assets/images/logo/sunware.png",
  },
  {
    title: "Healthcare Dashboard UI",
    description:
      "Designed a comprehensive healthcare management dashboard. Created intuitive interfaces for patient tracking, appointment scheduling, and medical records with accessibility-first approach.",
    year: "2024",
    role: "UI/UX Designer",
    tags: ["UI Design", "Dashboard", "Healthcare", "Accessibility"],
    image: "/assets/images/section/work-2.svg",
    logo: "/assets/images/logo/sunware.png",
  },
  {
    title: "E-commerce Mobile App",
    description:
      "End-to-end mobile app design for a retail client. From user research and wireframes to high-fidelity prototypes and design system documentation.",
    year: "2023",
    role: "Product Designer",
    tags: ["Mobile App", "E-commerce", "Prototyping", "Design System"],
    image: "/assets/images/section/work-3.svg",
    logo: "/assets/images/logo/sunware.png",
  },
];
