import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import CookieNotice from "@/components/CookieNotice";
import { AdSenseMeta } from "@/components/ads/AdSense";
import { AdSenseScript } from "@/components/ads/AdSenseScript";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { RouteTracker } from "@/components/analytics/RouteTracker";
import { SITE_NAME, SITE_URL } from "@/lib/tools";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Free NBA & Fantasy Basketball Tools`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Free 2026-27 NBA salary cap, luxury tax, trade simulator, fantasy calculators and CBA rules guides. No signup required — calculations run locally in your browser.",
  authors: [{ name: "xushoulin", url: "https://github.com/xushoulin" }],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    images: [{ url: "/logo-512.png", width: 512, height: 512, alt: `${SITE_NAME} basketball logo` }],
  },
  twitter: {
    card: "summary",
    images: ["/logo-512.png"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: { url: "/apple-touch-icon.png", type: "image/png", sizes: "180x180" },
  },
  // Search-engine ownership proofs. Emitted as <meta name="...-site-verification">
  // in the head of every page, which is what the consoles check.
  // Google issues one token per account+property, so keep every token that is
  // still in use. Old tokens are left in place: removing them can silently
  // un-verify a property that was proven with them.
  verification: {
    google: [
      "H3OtcTypZvJU3mKaMhIGoh0tQb9tTtjt8rZGDOTo0LA",
      "NJdBBhKDI2T5qlaOpVOV3muaDTAuMsLbPUaELl8wRvo",
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="application/rss+xml" title="NBA Tools news" href="/feed.xml" />
        <GoogleAnalytics />
        <AdSenseMeta />
      </head>
      <body className="min-h-screen">
        <RouteTracker />
        <AdSenseScript />
        <SiteHeader />
        {children}
        <SiteFooter />
        <CookieNotice />
      </body>
    </html>
  );
}
