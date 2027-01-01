import type { Metadata } from "next";

// The page is a client component, which cannot export metadata, so the
// title lives here. It was missing, leaving the browser tab blank.
export const metadata: Metadata = {
  title: "Privacy Policy | BLK Tax Services",
  description: "How BLK Tax Services collects, uses and protects your personal and tax information.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
