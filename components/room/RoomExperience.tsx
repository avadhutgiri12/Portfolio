"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { STATIONS, type StationId } from "@/data/roomContent";
import {
  createRoomScene,
  type HotspotId,
  type ProjectedHotspot,
  type RoomSceneHandle,
} from "@/lib/three/roomScene";
import RoomChrome from "./RoomChrome";
import MonitorOverlay, { type MonitorFolder } from "./MonitorOverlay";
import { JourneyOverlay, LimitsOverlay, PhotoStripOverlay } from "./WallOverlays";
import NoticeOverlay from "./NoticeOverlay";
import StoryBookOverlay from "./StoryBookOverlay";
import LettersOverlay from "./LettersOverlay";
import LinkQuestConsole from "./LinkQuestConsole";
import NotesDrawer from "./NotesDrawer";
import ResumeOverlay from "./ResumeOverlay";

type ActiveOverlay =
  | null
  | { kind: "monitor"; folder: MonitorFolder; projectSlug?: string | null }
  | { kind: "journey" }
  | { kind: "limits" }
  | { kind: "photos" }
  | { kind: "notice"; noteIndex?: number }
  | { kind: "notes" }
  | { kind: "book" }
  | { kind: "letters" }
  | { kind: "console" }
  | { kind: "resume" };

const HOTSPOT_STATION: Partial<Record<HotspotId, StationId>> = {
  monitor: "monitor",
  journey: "wall",
  limits: "wall",
  photos: "wall",
  notice: "notice",
  book: "bookshelf",
  lamp: "bookshelf",
  letters: "letters",
  console: "console",
};

