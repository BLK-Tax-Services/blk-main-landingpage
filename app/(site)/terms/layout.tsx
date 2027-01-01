import type { Metadata } from "next";

// The page is a client component, which cannot export metadata, so the
// title lives here. It was missing, leaving the browser tab blank.
export const metadata: Metadata = {
  title: "Terms of Service | BLK Tax Services",
  description: "The terms that govern your use of the BLK Tax Services website and client portal.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
