import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "Tax Services and Pricing",
  description:
    "Tax preparation, tax planning, consultations and corporate tax filing from BLK Tax Services. See what each service includes and book online.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Tax Services and Pricing", description: "Tax preparation, tax planning, consultations and corporate tax filing from BLK Tax Services. See what each service includes and book online." },
};

export default function Page() {
  return <ServicesContent />;
}
