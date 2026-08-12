export type Award = {
  name: string;
  publisher: string;
  year: number;
  image: string;
};

export const awards: Award[] = [
  { name: "Figma Essential for UI and UX", publisher: "Udemy", year: 2025, image: "/assets/images/section/award-1.jpg" },
  { name: "Principles of UX/UI Design", publisher: "Coursera", year: 2023, image: "/assets/images/section/award-2.jpg" },
  { name: "Diploma in Multimedia & Animations", publisher: "TCSS", year: 2012, image: "/assets/images/section/award-3.jpg" },
];

