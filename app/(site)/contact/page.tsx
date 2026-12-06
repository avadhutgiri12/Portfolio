import { pageMeta } from "@/lib/seo";
import PageHead from "@/components/site/PageHead";
import { ContactForm } from "@/components/site/Contact";
import { PROFILE, SOCIALS } from "@/data/site";

export const metadata = pageMeta({
  title: "Contact",
  description: "Write to Avadhut Giri about a project, an internship or a collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHead marker="Contact" title="Say hello" accentFrom={1} lead="Open to internships and freelance projects. Tell me what you are building." />
      <section className="sec on-accent contact" id="contact" aria-label="Contact form">
        <div className="wrap">
          <div className="contact-grid" style={{ marginTop: 0 }}>
            <div data-fade="">
              <p className="mk mk-row">Email</p>
              <a className="contact-email link-u" href={`mailto:${PROFILE.email}`}>
                {PROFILE.email}
              </a>
              <p className="mk mk-row mt-m">Based in</p>
              <p className="t-lead mt-s">{PROFILE.place}</p>
              <ul className="contact-socials">
                {SOCIALS.map((s) => (
                  <li key={s.url}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer">
                      <span>{s.label}</span>
                      <span className="mk" style={{ color: "inherit" }}>
                        {s.handle} ↗
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div data-fade="" data-delay="0.1">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
