"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Split from "./Split";
import { Btn } from "./Icons";
import { HERO, PROFILE } from "@/data/site";
import type { RideHandle } from "@/lib/three/rideScene";

/**
 * Home hero. The three.js ride is code-split and only fetched once the page
 * is idle; until then (and if WebGL is missing) a painted sunset poster
 * stands in. The scene pauses when the hero scrolls away or the tab hides,
 * and renders a single still frame for reduced motion.
 */
export default function Hero() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const kmRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let handle: RideHandle | null = null;
    let disposed = false;
    let visible = true;
    const sync = () => {
      if (!handle) return;
      if (visible && !document.hidden) handle.start();
      else handle.stop();
    };

    const boot = async () => {
      try {
        const test = document.createElement("canvas");
        if (!test.getContext("webgl2") && !test.getContext("webgl")) return;
        const { createRideScene } = await import("@/lib/three/rideScene");
        if (disposed) return;
        handle = createRideScene(canvas, {
          reduced,
          onKm: (km) => {
            if (kmRef.current) kmRef.current.textContent = km.toFixed(2);
          },
        });
        gsap.to(canvas, { opacity: 1, duration: 1.2, ease: "power2.out" });
        (window as unknown as { __rideReady?: boolean }).__rideReady = true;
        sync();
      } catch (e) {
        console.warn("hero scene unavailable", e);
      }
    };
    const idle = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: object) => number }).requestIdleCallback;
    if (idle) idle(boot, { timeout: 600 });
    else setTimeout(boot, 200);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    io.observe(wrap);
    const onVis = () => sync();
    document.addEventListener("visibilitychange", onVis);
    const ro = new ResizeObserver(() => handle?.resize());
    ro.observe(wrap);
    const onMove = (e: PointerEvent) => {
      handle?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -((e.clientY / window.innerHeight) * 2 - 1));
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    // content drifts up and fades as the hero scrolls away
    let st: gsap.core.Tween | undefined;
    if (!reduced && innerRef.current) {
      st = gsap.to(innerRef.current, {
        yPercent: -14,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom top", scrub: true },
      });
    }

    return () => {
      disposed = true;
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      st?.scrollTrigger?.kill();
      st?.kill();
      handle?.dispose();
    };
  }, []);

  return (
    <section className="hero" ref={wrapRef} aria-labelledby="hero-title">
      <div className="hero-poster" aria-hidden="true" />
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-top mk">
        <span className="mk-row">
          {PROFILE.name} · CS student · Udgir, IN
        </span>
        <span>Web development · Machine learning</span>
      </div>
      <div className="wrap hero-inner" ref={innerRef}>
        <Split as="h1" id="hero-title" text={HERO.headline} accentFrom={HERO.accentFrom} trigger="ready" className="d-xl hero-title" stagger={0.08} />
        <div className="hero-foot">
          <div>
            <p className="t-body" data-fade="intro" data-delay="0.5">
              {HERO.lead}
            </p>
            <div className="hero-actions" data-fade="intro" data-delay="0.65">
              <Btn href="#work" variant="accent">
                See the work
              </Btn>
              <Btn href="/contact" variant="ghost">
                Get in touch
              </Btn>
            </div>
          </div>
          <div className="hero-km" data-fade="intro" data-delay="0.8">
            <strong>
              <span ref={kmRef}>0.00</span> <em>km</em>
            </strong>
            <span className="mk">ridden while you read</span>
          </div>
        </div>
      </div>
    </section>
  );
}
