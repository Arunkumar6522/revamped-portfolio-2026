export type Brand = {
  name: string;
  light: string;
  dark: string;
  width: number;
};

// Tools and platforms used for design work
export const brands: Brand[] = [
  { name: "Figma", light: "/assets/images/brand/brand-1.svg", dark: "/assets/images/brand/brand-1_dark.svg", width: 132 },
  { name: "Adobe Creative Cloud", light: "/assets/images/brand/brand-2.svg", dark: "/assets/images/brand/brand-2_dark.svg", width: 122 },
  { name: "Framer", light: "/assets/images/brand/brand-3.svg", dark: "/assets/images/brand/brand-3_dark.svg", width: 125 },
  { name: "Webflow", light: "/assets/images/brand/brand-4.svg", dark: "/assets/images/brand/brand-4_dark.svg", width: 112 },
];
