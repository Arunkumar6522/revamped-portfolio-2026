export type Award = {
  name: string;
  publisher: string;
  year: number;
  image: string;
};

export const awards: Award[] = [
  { name: "UI/UX Design Certification", publisher: "Google", year: 2024, image: "/assets/images/section/award-1.svg" },
  { name: "Visual Design Specialization", publisher: "CalArts", year: 2023, image: "/assets/images/section/award-2.svg" },
  { name: "Interaction Design Foundation", publisher: "IDF", year: 2023, image: "/assets/images/section/award-3.svg" },
];
