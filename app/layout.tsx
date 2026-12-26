import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { VideoCache } from "@/components/VideoCache";
import { links } from "@/lib/content";
import { siteDescription, siteName, siteTitle, siteUrl } from "@/lib/site";

// Inter Tight is variable (100–900): the hero name and logo animate its weight.
// Both fonts are served from app/fonts (Latin subset), so the site needs no font service.
const tight = localFont({ src: "./fonts/InterTight.woff2", variable: "--font-tight", weight: "100 900", display: "swap" });
const inter = localFont({ src: "./fonts/Inter.woff2", variable: "--font-inter", weight: "400 500", display: "swap" });

// The social preview image, icons, sitemap, robots.txt and manifest come from files in
// app/ (opengraph-image.png, apple-icon.png, favicon.ico, sitemap.ts, robots.ts, manifest.ts).
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteTitle, template: `%s · ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  authors: [{ name: siteName, url: links.github }],
  creator: siteName,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName, title: siteTitle, description: siteDescription, locale: "en_US" },
  twitter: { card: "summary_large_image", title: siteTitle, description: siteDescription },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tight.variable} ${inter.variable}`}>
      <body>
        <SmoothScroll />
        <VideoCache />
        {children}
      </body>
    </html>
  );
}
