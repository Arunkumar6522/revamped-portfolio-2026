import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Hire artarun | Arun Kumar K - UI/UX Designer Available for Work",
    description: "Hire Arun Kumar K (artarun) for your next project. UI/UX Designer & Product Designer with 3+ years experience. Available for full-time, freelance, and contract work. Based in Chennai, remote-ready.",
    keywords: [
        "hire artarun",
        "hire UI/UX designer",
        "hire product designer",
        "Arun Kumar K for hire",
        "freelance UI designer India",
        "hire web designer Chennai",
        "UI/UX designer available",
        "designer for hire remote",
    ],
    alternates: {
        canonical: "/hire",
    },
    openGraph: {
        title: "Hire artarun | UI/UX Designer Available for Work",
        description: "Hire Arun Kumar K (artarun) for your next project. 3+ years UI/UX experience. Available for full-time, freelance, and contract work.",
        url: "https://artarun.in/hire",
    },
};

export default function HireLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
