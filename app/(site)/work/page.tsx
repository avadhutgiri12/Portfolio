import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import PageHead from "@/components/site/PageHead";
import ContactSection from "@/components/site/Contact";
import { AlsoShipped } from "@/components/site/Sections";
import { Arrow } from "@/components/site/Icons";
import { BACKEND_SKILLS, CASE_STUDIES, FEATURED, FRONTEND_SKILLS, TOOLING_SKILLS } from "@/data/site";

export const metadata = pageMeta({
  title: "Work",
  description: "Case studies and side projects by Avadhut Giri: CareSight AI fall detection, HomeWorth, LibraryHub, HireCraft and Addy Clips.",
  path: "/work",
});

export default function WorkPage() {
  const groups = [
    { n: "01", title: "Frontend", items: FRONTEND_SKILLS },
    { n: "02", title: "Backend & data", items: BACKEND_SKILLS },
    { n: "03", title: "Tooling", items: TOOLING_SKILLS },
  ];
  return (
    <>
      <PageHead
        marker={`Work · ${CASE_STUDIES.length} case studies`}
        title="Selected work"
        accentFrom={1}
        lead="Full-stack apps and machine learning, each taken from idea to a live link."
        aside={<p className="t-body">Computer vision, regression models, admin tools and a resume builder. Open any project for the full case study.</p>}
      />
      <section className="sec--tight" aria-label="Case studies" style={{ paddingTop: 0 }}>
        <div className="wrap">
          {FEATURED.map((p) => (
            <div className="prow" key={p.id}>
              <span className="rule" data-line="" />
              <Link href={`/work/${p.slug}`} className="prow-link">
                <span className="mk">{p.num}</span>
                <div data-fade="">
                  <h2 className="d-l">{p.title}</h2>
                  <p className="t-body">{p.description}</p>
                  <dl className="prow-meta">
                    <div>
                      <dt className="mk">Year</dt>
                      <dd>{p.year}</dd>
                    </div>
                    <div>
                      <dt className="mk">Role</dt>
                      <dd>{p.role}</dd>
                    </div>
                    <div>
                      <dt className="mk">Status</dt>
                      <dd>{p.status === "Demo" ? "Live demo" : p.status}</dd>
                    </div>
                  </dl>
                  <span className="link-u">
                    Read the case study <Arrow />
                  </span>
                </div>
                <div className="prow-media" data-clip="">
                  <Image src={p.image} alt={`${p.title} preview`} width={1200} height={750} sizes="(max-width: 960px) 100vw, 50vw" style={{ objectPosition: p.id === "03" ? "left top" : "center 30%" }} />
                </div>
              </Link>
            </div>
          ))}
          <span className="rule" data-line="" />
          <AlsoShipped />
        </div>
      </section>

      <section className="sec" aria-label="Skills">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              Toolkit
            </p>
            <h2 className="d-l" data-fade="">
              What I build with
            </h2>
          </div>
          <div className="skills-grid">
            {groups.map((g, i) => (
              <div className="skills-col" key={g.title} data-fade="" data-delay={String(i * 0.08)}>
                <span className="mk">{g.n}</span>
                <h3 className="d-m">{g.title}</h3>
                <ul>
                  {g.items.map((s, k) => (
                    <li key={s.name}>
                      <span>{s.name}</span>
                      <span className="mk">{String(k + 1).padStart(2, "0")}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactSection marker="Contact" />
    </>
  );
}
