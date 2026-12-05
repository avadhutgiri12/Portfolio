"use client";

import Link from "next/link";
import { PROFILE, SOCIALS } from "@/data/site";
import { BIZ_LINKS } from "./Nav";

export default function BizFooter() {
  return (
    <footer className="bz-foot">
      <div className="bz-wrap">
        <span className="bz-line-rule" data-line="" />
        <div className="bz-foot-grid">
          <div>
            <h2 className="bz-mk">techie.addy for business</h2>
            <p>Websites, web apps and AI tools for businesses and organisations. Udgir, Maharashtra, India.</p>
          </div>
          <div>
            <h2 className="bz-mk">Pages</h2>
            <ul>
              {BIZ_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label === "Work" ? "Portfolio" : l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="bz-mk">Elsewhere</h2>
            <ul>
              {SOCIALS.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.label} <span aria-hidden="true">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="bz-mk">Write to me</h2>
            <ul>
              <li>
                <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="bz-sign" aria-hidden="true">
          TECHIE.<b>ADDY</b>
        </p>
        <div className="bz-foot-base">
          <span>© 2026 techie.addy · Avadhut Giri</span>
          <span>Websites · Web apps · AI tools</span>
          <button type="button" onClick={() => (window.__lenis ? window.__lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo(0, 0))}>
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
