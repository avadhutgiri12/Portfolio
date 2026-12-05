import Image from "next/image";
import Link from "next/link";
import ServiceAccordion from "./Accordion";
import { BIZ_ABOUT_TECH_STACK } from "@/data/Business";
import { SERVICE_SECTION_DATA } from "@/data/serviceData";
import { NOTES } from "@/data/notesData";

// The existing "about the business" copy, with light grammar fixes only.
export const BIZ_ABOUT = {
  lead: "My name is Avadhut, and I build websites, web apps and AI tools for businesses and organisations.",
  mark: "Full-stack by training",
  rest: ": a complete bootcamp end to end, then competitive programming to sharpen the parts a bootcamp doesn't reach.",
  detail:
    "I care about the details nobody is paid to notice: how a layout breathes, how a transition lands, how fast the thing actually is on a bad connection. I ran the technical side of a competitive programming club for eight months, so I've learned to care about the people around the code too.",
  open: "I'm taking on new projects now, remote or on-site, big or small. Some of what I've shipped is on the Work page. If you have something in mind, let's talk.",
  points: [
    {
      title: "Attention to detail",
      detail: "How a layout breathes, how a transition lands, how fast it is on a bad connection.",
    },
    {
      title: "Full-stack",
      detail: "A complete bootcamp end to end, then competitive programming for the parts a bootcamp doesn't reach.",
    },
    {
      title: "Club work",
      detail: "Eight months running the technical side of a competitive programming club.",
    },
  ],
};

export const PROCESS_STEPS = [
  { n: "1", t: "Tell me what you need", d: "A few lines about what you need, and by when." },
  { n: "2", t: "We scope it together", d: "If it spans a few services, that is normal. We pick what fits." },
  { n: "3", t: "Live in weeks", d: "From the first sketch to the live site." },
];

/** Section head: marker + serif title on the left, a short lead on the right. */
export function BizHead({
  marker,
  title,
  mark,
  lead,
  id,
  small,
}: {
  marker: string;
  title: string;
  mark?: string;
  lead?: React.ReactNode;
  id?: string;
  small?: boolean;
}) {
  return (
    <div className="bz-shead">
      <div>
        <p className="bz-mk" data-fade="">
          {marker}
        </p>
        <h2 id={id} className={`bz-serif bz-h2${small ? " bz-h2--s" : ""}`} data-fade="" data-delay="0.05">
          {title}
          {mark ? (
            <>
              {" "}
              <span className="bz-hl">{mark}</span>
            </>
          ) : null}
        </h2>
      </div>
      {lead ? (
        <p className="bz-shead-lead" data-fade="" data-delay="0.1">
          {lead}
        </p>
      ) : null}
    </div>
  );
}

export function BizServices() {
  const d = SERVICE_SECTION_DATA;
  return (
    <section className="bz-sec" id="services" aria-labelledby="bz-svc-h">
      <div className="bz-wrap">
        <BizHead id="bz-svc-h" marker={d.eyebrow} title={d.heading.line1} mark={d.heading.line2} lead={d.description} />
        <ServiceAccordion />
        <div className="bz-more" data-fade="">
          <span>{d.sectionBottom.text}</span>
          <span className="bz-more-links">
            <Link className="bz-ulink" href="/business/services">
              All services <span aria-hidden="true">→</span>
            </Link>
            <a className="bz-ulink" href={d.sectionBottom.link.href}>
              {d.sectionBottom.link.text} <span aria-hidden="true">→</span>
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}

export function BizAbout() {
  const a = BIZ_ABOUT;
  return (
    <section className="bz-sec bz-sec--rule" id="about" aria-labelledby="bz-about-h">
      <div className="bz-wrap">
        <div className="bz-about">
          <figure className="bz-photo" data-fade="">
            <Image src="/about-img.webp" alt="Portrait of Avadhut, who runs techie.addy" width={1148} height={1368} sizes="(max-width: 760px) 92vw, 40vw" />
            <figcaption>
              <span>Avadhut, techie.addy</span>
              <span>Udgir, IN</span>
            </figcaption>
          </figure>
          <div>
            <h2 className="bz-mk" id="bz-about-h" data-fade="">
              About
            </h2>
            <p className="bz-serif bz-about-st" data-fade="" data-delay="0.05">
              {a.lead} <span className="bz-hl">{a.mark}</span>
              {a.rest}
            </p>
            <p className="bz-about-dt" data-fade="" data-delay="0.1">
              {a.detail}
            </p>
            <p className="bz-about-dt" data-fade="" data-delay="0.12">
              {a.open}
            </p>
            <ol className="bz-points" aria-label="Why work with me">
              {a.points.map((p, i) => (
                <li key={p.title} data-fade="" data-delay={String(0.1 + i * 0.06)}>
                  <span className="bz-points-n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{p.title}</h3>
                  <p>{p.detail}</p>
                </li>
              ))}
            </ol>
            <div data-fade="">
              <Link href="/work" className="bz-btn bz-btn--line">
                See the work <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BizStack() {
  return (
    <section className="bz-sec bz-sec--tight" aria-labelledby="bz-stack-h">
      <div className="bz-wrap">
        <BizHead id="bz-stack-h" marker="Tech stack" title="The tools" mark="I build with" lead="Modern technologies for building meaningful digital products." small />
        <div className="bz-stack">
          {BIZ_ABOUT_TECH_STACK.map((g, i) => (
            <div className="bz-stack-col" key={g.number} data-fade="" data-delay={String(i * 0.08)}>
              <span className="bz-line-rule" data-line="" />
              <span className="bz-stack-n">{g.number}</span>
              <h3 className="bz-serif">{g.title}</h3>
              <ul className="bz-tags">
                {g.technologies.map((t) => (
                  <li className="bz-tag" key={t}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BizProcess() {
  return (
    <section className="bz-sec bz-sec--tight" aria-labelledby="bz-proc-h">
      <div className="bz-wrap">
        <div className="bz-process" data-fade="">
          <h2 className="bz-mk" id="bz-proc-h">
            How a project runs
          </h2>
          <ol className="bz-steps">
            {PROCESS_STEPS.map((s, i) => (
              <li className="bz-step" key={s.n} data-fade="" data-delay={String(0.1 + i * 0.08)}>
                <span className="bz-dot" aria-hidden="true">
                  {s.n}
                </span>
                <h3 className="bz-serif">{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function BizNotesPreview() {
  const latest = [...NOTES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return (
    <section className="bz-sec bz-sec--tight" id="notes" aria-labelledby="bz-notes-h">
      <div className="bz-wrap">
        <BizHead
          id="bz-notes-h"
          marker="Free notes"
          title="Free notes"
          mark="for builders"
          lead="The four newest PDFs from @techie.addy. Download, read, apply."
          small
        />
        <ul className="bz-cards">
          {latest.map((n, i) => (
            <li className="bz-card" key={n.slug} data-fade="" data-delay={String(i * 0.06)}>
              <span className="bz-mk">{n.tag}</span>
              <h3 className="bz-serif">{n.title}</h3>
              <a className="bz-card-dl" href={n.downloadUrl} download aria-label={`Download ${n.title} (PDF)`}>
                <span>PDF · Free</span> Download <span aria-hidden="true">↓</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="bz-more" data-fade="">
          <span>{NOTES.length} free PDFs so far.</span>
          <Link className="bz-ulink" href="/business/notes">
            All notes <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
