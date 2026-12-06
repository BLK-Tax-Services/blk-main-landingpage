
import Security from "@/components/Security";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security: How We Protect Your Data",
  description:
    "How BLK Tax Services protects your financial information with encryption and IRS-compliant security practices.",
  alternates: { canonical: "/security" },
  openGraph: { url: "/security", title: "Security: How We Protect Your Data", description: "How BLK Tax Services protects your financial information with encryption and IRS-compliant security practices." },
};

const SecurityPage = () => {
  return (
    <>
      <Security />
    </>
  );
};

export default SecurityPage;
