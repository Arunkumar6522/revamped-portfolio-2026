import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { TabTitleEffect } from "@/components/TabTitleEffect";
import BootstrapClient from "@/hooks/BootstrapClient";
import SmoothScroll from "@/hooks/SmoothScroll";
import "./globals.scss";

// SEO Configuration for Arun Kumar K - UI/UX Designer
const siteConfig = {
    name: "Arun Kumar K",
    brand: "artarun",
    role: "UI/UX Designer",
    experience: "3+ years",
    tagline: "UI/UX Designer & Product Designer with 3+ Years Experience",
    description: "artarun (Arun Kumar K) is a UI/UX Designer & Product Designer with 3+ years experience in Chennai, India. Specializing in brand identity, user experience design, web design, and digital product design. Open to new opportunities.",
    url: "https://artarun.in",
    email: "arunkumark1664@gmail.com",
    location: "Chennai, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/arun-kumar-2661b01ba/",
};

export const metadata: Metadata = {
    // Primary Meta Tags
    title: {
        default: "artarun | Arun Kumar K - UI/UX Designer & Product Designer | Chennai",
        template: "%s | artarun - UI/UX Designer",
    },
    description: siteConfig.description,
    
    // Keywords for search - targeting recruiters & clients
    keywords: [
        // Brand keywords
        "artarun",
        "artarun designer",
        "artarun UI/UX",
        "artarun portfolio",
        
        // Name variations
        "Arun Kumar K",
        "Arun Kumar K designer",
        "Arun Kumar K UI/UX Designer",
        "Arun Kumar K portfolio",
        
        // Role + Experience (what recruiters search)
        "UI/UX Designer 3 years experience",
        "Product Designer 3 years experience",
        "UI Designer with experience",
        "UX Designer with experience",
        
        // Role + Location (local searches)
        "UI/UX Designer Chennai",
        "Product Designer Chennai",
        "UX Designer Chennai",
        "UI Designer Chennai",
        "Web Designer Chennai",
        "Figma Designer Chennai",
        
        // Hiring intent keywords
        "hire UI/UX Designer",
        "hire Product Designer",
        "hire UI Designer Chennai",
        "freelance UI/UX Designer India",
        "UI/UX Designer for hire",
        "Product Designer available",
        
        // Skills-based searches
        "Figma expert",
        "Brand Identity Designer",
        "Web Designer India",
        "Mobile App Designer",
        "Design Systems expert",
        
        // Industry terms
        "UI/UX portfolio",
        "Product Design portfolio",
        "design portfolio India",
    ],
    
    // Author & Publisher
    authors: [{ name: "Arun Kumar K", url: siteConfig.url }],
    creator: "Arun Kumar K",
    publisher: "artarun",
    
    // Canonical & Base URL
    metadataBase: new URL(siteConfig.url),
    alternates: {
        canonical: "/",
    },
    
    // Icons
    icons: {
        icon: "/favicon.ico",
        apple: "/apple-touch-icon.png",
    },
    
    // Web Manifest
    manifest: "/site.webmanifest",
    
    // Open Graph (Facebook, LinkedIn)
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: siteConfig.url,
        siteName: "artarun - UI/UX Designer Portfolio",
        title: "artarun | Arun Kumar K - UI/UX Designer & Product Designer",
        description: siteConfig.description,
        images: [
            {
                url: "/assets/images/og-image.png",
                width: 1200,
                height: 630,
                alt: "artarun - Arun Kumar K | UI/UX Designer & Product Designer in Chennai",
            },
        ],
    },
    
    // Twitter Card
    twitter: {
        card: "summary_large_image",
        title: "artarun | Arun Kumar K - UI/UX Designer & Product Designer",
        description: siteConfig.description,
        creator: "@artarun",
        images: ["/assets/images/og-image.png"],
    },
    
    // Robots
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    
    // Verification (add your codes after registering)
    verification: {
        google: "your-google-verification-code",
        // yandex: "your-yandex-code",
        // bing: "your-bing-code",
    },
    
    // Other
    category: "Design Portfolio",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#14151A" },
    ],
};

