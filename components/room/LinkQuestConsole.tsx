"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ExternalLink, Mail, Volume2, VolumeX, X } from "lucide-react";
import { QUEST_HOUSES, ROOM_DATA, type QuestHouse } from "@/data/roomContent";

interface LinkQuestConsoleProps {
  onClose: () => void;
}

const COLS = 11;
const ROWS = 14;
const TILE = 24;
const CANVAS_W = COLS * TILE; // 264
const CANVAS_H = ROWS * TILE; // 336

function playBeep(freq: number, enabled: boolean) {
  if (!enabled || typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.1);
  } catch {
    // ignore audio block
  }
}

export default function LinkQuestConsole({ onClose }: LinkQuestConsoleProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [started, setStarted] = useState(false);
  const [soundOn, setSoundOn] = useState(true);
  const [visited, setVisited] = useState<string[]>([]);
  const [nearHouse, setNearHouse] = useState<QuestHouse | null>(null);
  const playerRef = useRef({ x: 5, y: 12, dir: "up" as "up" | "down" | "left" | "right" });
  const visitedRef = useRef<Set<string>>(new Set());
  const soundRef = useRef(true);
  const nearRef = useRef<QuestHouse | null>(null);

  useEffect(() => {
    soundRef.current = soundOn;
  }, [soundOn]);

  const checkHouse = useCallback((px: number, py: number) => {
    const found =
      QUEST_HOUSES.find((h) => Math.abs(h.x + 0.5 - (px + 0.5)) <= 1.35 && Math.abs(h.y + 0.9 - (py + 0.5)) <= 1.25) ??
      null;
    nearRef.current = found;
    setNearHouse(found);
    if (found && !visitedRef.current.has(found.id)) {
      visitedRef.current.add(found.id);
      setVisited(Array.from(visitedRef.current));
      playBeep(660, soundRef.current);
    }
  }, []);

  const move = useCallback(
    (dx: number, dy: number, dir: "up" | "down" | "left" | "right") => {
      if (!started) return;
      const p = playerRef.current;
      p.dir = dir;
      const nx = Math.max(2, Math.min(COLS - 2, p.x + dx));
      const ny = Math.max(1, Math.min(ROWS - 2, p.y + dy));
      // Keep water column (col 0..1) and house roofs solid
      const blocked = QUEST_HOUSES.some((h) => nx >= h.x && nx <= h.x + 1 && ny === h.y);
      if (!blocked && (nx !== p.x || ny !== p.y)) {
        p.x = nx;
        p.y = ny;
        playBeep(320, soundRef.current);
      }
      checkHouse(p.x, p.y);
    },
    [checkHouse, started],
  );

  const openHouse = useCallback((house: QuestHouse | null) => {
    if (!house) return;
    playBeep(880, soundRef.current);
    if (house.external) window.open(house.url, "_blank", "noopener,noreferrer");
    else window.location.href = house.url;
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!started && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        setStarted(true);
        playBeep(520, soundRef.current);
        return;
      }
      if (!started) return;
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") { e.preventDefault(); move(0, -1, "up"); }
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") { e.preventDefault(); move(0, 1, "down"); }
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") { e.preventDefault(); move(-1, 0, "left"); }
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") { e.preventDefault(); move(1, 0, "right"); }
      if (e.key === "Enter" || e.key === " ") {
        if (nearRef.current) {
          e.preventDefault();
          openHouse(nearRef.current);
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, openHouse, started]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let tick = 0;

    const render = () => {
      tick += 0.06;
      ctx.imageSmoothingEnabled = false;

      if (!started) {
        // Title screen matching video
        const g = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
        g.addColorStop(0, "#cfe9ff");
        g.addColorStop(0.75, "#f2f8ff");
        g.addColorStop(1, "#dff2df");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Clouds
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        ctx.fillRect(24 + Math.sin(tick * 0.4) * 6, 40, 44, 12);
        ctx.fillRect(184 - Math.sin(tick * 0.35) * 6, 62, 52, 12);

        // Grass ground & mushrooms
        ctx.fillStyle = "#6bbf59";
        ctx.fillRect(0, CANVAS_H - 36, CANVAS_W, 36);
        ctx.fillStyle = "#4d913e";
        ctx.fillRect(0, CANVAS_H - 18, CANVAS_W, 18);
        for (const mx of [30, 86, 178, 224]) {
          ctx.fillStyle = "#f4e7d4";
          ctx.fillRect(mx + 4, CANVAS_H - 42, 6, 8);
          ctx.fillStyle = "#dc4444";
          ctx.fillRect(mx, CANVAS_H - 48, 14, 7);
        }

        ctx.textAlign = "center";
        ctx.fillStyle = "#4b71a8";
        ctx.font = "700 10px monospace";
        ctx.fillText("AVADHUT GIRI PRESENTS", CANVAS_W / 2, 92);
        ctx.fillStyle = "#e0f2fe";
        ctx.fillRect(62, 102, 140, 16);
        ctx.fillStyle = "#2563eb";
        ctx.font = "700 9px monospace";
        ctx.fillText("LINK ADVENTURE", CANVAS_W / 2, 113);

        ctx.fillStyle = "#1d4ed8";
        ctx.font = "900 44px monospace";
        ctx.fillText("LINK", CANVAS_W / 2, 164);
        ctx.fillText("QUEST", CANVAS_W / 2, 204);

        ctx.fillStyle = "#475569";
        ctx.font = "700 10px monospace";
        ctx.fillText("ARROW KEYS · WASD", CANVAS_W / 2, 266);
      } else {
        // Playable RPG Village
        ctx.fillStyle = "#76c459";
        ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

        // Waterfront left strip (cols 0..1)
        ctx.fillStyle = "#3b82d6";
        ctx.fillRect(0, 0, TILE * 2 - 4, CANVAS_H);
        ctx.fillStyle = "#60a5fa";
        for (let wy = 0; wy < CANVAS_H; wy += 28) {
          const offset = Math.sin(tick + wy * 0.1) * 3;
          ctx.fillRect(6 + offset, wy + 10, 18, 3);
        }
        // Sandy shoreline
        ctx.fillStyle = "#e5cf9c";
        ctx.fillRect(TILE * 2 - 4, 0, 8, CANVAS_H);

        // Sandy center path + branches to houses
        ctx.fillStyle = "#e2c896";
        ctx.fillRect(5 * TILE, 2 * TILE, TILE, 11 * TILE);
        for (const rowY of [3, 7, 11]) {
          ctx.fillRect(2 * TILE, rowY * TILE + 8, 7 * TILE, 16);
        }

        // Hedge trees along right border
        for (let ty = 12; ty < CANVAS_H; ty += 26) {
          ctx.fillStyle = "#2d6a2d";
          ctx.beginPath();
          ctx.arc(CANVAS_W - 12, ty, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#439943";
          ctx.beginPath();
          ctx.arc(CANVAS_W - 14, ty - 2, 7, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw Houses
        for (const h of QUEST_HOUSES) {
          const hx = h.x * TILE;
          const hy = h.y * TILE;
          const isVis = visitedRef.current.has(h.id);
          // Shadow
          ctx.fillStyle = "rgba(0,0,0,0.18)";
          ctx.fillRect(hx + 2, hy + 28, 42, 8);
          // Walls
          ctx.fillStyle = h.color;
          ctx.fillRect(hx + 2, hy + 10, 40, 22);
          // Roof
          ctx.fillStyle = h.roofColor;
          ctx.fillRect(hx - 2, hy, 48, 13);
          // Door
          ctx.fillStyle = "#5c3a21";
          ctx.fillRect(hx + 17, hy + 20, 10, 12);
          // Label badge
          ctx.fillStyle = isVis ? "#14532d" : "#1e293b";
          ctx.fillRect(hx - 4, hy - 12, 52, 11);
          ctx.fillStyle = "#ffffff";
          ctx.font = "700 8px monospace";
          ctx.textAlign = "center";
          ctx.fillText(h.label, hx + 22, hy - 4);
        }

        // Draw Player Sprite (cute pixel dev)
        const p = playerRef.current;
        const px = p.x * TILE + 12;
        const py = p.y * TILE + 12;
        const bob = Math.sin(tick * 3) * 1.2;
        ctx.fillStyle = "rgba(0,0,0,0.28)";
        ctx.beginPath();
        ctx.ellipse(px, py + 8, 7, 3, 0, 0, Math.PI * 2);
        ctx.fill();
        // Body
        ctx.fillStyle = "#2563eb";
        ctx.fillRect(px - 6, py - 2 + bob, 12, 10);
        // Head
        ctx.fillStyle = "#f2c19c";
        ctx.fillRect(px - 5, py - 10 + bob, 10, 9);
        // Hair
        ctx.fillStyle = "#1e1b24";
        ctx.fillRect(px - 6, py - 12 + bob, 12, 4);
        // Little indicator arrow above player
        ctx.fillStyle = "#facc15";
        ctx.fillRect(px - 2, py - 18 + bob, 4, 3);
      }

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  const score = visited.length * 100;

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Link Quest handheld console" onClick={onClose}>
      <button type="button" className="rm-close-pill rm-console-fab-close" onClick={onClose} aria-label="Close console">
        Close <X size={14} />
      </button>
      <div className="rm-console-layout" onClick={(e) => e.stopPropagation()}>
        {/* Left frosted glass instructions + direct links */}
        <aside className="rm-console-glass">
          <div className="rm-console-glass-head">
            <div>
              <span className="rm-kicker">SAY HI</span>
              <h2>Find me online</h2>
            </div>
            <button type="button" className="rm-close-pill" onClick={onClose} aria-label="Close console">
              <X size={14} />
            </button>
          </div>
          <p className="rm-console-sub">My social links live in this little console.</p>

          <div className="rm-howto">
            <strong>How to play</strong>
            <ol>
              <li>Click <b>START GAME</b> or press Enter</li>
              <li>Walk around with Arrow keys / WASD</li>
              <li>Walk to a house, then press <b>OPEN</b></li>
            </ol>
          </div>

          <div className="rm-direct-links">
            <span className="rm-kicker">OR REACH ME DIRECTLY</span>
            {ROOM_DATA.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noopener noreferrer">
                <span>{s.label}</span>
                <small>{s.handle}</small>
                <ExternalLink size={12} />
              </a>
            ))}
            <a href={`mailto:${ROOM_DATA.profile.email}`}>
              <span>Email</span>
              <small>{ROOM_DATA.profile.email}</small>
              <Mail size={12} />
            </a>
          </div>
        </aside>

        {/* Retro cream handheld console */}
        <div className="rm-handheld">
          <div className="rm-handheld-top">
            <span className="rm-hh-led">● POWER</span>
            <span className="rm-hh-brand">PIXEL-LINK</span>
          </div>

          <div className="rm-handheld-screen-frame">
            {started && (
              <div className="rm-hh-hud">
                <span>SCORE {String(score).padStart(5, "0")}</span>
                <span>VISITED {visited.length}/{QUEST_HOUSES.length}</span>
                <button type="button" onClick={() => setSoundOn((s) => !s)} aria-label="Toggle sound">
                  {soundOn ? <Volume2 size={12} /> : <VolumeX size={12} />}
                </button>
              </div>
            )}

            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              className="rm-hh-canvas"
              onClick={() => !started && setStarted(true)}
            />

            {!started && (
              <button
                type="button"
                className="rm-hh-start-hit"
                onClick={() => {
                  setStarted(true);
                  playBeep(520, soundRef.current);
                }}
              >
                START GAME
              </button>
            )}

            {started && nearHouse && (
              <div className="rm-hh-popup">
                <div>
                  <strong>{nearHouse.label}</strong>
                  <span>{nearHouse.sublabel}</span>
                </div>
                <button type="button" onClick={() => openHouse(nearHouse)}>
                  OPEN
                </button>
              </div>
            )}
          </div>

          <div className="rm-handheld-controls">
            <div className="rm-dpad" aria-label="Direction pad">
              <button type="button" className="up" onClick={() => move(0, -1, "up")} aria-label="Move up">▲</button>
              <button type="button" className="left" onClick={() => move(-1, 0, "left")} aria-label="Move left">◀</button>
              <button type="button" className="right" onClick={() => move(1, 0, "right")} aria-label="Move right">▶</button>
              <button type="button" className="down" onClick={() => move(0, 1, "down")} aria-label="Move down">▼</button>
            </div>
            <div className="rm-ab">
              <button
                type="button"
                className="btn-b"
                onClick={() => (started ? onClose() : setStarted(true))}
                aria-label="Back"
              >
                B
              </button>
              <button
                type="button"
                className="btn-a"
                onClick={() => (!started ? setStarted(true) : openHouse(nearHouse))}
                aria-label="Open"
              >
                A
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
