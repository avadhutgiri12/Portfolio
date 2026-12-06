import { pageMeta } from "@/lib/seo";
import PageHead from "@/components/site/PageHead";
import ContactSection from "@/components/site/Contact";
import { Services } from "@/components/site/Sections";
import { Btn } from "@/components/site/Icons";
import { SERVICE_HERO_DATA } from "@/data/site";

export const metadata = pageMeta({
  title: "Services",
  description: "Websites, web apps, machine learning models, data dashboards, automation and promo videos for small businesses and teams.",
  path: "/services",
});

const STEPS = [
  { n: "01", t: "Tell me", d: "What you need, who it is for and when you need it. A few lines is enough to start." },
  { n: "02", t: "Scope", d: "We pick the service that fits, or combine a few, and agree on what ships first." },
  { n: "03", t: "Ship", d: "I build it, keep you posted, and hand it over as a live link you can share." },
];

export default function ServicesRoute() {
  return (
    <>
      <PageHead
        marker={SERVICE_HERO_DATA.heroRole}
        title="Websites, ML models and promo videos"
        accentFrom={2}
        lead={SERVICE_HERO_DATA.heroDescription}
        aside={
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Btn href="#service-list" variant="accent">
              See services
            </Btn>
            <Btn href="#contact" variant="ghost">
              Start a project
            </Btn>
          </div>
        }
      />
      <Services full />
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
      <ContactSection marker="Start a project" title="Tell me what you need." />
    </>
  );
}
