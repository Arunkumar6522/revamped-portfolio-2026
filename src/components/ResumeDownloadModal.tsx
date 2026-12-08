"use client";

import { useState, useEffect, useRef } from "react";

type ResumeDownloadModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

type CompanySuggestion = {
    name: string;
};

export function ResumeDownloadModal({ isOpen, onClose }: ResumeDownloadModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [suggestions, setSuggestions] = useState<CompanySuggestion[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const suggestionsRef = useRef<HTMLDivElement>(null);

    // Indian companies list for suggestions
    const indianCompanies = [
        "Tata Consultancy Services",
        "Infosys",
        "Wipro",
        "HCL Technologies",
        "Tech Mahindra",
        "Reliance Industries",
        "HDFC Bank",
        "ICICI Bank",
        "Bharti Airtel",
        "Larsen & Toubro",
        "State Bank of India",
        "Bajaj Finance",
        "Asian Paints",
        "Maruti Suzuki",
        "Sun Pharmaceutical",
        "Titan Company",
        "Nestle India",
        "Hindustan Unilever",
        "ITC Limited",
        "Kotak Mahindra Bank",
        "Axis Bank",
        "Mahindra & Mahindra",
        "UltraTech Cement",
        "Adani Enterprises",
        "JSW Steel",
        "Tata Steel",
        "Tata Motors",
        "Power Grid Corporation",
        "NTPC Limited",
        "Oil and Natural Gas Corporation",
        "Indian Oil Corporation",
        "Bharat Petroleum",
        "Coal India",
        "Grasim Industries",
        "Cipla",
        "Dr. Reddy's Laboratories",
        "Divi's Laboratories",
        "Eicher Motors",
        "Hero MotoCorp",
        "Bajaj Auto",
        "Zomato",
        "Paytm",
        "Swiggy",
        "Flipkart",
        "Ola",
        "BYJU'S",
        "PhonePe",
        "Razorpay",
        "Zerodha",
        "Freshworks",
        "Zoho",
        "Myntra",
        "Nykaa",
        "PolicyBazaar",
        "CRED",
        "Meesho",
        "Dunzo",
        "Urban Company",
        "Lenskart",
        "Cars24",
        "Groww",
        "Unacademy",
        "ShareChat",
        "Dream11",
        "Sunware Technologies",
        "Accenture India",
        "Cognizant",
        "Capgemini India",
        "IBM India",
        "Microsoft India",
        "Google India",
        "Amazon India",
        "Meta India",
        "Adobe India",
        "Salesforce India",
        "Oracle India",
        "SAP India",
        "Deloitte India",
        "EY India",
        "PwC India",
        "KPMG India",
    ];

    // Filter companies based on input
    useEffect(() => {
        if (company.length >= 2) {
            const filtered = indianCompanies
                .filter((c) => c.toLowerCase().includes(company.toLowerCase()))
                .slice(0, 8)
                .map((name) => ({ name }));
            setSuggestions(filtered);
            setShowSuggestions(filtered.length > 0);
        } else {
            setSuggestions([]);
            setShowSuggestions(false);
        }
    }, [company]);

    // Close suggestions on click outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
                setShowSuggestions(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim()) return;

        setLoading(true);

        const data = {
            name: name.trim(),
            email: email.trim(),
            company: company.trim() || "Not specified",
            timestamp: new Date().toISOString(),
            source: "Resume Download",
        };

        try {
            // Send to Google Sheets via Apps Script
            const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";
            
            if (SCRIPT_URL) {
                await fetch(SCRIPT_URL, {
                    method: "POST",
                    mode: "no-cors",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(data),
                });
            }

            setSubmitted(true);
            
            // Trigger download after short delay
            setTimeout(() => {
                const link = document.createElement("a");
                link.href = "/assets/Arun-Kumar-Resume.pdf";
                link.download = "Arun-Kumar-K-Product-Designer-Resume.pdf";
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
                
                // Close modal after download
                setTimeout(() => {
                    onClose();
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setCompany("");
                }, 1500);
            }, 500);

        } catch (error) {
            console.error("Error:", error);
            // Still allow download even if tracking fails
            const link = document.createElement("a");
            link.href = "/assets/Arun-Kumar-Resume.pdf";
            link.download = "Arun-Kumar-K-Product-Designer-Resume.pdf";
            link.click();
        } finally {
            setLoading(false);
        }
    };

    const selectCompany = (companyName: string) => {
        setCompany(companyName);
        setShowSuggestions(false);
    };

    if (!isOpen) return null;

    return (
        <div
            className="resume-modal-overlay"
            style={{
                position: "fixed",
                inset: 0,
                background: "rgba(0, 0, 0, 0.6)",
                backdropFilter: "blur(4px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 9999,
                padding: "1rem",
            }}
            onClick={onClose}
        >
            <div
                className="resume-modal"
                style={{
                    background: "#fff",
                    borderRadius: "16px",
                    padding: "2rem",
                    maxWidth: "420px",
                    width: "100%",
                    boxShadow: "0 24px 48px rgba(0,0,0,0.2)",
                    position: "relative",
                }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        background: "none",
                        border: "none",
                        fontSize: "1.5rem",
                        cursor: "pointer",
                        color: "#666",
                        lineHeight: 1,
                    }}
                    aria-label="Close"
                >
                    ×
                </button>

                {!submitted ? (
                    <>
                        <h3
                            style={{
                                margin: "0 0 0.5rem 0",
                                fontSize: "1.5rem",
                                fontWeight: 600,
                                color: "#1a1a1a",
                            }}
                        >
                            Download Resume 📄
                        </h3>
                        <p
                            style={{
                                margin: "0 0 1.5rem 0",
                                color: "#666",
                                fontSize: "0.95rem",
                                lineHeight: 1.5,
                            }}
                        >
                            I'd love to know who's interested in my work! Please share your details to download.
                        </p>

                        <form onSubmit={handleSubmit}>
                            <div style={{ marginBottom: "1rem" }}>
                                <label
                                    htmlFor="dl-name"
                                    style={{
                                        display: "block",
                                        marginBottom: "0.5rem",
                                        fontWeight: 500,
                                        color: "#333",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    Your Name *
                                </label>
                                <input
                                    type="text"
                                    id="dl-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    required
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem 1rem",
                                        border: "1px solid #ddd",
                                        borderRadius: "8px",
                                        fontSize: "1rem",
                                        outline: "none",
                                        transition: "border-color 0.2s",
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = "#000")}
                                    onBlur={(e) => (e.target.style.borderColor = "#ddd")}
                                />
                            </div>

                            <div style={{ marginBottom: "1rem" }}>
                                <label
                                    htmlFor="dl-email"
                                    style={{
                                        display: "block",
                                        marginBottom: "0.5rem",
                                        fontWeight: 500,
                                        color: "#333",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    id="dl-email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="your@email.com"
                                    required
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem 1rem",
                                        border: "1px solid #ddd",
                                        borderRadius: "8px",
                                        fontSize: "1rem",
                                        outline: "none",
                                        transition: "border-color 0.2s",
                                    }}
                                    onFocus={(e) => (e.target.style.borderColor = "#000")}
                                    onBlur={(e) => (e.target.style.borderColor = "#ddd")}
                                />
                            </div>

                            <div style={{ marginBottom: "1.5rem", position: "relative" }} ref={suggestionsRef}>
                                <label
                                    htmlFor="dl-company"
                                    style={{
                                        display: "block",
                                        marginBottom: "0.5rem",
                                        fontWeight: 500,
                                        color: "#333",
                                        fontSize: "0.9rem",
                                    }}
                                >
                                    Company / Organization
                                </label>
                                <input
                                    type="text"
                                    id="dl-company"
                                    value={company}
                                    onChange={(e) => setCompany(e.target.value)}
                                    placeholder="Start typing company name..."
                                    autoComplete="off"
                                    style={{
                                        width: "100%",
                                        padding: "0.75rem 1rem",
                                        border: "1px solid #ddd",
                                        borderRadius: "8px",
                                        fontSize: "1rem",
                                        outline: "none",
                                        transition: "border-color 0.2s",
                                    }}
                                    onFocus={(e) => {
                                        e.target.style.borderColor = "#000";
                                        if (suggestions.length > 0) setShowSuggestions(true);
                                    }}
                                    onBlur={(e) => (e.target.style.borderColor = "#ddd")}
                                />
                                
                                {/* Company suggestions dropdown */}
                                {showSuggestions && suggestions.length > 0 && (
                                    <div
                                        style={{
                                            position: "absolute",
                                            top: "100%",
                                            left: 0,
                                            right: 0,
                                            background: "#fff",
                                            border: "1px solid #ddd",
                                            borderRadius: "8px",
                                            marginTop: "4px",
                                            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                                            maxHeight: "200px",
                                            overflowY: "auto",
                                            zIndex: 10,
                                        }}
                                    >
                                        {suggestions.map((s, i) => (
                                            <div
                                                key={i}
                                                onClick={() => selectCompany(s.name)}
                                                style={{
                                                    padding: "0.75rem 1rem",
                                                    cursor: "pointer",
                                                    borderBottom: i < suggestions.length - 1 ? "1px solid #eee" : "none",
                                                    transition: "background 0.15s",
                                                }}
                                                onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
                                                onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}
                                            >
                                                {s.name}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={loading || !name.trim() || !email.trim()}
                                style={{
                                    width: "100%",
                                    padding: "0.875rem 1.5rem",
                                    background: loading ? "#666" : "#000",
                                    color: "#fff",
                                    border: "none",
                                    borderRadius: "8px",
                                    fontSize: "1rem",
                                    fontWeight: 500,
                                    cursor: loading ? "not-allowed" : "pointer",
                                    transition: "background 0.2s, transform 0.1s",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "0.5rem",
                                }}
                            >
                                {loading ? (
                                    "Processing..."
                                ) : (
                                    <>
                                        <span>Download Resume</span>
                                        <span>↓</span>
                                    </>
                                )}
                            </button>
                        </form>

                        <p
                            style={{
                                margin: "1rem 0 0 0",
                                fontSize: "0.8rem",
                                color: "#999",
                                textAlign: "center",
                            }}
                        >
                            Your info is safe and won't be shared with anyone.
                        </p>
                    </>
                ) : (
                    <div style={{ textAlign: "center", padding: "1rem 0" }}>
                        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                        <h3 style={{ margin: "0 0 0.5rem 0", color: "#1a1a1a" }}>Thank you, {name.split(" ")[0]}!</h3>
                        <p style={{ color: "#666", margin: 0 }}>Your download is starting...</p>
                    </div>
                )}
            </div>
        </div>
    );
}