export default function RoomExperience() {
  const searchParams = useSearchParams();
  const stationParam = searchParams.get("station") as StationId | null;
  const projectParam = searchParams.get("project");
  const folderParam = searchParams.get("folder") as MonitorFolder | null;
  const openParam = searchParams.get("open");
  const hasDeepLink = Boolean(stationParam || projectParam || folderParam || openParam);

  const initialStation: StationId =
    stationParam ?? (projectParam || folderParam ? "monitor" : "hero");
  const initialStationIdx = Math.max(
    0,
    STATIONS.findIndex((s) => s.id === initialStation),
  );
  const initialProgress = initialStationIdx / (STATIONS.length - 1);
  const initialOverlay: ActiveOverlay = projectParam
    ? { kind: "monitor", folder: "cases", projectSlug: projectParam }
    : folderParam
      ? { kind: "monitor", folder: folderParam }
      : openParam === "notes"
        ? { kind: "notes" }
        : stationParam === "monitor"
          ? { kind: "monitor", folder: "home" }
          : stationParam === "console"
            ? { kind: "console" }
            : null;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<RoomSceneHandle | null>(null);
  const hotspotRefs = useRef<Partial<Record<HotspotId, HTMLButtonElement | null>>>({});
  const progressRef = useRef(initialProgress);
  const overlayRef = useRef<ActiveOverlay>(initialOverlay);

  const [bootProgress, setBootProgress] = useState(hasDeepLink ? 1 : 0);
  const [bootDone, setBootDone] = useState(hasDeepLink);
  const [progress, setProgress] = useState(initialProgress);
  const [lampOn, setLampOn] = useState(true);
  const [overlay, setOverlay] = useState<ActiveOverlay>(initialOverlay);

  const maxIdx = STATIONS.length - 1;
  const activeIdx = Math.min(maxIdx, Math.max(0, Math.round(progress * maxIdx)));
  const activeStation = STATIONS[activeIdx].id;
  const activeStationRef = useRef<StationId>("hero");

  useEffect(() => {
    activeStationRef.current = activeStation;
  }, [activeStation]);

  useEffect(() => {
    overlayRef.current = overlay;
    sceneRef.current?.setOverlayOpen(overlay !== null);
  }, [overlay]);

  useEffect(() => {
    sceneRef.current?.setLampOn(lampOn);
  }, [lampOn]);

  const setProgressClamped = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(1, next));
      progressRef.current = clamped;
      setProgress(clamped);
      sceneRef.current?.setProgress(clamped);
    },
    [],
  );

  const jumpToStation = useCallback(
    (idx: number) => {
      setProgressClamped(idx / maxIdx);
    },
    [maxIdx, setProgressClamped],
  );

  const handleSelectHotspot = useCallback(
    (id: HotspotId) => {
      if (id === "lamp") {
        setLampOn((on) => !on);
        return;
      }
      const stIdx = STATIONS.findIndex((s) => s.id === HOTSPOT_STATION[id]);
      if (stIdx >= 0) jumpToStation(stIdx);

      switch (id) {
        case "monitor":
          setOverlay({ kind: "monitor", folder: "home" });
          break;
        case "journey":
          setOverlay({ kind: "journey" });
          break;
        case "limits":
          setOverlay({ kind: "limits" });
          break;
        case "photos":
          setOverlay({ kind: "photos" });
          break;
        case "notice":
          setOverlay({ kind: "notice", noteIndex: 0 });
          break;
        case "book":
          setOverlay({ kind: "book" });
          break;
        case "letters":
          setOverlay({ kind: "letters" });
          break;
        case "console":
          setOverlay({ kind: "console" });
          break;
      }
    },
    [jumpToStation],
  );

  // Boot Three.js scene
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handle = createRoomScene(canvas, {
      reduced,
      onBootProgress(p, done) {
        setBootProgress(p);
        if (done) setBootDone(true);
      },
      onSelectHotspot(id) {
        handleSelectHotspot(id);
      },
      onHotspots(map: Record<HotspotId, ProjectedHotspot>) {
        const curStation = activeStationRef.current;
        const refs = hotspotRefs.current;
        (Object.keys(map) as HotspotId[]).forEach((id) => {
          const el = refs[id];
          if (!el) return;
          const pt = map[id];
          const relevant =
            curStation !== "hero" && HOTSPOT_STATION[id] === curStation;
          const show = pt.visible && relevant && !overlayRef.current;
          el.style.transform = `translate3d(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
          el.style.opacity = show ? "1" : "0";
          el.style.pointerEvents = show ? "auto" : "none";
        });
      },
    });
    sceneRef.current = handle;
    if (hasDeepLink) {
      handle.skipBoot();
      handle.setProgress(progressRef.current);
      handle.setOverlayOpen(overlayRef.current !== null);
    }

    const ro = new ResizeObserver(() => handle.resize());
    ro.observe(canvas.parentElement || canvas);

    return () => {
      ro.disconnect();
      handle.dispose();
      sceneRef.current = null;
    };
  }, [handleSelectHotspot, hasDeepLink]);

  // Smooth wheel + touch + keyboard room navigation
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (overlayRef.current) return;
      e.preventDefault();
      setProgressClamped(progressRef.current + e.deltaY * 0.00055);
    };

    let touchY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (overlayRef.current) return;
      const dy = touchY - e.touches[0].clientY;
      touchY = e.touches[0].clientY;
      setProgressClamped(progressRef.current + dy * 0.0014);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && overlayRef.current) {
        setOverlay(null);
        return;
      }
      if (overlayRef.current) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        const cur = Math.round(progressRef.current * maxIdx);
        jumpToStation(Math.min(maxIdx, cur + 1));
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        const cur = Math.round(progressRef.current * maxIdx);
        jumpToStation(Math.max(0, cur - 1));
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKey);
    };
  }, [jumpToStation, maxIdx, setProgressClamped]);

  const handleOverlayAction = (action: "notes" | "services" | "console") => {
    if (action === "notes") setOverlay({ kind: "notes" });
    else if (action === "services") {
      jumpToStation(1);
      setOverlay({ kind: "monitor", folder: "services" });
    } else if (action === "console") {
      jumpToStation(6);
      setOverlay({ kind: "console" });
    }
  };

  return (
    <div className="rm-root">
      <canvas ref={canvasRef} className="rm-canvas" aria-label="Interactive 3D portfolio room" />
      <div className="rm-vignette" aria-hidden="true" />

      <RoomChrome
        bootDone={bootDone}
        bootProgress={bootProgress}
        activeStation={activeStation}
        progress={progress}
        lampOn={lampOn}
        overlayOpen={overlay !== null}
        hotspotRefs={hotspotRefs}
        onJumpStation={jumpToStation}
        onOpenResume={() => setOverlay({ kind: "resume" })}
        onSkipBoot={() => sceneRef.current?.skipBoot()}
        onSelectHotspot={handleSelectHotspot}
        onToggleLamp={() => setLampOn((on) => !on)}
      />

      {overlay?.kind === "monitor" && (
        <MonitorOverlay
          initialFolder={overlay.folder}
          initialProjectSlug={overlay.projectSlug}
          onClose={() => setOverlay(null)}
          onOpenNotes={() => setOverlay({ kind: "notes" })}
          onOpenConsole={() => {
            jumpToStation(6);
            setOverlay({ kind: "console" });
          }}
        />
      )}
      {overlay?.kind === "journey" && <JourneyOverlay onClose={() => setOverlay(null)} />}
      {overlay?.kind === "limits" && <LimitsOverlay onClose={() => setOverlay(null)} />}
      {overlay?.kind === "photos" && <PhotoStripOverlay onClose={() => setOverlay(null)} />}
      {overlay?.kind === "notice" && (
        <NoticeOverlay
          initialIndex={overlay.noteIndex}
          onClose={() => setOverlay(null)}
          onAction={handleOverlayAction}
        />
      )}
      {overlay?.kind === "notes" && <NotesDrawer onClose={() => setOverlay(null)} />}
      {overlay?.kind === "book" && <StoryBookOverlay onClose={() => setOverlay(null)} />}
      {overlay?.kind === "letters" && (
        <LettersOverlay onClose={() => setOverlay(null)} onAction={handleOverlayAction} />
      )}
      {overlay?.kind === "console" && <LinkQuestConsole onClose={() => setOverlay(null)} />}
      {overlay?.kind === "resume" && <ResumeOverlay onClose={() => setOverlay(null)} />}
    </div>
  );
}
