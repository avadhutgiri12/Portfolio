import Image from "next/image";
import Link from "next/link";
import Split from "./Split";
import ScrubText from "./ScrubText";
import { Arrow, Btn } from "./Icons";
import { ABOUT, ALSO_SHIPPED, SERVICES } from "@/data/site";

export function SectionHead({ marker, title, accentFrom, children }: { marker: string; title: string; accentFrom?: number; children?: React.ReactNode }) {
  return (
    <div className="shead">
      <p className="mk mk-row" data-fade="">
        {marker}
      </p>
      <div>
        <Split as="h2" text={title} accentFrom={accentFrom} className="d-l" />
        {children}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="sec on-paper" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <p className="mk mk-row" id="about-h" data-fade="">
          01 — About
        </p>
        <div className="about-grid mt-m">
          <ScrubText text={ABOUT.statement} className="about-statement" />
          <figure className="about-photo">
            <div className="about-photo-media" data-clip="">
              <Image
                src="/about-img.webp"
                alt="Portrait of Avadhut Giri"
                width={1148}
                height={1368}
                sizes="(max-width: 900px) 90vw, 40vw"
              />
            </div>
            <figcaption className="mk">
              <span>Fig. 01 — Avadhut Giri</span>
              <span>Udgir, IN</span>
            </figcaption>
          </figure>
        </div>
        <ol className="facts" aria-label="Facts">
          {ABOUT.facts.map((f, i) => (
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
      </div>
    </section>
  );
}

export function AlsoShipped() {
  return (
    <div className="also">
      <div className="mk-row mk" data-fade="">
        Also shipped
      </div>
      <div className="also-grid">
        {ALSO_SHIPPED.map((p, i) => (
          <article className="acard" key={p.title} data-fade="" data-delay={String(i * 0.1)}>
            <div className="acard-media">
              {p.image ? (
                <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="(max-width: 760px) 100vw, 50vw" />
              ) : p.art === "studio" ? (
                <div className="clips-art studio-art" aria-hidden="true">
                  <div className="clips-word">
                    Studio<span>.</span>
                  </div>
                  <div className="studio-frames">
                    <span className="sf sf--wide">16:9</span>
                    <span className="sf sf--tall">9:16</span>
                  </div>
                </div>
              ) : (
                <div className="clips-art" aria-hidden="true">
                  <div className="clips-word">
                    Clip<span>.</span>
                  </div>
                  <div className="clips-track">
                    {Array.from({ length: 34 }, (_, k) => (
                      <i key={k} className={k > 13 && k < 19 ? "hot" : ""} style={{ height: `${20 + ((k * 37) % 70)}%` }} />
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="acard-body">
              <span className="mk">{p.kind}</span>
              <h3>{p.title}</h3>
              <p className="t-body">{p.body}</p>
              <div className="chips">
                {p.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="acard-links">
                {p.live && (
                  <a className="link-u" href={p.live} target="_blank" rel="noopener noreferrer">
                    Live site <Arrow size={14} />
                  </a>
                )}
                <a className="link-u" href={p.repo} target="_blank" rel="noopener noreferrer">
                  {p.live ? "Code" : "Open source on GitHub"} <Arrow size={14} />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Services({ full = false }: { full?: boolean }) {
  return (
    <section className={`sec ${full ? "" : "on-ink2"}`} id="services" aria-label="Services">
      <div className="wrap">
        {!full && <SectionHead marker="03 — Services" title="What I can build for you" accentFrom={3} />}
        <ul className="svc-list" id="service-list">
          {SERVICES.map((s, i) => (
            <li className="svc" key={s.id} id={s.id}>
              <span className="rule" data-line="" data-delay={String(i * 0.05)} />
              <div className="svc-row">
                <span className="mk">{s.number}</span>
                <Split as="h3" text={s.title} className="svc-title" />
                <div data-fade="">
                  <p className="svc-desc">{s.description}</p>
                  <div className="chips">
                    {s.tags.map((t) => (
                      <span className="chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <span className="rule" data-line="" />
        <div className="svc-more">
          <p className="t-body">Not sure which one fits? Tell me what you need and we will scope it together.</p>
          {full ? (
            <Btn href="#contact" variant="accent">
              Start a project
            </Btn>
          ) : (
            <Link href="/services" className="btn btn--ghost" data-magnetic="">
              All services
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
