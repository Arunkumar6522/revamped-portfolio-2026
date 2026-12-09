import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Skills & Tools | artarun - Figma, Adobe XD, UI/UX Design Expertise",
    description: "artarun's (Arun Kumar K) design skills and tools. Expert in Figma, Adobe Creative Suite, UI/UX Design, Product Design, Brand Identity, Design Systems, and Prototyping.",
    keywords: [
        "artarun skills",
        "Figma expert",
        "Adobe XD designer",
        "UI/UX design skills",
        "product design tools",
        "design systems expert",
        "prototyping skills",
        "Arun Kumar K tools",
    ],
    alternates: {
        canonical: "/skills",
    },
    openGraph: {
        title: "Skills & Tools | artarun - Design Expertise",
        description: "artarun's design skills: Figma, Adobe Creative Suite, UI/UX Design, Product Design, Brand Identity, Design Systems.",
        url: "https://artarun.in/skills",
    },
};

export default function SkillsLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
