import type { Metadata } from "next";
import React from "react";
import { Inter } from "next/font/google";
import "../globals.css";
import SiteShell from "./SiteShell";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Virtual Tax Preparation Services`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "BLK Tax Services offers expert virtual tax preparation, tax planning and business tax services, so filing is simple, fast and stress-free.",
  applicationName: SITE_NAME,
  icons: { icon: { url: "/blklogo.svg", type: "image/svg+xml" } },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
  },
};

// Server component: the page HTML is rendered on the server so search
// engines (and visitors on slow connections) get the full content, not an
// empty <body>. Interactive pieces live in client components below.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white antialiased dark:bg-black`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
