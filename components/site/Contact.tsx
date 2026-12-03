"use client";

import { useState } from "react";
import Split from "./Split";
import { Arrow } from "./Icons";
import { PROFILE, SOCIALS } from "@/data/site";

const TYPES = ["Website", "Web app", "Machine learning", "AI and automation", "Data and dashboards", "Promo video", "Internship", "Something else"];

/**
 * There is no /api/contact route, so the form composes an email and opens it
 * in the visitor's own mail app (mailto). Nothing is sent from the page.
 */
export function ContactForm({ types = TYPES }: { types?: string[] }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const type = String(f.get("type") || "");
    const msg = String(f.get("message") || "").trim();
    const subject = `${type || "Project"} enquiry from ${name || "your portfolio"}`;
    const body = `${msg}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };
  return (
    <form className="form" onSubmit={onSubmit} aria-label="Contact form">
      <div className="field">
        <label htmlFor="cf-name">Your name</label>
        <input id="cf-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="cf-email">Your email</label>
        <input id="cf-email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="field field--full">
        <label htmlFor="cf-type">What is it about?</label>
        <select id="cf-type" name="type" defaultValue={types[0]}>
          {types.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="field field--full">
        <label htmlFor="cf-msg">Message</label>
        <textarea id="cf-msg" name="message" required placeholder="A few lines about what you need, and by when." />
      </div>
      <div className="form-foot">
        <button type="submit" className="btn btn--ink" data-magnetic="">
          Write the email
          <span className="btn-ico">
            <Arrow />
          </span>
        </button>
        <p className="form-note" role="status">
          {sent ? "Your mail app should open with the message ready to send." : "Opens your mail app with the message filled in."}
        </p>
      </div>
    </form>
  );
}

export default function ContactSection({
  marker = "04 — Contact",
  title = "Let's build the next one.",
  lead = "Open to internships and freelance projects. Tell me what you are building.",
  types,
}: {
  marker?: string;
  title?: string;
  lead?: string;
  types?: string[];
}) {
  return (
    <section className="sec on-accent contact" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <p className="mk mk-row" data-fade="">
          {marker}
        </p>
        <Split as="h2" id="contact-h" text={title} className="d-xl contact-title mt-s" />
        <div className="contact-grid">
          <div data-fade="">
            <p className="t-lead">{lead}</p>
            <a className="contact-email link-u" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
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
            <ContactForm types={types} />
          </div>
        </div>
      </div>
    </section>
  );
}
