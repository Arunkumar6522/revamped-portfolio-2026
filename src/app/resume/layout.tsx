import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Resume | artarun - Arun Kumar K UI/UX Designer CV Download",
    description: "Download Arun Kumar K's (artarun) resume/CV. UI/UX Designer & Product Designer with 3+ years experience. MCA graduate based in Chennai, India. Available for new opportunities.",
    keywords: [
        "artarun resume",
        "Arun Kumar K CV",
        "UI/UX designer resume",
        "product designer resume",
        "download artarun CV",
        "hire artarun",
        "designer resume Chennai",
    ],
    alternates: {
        canonical: "/resume",
    },
    openGraph: {
        title: "Resume | artarun - Arun Kumar K UI/UX Designer CV",
        description: "Download Arun Kumar K's (artarun) resume. UI/UX Designer with 3+ years experience, available for new opportunities.",
        url: "https://artarun.in/resume",
    },
};

export default function ResumeLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
