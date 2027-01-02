"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { STICKY_NOTES } from "@/data/roomContent";

interface NoticeOverlayProps {
  initialIndex?: number;
  onClose: () => void;
  onAction?: (action: "notes" | "services" | "console") => void;
}

export default function NoticeOverlay({ initialIndex = 0, onClose, onAction }: NoticeOverlayProps) {
  const [idx, setIdx] = useState(initialIndex);
  const note = STICKY_NOTES[idx];
  const prev = () => setIdx((i) => (i - 1 + STICKY_NOTES.length) % STICKY_NOTES.length);
  const next = () => setIdx((i) => (i + 1) % STICKY_NOTES.length);

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Notice board note" onClick={onClose}>
      <div className="rm-sticky-wrap" onClick={(e) => e.stopPropagation()}>
        <div
          className="rm-sticky-card"
          style={{
            background: note.bg,
            color: note.ink,
            transform: `rotate(${note.rotate * 0.6}deg)`,
          }}
        >
          <button type="button" className="rm-sticky-x" onClick={onClose} aria-label="Close note">
            <X size={16} />
          </button>
          <span className="rm-sticky-kicker">{note.kicker}</span>
          <h2 className="rm-serif-italic">{note.title}</h2>
          <p>{note.body}</p>
          {note.actionLabel && note.actionType && (
            <button
              type="button"
              className="rm-sticky-action"
              style={{ color: note.ink, borderColor: note.ink }}
              onClick={() => onAction?.(note.actionType!)}
            >
              {note.actionLabel}
            </button>
          )}
        </div>
        <div className="rm-nav-bar">
          <button type="button" onClick={prev}>
            <ChevronLeft size={15} /> Previous
          </button>
          <span className="rm-mono">
            {idx + 1} / {STICKY_NOTES.length}
          </span>
          <button type="button" onClick={next}>
            Next <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
