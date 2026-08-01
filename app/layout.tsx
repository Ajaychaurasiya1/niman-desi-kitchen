import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { BRAND } from "@/lib/constants";

const display = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const body = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://nimandesikitchen.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${BRAND.name} | ${BRAND.tagline}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Premium desi cloud kitchen delivering authentic Chicken & Mutton Curry cooked with Organic Cold Press Mustard Oil from Uttarakhand. Fresh, hygienic, homemade village-style taste.",
  keywords: [
    "Niman Desi Kitchen",
    "chicken curry delivery",
    "mutton curry",
    "desi cloud kitchen",
    "mustard oil curry",
    "organic mustard oil Uttarakhand",
    "home style Indian food",
    "non veg delivery",
  ],
  authors: [{ name: BRAND.name }],
  creator: BRAND.name,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: BRAND.name,
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description:
      "Authentic Desi Chicken & Mutton Curry cooked with Organic Cold Press Mustard Oil from Uttarakhand. Order on WhatsApp.",
    images: [
      {
        url: "/images/chicken-curry-hero.jpg",
        width: 1200,
        height: 630,
        alt: "Niman Desi Kitchen, Premium Curry",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | ${BRAND.tagline}`,
    description:
      "Authentic Desi Chicken & Mutton Curry with Organic Cold Press Mustard Oil from Uttarakhand.",
    images: ["/images/chicken-curry-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#080605",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <JsonLd />
      </head>
      <body
        className={`${display.variable} ${body.variable} site-bg antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
