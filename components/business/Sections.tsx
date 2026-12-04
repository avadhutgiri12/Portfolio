import Image from "next/image";
import Link from "next/link";
import ScrubText from "@/components/site/ScrubText";
import { SectionHead } from "@/components/site/Sections";
import { Arrow, Btn } from "@/components/site/Icons";
import { BIZ_ABOUT_TECH_STACK } from "@/data/Business";
import { SERVICES_DATA, SERVICE_SECTION_DATA } from "@/data/serviceData";
import { NOTES } from "@/data/notesData";

// The existing "about the business" copy, with light grammar fixes only.
export const BIZ_ABOUT = {
  statement:
    "My name is Avadhut, and I build websites, web apps and AI tools for businesses and organisations. Full-stack by training: a complete bootcamp end to end, then competitive programming to sharpen the parts a bootcamp doesn't reach.",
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

export function BizAboutSection() {
  return (
    <section className="sec on-paper" id="about" aria-labelledby="b-about-h">
      <div className="wrap">
        <p className="mk mk-row" id="b-about-h" data-fade="">
          01 — The person behind techie.addy
        </p>
        <div className="about-grid mt-m">
          <div>
            <ScrubText text={BIZ_ABOUT.statement} className="about-statement" />
            <div className="b-about-more">
              <ScrubText text={BIZ_ABOUT.detail} className="b-scrub-s" />
              <ScrubText text={BIZ_ABOUT.open} className="b-scrub-s" />
              <div data-fade="">
                <Link href="/work" className="btn btn--ink" data-magnetic="">
                  See the work
                  <span className="btn-ico">
                    <Arrow />
                  </span>
                </Link>
              </div>
            </div>
          </div>
          <figure className="about-photo">
            <div className="about-photo-media" data-clip="">
              <Image src="/about-img.webp" alt="Portrait of Avadhut, who runs techie.addy" width={1148} height={1368} sizes="(max-width: 900px) 90vw, 40vw" />
            </div>
            <figcaption className="mk">
              <span>Avadhut — techie.addy</span>
              <span>Udgir, IN</span>
            </figcaption>
          </figure>
        </div>

        <h2 className="mk mk-row b-sub" data-fade="">
          Why work with me
        </h2>
        <ol className="facts b-points" aria-label="Why work with me">
          {BIZ_ABOUT.points.map((f, i) => (
            <li className="fact" key={f.title}>
              <span className="rule" data-line="" data-delay={String(i * 0.06)} />
              <div className="fact-row" data-fade="">
                <span className="mk">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <span className="rule" data-line="" />

        <div className="b-tools">
          <div className="b-tools-head">
            <h2 className="mk mk-row" data-fade="">
              The tools I build with
            </h2>
            <p className="t-body" data-fade="">
              Modern technologies for building meaningful digital products.
            </p>
          </div>
          <div className="b-stack">
            {BIZ_ABOUT_TECH_STACK.map((g, i) => (
              <div className="b-stack-col" key={g.number} data-fade="" data-delay={String(i * 0.08)}>
                <span className="mk">{g.number}</span>
                <h3 className="d-m">{g.title}</h3>
                <ul>
                  {g.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function BizServicesPreview() {
  const d = SERVICE_SECTION_DATA;
  return (
    <section className="sec on-ink2" id="services" aria-label="Services">
      <div className="wrap">
        <SectionHead marker="02 — Services" title={`${d.heading.line1} ${d.heading.line2}`} accentFrom={2}>
          <p className="t-body b-shead-lead" data-fade="">
            {d.description}
          </p>
        </SectionHead>
        <ul className="b-svc-grid">
          {SERVICES_DATA.map((s, i) => (
            <li key={s.id} data-fade="" data-delay={String((i % 3) * 0.08)}>
              <Link href={`/business/services#${s.id}`} className="b-svc">
                <div className="b-svc-top">
                  <span className="mk">{s.number}</span>
                  <span className="mk">{s.category}</span>
                </div>
                <h3 className="d-m">{s.title}</h3>
                <p className="t-body">{s.description}</p>
                <span className="b-svc-go" aria-hidden="true">
                  <Arrow size={14} />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="svc-more">
          <p className="t-body">{d.sectionBottom.text} Tell me what you need and we will scope it together.</p>
          <Link href="/business/services" className="btn btn--accent" data-magnetic="">
            All services
            <span className="btn-ico">
              <Arrow />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function BizNotesPreview() {
  const latest = [...NOTES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return (
    <section className="sec" id="notes" aria-label="Free notes">
      <div className="wrap">
        <SectionHead marker="03 — Free notes" title="Free notes for builders" accentFrom={2}>
          <p className="t-body b-shead-lead" data-fade="">
            The four newest PDFs from @techie.addy. Download, read, apply.
          </p>
        </SectionHead>
        <ol className="notes-list">
          {latest.map((n, i) => (
            <li className="note" key={n.slug}>
              <span className="rule" data-line="" data-delay={String(i * 0.05)} />
              <div className="note-row" data-fade="">
                <span className="mk">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{n.title}</h3>
                  <div className="note-tags">
                    <span className="chip">{n.tag}</span>
                    <span className="chip">PDF · Free</span>
                  </div>
                </div>
                <div>
                  <p className="t-body">{n.description}</p>
                  <p className="mk mt-s">Added {fmt(n.date)}</p>
                </div>
                <a className="btn btn--accent note-dl" href={n.downloadUrl} download>
                  Download
                  <span className="btn-ico">
                    <Arrow dir="down" size={14} />
                  </span>
                </a>
              </div>
            </li>
          ))}
        </ol>
        <span className="rule" data-line="" />
        <div className="svc-more">
          <p className="t-body">{NOTES.length} free PDFs so far.</p>
          <Btn href="/business/notes" variant="ghost">
            All notes
          </Btn>
        </div>
      </div>
    </section>
  );
}

export const BIZ_CONTACT_TYPES = [
  "Website",
  "Web app",
  "Machine learning",
  "AI and automation",
  "Data and dashboards",
  "Promo video",
  "Management system",
  "Something else",
];
