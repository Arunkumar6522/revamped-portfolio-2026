import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact artarun | Hire Arun Kumar K - UI/UX Designer",
    description: "Contact Arun Kumar K (artarun) for UI/UX design projects, job opportunities, or collaborations. Based in Chennai, India. Available for remote work worldwide. Email: arunkumark1664@gmail.com",
    keywords: [
        "contact artarun",
        "hire artarun",
        "contact Arun Kumar K",
        "hire UI/UX designer",
        "hire product designer Chennai",
        "UI designer contact",
        "freelance designer contact",
        "artarun email",
    ],
    alternates: {
        canonical: "/contact",
    },
    openGraph: {
        title: "Contact artarun | Hire Arun Kumar K - UI/UX Designer",
        description: "Contact Arun Kumar K (artarun) for UI/UX design projects, job opportunities, or collaborations. Available for remote work worldwide.",
        url: "https://artarun.in/contact",
    },
};

export default function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return children;
}
