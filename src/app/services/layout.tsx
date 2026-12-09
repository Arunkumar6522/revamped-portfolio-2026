import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "UI/UX Design Services | artarun - Arun Kumar K Designer for Hire",
    description: "Hire artarun (Arun Kumar K) for professional UI/UX Design, Product Design, Brand Identity, Web Design, and Mobile App Design services. Freelance designer in Chennai, India available for projects worldwide.",
    keywords: [
        "UI/UX design services",
        "hire UI designer",
        "hire UX designer",
        "product design services",
        "brand identity design",
        "web design services Chennai",
        "freelance UI/UX designer India",
        "artarun services",
        "mobile app design",
        "design systems",
    ],
    alternates: {
        canonical: "/services",
    },
    openGraph: {
        title: "UI/UX Design Services | artarun - Hire a Professional Designer",
        description: "Hire artarun for professional UI/UX Design, Product Design, Brand Identity, and Web Design services. Available for projects worldwide.",
        url: "https://artarun.in/services",
    },
};

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
