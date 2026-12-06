import type { Metadata } from "next";
import PrivacyContent from "./PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How BLK Tax Services collects, uses and protects your personal and tax information. We never sell your data.",
  alternates: { canonical: "/privacy" },
  openGraph: { url: "/privacy", title: "Privacy Policy", description: "How BLK Tax Services collects, uses and protects your personal and tax information. We never sell your data." },
};

export default function Page() {
  return <PrivacyContent />;
}
