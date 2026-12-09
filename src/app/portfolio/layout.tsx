import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Portfolio | artarun - UI/UX Design Projects & Case Studies",
    description: "Explore artarun's (Arun Kumar K) portfolio of UI/UX design projects. View case studies in product design, brand identity, web design, and mobile app design. 3+ years of professional work.",
    keywords: [
        "artarun portfolio",
        "UI/UX design portfolio",
        "artarun work",
        "design case studies",
        "Arun Kumar K projects",
        "UI design examples",
        "UX design samples",
        "brand identity portfolio",
        "web design portfolio",
    ],
    alternates: {
        canonical: "/portfolio",
    },
    openGraph: {
        title: "Portfolio | artarun - UI/UX Design Projects & Case Studies",
        description: "Explore artarun's portfolio of UI/UX design projects. View case studies in product design, brand identity, and web design.",
        url: "https://artarun.in/portfolio",
    },
};

export default function PortfolioLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
