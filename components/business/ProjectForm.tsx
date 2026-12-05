"use client";

import { useState } from "react";
import { PROFILE } from "@/data/site";
import { SERVICES_DATA } from "@/data/serviceData";

const CHOICES = [...SERVICES_DATA.map((s) => s.title), "Something else"];

/**
 * Start-a-project form. There is no API route, so it composes an email with
 * the chosen services and opens it in the visitor's mail app (mailto).
 */
export function ProjectForm() {
  const [picked, setPicked] = useState<string[]>([CHOICES[0]]);
  const [sent, setSent] = useState(false);
  const flip = (c: string) => setPicked((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const email = String(f.get("email") || "").trim();
    const msg = String(f.get("message") || "").trim();
    const chosen = CHOICES.filter((c) => picked.includes(c));
    const what = chosen.length ? chosen.join(", ") : "Project";
    const subject = `${what} enquiry from ${name || "techie.addy for business"}`;
    const body = `Services: ${chosen.length ? chosen.join(", ") : "Not sure yet"}\n\n${msg}\n\n— ${name}${email ? ` (${email})` : ""}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="bz-form" onSubmit={onSubmit} aria-label="Start a project">
      <div className="bz-f">
        <label htmlFor="bz-name">Your name</label>
        <input id="bz-name" name="name" autoComplete="name" required />
      </div>
      <div className="bz-f">
        <label htmlFor="bz-email">Your email</label>
        <input id="bz-email" name="email" type="email" autoComplete="email" required />
      </div>
      <fieldset className="bz-f bz-f--full">
        <legend>What is it about?</legend>
        <div className="bz-chips">
          {CHOICES.map((c) => (
            <button type="button" key={c} className="bz-chip" aria-pressed={picked.includes(c)} onClick={() => flip(c)}>
              {c}
            </button>
          ))}
        </div>
      </fieldset>
      <div className="bz-f bz-f--full">
        <label htmlFor="bz-msg">Message</label>
        <textarea id="bz-msg" name="message" required placeholder="A few lines about what you need, and by when." />
      </div>
      <div className="bz-form-foot">
        <button type="submit" className="bz-btn bz-btn--ink">
          Write the email <span aria-hidden="true">→</span>
        </button>
        <small role="status">
          {sent ? "Your mail app should open with the message ready to send." : "Opens your mail app with the message filled in."}
        </small>
      </div>
    </form>
  );
}

export default function ProjectSection() {
  return (
    <section className="bz-sec bz-sec--cta" id="contact" aria-labelledby="bz-contact-h">
      <div className="bz-wrap">
        <div className="bz-cta">
          <div data-fade="">
            <p className="bz-mk">Start a project</p>
            <h2 id="bz-contact-h" className="bz-serif bz-cta-h">
              Let&rsquo;s build <span className="bz-hl">the next one.</span>
            </h2>
            <p className="bz-cta-lead">
              I&rsquo;m taking on new projects now, remote or on-site, big or small. If you have something in mind, let&rsquo;s talk.
            </p>
            <a className="bz-cta-mail" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </div>
          <div data-fade="" data-delay="0.1">
            <ProjectForm />
          </div>
        </div>
      </div>
    </section>
  );
}
