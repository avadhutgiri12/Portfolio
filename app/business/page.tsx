import type { Metadata } from "next";
import BizHomeHero from "@/components/business/Hero";
import { BizAboutSection, BizNotesPreview, BizServicesPreview, BIZ_CONTACT_TYPES } from "@/components/business/Sections";
import ContactSection from "@/components/site/Contact";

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
      <BizHomeHero />
      <BizAboutSection />
      <BizServicesPreview />
      <BizNotesPreview />
      <ContactSection
        marker="04 — Contact"
        title="Tell me what you need."
        lead="Taking on new projects now, remote or on-site, big or small."
        types={BIZ_CONTACT_TYPES}
      />
    </>
  );
}
