"use client";

import { useMemo, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Note } from "@/data/notesData";

const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function NotesBrowser({ notes }: { notes: Note[] }) {
  const tags = useMemo(() => ["All", ...Array.from(new Set(notes.map((n) => n.tag)))], [notes]);
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? notes : notes.filter((n) => n.tag === tag);
  const pick = (t: string) => {
    setTag(t);
    requestAnimationFrame(() => ScrollTrigger.refresh());
  };
  return (
    <>
      <div className="bz-filters" role="group" aria-label="Filter notes" data-fade="">
        {tags.map((t) => (
          <button type="button" key={t} className="bz-chip" aria-pressed={tag === t} onClick={() => pick(t)}>
            {t}
            {t === "All" ? ` · ${notes.length}` : ` · ${notes.filter((n) => n.tag === t).length}`}
          </button>
        ))}
      </div>
      <ol className="bz-notes" key={tag}>
        {shown.map((n, i) => (
          <li className="bz-note" key={n.slug}>
            <span className="bz-note-n">{String(i + 1).padStart(2, "0")}</span>
            <div className="bz-note-main">
              <h2 className="bz-serif">{n.title}</h2>
              <div className="bz-tags">
                <span className="bz-tag">{n.tag}</span>
                <span className="bz-tag">PDF · Free</span>
              </div>
            </div>
            <div className="bz-note-desc">
              <p>{n.description}</p>
              <p className="bz-mk">Added {fmt(n.date)}</p>
            </div>
            <a className="bz-dl" href={n.downloadUrl} download aria-label={`Download ${n.title} (PDF)`}>
              Download <span aria-hidden="true">↓</span>
            </a>
          </li>
        ))}
      </ol>
    </>
  );
}
