import type { Metadata, Viewport } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/siteConfig";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Analytics } from "@/components/Analytics";
import { JsonLd } from "@/components/JsonLd";
import { buildLocalBusinessSchema, buildWebSiteSchema } from "@/lib/schema";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Seattle Deck Builder | Custom Decks | Seattle Premium Decks",
    template: "%s | Seattle Premium Decks",
  },
  description:
    "Licensed Seattle deck builder (WA #SEATTPD749L2). Custom Western Red Cedar, Trex & TimberTech decks, stairs & railings. Call (206) 350-2525.",
  category: "Home Improvement",
  alternates: {
    canonical: "/",
    types: {
      "text/plain": `${siteConfig.siteUrl}/llms.txt`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.siteUrl,
    siteName: siteConfig.businessName,
    title: "Seattle Deck Builder | Custom & Composite Decks | Seattle Premium Decks",
    description:
      "5.0-star licensed Seattle deck builder (#SEATTPD749L2). Custom cedar, Trex & TimberTech decks, replacements, stairs, and railings. Call (206) 350-2525.",
    images: [
      {
        url: "/images/projects/hero-seattle-deck.jpg",
        width: 1344,
        height: 756,
        alt: "Custom Seattle composite and cedar deck built by Seattle Premium Decks",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Seattle Deck Builder | Seattle Premium Decks",
    description:
      "5.0-star licensed Seattle deck builder (#SEATTPD749L2). Call or text (206) 350-2525 for a free on-site estimate.",
    images: ["/images/projects/hero-seattle-deck.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "EVmKBinYUXa8lLH41hnmiNTaUaFf5gIdOnYp8_yf4vk",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MH5DZVVH"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-slate-950 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <MobileCtaBar />
        <Analytics />
      </body>
    </html>
  );
}
