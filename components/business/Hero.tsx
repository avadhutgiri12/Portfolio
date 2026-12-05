import Link from "next/link";
import { BIZ_HERO_DATA } from "@/data/Business";

const MARK = "establish an online presence";

/** "Business that ships." Type-only hero: the title lines rise once, the rest fades in. */
export default function BizHero() {
  const h = BIZ_HERO_DATA;
  const words = h.heading.line2.toLowerCase().split(" ");
  const last = words.pop();
  const [before, after] = h.description.includes(MARK) ? h.description.split(MARK) : [h.description, null];
  return (
    <section className="bz-wrap" aria-labelledby="bz-hero-h">
      <div className="bz-hero">
        <div>
          <span className="bz-badge" data-fade="" data-delay="0.05">
            <i aria-hidden="true" />
            {h.badge}
          </span>
          <h1 id="bz-hero-h" className="bz-serif bz-hero-h">
            <span className="bz-line">
              <span>{h.heading.line1}</span>
            </span>
            <span className="bz-line">
              <span>
                {words.join(" ")} <em className="bz-hl">{last}</em>
              </span>
            </span>
          </h1>
        </div>
        <div className="bz-hero-side" data-fade="" data-delay="0.25">
          <p className="bz-mk">{h.eyebrow}</p>
          <p className="bz-lead">
            {before}
            {after !== null && (
              <>
                <span className="bz-hl">{MARK}</span>
                {after}
              </>
            )}
          </p>
          <div className="bz-ctas">
            <a className="bz-btn bz-btn--ink" href={h.actions.primary.href}>
              {h.actions.primary.text} <span aria-hidden="true">{h.actions.primary.icon}</span>
            </a>
            <Link className="bz-btn bz-btn--line" href={h.actions.secondary.href}>
              {h.actions.secondary.text} <span aria-hidden="true">{h.actions.secondary.icon}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
