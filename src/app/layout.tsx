import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import BootstrapClient from "@/hooks/BootstrapClient";
import SmoothScroll from "@/hooks/SmoothScroll";
import "./globals.scss";

// SEO Configuration for Arun Kumar K - UI/UX Designer
const siteConfig = {
    name: "Arun Kumar K",
    brand: "artarun",
    role: "UI/UX Designer",
    tagline: "UI/UX Designer & Full-Stack Designer",
    description: "Arun Kumar K is a UI/UX Designer in Chennai, India specializing in brand identity, user experience design, web design, and digital product design. Available for freelance projects.",
    url: "https://artarun.in",
    email: "arunkumark1664@gmail.com",
    location: "Chennai, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/arun-kumar-2661b01ba/",
};

export const metadata: Metadata = {
    // Primary Meta Tags
    title: {
        default: "Arun Kumar K | UI/UX Designer in Chennai | artarun",
        template: "%s | Arun Kumar K - UI/UX Designer",
    },
    description: siteConfig.description,
    
    // Keywords for search
    keywords: [
        // Primary identity
        "Arun Kumar K",
        "artarun",
        "Arun Kumar K UI/UX Designer",
        "Arun Kumar K designer",
        
        // Role + Location
        "UI/UX Designer in Chennai",
        "UX Designer Chennai",
        "UI Designer Chennai",
        "freelance UI/UX designer Chennai",
        "brand designer Chennai",
        
        // Skills
        "UI/UX Designer",
        "User Experience Designer",
        "User Interface Designer",
        "Brand Identity Designer",
        "Full-Stack Designer",
        "Product Designer",
        "Web Designer",
        "Figma Designer",
        
        // Industry terms
        "design portfolio",
        "UI/UX portfolio",
        "brand design services",
        "freelance designer India",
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
        icon: [
            { url: "/assets/images/logo/favicon.svg", type: "image/svg+xml" },
        ],
        apple: "/assets/images/logo/favicon.svg",
    },
    
    // Web Manifest
    manifest: "/site.webmanifest",
    
    // Open Graph (Facebook, LinkedIn)
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: siteConfig.url,
        siteName: "artarun - Arun Kumar K Portfolio",
        title: "Arun Kumar K | UI/UX Designer in Chennai",
        description: siteConfig.description,
        images: [
            {
                url: "/assets/images/og-image.png",
                width: 1200,
                height: 630,
                alt: "Arun Kumar K - UI/UX Designer in Chennai, India",
            },
        ],
    },
    
    // Twitter Card
    twitter: {
        card: "summary_large_image",
        title: "Arun Kumar K | UI/UX Designer in Chennai",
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
    alternateName: "artarun",
    jobTitle: "UI/UX Designer",
    description: "Arun Kumar K is a UI/UX Designer in Chennai specializing in brand identity, user experience design, and digital product design.",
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
        "User Experience Design",
        "User Interface Design",
        "Brand Identity Design",
        "Web Design",
        "Product Design",
        "Figma",
        "Adobe Creative Suite",
        "Design Systems",
        "Prototyping",
    ],
    worksFor: {
        "@type": "Organization",
        name: "Sunware Technologies",
        address: {
            "@type": "PostalAddress",
            addressLocality: "Chennai",
            addressCountry: "India",
        },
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
    dateModified: "2024-11-02",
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
                
                {/* JSON-LD Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify([personSchema, websiteSchema, profilePageSchema]),
                    }}
                />
            </head>
            <body suppressHydrationWarning>
                <BootstrapClient />
                <SmoothScroll>
                    <ThemeProvider>{children}</ThemeProvider>
                </SmoothScroll>
            </body>
        </html>
    );
}
