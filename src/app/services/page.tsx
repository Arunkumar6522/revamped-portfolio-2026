"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ServicesPage() {
    const router = useRouter();
    
    useEffect(() => {
        router.replace("/#service");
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
                <h1>UI/UX Design Services by artarun</h1>
                <p>Professional UI/UX Design, Product Design, Brand Identity & Web Design Services</p>
                <p>Redirecting to services section...</p>
            </div>
        </div>
    );
}
