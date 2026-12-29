import { Metadata } from "next";
import FAQ from "@/components/FAQ";

export const metadata: Metadata = {
  title: "FAQ - BLK Tax Services",
  description: "Answers to common questions about BLK Tax Services.",
};

const FAQPage = () => {
  return (
    <div className="pt-32">
      <FAQ />
    </div>
  );
};

export default FAQPage;
