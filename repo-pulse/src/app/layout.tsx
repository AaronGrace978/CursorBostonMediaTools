import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Mirrors cursorboston.com: class on <html> + localStorage key "theme" ("system" | "light" | "dark").
const themeInit = `!function(){try{var e=document.documentElement,t=localStorage.getItem("theme")||"system",m=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light",n="system"===t?m:t;e.classList.remove("light","dark");e.classList.add(n);e.style.colorScheme="dark"===n?"dark":"light"}catch(e){}}();`;

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Cursor Boston Media Tools · Repo Pulse",
  description:
    "Community-built GitHub dashboard for rogerSuperBuilderAlpha/cursor-boston — track pull requests, merges, commits, and roadmap-style issues for the Cursor Boston hub.",
  applicationName: "Cursor Boston Media Tools",
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Cursor Boston Media Tools · Repo Pulse",
    description:
      "Live PRs, merges, and roadmap-style issues for the Cursor Boston open-source hub. Built by the community, for the community.",
    siteName: "Cursor Boston Media Tools",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cursor Boston Media Tools · Repo Pulse",
    description: "Live GitHub pulse for the Cursor Boston community repository.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Script id="theme-cursor-boston" strategy="beforeInteractive">
          {themeInit}
        </Script>
        {children}
      </body>
    </html>
  );
}
