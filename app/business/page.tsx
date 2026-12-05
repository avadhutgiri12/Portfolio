import type { Metadata } from "next";
import BizHero from "@/components/business/Hero";
import { BizAbout, BizNotesPreview, BizProcess, BizServices, BizStack } from "@/components/business/Sections";
import ProjectSection from "@/components/business/ProjectForm";

const title = "techie.addy — Web apps and websites for business";
const description =
  "techie.addy builds web apps, websites and AI tools for businesses and institutions, and shares free PDF notes on building with AI.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/business" },
  openGraph: { title, description, url: "/business", siteName: "techie.addy", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function BusinessPage() {
  return (
    <>
      <BizHero />
      <BizServices />
      <BizAbout />
      <BizStack />
      <BizProcess />
      <BizNotesPreview />
      <ProjectSection />
    </>
  );
}
