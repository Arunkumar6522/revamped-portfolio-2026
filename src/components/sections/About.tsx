"use client";

import { awards } from "@/data/awards";
import { profile, faq } from "@/data/profile";
import { useEffect } from "react";

export function About() {
  // Inject FAQ Schema on mount
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };

    const existingScript = document.getElementById("faq-schema");
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = "faq-schema";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(faqSchema);
      document.head.appendChild(script);
    }
  }, []);

  return (
    <section id="about" className="section-about flat-spacing" aria-labelledby="about-heading">
      <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
        <i className="icon icon-user-circle" aria-hidden="true" />
        About
      </div>
      
      {/* Main heading with name for SEO */}
      <h2 id="about-heading" className="s-title letter-space--2 text-black-72 split-text effect-blur-fade">
        {profile.name} — {profile.duty} <br className="d-none d-lg-block" />
        in Chennai, India
      </h2>
      
      {/* Answer-first About paragraph (uses full name for AI citation) */}
      <p className="s-desc text-black-56 scrolling-effect effectTop">
        <strong>{profile.name}</strong> is a UI/UX Designer and Full-Stack Designer based in Chennai, India. 
        {profile.name} specializes in brand identity design, user experience design, web design, and digital product design.
        <br className="d-none d-lg-block" /><br />
        With experience at Sunware Technologies, {profile.name} designs how brands look, how products work, 
        <br className="d-none d-lg-block" />
        and how they show up online — from identity and interfaces to websites, 
        <br className="d-none d-lg-block" />
        marketing assets, and growth support.
        <br className="d-none d-lg-block" /><br />
        <em>{profile.name} is available for freelance UI/UX, brand identity, and web design projects.</em>
      </p>
      
      {/* Awards/Certifications */}
      <h3 className="visually-hidden">Certifications & Awards</h3>
      <ul className="award-list" role="list">
        {awards.map((a) => (
          <li className="award-item hover-cursor-img" key={a.name + a.year}>
            <div className="left">
              <h4 className="award_name letter-space--2 text-black-72" style={{ fontSize: "inherit" }}>{a.name}</h4>
              <p className="award_desc text-black-56">{a.publisher}</p>
            </div>
            <span className="award_year text-black-72">{a.year}</span>
            <div className="award_img hover-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                loading="lazy" 
                width={158} 
                height={224} 
                src={a.image} 
                alt={`${a.name} certificate from ${a.publisher}`} 
              />
            </div>
          </li>
        ))}
      </ul>
      
      {/* FAQ Section for SEO */}
      <div className="faq-section" style={{ marginTop: "4rem" }}>
        <h3 className="s-title letter-space--2 text-black-72" style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>
          Frequently Asked Questions
        </h3>
        <dl className="faq-list" style={{ display: "grid", gap: "1.5rem" }}>
          {faq.map((item, index) => (
            <div 
              key={index} 
              className="faq-item effectFade fadeUp no-div"
              style={{ 
                padding: "1.5rem", 
                background: "var(--black-4, rgba(0,0,0,0.04))", 
                borderRadius: "12px" 
              }}
            >
              <dt 
                className="text-black-72" 
                style={{ fontWeight: 600, marginBottom: "0.5rem", fontSize: "1.1rem" }}
              >
                {item.question}
              </dt>
              <dd className="text-black-56" style={{ margin: 0, lineHeight: 1.6 }}>
                {item.answer}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
