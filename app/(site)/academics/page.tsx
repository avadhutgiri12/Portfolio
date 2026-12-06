import { pageMeta } from "@/lib/seo";
import PageHead from "@/components/site/PageHead";
import ContactSection from "@/components/site/Contact";
import { AWARDS, EDUCATION } from "@/data/site";

export const metadata = pageMeta({
  title: "Academics",
  description: "Education and achievements of Avadhut Giri: Computer Science in Udgir, 1st prize at TechNova 2026, IIT Guwahati Data Science course.",
  path: "/academics",
});

export default function AcademicsPage() {
  return (
    <>
      <PageHead
        marker="Academics"
        title="Education and wins"
        accentFrom={2}
        lead="Computer Science in Udgir, a Data Science course from IIT Guwahati, and a few prizes along the way."
      />
      <section className="sec on-paper" aria-label="Achievements">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              Achievements
            </p>
            <h2 className="d-l" data-fade="">
              Prizes and courses
            </h2>
          </div>
          <div className="awards">
            {AWARDS.map((a, i) => (
              <div className="award" key={a.title} data-fade="" data-delay={String(i * 0.08)}>
                <span className="mk">{a.where}</span>
                <p className="d-l" style={{ margin: 0 }}>
                  {a.big}
                </p>
                <h3>{a.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="sec" aria-label="Education">
        <div className="wrap">
          <div className="shead">
            <p className="mk mk-row" data-fade="">
              Education
            </p>
            <h2 className="d-l" data-fade="">
              Where I study
            </h2>
          </div>
          <ol className="tl">
            {EDUCATION.map((e) => (
              <li className="tl-item" key={e.period}>
                <span className="rule" data-line="" />
                <div className="tl-row" data-fade="">
                  <div>
                    <p className="mk">
                      <b>{e.period}</b>
                    </p>
                    <p className="mk">{e.location}</p>
                  </div>
                  <div>
                    <h3 className="d-m">{e.degree}</h3>
                    <p className="t-body" style={{ color: "var(--c-on-ink)" }}>
                      {e.institution}
                    </p>
                    <p className="t-body mt-s">{e.body}</p>
                  </div>
                  <div>
                    <p className="mk">Focus</p>
                    <div className="chips mt-s">
                      {e.focus.map((f) => (
                        <span className="chip" key={f}>
                          {f}
                        </span>
                      ))}
                    </div>
                    {e.projects.length > 0 && (
                      <>
                        <p className="mk mt-m">Academic projects</p>
                        <div className="chips mt-s">
                          {e.projects.map((f) => (
                            <span className="chip" key={f}>
                              {f}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <span className="rule" data-line="" />
        </div>
      </section>
      <ContactSection marker="Contact" />
    </>
  );
}
