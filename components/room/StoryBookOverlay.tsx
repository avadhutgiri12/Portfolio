"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Compass, Cpu, Layers, Sparkles, Trophy, X } from "lucide-react";
import { ROOM_DATA, STORY_CHAPTERS } from "@/data/roomContent";

interface StoryBookOverlayProps {
  onClose: () => void;
}

const ICONS = {
  spark: Sparkles,
  layers: Layers,
  cpu: Cpu,
  trophy: Trophy,
  compass: Compass,
};

export default function StoryBookOverlay({ onClose }: StoryBookOverlayProps) {
  // 0 = closed cover/TOC, 1..5 = chapters, 6 = back cover
  const [page, setPage] = useState(0);
  const [flipping, setFlipping] = useState<"next" | "prev" | null>(null);

  const goTo = (nextPage: number) => {
    if (nextPage === page || nextPage < 0 || nextPage > STORY_CHAPTERS.length + 1) return;
    setFlipping(nextPage > page ? "next" : "prev");
    window.setTimeout(() => {
      setPage(nextPage);
      setFlipping(null);
    }, 180);
  };

  const chapter = page >= 1 && page <= STORY_CHAPTERS.length ? STORY_CHAPTERS[page - 1] : null;
  const Icon = chapter ? ICONS[chapter.icon] : Sparkles;

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="About me story book" onClick={onClose}>
      <div className="rm-book-shell" onClick={(e) => e.stopPropagation()}>
        <div className="rm-book-topbar">
          <span>
            <strong>About me</strong> · {ROOM_DATA.profile.name}
          </span>
          <button type="button" className="rm-close-pill" onClick={onClose} aria-label="Close book">
            Close <X size={14} />
          </button>
        </div>

        <div className={`rm-book-stage${flipping ? ` is-flipping-${flipping}` : ""}`}>
          {page === 0 ? (
            <div className="rm-book-spread">
              <div className="rm-book-page rm-book-left is-intro">
                <span className="rm-book-eyebrow">MEMOIR · 2020–2027</span>
                <h2 className="rm-serif-book-title">About me</h2>
                <p className="rm-book-sub">
                  Five short chapters on how I started building, the systems I shipped, and where I&apos;m headed next.
                </p>
                <button type="button" className="rm-book-open-btn" onClick={() => goTo(1)}>
                  Open my story →
                </button>
              </div>
              <div className="rm-book-page rm-book-right">
                <span className="rm-book-eyebrow">CONTENTS</span>
                <ul className="rm-book-toc">
                  {STORY_CHAPTERS.map((c, i) => (
                    <li key={c.number}>
                      <button type="button" onClick={() => goTo(i + 1)}>
                        <span className="rm-mono">{c.number}</span>
                        <span>{c.title}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : page === STORY_CHAPTERS.length + 1 ? (
            <div className="rm-book-backcover">
              <div className="rm-backcover-card">
                <span className="rm-book-eyebrow">THE END</span>
                <h2>About me</h2>
                <p>★</p>
                <small>{ROOM_DATA.profile.name} · {ROOM_DATA.profile.place}</small>
                <button type="button" className="rm-book-open-btn" onClick={onClose}>
                  Close book
                </button>
              </div>
            </div>
          ) : (
            chapter && (
              <div className="rm-book-spread">
                <div className="rm-book-page rm-book-left is-chapter">
                  <span className="rm-book-eyebrow">
                    CHAPTER {chapter.number} OF {String(STORY_CHAPTERS.length).padStart(2, "0")}
                  </span>
                  <div className="rm-book-chapter-big">
                    <span className="rm-book-num">{chapter.number}</span>
                    <h2>{chapter.title}</h2>
                    <div className="rm-book-rule" />
                  </div>
                  <div className="rm-book-ico">
                    <Icon size={28} strokeWidth={1.35} />
                  </div>
                </div>
                <div className="rm-book-page rm-book-right is-prose">
                  <span className="rm-book-eyebrow">
                    {chapter.number} · {chapter.title.toUpperCase()}
                  </span>
                  <p className="rm-book-first">
                    <span className="rm-dropcap">{chapter.dropCap}</span>
                    {chapter.paragraphs[0]}
                  </p>
                  {chapter.paragraphs.slice(1).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            )
          )}
        </div>

        <div className="rm-book-controls">
          <button type="button" disabled={page === 0} onClick={() => goTo(page - 1)}>
            <ChevronLeft size={15} /> Previous
          </button>
          <span className="rm-mono">
            {page === 0
              ? "Contents"
              : page > STORY_CHAPTERS.length
                ? "Back cover"
                : `Chapter ${page} of ${STORY_CHAPTERS.length}`}
          </span>
          <button
            type="button"
            onClick={() => (page >= STORY_CHAPTERS.length + 1 ? onClose() : goTo(page + 1))}
            className="is-next"
          >
            {page >= STORY_CHAPTERS.length + 1 ? "Close book" : "Next"} <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
