import type { Metadata } from "next";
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

const description = `${profile.role} based in ${profile.location}, open to roles in tourism, hospitality, events, and administration. Airport credentialing experience with the Mactan-Cebu International Airport Authority and guest support at ASEAN Philippines 2026.`;

export const metadata: Metadata = {
  title: {
    default: `${profile.shortName} — ${profile.role}`,
    template: `%s — ${profile.shortName}`,
  },
  description,
  openGraph: {
    title: `${profile.shortName} — ${profile.role}`,
    description,
    type: "profile",
    locale: "en_PH",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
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
