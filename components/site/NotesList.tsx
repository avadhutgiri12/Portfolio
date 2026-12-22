"use client";

import { useMemo, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Note } from "@/data/notesData";
import { Arrow } from "./Icons";

export default function NotesList({ notes }: { notes: Note[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(notes.map((n) => n.tag)))], [notes]);
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? notes : notes.filter((n) => n.tag === tag);
  const pick = (t: string) => {
    setTag(t);
    requestAnimationFrame(() => {
      gsap.fromTo(".note-row", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.04, ease: "expo.out" });
      ScrollTrigger.refresh();
    });
  };
  const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return (
    <>
      <div className="filters" role="group" aria-label="Filter notes" data-fade="">
        {tags.map((t) => (
          <button key={t} aria-pressed={tag === t} onClick={() => pick(t)}>
            {t}
            {t === "All" ? ` · ${notes.length}` : ""}
          </button>
        ))}
      </div>
      <ol className="notes-list">
        {shown.map((n, i) => (
          <li className="note" key={n.slug}>
            <span className="rule" />
            <div className="note-row">
              <span className="mk">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{n.title}</h3>
                <div className="note-tags">
                  <span className="chip">{n.tag}</span>
                  <span className="chip">{n.downloadUrl.toLowerCase().endsWith(".zip") ? "ZIP" : "PDF"} · Free</span>
                </div>
              </div>
              <div>
                <p className="t-body">{n.description}</p>
                <p className="mk mt-s">Added {fmt(n.date)}</p>
              </div>
              <a className="btn btn--accent note-dl" href={n.downloadUrl} download>
                Download
                <span className="btn-ico">
                  <Arrow dir="down" size={14} />
                </span>
              </a>
            </div>
          </li>
        ))}
      </ol>
      <span className="rule" />
    </>
  );
}
