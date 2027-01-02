"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { JOURNEY_TIMELINE, LIMITS_POSTER, PHOTO_STRIP } from "@/data/roomContent";

export function JourneyOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="My journey so far" onClick={onClose}>
      <div className="rm-journey-poster" onClick={(e) => e.stopPropagation()}>
        <div className="rm-journey-head">
          <div>
            <h2>MY JOURNEY SO FAR</h2>
            <p>From curiosity to live ML systems and full-stack web apps</p>
          </div>
          <div className="rm-journey-head-right">
            <span className="rm-mono">2020 — PRESENT</span>
            <button type="button" className="rm-close-pill dark" onClick={onClose} aria-label="Close journey timeline">
              Exit <X size={14} />
            </button>
          </div>
        </div>
        <div className="rm-journey-track">
          {JOURNEY_TIMELINE.map((item) => (
            <div key={item.year} className={`rm-journey-col${item.badge ? " is-now" : ""}`}>
              <span className="rm-journey-tag">{item.tag}</span>
              <div className="rm-journey-year">
                {item.year}
                {item.badge && <span className="rm-now-badge">{item.badge}</span>}
              </div>
              <div className="rm-journey-dot" />
              <h3>{item.title}</h3>
              <p className="rm-journey-org">{item.org}</p>
              <p className="rm-journey-detail">{item.detail}</p>
            </div>
          ))}
        </div>
        <div className="rm-journey-foot">
          <span>COMPUTER SCIENCE</span>
          <span>MACHINE LEARNING</span>
          <span>FULL-STACK WEB</span>
          <span className="active">@TECHIE.ADDY</span>
        </div>
      </div>
    </div>
  );
}

export function LimitsOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Limits poster" onClick={onClose}>
      <div className="rm-limits-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rm-limits-art">
          <span className="rm-limits-sub">{LIMITS_POSTER.subline}</span>
          <h2>{LIMITS_POSTER.headline}</h2>
          <p>{LIMITS_POSTER.caption}</p>
          <div className="rm-limits-stats">
            {LIMITS_POSTER.stats.map((s) => (
              <div key={s.label}>
                <strong>{s.value}</strong>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <button type="button" className="rm-pill-btn rm-exit-bottom" onClick={onClose}>
          Exit <X size={14} />
        </button>
      </div>
    </div>
  );
}

export function PhotoStripOverlay({ onClose }: { onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const slide = PHOTO_STRIP[idx];
  const prev = () => setIdx((i) => (i - 1 + PHOTO_STRIP.length) % PHOTO_STRIP.length);
  const next = () => setIdx((i) => (i + 1) % PHOTO_STRIP.length);

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={onClose}>
      <div className="rm-photo-modal" onClick={(e) => e.stopPropagation()}>
        <div className="rm-polaroid-frame">
          <div className="rm-polaroid-img-wrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={slide.src} alt={slide.title} />
          </div>
          <div className="rm-polaroid-cap">
            <strong>{slide.title}</strong>
            <span>{slide.caption}</span>
          </div>
        </div>
        <div className="rm-nav-bar">
          <button type="button" onClick={prev} aria-label="Previous photo">
            <ChevronLeft size={15} /> Previous
          </button>
          <span className="rm-mono">
            {idx + 1} / {PHOTO_STRIP.length}
          </span>
          <button type="button" onClick={onClose} className="is-exit">
            Exit <X size={13} />
          </button>
          <button type="button" onClick={next} aria-label="Next photo">
            Next <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
