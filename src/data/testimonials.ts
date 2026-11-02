export type Testimonial = {
  text: string;
  authorName: string;
  authorRole: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "A talented designer who truly understands user needs. Their work on our product interfaces significantly improved user engagement and satisfaction.",
    authorName: "Team Lead",
    authorRole: "Sunware Technologies",
    image: "/assets/images/section/tes-1.svg",
  },
  {
    text: "Exceptional at bridging the gap between design and development. Their technical background makes collaboration seamless and delivery efficient.",
    authorName: "Project Manager",
    authorRole: "Sunware Technologies",
    image: "/assets/images/section/tes-2.svg",
  },
  {
    text: "From intern to Product Designer — their growth has been remarkable. A dedicated professional who consistently delivers quality work.",
    authorName: "Senior Developer",
    authorRole: "Sunware Technologies",
    image: "/assets/images/section/tes-3.svg",
  },
];
