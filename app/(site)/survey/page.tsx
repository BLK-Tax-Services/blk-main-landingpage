
import { Metadata } from "next";
import SurveyForm from "@/components/Survey/SurveyForm";
export const metadata: Metadata = {
  title: "Start Your Tax Return",
  description:
    "Answer a few questions to start your tax return with BLK Tax Services and upload your documents securely.",
  alternates: { canonical: "/survey" },
  openGraph: { url: "/survey", title: "Start Your Tax Return", description: "Answer a few questions to start your tax return with BLK Tax Services and upload your documents securely." },
};

const SurveyPage = () => {
  return (
    <>
      <SurveyForm/>
    </>
  );
};

export default SurveyPage;
