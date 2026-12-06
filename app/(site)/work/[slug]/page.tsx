import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Split from "@/components/site/Split";
import Explainer from "@/components/site/Explainer";
import ContactSection from "@/components/site/Contact";
import { Arrow, Btn } from "@/components/site/Icons";
import { CASE_STUDIES } from "@/data/site";

type PageProps = { params: Promise<{ slug: string }> };

const siteUrl = "https://avadhutgiri.in";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const p = CASE_STUDIES.find((c) => c.slug === slug);
  if (!p) return { title: "Project not found" };
  const url = `${siteUrl}/work/${slug}`;
  return {
    title: `${p.title} — Case study`,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${p.title} — Case study`,
      description: p.description,
      siteName: "Avadhut Giri",
      images: [{ url: `${siteUrl}${p.image}`, width: 1200, height: 630, alt: `${p.title} preview` }],
    },
    twitter: { card: "summary_large_image", site: "@techieaddyy", creator: "@techieaddyy", title: `${p.title} — Case study`, description: p.description, images: [`${siteUrl}${p.image}`] },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  if (i < 0) notFound();
  const p = CASE_STUDIES[i];
  const next = CASE_STUDIES[(i + 1) % CASE_STUDIES.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.description,
    url: `${siteUrl}/work/${slug}`,
    image: `${siteUrl}${p.image}`,
    creator: { "@type": "Person", name: "Avadhut Giri", url: siteUrl },
    dateCreated: p.year,
    keywords: p.tags.join(", "),
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* cover */}
      <header className="cs-cover">
        <div className="wrap">
          <div className="cs-crumbs mk">
            <Link href="/work" className="link-u">
              ← All work
            </Link>
            <span>
              Case study <b>{p.num}</b> / {String(CASE_STUDIES.length).padStart(2, "0")}
            </span>
          </div>
          <p className="mk mk-row" data-fade="intro">
            {p.category}
          </p>
          <Split as="h1" text={p.title} className="d-xxl mt-s" trigger="ready" />
          <p className="t-lead mt-m" style={{ maxWidth: "26ch" }} data-fade="intro" data-delay="0.3">
            {p.sideText.replace(/\.$/, "")}.
          </p>
          <dl className="cs-meta" data-fade="intro" data-delay="0.45">
            <div>
              <dt className="mk">Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt className="mk">Role</dt>
              <dd>{p.role}</dd>
            </div>
            <div>
              <dt className="mk">Type</dt>
              <dd>{p.subtitle}</dd>
            </div>
            <div>
              <dt className="mk">Status</dt>
              <dd>
                <span className="accent">●</span> {p.status === "Demo" ? "Live demo" : p.status}
              </dd>
            </div>
            <div className="cs-links">
              {p.liveSiteUrl && (
                <Btn href={p.liveSiteUrl} variant="accent" external>
                  Live site
                </Btn>
              )}
              {p.repositoryUrl && (
                <Btn href={p.repositoryUrl} variant="ghost" external>
                  Source on GitHub
                </Btn>
              )}
            </div>
          </dl>
        </div>
      </header>

      {/* media */}
      <div className="wrap">
        <div className="cs-media" data-clip="">
          {p.video ? (
            <video src={p.video} poster={p.image} autoPlay muted loop playsInline preload="metadata" aria-label={`${p.title} demo video`} data-parallax="0.07" />
          ) : (
            <Image src={p.image} alt={`${p.title} screenshot`} fill sizes="100vw" priority data-parallax="0.07" style={{ objectFit: "cover", objectPosition: "top", height: "108%", top: "-4%" }} />
          )}
        </div>
      </div>

      {/* overview */}
      <section className="sec" aria-label="Overview" style={{ paddingBottom: "clamp(48px, 6vw, 96px)" }}>
        <div className="wrap">
          <div className="cs-overview">
            <div>
              <p className="mk mk-row" data-fade="">
                Overview
              </p>
              <Split as="h2" text="What it is" className="d-l mt-s" />
              <p className="t-body mt-m" data-fade="">
                {p.description}
              </p>
            </div>
            <div>
              <p className="mk mk-row" data-fade="">
                Outcome
              </p>
              <Split as="h2" text="What shipped" className="d-l mt-s" />
              <p className="t-body mt-m" data-fade="">
                {p.impact}
              </p>
            </div>
          </div>
          {p.metrics.length > 0 && (
            <dl className="metrics" style={{ ["--n" as string]: p.metrics.length }}>
              {p.metrics.map((m, k) => (
                <div className="metric" key={m.label} data-fade="" data-delay={String(k * 0.08)}>
                  <dt className="mk">{m.label}</dt>
                  <dd style={{ margin: 0 }}>
                    <strong>{m.value}</strong>
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* pinned explainer */}
      {p.steps.length > 0 && <Explainer steps={p.steps} title={p.explainerTitle} lead={p.explainerLead} projectId={p.id} />}

      {/* fixes / decisions */}
      {p.fixes && (
        <section className="sec on-paper" aria-label={p.fixesTitle}>
          <div className="wrap">
            <div className="shead">
              <p className="mk mk-row" data-fade="">
                {p.id === "02" ? "Free-tier fixes" : "Decisions"}
              </p>
              <div>
                <Split as="h2" text={p.fixesTitle || ""} className="d-l" />
                <p className="t-body mt-s" style={{ maxWidth: "52ch" }} data-fade="">
                  {p.fixesLead}
                </p>
              </div>
            </div>
            <div className="fixes">
              {p.fixes.map((f, k) => (
                <div className="fix" key={f.title} data-fade="" data-delay={String((k % 3) * 0.08)}>
                  <div className="fix-n mk">
                    <span>{String(k + 1).padStart(2, "0")}</span>
                    <span>{p.title}</span>
                  </div>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* stack */}
      <section className="sec--tight sec" aria-label="Stack">
        <div className="wrap">
          <p className="mk mk-row" data-fade="">
            Stack
          </p>
          <ul className="stack-list mt-m" data-fade="">
            {p.tools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="chips mt-m" data-fade="">
            {p.tags.map((t) => (
              <span className="chip" key={t}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* next project */}
      <Link href={`/work/${next.slug}`} className="next" aria-label={`Next project: ${next.title}`}>
        <div className="next-media" aria-hidden="true">
          <Image src={next.image} alt="" fill sizes="100vw" />
        </div>
        <div className="wrap">
          <p className="mk mk-row">Next project · {next.num}</p>
          <p className="d-xl">{next.title}</p>
          <span className="link-u t-body" style={{ color: "var(--c-on-ink)" }}>
            {next.sideText} <Arrow />
          </span>
        </div>
      </Link>

      <ContactSection marker="Contact" title="Want something like this?" />
    </article>
  );
}
