"use client";

import Link from "next/link";
import { NAV, PROFILE, SOCIALS } from "@/data/site";

type FLink = { label: string; href: string };

export type FooterProps = {
  /** first column, under "Based in" */
  blurb?: string;
  pages?: FLink[];
  /** extra internal link at the end of "Elsewhere" */
  crossLink?: FLink;
  /** the oversized sign-off, second word in the accent */
  word?: [string, string];
  copyright?: string;
  tagline?: string;
};

export default function Footer({
  blurb = `${PROFILE.place}. Open to internships and freelance projects.`,
  pages = [{ label: "Home", href: "/" }, ...NAV],
  crossLink = { label: "techie.addy for business", href: "/business" },
  word = ["Avadhut", "Giri"],
  copyright = `© 2026 ${PROFILE.name}`,
  tagline = "Design · Development · ML",
}: FooterProps) {
  return (
    <footer className="foot">
      <div className="wrap">
        <span className="rule" data-line="" />
        <div className="foot-grid mt-m">
          <div>
            <h4 className="mk">Based in</h4>
            <p className="t-body">{blurb}</p>
          </div>
          <div>
            <h4 className="mk">Pages</h4>
            <ul>
              {pages.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mk">Elsewhere</h4>
            <ul>
              {SOCIALS.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href={crossLink.href}>{crossLink.label}</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mk">Write to me</h4>
            <ul>
              <li>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="foot-word" aria-hidden="true">
          <span>{word[0]}</span>
          <span>{word[1]}</span>
        </div>
        <div className="foot-base mk">
          <span>{copyright}</span>
          <span>{tagline}</span>
          <button className="foot-top mk" onClick={() => window.__lenis?.scrollTo(0, { duration: 1.6 })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
