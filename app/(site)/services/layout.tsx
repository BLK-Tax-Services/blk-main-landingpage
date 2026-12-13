import type { Metadata } from "next";

// The page is a client component, which cannot export metadata, so the
// title lives here. It was missing, leaving the browser tab blank.
export const metadata: Metadata = {
  title: "Services | BLK Tax Services",
  description: "Individual and business tax preparation, bookkeeping and IRS support from BLK Tax Services, done virtually.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
