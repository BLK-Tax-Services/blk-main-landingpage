
import { Metadata } from "next";
import AboutComponents from "@/components/AboutComponent/Index";
import FAQ from "@/components/FAQ";
// import CTA from "@/components/CTA";
import Team from "../../../components/Team/index";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team behind BLK Tax Services, a virtual tax preparation and planning firm for individuals and small businesses.",
  alternates: { canonical: "/aboutus" },
  openGraph: { url: "/aboutus", title: "About Us", description: "Meet the team behind BLK Tax Services, a virtual tax preparation and planning firm for individuals and small businesses." },
};

const AboutPage = async () => {
  return (
    <>

     <AboutComponents/>
     <Team />
      {/* <CTA /> */}
      <FAQ/>
    </>
  );
};

export default AboutPage;