// JSON-LD Structured Data
const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://artarun.in/#person",
    name: "Arun Kumar K",
    alternateName: ["artarun", "artarun designer", "artarun UI/UX"],
    jobTitle: "UI/UX Designer & Product Designer",
    description: "artarun (Arun Kumar K) is a UI/UX Designer & Product Designer with 3+ years of experience in Chennai, India. Specializing in brand identity, user experience design, web design, and digital product design. Open to new opportunities.",
    url: "https://artarun.in",
    email: "mailto:arunkumark1664@gmail.com",
    telephone: "+91-72999-81628",
    image: "https://artarun.in/assets/images/avatar/arun-kumar.png",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Chennai",
        addressRegion: "Tamil Nadu",
        addressCountry: "India",
    },
    sameAs: [
        "https://www.linkedin.com/in/arun-kumar-2661b01ba/",
    ],
    knowsAbout: [
        "UI/UX Design",
        "Product Design",
        "User Experience Design",
        "User Interface Design",
        "Brand Identity Design",
        "Web Design",
        "Mobile App Design",
        "Figma",
        "Adobe Creative Suite",
        "Design Systems",
        "Prototyping",
        "Website Development",
    ],
    hasOccupation: {
        "@type": "Occupation",
        name: "UI/UX Designer",
        occupationalCategory: "27-1024.00",
        experienceRequirements: "3+ years",
        skills: "UI Design, UX Design, Product Design, Figma, Adobe XD, Brand Identity",
    },
    worksFor: {
        "@type": "Organization",
        name: "Sunware Technologies",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressCountry: "India",
        },
    },
    seeks: {
        "@type": "Demand",
        description: "Open to UI/UX Designer, Product Designer, and Web Designer opportunities",
    },
};

const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://artarun.in/#website",
    name: "artarun - Arun Kumar K Portfolio",
    url: "https://artarun.in",
    description: "Portfolio of Arun Kumar K, UI/UX Designer in Chennai, India",
    author: { "@id": "https://artarun.in/#person" },
    publisher: { "@id": "https://artarun.in/#person" },
};

const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://artarun.in/#profilepage",
    name: "Arun Kumar K - UI/UX Designer Portfolio",
    url: "https://artarun.in",
    mainEntity: { "@id": "https://artarun.in/#person" },
    dateCreated: "2024-01-01",
    dateModified: "2025-01-15",
};

// Service Schema for GEO
const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://artarun.in/#service",
    name: "UI/UX Design Services",
    provider: { "@id": "https://artarun.in/#person" },
    serviceType: "Design Services",
    areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "Country", name: "India" },
        { "@type": "Place", name: "Worldwide" },
    ],
    hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Design Services",
        itemListElement: [
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "UI/UX Design",
                    description: "User interface and user experience design for web and mobile applications",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Brand Identity Design",
                    description: "Complete brand identity including logo, colors, typography, and brand guidelines",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Web Design",
                    description: "Modern, responsive website design with focus on user experience",
                },
            },
            {
                "@type": "Offer",
                itemOffered: {
                    "@type": "Service",
                    name: "Product Design",
                    description: "End-to-end digital product design from concept to launch",
                },
            },
        ],
    },
};

// FAQ Schema for rich snippets - Job seeking & Client focused
const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://artarun.in/#faq",
    mainEntity: [
        {
            "@type": "Question",
            name: "Who is artarun?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "artarun is Arun Kumar K, a UI/UX Designer & Product Designer with 3+ years of experience based in Chennai, India. He specializes in creating user-centered digital experiences, brand identities, and web designs for businesses and startups.",
            },
        },
        {
            "@type": "Question",
            name: "How many years of experience does artarun have?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "artarun (Arun Kumar K) has 3+ years of professional experience in UI/UX Design, Product Design, and Brand Identity Design. He has worked on projects ranging from mobile apps to enterprise web applications.",
            },
        },
        {
            "@type": "Question",
            name: "Is artarun available for hire?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! artarun is open to new opportunities including full-time positions, freelance projects, and contract work. He is actively seeking UI/UX Designer, Product Designer, or Web Designer roles. Contact him at arunkumark1664@gmail.com.",
            },
        },
        {
            "@type": "Question",
            name: "What services does artarun offer?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "artarun offers UI/UX Design, Product Design, Brand Identity Design, Web Design, Mobile App Design, Design Systems, and Prototyping services. He works with startups, agencies, and enterprises.",
            },
        },
        {
            "@type": "Question",
            name: "What tools does artarun use?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "artarun is proficient in Figma, Adobe XD, Adobe Photoshop, Adobe Illustrator, Framer, and other modern design tools. He also has experience with design handoff tools and developer collaboration.",
            },
        },
        {
            "@type": "Question",
            name: "Can artarun work remotely?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, artarun is experienced in remote work and can collaborate with teams worldwide. He is based in Chennai, India (IST timezone) and is flexible with working hours for international clients.",
            },
        },
        {
            "@type": "Question",
            name: "How to contact artarun for job opportunities?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "You can reach artarun at arunkumark1664@gmail.com or connect on LinkedIn at linkedin.com/in/arun-kumar-2661b01ba. For project inquiries, use the contact form at artarun.in.",
            },
        },
        {
            "@type": "Question",
            name: "What industries has artarun worked in?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "artarun has experience designing for various industries including SaaS, E-commerce, Fintech, Healthcare, Education, and B2B enterprise applications. His versatile skill set allows him to adapt to different domain requirements.",
            },
        },
    ],
};

