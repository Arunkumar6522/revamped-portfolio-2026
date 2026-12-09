"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function ContactPage() {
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
                <h1>Contact artarun - Hire Arun Kumar K</h1>
                <p>Get in touch for UI/UX Design projects or job opportunities</p>
                <p>Email: arunkumark1664@gmail.com</p>
                <p>Redirecting to contact form...</p>
            </div>
        </div>
    );
}
