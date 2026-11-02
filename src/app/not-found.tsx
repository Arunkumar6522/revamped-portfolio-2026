import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page Not Found | Arun Kumar K - UI/UX Designer",
    description: "The page you're looking for doesn't exist. Return to Arun Kumar K's portfolio.",
    robots: {
        index: false,
        follow: false,
    },
};

export default function NotFound() {
    return (
        <div
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "2rem",
                textAlign: "center",
                background: "linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)",
            }}
        >
            <h1
                style={{
                    fontSize: "clamp(6rem, 20vw, 12rem)",
                    fontWeight: 700,
                    color: "#000",
                    opacity: 0.1,
                    lineHeight: 1,
                    marginBottom: "-2rem",
                }}
            >
                404
            </h1>
            <h2
                style={{
                    fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                    fontWeight: 600,
                    marginBottom: "1rem",
                    color: "#1a1a1a",
                }}
            >
                Page Not Found
            </h2>
            <p
                style={{
                    fontSize: "1.125rem",
                    color: "#666",
                    maxWidth: "500px",
                    marginBottom: "2rem",
                }}
            >
                The page you're looking for doesn't exist or has been moved.
                Let's get you back to the portfolio.
            </p>
            <Link
                href="/"
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "1rem 2rem",
                    background: "#000",
                    color: "#fff",
                    borderRadius: "50px",
                    textDecoration: "none",
                    fontWeight: 500,
                    transition: "transform 0.2s, box-shadow 0.2s",
                }}
            >
                ← Back to Home
            </Link>
            <p
                style={{
                    marginTop: "3rem",
                    fontSize: "0.875rem",
                    color: "#999",
                }}
            >
                Arun Kumar K | UI/UX Designer | artarun.in
            </p>
        </div>
    );
}
