"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ResumePage() {
    const router = useRouter();
    
    useEffect(() => {
        // Redirect to home - resume is downloadable from modal
        router.replace("/?download=resume");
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
                <h1>artarun Resume - Arun Kumar K CV</h1>
                <p>Download UI/UX Designer Resume</p>
                <p>3+ years experience in UI/UX Design & Product Design</p>
                <p>MCA Graduate | Chennai, India</p>
                <p>Redirecting to download...</p>
            </div>
        </div>
    );
}
