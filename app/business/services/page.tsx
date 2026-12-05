import type { Metadata } from "next";
import BizPageHead from "@/components/business/PageHead";
import ServiceIndex from "@/components/business/ServiceIndex";
import { BizProcess } from "@/components/business/Sections";
import ProjectSection from "@/components/business/ProjectForm";
import { SERVICE_HERO_DATA } from "@/data/serviceData";

const title = "Services — techie.addy";
const description =
  "Websites, web apps, machine learning models, data dashboards, automation and promo videos for small businesses and teams.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/business/services" },
  openGraph: { title, description, url: "/business/services", siteName: "techie.addy", type: "website" },
  twitter: { card: "summary_large_image", title, description },
};

export default function BusinessServicesPage() {
  const h = SERVICE_HERO_DATA;
  return (
    <>
      <BizPageHead marker={`techie.addy · ${h.eyebrow}`} title={h.headline.line1} mark={h.headline.line2} lead={h.heroDescription}>
        <div className="bz-ctas">
          <a className="bz-btn bz-btn--ink" href={h.heroActions.secondaryLink.href}>
            {h.heroActions.secondaryLink.text} <span aria-hidden="true">→</span>
          </a>
          <a className="bz-btn bz-btn--line" href={h.heroActions.primaryButton.href}>
            {h.heroActions.primaryButton.text} <span aria-hidden="true">↓</span>
          </a>
        </div>
      </BizPageHead>
      <section className="bz-sec bz-sec--tight" aria-label="Services">
        <div className="bz-wrap">
          <ServiceIndex />
        </div>
      </section>
      <BizProcess />
      <ProjectSection />
    </>
  );
}
