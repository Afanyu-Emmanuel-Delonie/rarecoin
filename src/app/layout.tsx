import type { Metadata } from "next";
import React from "react";
import { Syne, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Nav from "@/components/nav";
import Footer from "@/components/footer";
import BackToTop from "@/components/back-to-top";
import AnalyticsTracker from "@/components/analytics-tracker";
import { SITE_URL } from "@/lib/site-config";
import { CANONICAL_DESCRIPTION } from "@/lib/facts";
import { RARE_CONFIG } from "@/lib/token-config";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rarecoin (RARE): Fair-Launch Token on Proof, Solana",
    template: "%s | Rarecoin (RARE) on Proof",
  },
  description: CANONICAL_DESCRIPTION,
  keywords: ["Rarecoin", "RARE token", "Rarecoin Proof", "Rarecoin fair launch", "RARE Solana", "Proof bonding curve", "fair launch token", "community token", "SPL token"],
  alternates: {
    canonical: "/",
  },
  authors: [{ name: "Rarecoin" }],
  creator: "Rarecoin",
  icons: {
    icon: "/rare-3.png",
    shortcut: "/rare-3.png",
    apple: "/rare-3.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Rarecoin",
    title: "Rarecoin (RARE): Own the Rare. Shape the Future.",
    description:
      "A fixed-supply, community-first token on Solana, launched fairly through Proof. No presale, no team allocation, 100% public from the first trade.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rarecoin (RARE): Own the Rare. Shape the Future.",
    description:
      "A fixed-supply, community-first token on Solana, launched fairly through Proof. No presale, no team allocation, 100% public from the first trade.",
    creator: "@TherealRarecoin",
    site: "@TherealRarecoin",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Rarecoin",
  alternateName: "RARE",
  url: SITE_URL,
  logo: `${SITE_URL}/rarecoin.svg`,
  description: CANONICAL_DESCRIPTION,
  sameAs: [
    "https://x.com/TherealRarecoin",
    "https://t.me/Therealrarecoin",
    RARE_CONFIG.dexScreenerUrl,
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Rarecoin",
  url: SITE_URL,
  description: CANONICAL_DESCRIPTION,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#08090D] overflow-x-hidden" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <AnalyticsTracker />
        <Nav />
        <BackToTop />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
