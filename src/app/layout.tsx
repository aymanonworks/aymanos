import type { Metadata, Viewport } from "next";
import { Silkscreen, VT323 } from "next/font/google";
import { profile } from "@/content/content";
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

export const metadata: Metadata = {
  title: `AymanOS · ${profile.fullName}`,
  description: `${profile.fullName}, ${profile.role}. ${profile.tagline}`,
};

// viewport-fit=cover lets the taskbar sit above the iPhone home indicator (see --safe-bottom).
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#1f5e52",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${silkscreen.variable} ${vt323.variable}`}>
      <body>{children}</body>
    </html>
  );
}
