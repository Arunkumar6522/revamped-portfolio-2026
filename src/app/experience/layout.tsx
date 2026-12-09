import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Work Experience | artarun - Arun Kumar K Career History",
    description: "Explore Arun Kumar K's (artarun) professional work experience. 3+ years as UI/UX Designer at Sunware Technologies, Chennai. MCA graduate with expertise in product design and brand identity.",
    keywords: [
        "artarun experience",
        "Arun Kumar K work history",
        "UI/UX designer experience",
        "Sunware Technologies designer",
        "3 years UI/UX experience",
        "product designer career",
    ],
    alternates: {
        canonical: "/experience",
    },
    openGraph: {
        title: "Work Experience | artarun - Arun Kumar K Career History",
        description: "Explore Arun Kumar K's professional work experience. 3+ years as UI/UX Designer.",
        url: "https://artarun.in/experience",
    },
};

export default function ExperienceLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
