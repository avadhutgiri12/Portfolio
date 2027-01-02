"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { DESK_LETTERS } from "@/data/roomContent";

interface LettersOverlayProps {
  onClose: () => void;
  onAction?: (action: "services" | "console" | "notes") => void;
}

export default function LettersOverlay({ onClose, onAction }: LettersOverlayProps) {
  const [idx, setIdx] = useState(0);
  const letter = DESK_LETTERS[idx];
  const prev = () => setIdx((i) => (i - 1 + DESK_LETTERS.length) % DESK_LETTERS.length);
  const next = () => setIdx((i) => (i + 1) % DESK_LETTERS.length);

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Highlights and desk notes" onClick={onClose}>
      <div className="rm-letter-card" onClick={(e) => e.stopPropagation()}>
        <div className="rm-letter-top">
          <span className="rm-letter-kicker">{letter.label}</span>
          <button type="button" className="rm-close-pill light" onClick={onClose} aria-label="Close letters">
            Exit <X size={13} />
          </button>
        </div>

        <blockquote className="rm-letter-quote">&ldquo;{letter.quote}&rdquo;</blockquote>

        <div className="rm-letter-author">
          <strong>{letter.author}</strong>
          <span>{letter.role}</span>
        </div>

        {letter.ctaLabel && letter.ctaType && (
          <button
            type="button"
            className="rm-letter-cta"
            onClick={() => onAction?.(letter.ctaType!)}
          >
            {letter.ctaLabel} →
          </button>
        )}

        <div className="rm-letter-foot">
          <button type="button" onClick={prev} className="rm-letter-nav">
            <ChevronLeft size={15} /> Previous
          </button>
          <div className="rm-letter-dots">
            {DESK_LETTERS.map((l, i) => (
              <button
                key={l.id}
                type="button"
                aria-label={`Read note ${i + 1}`}
                className={i === idx ? "active" : ""}
                onClick={() => setIdx(i)}
              />
            ))}
          </div>
          <button type="button" onClick={next} className="rm-letter-nav is-primary">
            Next <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
