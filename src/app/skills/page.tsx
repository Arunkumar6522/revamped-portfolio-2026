"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SkillsPage() {
    const router = useRouter();
    
    useEffect(() => {
        router.replace("/#skills");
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
                <h1>artarun Skills & Tools</h1>
                <p>Figma | Adobe XD | Photoshop | Illustrator</p>
                <p>UI/UX Design | Product Design | Brand Identity</p>
                <p>Redirecting to skills section...</p>
            </div>
        </div>
    );
}
