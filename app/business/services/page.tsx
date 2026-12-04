import type { Metadata } from "next";
import PageHead from "@/components/site/PageHead";
import ContactSection from "@/components/site/Contact";
import { Btn } from "@/components/site/Icons";
import ServicePanels from "@/components/business/ServicePanels";
import { BIZ_CONTACT_TYPES } from "@/components/business/Sections";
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

const STEPS = [
  { n: "01", t: "Tell me", d: "What you need, who it is for and when you need it. A few lines is enough to start." },
  { n: "02", t: "Scope", d: "We pick the service that fits, or combine a few, and agree on what ships first." },
  { n: "03", t: "Ship", d: "I build it, keep you posted, and hand it over as a live link you can share." },
];

export default function BusinessServicesPage() {
  const h = SERVICE_HERO_DATA;
  return (
    <>
      <PageHead
        marker={`techie.addy · ${h.eyebrow}`}
        title={`${h.headline.line1} ${h.headline.line2}`}
        accentFrom={4}
        lead={h.heroDescription}
        aside={
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Btn href={h.heroActions.primaryButton.href} variant="accent">
              {h.heroActions.primaryButton.text}
            </Btn>
            <Btn href={h.heroActions.secondaryLink.href} variant="ghost">
              {h.heroActions.secondaryLink.text}
            </Btn>
          </div>
        }
      />
      <section className="sec--tight" aria-label="Services" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <ServicePanels />
        </div>
      </section>
      <section className="sec on-paper" aria-label="How a project runs">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              How it runs
            </p>
            <h2 className="d-l" data-fade="">
              Three steps, no surprises
            </h2>
          </div>
          <div className="steps">
            {STEPS.map((s, i) => (
              <div className="step" key={s.n} data-fade="" data-delay={String(i * 0.08)}>
                <span className="mk">{s.n}</span>
                <p className="t-body">{s.d}</p>
                <h3 className="d-m">{s.t}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactSection marker="Start a project" title="Tell me what you need." lead="Taking on new projects now, remote or on-site, big or small." types={BIZ_CONTACT_TYPES} />
    </>
  );
}
