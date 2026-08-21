import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { profile } from "@/content/profile";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const title = `${profile.shortName} — ${profile.role}`;

const description = `${profile.role} based in ${profile.location}, open to roles in tourism, hospitality, events, and administration. Airport credentialing experience with the Mactan-Cebu International Airport Authority and guest support at ASEAN Philippines 2026.`;

/**
 * icon.png, apple-icon.png, and opengraph-image.png sit beside this file and
 * are picked up automatically by Next's file conventions — they don't need to
 * be listed here. Regenerate them with scripts/build-brand-assets.mjs.
 */
export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: title,
    template: `%s — ${profile.shortName}`,
  },
  description,
  keywords: [...profile.keywords],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  applicationName: `${profile.shortName} — Portfolio`,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: profile.siteUrl,
    siteName: `${profile.shortName} — Portfolio`,
    title,
    description,
    locale: "en_PH",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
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
  category: "portfolio",
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-PH"
      // The inline script below stamps data-intro on this element before
      // React hydrates, which React would otherwise report as a mismatch.
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        {/* Decides before first paint whether the intro curtain plays, so a
            repeat visitor never sees it flash on screen and then vanish. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=sessionStorage.getItem("intro-seen")==="true";var r=matchMedia("(prefers-reduced-motion: reduce)").matches;if(s||r){document.documentElement.setAttribute("data-intro","done")}else{sessionStorage.setItem("intro-seen","true")}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
