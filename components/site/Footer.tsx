"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { NAV, PROFILE, SOCIALS } from "@/data/site";

function istTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: PROFILE.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}

export default function Footer() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    setTime(istTime());
    const id = setInterval(() => setTime(istTime()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="foot">
      <div className="wrap">
        <span className="rule" data-line="" />
        <div className="foot-grid mt-m">
          <div>
            <p className="mk mk-row">Local time in Udgir</p>
            <p className="foot-clock" aria-live="off">
              {time} <span className="accent">IST</span>
            </p>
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
