"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ExperiencePage() {
    const router = useRouter();
    
    useEffect(() => {
        router.replace("/#experience");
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
                <h1>Work Experience - artarun (Arun Kumar K)</h1>
                <p>3+ Years as UI/UX Designer & Product Designer</p>
                <p>Currently at Sunware Technologies, Chennai</p>
                <p>Redirecting to experience section...</p>
            </div>
        </div>
    );
}
