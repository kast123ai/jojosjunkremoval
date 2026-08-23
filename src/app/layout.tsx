import type { Metadata, Viewport } from "next";
import { Bebas_Neue, Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import ChatWidget from "@/components/chat/ChatWidget";
import QuoteModalProvider from "@/components/quote/QuoteModalProvider";
import { BUSINESS, SERVICE_REGIONS } from "@/lib/data/business";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jojo's Junk Removal | Junk Removal in Halton Region, Brampton & Caledon",
    template: "%s | Jojo's Junk Removal",
  },
  description:
    "Professional junk removal starting at just $149 across Georgetown, Halton Hills, Milton, Oakville, Burlington, Brampton & Caledon. Same-day service available. Get a free quote in minutes.",
  keywords: [
    "junk removal Georgetown",
    "junk removal Halton Hills",
    "junk removal Milton",
    "junk removal Brampton",
    "junk removal Caledon",
    "furniture removal Georgetown",
    "appliance removal Georgetown",
    "garage cleanout Georgetown",
    "basement cleanout Georgetown",
    "same day junk removal Georgetown",
  ],
  openGraph: {
    title: "Jojo's Junk Removal | Junk Removal Done Right",
    description:
      "Professional junk removal starting at just $149 across Halton Region, Brampton & Caledon.",
    url: siteUrl,
    siteName: BUSINESS.name,
    locale: "en_CA",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jojo's Junk Removal | Junk Removal Done Right",
    description:
      "Professional junk removal starting at just $149 across Halton Region, Brampton & Caledon.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
};

function LocalBusinessSchema() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BUSINESS.name,
    telephone: BUSINESS.phoneE164,
    email: BUSINESS.email,
    slogan: BUSINESS.legalTagline,
    areaServed: SERVICE_REGIONS.flatMap((r) => r.cities).map((city) => ({
      "@type": "City",
      name: city,
    })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Georgetown",
      addressRegion: "ON",
      addressCountry: "CA",
    },
    priceRange: "$149-$599",
    url: siteUrl,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${bebasNeue.variable} antialiased`}
    >
      <body className="min-h-screen bg-paper text-ink">
        <LocalBusinessSchema />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to main content
        </a>
        <QuoteModalProvider>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <MobileBottomBar />
          <ChatWidget />
        </QuoteModalProvider>
      </body>
    </html>
  );
}
