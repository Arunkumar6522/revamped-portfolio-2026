import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "About artarun | Arun Kumar K - UI/UX Designer Background & Experience",
    description: "Learn about Arun Kumar K (artarun), a UI/UX Designer with 3+ years experience in Chennai, India. MCA graduate specializing in user experience design, product design, and brand identity. Open to new opportunities.",
    keywords: [
        "about artarun",
        "Arun Kumar K background",
        "artarun experience",
        "UI/UX Designer Chennai",
        "artarun qualifications",
        "MCA designer",
    ],
    alternates: {
        canonical: "/about",
    },
    openGraph: {
        title: "About artarun | Arun Kumar K - UI/UX Designer",
        description: "Learn about Arun Kumar K (artarun), a UI/UX Designer with 3+ years experience in Chennai. MCA graduate specializing in user experience design and product design.",
        url: "https://artarun.in/about",
    },
};

export default function AboutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
