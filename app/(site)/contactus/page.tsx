import React from "react";
import Contact from "@/components/Contact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with BLK Tax Services to book tax preparation, tax planning or a consultation.",
  alternates: { canonical: "/contactus" },
  openGraph: { url: "/contactus", title: "Contact Us", description: "Get in touch with BLK Tax Services to book tax preparation, tax planning or a consultation." },
};

const ContactPage = () => {
  return (
    <div className="pb-20 pt-40">
      <Contact />
    </div>
  );
};

export default ContactPage;
