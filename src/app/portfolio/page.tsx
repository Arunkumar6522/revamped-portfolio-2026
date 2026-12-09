"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function PortfolioPage() {
    const router = useRouter();
    
    useEffect(() => {
        router.replace("/#work");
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
                <h1>artarun Portfolio - UI/UX Design Work</h1>
                <p>Selected projects showcasing UI/UX Design, Brand Identity, and Web Design</p>
                <p>Redirecting to portfolio...</p>
            </div>
        </div>
    );
}
