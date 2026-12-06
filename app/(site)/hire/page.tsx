import { pageMeta } from "@/lib/seo";
import PageHead from "@/components/site/PageHead";
import ContactSection from "@/components/site/Contact";
import GithubStats from "@/components/site/GithubStats";
import { Btn } from "@/components/site/Icons";
import { EXPERIENCE, PROFILE, SERVICES } from "@/data/site";

export const metadata = pageMeta({
  title: "Hire",
  description: "Hire Avadhut Giri for internships and freelance work in web development and machine learning.",
  path: "/hire",
});

export default function HirePage() {
  return (
    <>
      <PageHead
        marker="Hire · Internships and freelance"
        title="Let's work together"
        accentFrom={2}
        lead="A computer science student who ships: real-time computer vision, ML models and full-stack web apps."
        aside={
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Btn href={`mailto:${PROFILE.email}`} variant="accent">
              Email me
            </Btn>
            <Btn href="/work" variant="ghost">
              See the work
            </Btn>
          </div>
        }
      />
      <section className="sec--tight" aria-label="GitHub activity" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <GithubStats />
        </div>
      </section>
      <section className="sec" aria-label="Experience">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              Experience
            </p>
            <h2 className="d-l" data-fade="">
              Where I have built things
            </h2>
          </div>
          <ol className="tl">
            {EXPERIENCE.map((e) => (
              <li className="tl-item" key={e.title}>
                <span className="rule" data-line="" />
                <div className="tl-row" data-fade="">
                  <div>
                    <p className="mk">
                      <b>{e.period}</b>
                    </p>
                    <p className="mk">{e.type}</p>
                  </div>
                  <div>
                    <h3 className="d-m">{e.title}</h3>
                    <p className="t-body" style={{ color: "var(--c-on-ink)" }}>
                      {e.org}
                    </p>
                  </div>
                  <div>
                    <p className="t-body">{e.body}</p>
                    <div className="chips mt-s">
                      {e.tags.map((t) => (
                        <span className="chip" key={t}>
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <span className="rule" data-line="" />
        </div>
      </section>
      <section className="sec on-paper" aria-label="What I can take on">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              What I can take on
            </p>
            <h2 className="d-l" data-fade="">
              Six kinds of work
            </h2>
          </div>
          <div className="fixes">
            {SERVICES.map((s, k) => (
              <div className="fix" key={s.id} data-fade="" data-delay={String((k % 3) * 0.08)}>
                <div className="fix-n mk">
                  <span>{s.number}</span>
                  <span>{s.category}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactSection marker="Hire me" title="Have a role or a project?" />
    </>
  );
}
