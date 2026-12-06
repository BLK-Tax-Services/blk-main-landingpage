"use client";

import React from "react";
import { ThemeProvider } from "next-themes";
import Footer from "@/components/Footer";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import Header from "@/components/Header";
import Lines from "@/components/Lines";
import ScrollToTop from "@/components/ScrollToTop";
import ToasterContext from "../context/ToastContext";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="bg-white dark:bg-[#151A21]">
        <Lines />
        <Header />
        <ToasterContext />
        {children}
        <Footer />
        <CookieConsentBanner />
        <ScrollToTop />
      </div>
    </ThemeProvider>
  );
}
