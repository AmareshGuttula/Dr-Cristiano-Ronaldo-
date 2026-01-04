import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
    title: "Dr Cristiano Ronaldo - World-Class Medical Care",
    description: "Experience world-class medical care with Dr Cristiano Ronaldo. 15+ years of experience, 10,000+ patients treated, internationally certified with advanced medical technology.",
    keywords: ["doctor", "medical care", "health", "consultation", "specialist", "premium healthcare"],
    authors: [{ name: "Dr Cristiano Ronaldo" }],
    openGraph: {
        title: "Dr Cristiano Ronaldo - World-Class Medical Care",
        description: "Experience world-class medical care with Dr Cristiano Ronaldo. Trusted by thousands.",
        type: "website",
        locale: "en_US",
        siteName: "Dr Cristiano Ronaldo",
    },
    twitter: {
        card: "summary_large_image",
        title: "Dr Cristiano Ronaldo - World-Class Medical Care",
        description: "Experience world-class medical care with Dr Cristiano Ronaldo.",
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <head>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Physician",
                            "name": "Dr Cristiano Ronaldo",
                            "description": "World-class medical care provider",
                            "image": "/image/hero-doctor.jpg",
                            "telephone": "+1-555-0123",
                            "address": {
                                "@type": "PostalAddress",
                                "addressLocality": "Medical District",
                                "addressCountry": "US"
                            },
                            "aggregateRating": {
                                "@type": "AggregateRating",
                                "ratingValue": "5",
                                "reviewCount": "10000"
                            }
                        }),
                    }}
                />
            </head>
            <body className="min-h-screen bg-gradient-to-br from-medical-50 via-white to-medical-100">
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
