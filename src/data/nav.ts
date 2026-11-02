export type NavItem = {
  href: string;
  label: string;
  icon: string;
  separator?: "before" | "after";
};

export const navItems: NavItem[] = [
  { href: "#home", label: "Home", icon: "icon-home", separator: "after" },
  { href: "#about", label: "About", icon: "icon-user-circle" },
  { href: "#experience", label: "Experience", icon: "icon-high-light" },
  { href: "#education", label: "Education", icon: "icon-edu" },
  { href: "#work", label: "Work", icon: "icon-service" },
  { href: "#service", label: "Services", icon: "icon-tech-stack" },
  { href: "#testimonial", label: "Testimonials", icon: "icon-tes", separator: "after" },
  { href: "#contact", label: "Contact", icon: "icon-send" },
];
