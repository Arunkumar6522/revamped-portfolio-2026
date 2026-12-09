"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HirePage() {
    const router = useRouter();
    
    useEffect(() => {
        router.replace("/#contact");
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
                <h1>Hire artarun - UI/UX Designer</h1>
                <p>Available for Full-time, Freelance & Contract Work</p>
                <p>3+ Years Experience | Remote-Ready</p>
                <p>Email: arunkumark1664@gmail.com</p>
                <p>Redirecting to contact form...</p>
            </div>
        </div>
    );
}
