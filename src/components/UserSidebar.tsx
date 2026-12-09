"use client";

import { useState, useEffect } from "react";
import { ImageSwitch } from "./ImageSwitch";
import { profile } from "@/data/profile";
import { ResumeDownloadModal } from "./ResumeDownloadModal";

type UserSidebarProps = {
    variant?: "v1" | "v2" | "v3";
};

const coreSkills = [
    { name: "Figma", icon: "🎨" },
    { name: "React", icon: "⚛️" },
    { name: "Design Systems", icon: "📐" },
    { name: "UI/UX", icon: "✨" },
    { name: "Branding", icon: "🎯" },
];

export function UserSidebar({ variant = "v1" }: UserSidebarProps) {
    const [showResumeModal, setShowResumeModal] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);
    const showMetaLeft = variant !== "v2";
    const dotIsInline = variant === "v2";
    
    const textShadow = "0 2px 4px rgba(0,0,0,0.8), 0 4px 8px rgba(0,0,0,0.6), 0 0 20px rgba(0,0,0,0.9)";

    useEffect(() => {
        const handleScroll = () => {
            const serviceSection = document.getElementById("service");
            
            if (serviceSection) {
                const rect = serviceSection.getBoundingClientRect();
                const windowHeight = window.innerHeight;
                
                // Flip when services section comes into view
                const inView = rect.top < windowHeight * 0.6 && rect.bottom > 0;
                setIsFlipped(inView);
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);
    
    return (
        <>
            <style jsx global>{`
                .sidebar-user .wrap {
                    perspective: 2000px;
                }
                .sidebar-user .user-image {
                    transform-style: preserve-3d;
                    transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .sidebar-user .user-image.flipped {
                    transform: rotateY(180deg);
                }
                .sidebar-user .user-image .image,
                .sidebar-user .user-image .back-card {
                    backface-visibility: hidden;
                    -webkit-backface-visibility: hidden;
                }
                .sidebar-user .user-image .back-card {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    transform: rotateY(180deg);
                    border-radius: 18px;
                    overflow: hidden;
                }
            `}</style>
            
            <div className="sidebar-user">
                <div className="wrap">
                    <div className={`user-image${isFlipped ? " flipped" : ""}`}>
                        {/* Front - Original Image */}
                        <div className="image" style={{ position: "relative" }}>
                            <img
                                src="/assets/images/avatar/Clean-Hairline Portrait with Purple Accents.png"
                                alt={`${profile.name} - ${profile.duty}`}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    objectPosition: "center 15%",
                                    imageRendering: "auto",
                                }}
                            />
                            {/* Dark gradient overlay for text visibility */}
                            <div 
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: "80%",
                                    background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.85) 30%, rgba(0,0,0,0.5) 60%, transparent 100%)",
                                    pointerEvents: "none",
                                    zIndex: 2,
                                }}
                            />
                        </div>

                        {/* Back - About Me Card */}
                        <div className="back-card" style={{
                            background: "linear-gradient(180deg, #1a1a2e 0%, #4a1a6b 100%)",
                        }}>
                            {/* Background Image */}
                            <div style={{
                                position: "absolute",
                                top: 0,
                                left: 0,
                                right: 0,
                                height: "42%",
                            }}>
                                <img
                                    src="/assets/images/avatar/Clean-Hairline Portrait with Purple Accents.png"
                                    alt="About Me"
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        objectPosition: "center 15%",
                                    }}
                                />
                                <div style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: "100%",
                                    background: "linear-gradient(to top, rgba(74, 26, 107, 1) 0%, rgba(74, 26, 107, 0.6) 50%, transparent 100%)",
                                }} />
                            </div>

                            {/* Content */}
                            <div style={{
                                position: "absolute",
                                top: "38%",
                                left: 0,
                                right: 0,
                                bottom: 0,
                                padding: "20px 24px",
                                color: "#ffffff",
                                display: "flex",
                                flexDirection: "column",
                            }}>
                                <h3 style={{ 
                                    fontSize: "1.6rem", 
                                    fontWeight: 700, 
                                    marginBottom: "8px",
                                    letterSpacing: "-0.02em",
                                }}>
                                    About Me
                                </h3>
                                <p style={{ 
                                    fontSize: "0.82rem", 
                                    lineHeight: 1.5, 
                                    opacity: 0.92,
                                    marginBottom: "16px",
                                }}>
                                    UI/UX & Product Designer passionate about crafting simple, usable and impactful digital experiences.
                                </p>

                                {/* Stats */}
                                <div style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    marginBottom: "16px",
                                    padding: "12px 0",
                                    borderTop: "1px solid rgba(255,255,255,0.2)",
                                    borderBottom: "1px solid rgba(255,255,255,0.2)",
                                }}>
                                    <div style={{ textAlign: "center", flex: 1 }}>
                                        <div style={{ fontSize: "1.1rem", marginBottom: "2px" }}>💼</div>
                                        <div style={{ fontSize: "0.75rem", fontWeight: 600 }}>2+ Years</div>
                                        <div style={{ fontSize: "0.65rem", opacity: 0.75 }}>Experience</div>
                                    </div>
                                    <div style={{ textAlign: "center", flex: 1, borderLeft: "1px solid rgba(255,255,255,0.2)", borderRight: "1px solid rgba(255,255,255,0.2)" }}>
                                        <div style={{ fontSize: "1.1rem", marginBottom: "2px" }}>🎓</div>
                                        <div style={{ fontSize: "0.75rem", fontWeight: 600 }}>MCA</div>
                                        <div style={{ fontSize: "0.65rem", opacity: 0.75 }}>(2023)</div>
                                    </div>
                                    <div style={{ textAlign: "center", flex: 1 }}>
                                        <div style={{ fontSize: "1.1rem", marginBottom: "2px" }}>📍</div>
                                        <div style={{ fontSize: "0.75rem", fontWeight: 600 }}>Chennai</div>
                                        <div style={{ fontSize: "0.65rem", opacity: 0.75 }}>India</div>
                                    </div>
                                </div>

                                {/* Core Skills */}
                                <div style={{ flex: 1 }}>
                                    <h4 style={{ 
                                        fontSize: "0.85rem", 
                                        fontWeight: 600, 
                                        marginBottom: "10px" 
                                    }}>
                                        Core Skills
                                    </h4>
                                    <div style={{
                                        display: "flex",
                                        flexWrap: "wrap",
                                        gap: "6px",
                                    }}>
                                        {coreSkills.map((skill) => (
                                            <span
                                                key={skill.name}
                                                style={{
                                                    display: "inline-flex",
                                                    alignItems: "center",
                                                    gap: "4px",
                                                    padding: "5px 10px",
                                                    background: "rgba(255,255,255,0.15)",
                                                    borderRadius: "16px",
                                                    fontSize: "0.7rem",
                                                    fontWeight: 500,
                                                }}
                                            >
                                                <span>{skill.icon}</span>
                                                <span>{skill.name}</span>
                                            </span>
                                        ))}
                                        <span
                                            style={{
                                                display: "inline-flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                width: "28px",
                                                height: "28px",
                                                background: "rgba(255,255,255,0.15)",
                                                borderRadius: "50%",
                                                fontSize: "0.85rem",
                                            }}
                                        >
                                            +
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                  
                        {showMetaLeft && !isFlipped && (
                            <div className="meta-left d-none d-sm-block">
                                <div className="bg-item-svg">
                                    <ImageSwitch
                                        light="/assets/images/item/vector-user.svg"
                                        dark="/assets/images/item/vector-user_dark.svg"
                                        width={32}
                                        height={227}
                                    />
                                </div>
                                <p className="avaiable-dot vertical text-body-3 text-black-72 fw-medium">
                                    <span className="text-vertical">
                                        Available for Work
                                    </span>
                                    <span className="dot" />
                                </p>
                            </div>
                        )}
                    </div>
                    <div className="user-logo d-none d-lg-block">
                        <img 
                            src="/assets/images/avatar/Curly-Haired Man Purple Badge.png"
                            alt="artarun logo"
                            width={60}
                            height={60}
                            style={{ borderRadius: "50%" }}
                        />
                    </div>
                    <ul className="tf-social-icon-2 user-social d-grid">
                        {profile.socials.map((s) => (
                            <li key={s.label}>
                                <a 
                                    href={s.href} 
                                    aria-label={s.label} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    style={{ color: "#0A66C2" }}
                                >
                                    <i className={`icon ${s.icon}`} />
                                </a>
                            </li>
                        ))}
                    </ul>
                    <div className="user-info" style={{ zIndex: 3, opacity: isFlipped ? 0 : 1, transition: "opacity 0.4s" }}>
                        <p
                            className={
                                dotIsInline
                                    ? "avaiable-dot text-body-3 fw-medium"
                                    : "avaiable-dot text-body-3 fw-medium d-sm-none"
                            }
                            style={{ color: "#ffffff", textShadow }}
                        >
                            <span className="dot" />
                            <span>Available for Work</span>
                        </p>
                        <h5 
                            className="greeting letter-space--2 animationtext clip" 
                            style={{ color: "#ffffff", textShadow }}
                        >
                            Hi, I'm {profile.shortName}{" "}
                            <span className="cd-words-wrapper">
                                {profile.rotatingNames.map((name, i) => (
                                    <span
                                        key={name}
                                        className={`item-text ${i === 0 ? "is-visible" : "is-hidden"}`}
                                    >
                                        {name}
                                    </span>
                                ))}
                            </span>
                        </h5>
                        <p 
                            className="introduce letter-space--05 text-body-3" 
                            style={{ color: "#ffffff", textShadow }}
                        >
                            {profile.introBio}
                        </p>
                        <div className="br-line" style={{ backgroundColor: "rgba(255,255,255,0.2)" }} />
                        <div className="action-group">
                            <a href="#contact" className="tf-btn-action">
                                <span className="ic-wrap">
                                    <i className="icon icon-arrow-right-top" />
                                </span>
                                <span className="text text-body-3 letter-space--05 fw-medium">
                                    Let's talk
                                </span>
                                <span className="ic-wrap">
                                    <i className="icon icon-arrow-right-top" />
                                </span>
                            </a>
                            <button 
                                onClick={() => setShowResumeModal(true)}
                                className="action-down" 
                                style={{ 
                                    color: "#ffffff", 
                                    textShadow,
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: 0,
                                    font: "inherit",
                                }}
                            >
                                <i className="icon icon-download" />
                                <span className="text-body-3">Download CV</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <ResumeDownloadModal 
                isOpen={showResumeModal} 
                onClose={() => setShowResumeModal(false)} 
            />
        </>
    );
}
