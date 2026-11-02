"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      company: formData.get("company") as string,
      budget: formData.get("budget") as string,
      message: formData.get("message") as string,
      timestamp: new Date().toISOString(),
    };

    try {
      // Replace YOUR_SCRIPT_URL with your Google Apps Script Web App URL
      const SCRIPT_URL = process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL || "";
      
      if (!SCRIPT_URL) {
        // Demo mode - just show success
        setSubmitted(true);
        setLoading(false);
        return;
      }

      const response = await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      setSubmitted(true);
    } catch (err) {
      setError("Failed to send message. Please try again or email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="section-contact flat-spacing">
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-send" />
        Contact
      </div>
      <h4 className="s-title letter-space--2 split-text effect-blur-fade">
        If you have a general or project <br className="d-none d-lg-block" />
        enquiry, please drop me an email <br className="d-none d-lg-block" />
        or fill the form - available now
      </h4>
      <form className="form-contact" id="contactform" onSubmit={handleSubmit} noValidate>
        {submitted && (
          <div className="flat-alert msg-success" style={{ marginBottom: 16, padding: "12px 16px", background: "#10b981", color: "#fff", borderRadius: 8 }}>
            ✓ Thank you! Your message has been received. I'll get back to you soon.
          </div>
        )}
        {error && (
          <div className="flat-alert msg-error" style={{ marginBottom: 16, padding: "12px 16px", background: "#ef4444", color: "#fff", borderRadius: 8 }}>
            {error}
          </div>
        )}
        <div className="form-content effectFade fadeUp no-div">
          <fieldset className="field-ip">
            <input type="text" name="name" id="name" placeholder="Your Name *" required />
          </fieldset>
          <fieldset className="field-ip">
            <input type="email" name="email" id="email" placeholder="Email Address *" required suppressHydrationWarning />
          </fieldset>
          <fieldset className="field-ip">
            <input type="tel" name="phone" id="phone" placeholder="Phone Number" />
          </fieldset>
          <fieldset className="field-ip">
            <input type="text" name="company" id="company" placeholder="Company / Organization" />
          </fieldset>
          <fieldset className="field-ip">
            <select name="budget" id="budget" style={{ width: "100%", padding: "12px 16px", border: "1px solid var(--black-8)", borderRadius: 8, background: "var(--white)", color: "var(--black-72)" }}>
              <option value="">Select Budget Range</option>
              <option value="< ₹25,000">Less than ₹25,000</option>
              <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
              <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
              <option value="> ₹1,00,000">More than ₹1,00,000</option>
            </select>
          </fieldset>
          <fieldset className="field-ip" style={{ gridColumn: "1 / -1" }}>
            <textarea 
              name="message" 
              id="message" 
              placeholder="Project Description *" 
              required
              rows={4}
              style={{ width: "100%", padding: "12px 16px", border: "1px solid var(--black-8)", borderRadius: 8, resize: "vertical" }}
            />
          </fieldset>
        </div>
        <div className="form-action effectFade fadeUp no-div">
          <div className="send-wrap">
            <button type="submit" className="tf-btn animate-btn animate-dark" disabled={loading || submitted}>
              <span className="text-body-3">
                {loading ? "Sending..." : submitted ? "Message Sent ✓" : "Send Message"}
              </span>
            </button>
          </div>
          <a href={`mailto:${profile.email}`} className="text-body-1 link letter-space--2 text-black-72">
            {profile.email}
          </a>
        </div>
      </form>
    </div>
  );
}
