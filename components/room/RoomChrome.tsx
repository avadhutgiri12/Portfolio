"use client";

import { ArrowDown, Download, Lightbulb, LightbulbOff } from "lucide-react";
import { HERO_COPY, STATIONS, type StationId } from "@/data/roomContent";
import type { HotspotId } from "@/lib/three/roomScene";

interface RoomChromeProps {
  bootDone: boolean;
  bootProgress: number;
  activeStation: StationId;
  progress: number;
  lampOn: boolean;
  overlayOpen: boolean;
  hotspotRefs: React.MutableRefObject<Partial<Record<HotspotId, HTMLButtonElement | null>>>;
  onJumpStation: (idx: number) => void;
  onOpenResume: () => void;
  onSkipBoot: () => void;
  onSelectHotspot: (id: HotspotId) => void;
  onToggleLamp: () => void;
}

export default function RoomChrome({
  bootDone,
  bootProgress,
  activeStation,
  progress,
  lampOn,
  overlayOpen,
  hotspotRefs,
  onJumpStation,
  onOpenResume,
  onSkipBoot,
  onSelectHotspot,
  onToggleLamp,
}: RoomChromeProps) {
  const station = STATIONS.find((s) => s.id === activeStation) ?? STATIONS[0];
  const showHero = bootDone && activeStation === "hero" && !overlayOpen;

  const setHotspotRef = (id: HotspotId) => (el: HTMLButtonElement | null) => {
    hotspotRefs.current[id] = el;
  };

  return (
    <>
      {/* Wireframe boot caption */}
      {!bootDone && (
        <div className="rm-boot-overlay" onClick={onSkipBoot}>
          <p className="rm-boot-text">
            Just a second… Let me get settled
            <span className="rm-boot-dot" />
          </p>
          <div className="rm-boot-bar">
            <span style={{ width: `${Math.round(bootProgress * 100)}%` }} />
          </div>
          <small className="rm-boot-skip">Click anywhere to enter</small>
        </div>
      )}

      {/* Top-right persistent white pill */}
      {bootDone && (
        <button type="button" className="rm-resume-pill" onClick={onOpenResume}>
          <Download size={14} /> Résumé / CV
        </button>
      )}

      {/* Right-side 7-stop vertical rail */}
      {bootDone && !overlayOpen && (
        <nav className="rm-rail" aria-label="Room stations">
          {STATIONS.map((s) => {
            const active = s.id === activeStation;
            return (
              <button
                key={s.id}
                type="button"
                className={`rm-rail-dot${active ? " active" : ""}`}
                onClick={() => onJumpStation(s.index)}
                aria-label={`Go to ${s.label}`}
                title={s.label}
              >
                <span className="rm-rail-label">{s.label}</span>
              </button>
            );
          })}
          <span
            className="rm-rail-progress"
            style={{ top: `${10 + progress * 80}%` }}
            aria-hidden="true"
          />
        </nav>
      )}

      {/* Hero Figma-style typography overlay */}
      <div className={`rm-hero-overlay${showHero ? " visible" : ""}`} aria-hidden={!showHero}>
        <span className="rm-hero-eyebrow">{HERO_COPY.eyebrow}</span>
        <div className="rm-hero-name-box">
          <i className="corner tl" />
          <i className="corner tr" />
          <i className="corner bl" />
          <i className="corner br" />
          <h1>{HERO_COPY.name}</h1>
          {HERO_COPY.tags.map((tag, i) => (
            <span key={tag.label} className={`rm-figma-tag t${i + 1}`} style={{ background: tag.color }}>
              {tag.label}
            </span>
          ))}
        </div>
        <div className="rm-hero-role-box">{HERO_COPY.role}</div>
        <p className="rm-hero-pitch">
          <span>
            {HERO_COPY.chipsLine1.map((p, i) =>
              p.chip ? (
                <mark key={i}>{p.text}</mark>
              ) : (
                <span key={i}>{p.text}</span>
              ),
            )}
          </span>
          <br />
          <span>
            {HERO_COPY.chipsLine2.map((p, i) =>
              p.chip ? (
                <mark key={i}>{p.text}</mark>
              ) : (
                <span key={i}>{p.text}</span>
              ),
            )}
          </span>
        </p>
        <button
          type="button"
          className="rm-scroll-cue"
          onClick={() => onJumpStation(1)}
        >
          {HERO_COPY.scrollPrompt} <ArrowDown size={13} />
        </button>
      </div>

      {/* Projected 3D hotspot pills (positions driven directly via refs in RAF) */}
      <div className={`rm-hotspots${bootDone && !overlayOpen ? " visible" : ""}`}>
        <button
          ref={setHotspotRef("monitor")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("monitor")}
        >
          <span className="dot" /> Open monitor
        </button>
        <button
          ref={setHotspotRef("journey")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("journey")}
        >
          <span className="dot" /> Click to read
        </button>
        <button
          ref={setHotspotRef("limits")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("limits")}
        >
          <span className="dot" /> View poster
        </button>
        <button
          ref={setHotspotRef("photos")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("photos")}
        >
          <span className="dot" /> Photos
        </button>
        <button
          ref={setHotspotRef("notice")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("notice")}
        >
          <span className="dot" /> Click a note to read
        </button>
        <button
          ref={setHotspotRef("book")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("book")}
        >
          <span className="dot" /> Open my story
        </button>
        <button
          ref={setHotspotRef("lamp")}
          type="button"
          className="rm-hotspot is-lamp"
          onClick={onToggleLamp}
        >
          {lampOn ? <LightbulbOff size={12} /> : <Lightbulb size={12} />}
          {lampOn ? "Switch off" : "Switch on"}
        </button>
        <button
          ref={setHotspotRef("letters")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("letters")}
        >
          <span className="dot" /> Click to read
        </button>
        <button
          ref={setHotspotRef("console")}
          type="button"
          className="rm-hotspot"
          onClick={() => onSelectHotspot("console")}
        >
          <span className="dot" /> Play Link Quest
        </button>
      </div>

      {/* Bottom-left frosted station card on non-hero stations */}
      {bootDone && activeStation !== "hero" && !overlayOpen && (
        <div className="rm-station-card">
          <span className="rm-station-eyebrow">{station.eyebrow}</span>
          <h2>{station.title}</h2>
          <p>{station.subtitle}</p>
          {station.hint && (
            <button
              type="button"
              className="rm-station-cta"
              onClick={() => {
                const map: Record<StationId, HotspotId> = {
                  hero: "monitor",
                  monitor: "monitor",
                  wall: "journey",
                  notice: "notice",
                  bookshelf: "book",
                  letters: "letters",
                  console: "console",
                };
                onSelectHotspot(map[activeStation]);
              }}
            >
              {station.hint} →
            </button>
          )}
        </div>
      )}
    </>
  );
}
