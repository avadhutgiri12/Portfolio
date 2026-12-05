"use client";

import Link from "next/link";
import { NAV, PROFILE, SOCIALS } from "@/data/site";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <span className="rule" data-line="" />
        <div className="foot-grid mt-m">
          <div>
            <h4 className="mk">Based in</h4>
            <p className="t-body">{PROFILE.place}. Open to internships and freelance projects.</p>
          </div>
          <div>
            <h4 className="mk">Pages</h4>
            <ul>
              <li>
                <Link href="/">Home</Link>
              </li>
              {NAV.map((n) => (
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
                <Link href="/business">techie.addy for business</Link>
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
          <span>Avadhut</span>
          <span>Giri</span>
        </div>
        <div className="foot-base mk">
          <span>© 2026 {PROFILE.name}</span>
          <span>Design · Development · ML</span>
          <button className="foot-top mk" onClick={() => window.__lenis?.scrollTo(0, { duration: 1.6 })}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
