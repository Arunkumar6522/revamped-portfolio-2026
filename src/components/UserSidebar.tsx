"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageSwitch } from "./ImageSwitch";
import { profile } from "@/data/profile";
import { ResumeDownloadModal } from "./ResumeDownloadModal";

type UserSidebarProps = {
    variant?: "v1" | "v2" | "v3";
};

export function UserSidebar({ variant = "v1" }: UserSidebarProps) {
    const [showResumeModal, setShowResumeModal] = useState(false);
    const showMetaLeft = variant !== "v2";
    const dotIsInline = variant === "v2";
    
    const textShadow = "0 2px 4px rgba(0,0,0,0.8), 0 4px 8px rgba(0,0,0,0.6), 0 0 20px rgba(0,0,0,0.9)";
    
    return (
        <>
            <div className="sidebar-user">
                <div className="wrap">
                    <div className="user-image">
                        <div className="image" style={{ position: "relative" }}>
                            <img
                                src="/assets/images/avatar/herosection.png"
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
                  
                        {showMetaLeft && (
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
                    <div className="user-info" style={{ zIndex: 3 }}>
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