// Breadcrumb Schema - Updated with dedicated pages
const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://artarun.in/",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "About",
            item: "https://artarun.in/about",
        },
        {
            "@type": "ListItem",
            position: 3,
            name: "Portfolio",
            item: "https://artarun.in/portfolio",
        },
        {
            "@type": "ListItem",
            position: 4,
            name: "Services",
            item: "https://artarun.in/services",
        },
        {
            "@type": "ListItem",
            position: 5,
            name: "Contact",
            item: "https://artarun.in/contact",
        },
        {
            "@type": "ListItem",
            position: 6,
            name: "Resume",
            item: "https://artarun.in/resume",
        },
    ],
};

// SiteNavigationElement Schema - Helps Google understand site structure for sitelinks
const navigationSchema = {
    "@context": "https://schema.org",
    "@type": "SiteNavigationElement",
    "@id": "https://artarun.in/#navigation",
    name: "Main Navigation",
    hasPart: [
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/",
            name: "Home",
            url: "https://artarun.in/",
            description: "artarun portfolio homepage - UI/UX Designer",
        },
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/about",
            name: "About",
            url: "https://artarun.in/about",
            description: "About Arun Kumar K - Background, experience, and qualifications",
        },
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/portfolio",
            name: "Portfolio",
            url: "https://artarun.in/portfolio",
            description: "UI/UX Design portfolio and case studies",
        },
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/services",
            name: "Services",
            url: "https://artarun.in/services",
            description: "UI/UX Design, Product Design, and Brand Identity services",
        },
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/contact",
            name: "Contact",
            url: "https://artarun.in/contact",
            description: "Contact artarun for projects or job opportunities",
        },
        {
            "@type": "WebPage",
            "@id": "https://artarun.in/resume",
            name: "Resume",
            url: "https://artarun.in/resume",
            description: "Download Arun Kumar K's CV/Resume",
        },
    ],
};

// ItemList Schema - For potential search carousel
const pageListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://artarun.in/#pagelist",
    name: "artarun Portfolio Pages",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            url: "https://artarun.in/about",
            name: "About artarun",
        },
        {
            "@type": "ListItem",
            position: 2,
            url: "https://artarun.in/portfolio",
            name: "Portfolio",
        },
        {
            "@type": "ListItem",
            position: 3,
            url: "https://artarun.in/services",
            name: "Services",
        },
        {
            "@type": "ListItem",
            position: 4,
            url: "https://artarun.in/contact",
            name: "Contact",
        },
        {
            "@type": "ListItem",
            position: 5,
            url: "https://artarun.in/resume",
            name: "Resume",
        },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en-IN" suppressHydrationWarning>
            <head>
                {/* Google Tag Manager */}
                <script
                    async
                    src="https://www.googletagmanager.com/gtm.js?id=GTM-N9KGP642"
                />
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            window.dataLayer = window.dataLayer || [];
                            function gtag(){dataLayer.push(arguments);}
                            gtag('js', new Date());
                        `,
                    }}
                />
                
                {/* Preconnect to important origins */}
                <link rel="preconnect" href="https://fonts.googleapis.com" />
                <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
                
                {/* llms.txt for AI agents discoverability */}
                <link rel="describedby" href="/llms.txt" />
                
                {/* JSON-LD Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify([
                            personSchema,
                            websiteSchema,
                            profilePageSchema,
                            serviceSchema,
                            faqSchema,
                            breadcrumbSchema,
                            navigationSchema,
                            pageListSchema,
                        ]),
                    }}
                />
            </head>
            <body suppressHydrationWarning>
                <TabTitleEffect />
                <BootstrapClient />
                <SmoothScroll>
                    <ThemeProvider>{children}</ThemeProvider>
                </SmoothScroll>
            </body>
        </html>
    );
}
