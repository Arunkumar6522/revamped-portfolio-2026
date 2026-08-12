export type Testimonial = {
  text: string;
  authorName: string;
  authorRole: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "Working with Arun was seamless. The DataOps workflow and AI UI modules came out clean, intuitive, and easy for enterprise teams to adopt.",
    authorName: "Product Lead",
    authorRole: "Edge Platform Team",
    image: "/assets/images/section/tes-1.jpg",
  },
  {
    text: "Arun redesigned our enterprise HRMS interfaces with exceptional clarity. His Figma prototypes and Auto Layout systems made engineering handoff smooth.",
    authorName: "Engineering Manager",
    authorRole: "Company Connect",
    image: "/assets/images/section/tes-2.jpg",
  },
  {
    text: "Arun's attention to detail in accessible design, user flows, and role-based permissions gave our product a strong competitive edge.",
    authorName: "Design Lead",
    authorRole: "Sunware Technologies",
    image: "/assets/images/section/tes-3.jpg",
  },
];

