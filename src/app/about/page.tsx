"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Metadata } from "next";

// This page exists for SEO - it redirects to home but has its own metadata
export default function AboutPage() {
    const router = useRouter();
    
    useEffect(() => {
        // Redirect to home with about section
        router.replace("/#about");
    }, [router]);
    
    return (
        <div style={{ 
            minHeight: "100vh", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            background: "#14151A",
            color: "#fff",
        }}>
            <div style={{ textAlign: "center" }}>
                <h1>About Arun Kumar K (artarun)</h1>
                <p>UI/UX Designer & Product Designer with 3+ years experience</p>
                <p>Redirecting to portfolio...</p>
            </div>
        </div>
    );
}
