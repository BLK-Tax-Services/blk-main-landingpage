import type { Metadata } from "next";
import TermsContent from "./TermsContent";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern use of the BLK Tax Services website and secure client portal.",
  alternates: { canonical: "/terms" },
  openGraph: { url: "/terms", title: "Terms of Service", description: "The terms that govern use of the BLK Tax Services website and secure client portal." },
};

export default function Page() {
  return <TermsContent />;
}
