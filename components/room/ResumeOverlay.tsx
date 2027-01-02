"use client";

import { Printer, X } from "lucide-react";
import { ROOM_DATA } from "@/data/roomContent";

interface ResumeOverlayProps {
  onClose: () => void;
}

export default function ResumeOverlay({ onClose }: ResumeOverlayProps) {
  const { profile, socials, caseStudies, education, experience, awards } = ROOM_DATA;

  return (
    <div className="rm-modal-backdrop rm-print-backdrop" role="dialog" aria-modal="true" aria-label="Resume and CV" onClick={onClose}>
      <div className="rm-resume-sheet" onClick={(e) => e.stopPropagation()}>
        <div className="rm-resume-actions no-print">
          <button type="button" className="rm-pill-btn is-dark" onClick={() => window.print()}>
            <Printer size={14} /> Print / Save PDF
          </button>
          <button type="button" className="rm-close-pill light" onClick={onClose} aria-label="Close resume">
            Close <X size={14} />
          </button>
        </div>

        <header className="rm-cv-head">
          <div>
            <h1>{profile.name}</h1>
            <p className="rm-cv-role">ML Engineer &amp; Full-Stack Developer</p>
          </div>
          <div className="rm-cv-meta">
            <span>{profile.place}</span>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <span>{socials.map((s) => s.label).join(" · ")}</span>
          </div>
        </header>

        <section className="rm-cv-sec">
          <h2>Selected Projects</h2>
          {caseStudies.map((p) => (
            <div key={p.id} className="rm-cv-item">
              <div className="rm-cv-row">
                <strong>{p.title}</strong>
                <span>{p.year} · {p.subtitle}</span>
              </div>
              <p>{p.impact}</p>
              <small>{p.tools.join(" · ")}</small>
            </div>
          ))}
        </section>

        <section className="rm-cv-sec">
          <h2>Experience</h2>
          {experience.map((e) => (
            <div key={e.title} className="rm-cv-item">
              <div className="rm-cv-row">
                <strong>{e.title} — {e.org}</strong>
                <span>{e.period}</span>
              </div>
              <p>{e.body}</p>
            </div>
          ))}
        </section>

        <section className="rm-cv-sec">
          <h2>Education</h2>
          {education.map((ed) => (
            <div key={ed.period} className="rm-cv-item">
              <div className="rm-cv-row">
                <strong>{ed.degree}</strong>
                <span>{ed.period}</span>
              </div>
              <p>{ed.institution} · {ed.location}</p>
            </div>
          ))}
        </section>

        <section className="rm-cv-sec">
          <h2>Highlights &amp; Awards</h2>
          <ul className="rm-cv-awards">
            {awards.map((a) => (
              <li key={a.title}>
                <strong>{a.big}</strong> — {a.title} ({a.where})
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
