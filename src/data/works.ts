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
    title: "Edge Platform",
    description:
      "Designed DataOps workflows for pipeline monitoring, debugging, and analytics with dashboards, AI-assisted authoring, and seamless OT-to-cloud connector flows (OPC-UA, Modbus, MQTT, REST).",
    year: "2024 - Present",
    role: "Associate UI/UX Designer",
    tags: ["DataOps UX", "AI Authoring", "RBAC Permissions", "Figma Prototyping"],
    image: "/assets/images/section/work-1.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Company Connect",
    description:
      "Researched pain points across HR onboarding, approvals, and document workflows. Designed role-driven permission interfaces and reusable Figma component patterns to streamline enterprise HRMS operations.",
    year: "2024",
    role: "Associate UI/UX Designer",
    tags: ["Enterprise HRMS", "User Research", "Wireframing", "Component Systems"],
    image: "/assets/images/section/work-2.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
];

