import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Silkscreen, VT323 } from "next/font/google";
import { profile } from "@/content/content";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

// Only the bold weight is used (wordmark, boot screen, Start-menu band).
const silkscreen = Silkscreen({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-silkscreen",
  display: "swap",
});

// Terminal + shutdown screen only, so it is not preloaded on first paint.
const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
  display: "swap",
  preload: false,
});

const title = `${profile.fullName} · ${profile.role} | ${siteName}`;
const description = `${profile.fullName}, ${profile.role} from ${profile.location}. ${profile.tagline} ${profile.status}. A portfolio you can click around like a late-90s desktop.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: siteName,
  authors: [{ name: profile.fullName, url: siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName,
    title,
    description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

// viewport-fit=cover lets the taskbar sit above the iPhone home indicator (see --safe-bottom).
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#1f5e52",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${silkscreen.variable} ${vt323.variable}`}>
      <body>
        {children}
        {/* Vercel Web Analytics: one page view per visit (all apps live on "/"). */}
        <Analytics />
      </body>
    </html>
  );
}
