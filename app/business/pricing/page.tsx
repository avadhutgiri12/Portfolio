import { pageMeta } from "@/lib/seo";
import PricingCards from "@/components/business/Pricing";
import { BizProcess } from "@/components/business/Sections";
import ProjectSection from "@/components/business/ProjectForm";
import { PRICING_HEAD } from "@/data/pricing";

const title = "Pricing — techie.addy";
const description =
  "Starting prices for landing pages and portfolios, business websites and management systems, with what each plan includes.";

export const metadata = pageMeta({
  title: title,
  description: description,
  path: "/business/pricing",
  absolute: true,
  siteName: "techie.addy",
});

export default function BusinessPricingPage() {
  const h = PRICING_HEAD;
  return (
    <>
      <section className="bz-sec bz-pr" aria-labelledby="bz-pr-h">
        <div className="bz-wrap">
          <header className="bz-pr-head">
            <p className="bz-mk bz-pr-eyebrow" data-fade="">
              {h.eyebrow}
            </p>
            <h1 id="bz-pr-h" className="bz-serif bz-pr-h">
              <span className="bz-line">
                <span>{h.title}</span>
              </span>
              <span className="bz-line">
                <span>
                  <span className="bz-hl">{h.mark}</span>
                </span>
              </span>
            </h1>
            <p className="bz-pr-lead" data-fade="" data-delay="0.15">
              {h.lead}
            </p>
          </header>
          <PricingCards />
        </div>
      </section>
      <BizProcess />
      <ProjectSection />
    </>
  );
}
