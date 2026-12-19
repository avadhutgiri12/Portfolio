"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Arrow } from "./Icons";
import { HERO } from "@/data/site";
import type { FluidHandle } from "@/lib/three/fluidSplash";

/**
 * Minimal editorial hero: wide display typography, fluid WebGL ink-splash
 * hover reveal, and clean "AVADHUT" centerpiece text.
 */
export default function Hero() {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nameMainRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nameChars = Array.from(wrap.querySelectorAll<HTMLElement>(".hero-name-char"));
    const roleChars = wrap.querySelectorAll<HTMLElement>(".hero-role-char");

    let fluid: FluidHandle | null = null;
    let disposed = false;
    let visible = true;

    const syncFluid = () => {
      if (!fluid) return;
      if (visible && !document.hidden) fluid.start();
      else fluid.stop();
    };

    const bootFluid = async () => {
      if (!canvas || disposed) return;
      try {
        const { createFluidSplash } = await import("@/lib/three/fluidSplash");
        if (disposed) return;
        fluid = createFluidSplash(canvas, { reduced });
        if (fluid) {
          wrap.classList.add("hero-webgl-ready");
          gsap.to(canvas, { opacity: 1, duration: 0.9, ease: "power2.out" });
          syncFluid();
        }
      } catch (e) {
        console.warn("fluid hero canvas unavailable", e);
      }
    };

    bootFluid();

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncFluid();
    });
    io.observe(wrap);

    const onVis = () => syncFluid();
    document.addEventListener("visibilitychange", onVis);

    const ro = new ResizeObserver(() => fluid?.resize());
    ro.observe(wrap);

    if (reduced) {
      wrap.removeAttribute("data-hero-hidden");
      wrap.classList.add("hero-entered");
      return () => {
        disposed = true;
        io.disconnect();
        ro.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        fluid?.dispose();
      };
    }

    let entranceTl: gsap.core.Timeline | undefined;
    const playEntrance = () => {
      wrap.removeAttribute("data-hero-hidden");
      entranceTl = gsap.timeline({
        onComplete: () => {
          wrap.classList.add("hero-entered");
        },
      });

      entranceTl
        .fromTo(
          nameChars,
          { yPercent: 115, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.05, ease: "expo.out", stagger: 0.045 },
          0.1,
        )
        .fromTo(
          wrap.querySelectorAll("[data-hero-intro]"),
          { y: 20, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.9,
            ease: "expo.out",
            stagger: 0.08,
            clearProps: "transform,opacity,visibility",
          },
          0.18,
        )
        .fromTo(
          roleChars,
          { yPercent: 110, autoAlpha: 0 },
          { yPercent: 0, autoAlpha: 1, duration: 1.0, ease: "expo.out", stagger: 0.032 },
          0.26,
        );
    };

    const onReady = () => playEntrance();
    if (window.__pfReady) playEntrance();
    else window.addEventListener("pf:ready", onReady, { once: true });

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const mainX = nameMainRef.current ? gsap.quickTo(nameMainRef.current, "x", { duration: 0.65, ease: "power3.out" }) : null;
    const mainY = nameMainRef.current ? gsap.quickTo(nameMainRef.current, "y", { duration: 0.65, ease: "power3.out" }) : null;

    const charQuicks = nameChars.map((el) => ({
      el,
      y: gsap.quickTo(el, "y", { duration: 0.42, ease: "power3.out" }),
      scaleX: gsap.quickTo(el, "scaleX", { duration: 0.42, ease: "power3.out" }),
      scaleY: gsap.quickTo(el, "scaleY", { duration: 0.42, ease: "power3.out" }),
      rot: gsap.quickTo(el, "rotation", { duration: 0.48, ease: "power3.out" }),
    }));

    let lettersActive = false;
    const resetLetters = () => {
      if (!lettersActive) return;
      lettersActive = false;
      charQuicks.forEach(({ y, scaleX, scaleY, rot }) => {
        y(0);
        scaleX(1);
        scaleY(1);
        rot(0);
      });
    };

    const onMove = (e: PointerEvent) => {
      fluid?.setPointer(e.clientX, e.clientY);
      if (!finePointer) return;

      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;

      mainX?.(nx * 7);
      mainY?.(ny * 4);

      if (nameMainRef.current && wrap.classList.contains("hero-entered")) {
        const mr = nameMainRef.current.getBoundingClientRect();
        const verticalDist = Math.abs(e.clientY - (mr.top + mr.height * 0.5));
        if (verticalDist < mr.height * 1.6) {
          lettersActive = true;
          const spread = Math.max(120, mr.width * 0.2);
          charQuicks.forEach(({ el, y, scaleX, scaleY, rot }) => {
            const cr = el.getBoundingClientRect();
            const dx = e.clientX - (cr.left + cr.width * 0.5);
            const w = Math.exp(-(dx * dx) / (spread * spread));
            const s = 1 + 0.075 * w;
            y(-12 * w);
            scaleX(s);
            scaleY(s);
            rot(Math.max(-4, Math.min(4, (dx / 65) * w * 2.8)));
          });
        } else {
          resetLetters();
        }
      }
    };

    const onLeave = () => {
      fluid?.clearPointer();
      mainX?.(0);
      mainY?.(0);
      resetLetters();
    };

    wrap.addEventListener("pointerdown", onMove, { passive: true });
    wrap.addEventListener("pointermove", onMove, { passive: true });
    wrap.addEventListener("pointerleave", onLeave);
    wrap.addEventListener("pointercancel", onLeave);

    return () => {
      disposed = true;
      window.removeEventListener("pf:ready", onReady);
      wrap.removeEventListener("pointerdown", onMove);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
      wrap.removeEventListener("pointercancel", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
      ro.disconnect();
      entranceTl?.kill();
      fluid?.dispose();
    };
  }, []);

  const nameLetters = HERO.name.toUpperCase().split("");
  const roleLetters = HERO.role.toUpperCase().split("");

  return (
    <section className="hero" ref={wrapRef} aria-labelledby="hero-title" data-hero-hidden="">
      <div className="hero-ambient" aria-hidden="true" />
      <div className="hero-fallback-splash" aria-hidden="true" />
      <canvas className="hero-fluid-canvas" ref={canvasRef} aria-hidden="true" />

      <div className="wrap hero-inner">
        <div className="hero-top-grid">
          <div className="hero-intro">
            <div className="hero-greeting" data-hero-intro="">
              <span className="hero-greeting-blend">{HERO.greeting}</span>
              <svg
                className="hero-monogram"
                viewBox="0 0 62 56"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 54L27 2H37L59 54H48L32.5 14.5L13 54H2Z"
                  fill="var(--c-accent)"
                />
              </svg>
              <span className="sr-only">{HERO.monogram}</span>
            </div>
            <p className="hero-lead" data-hero-intro="">
              {HERO.lead}
            </p>
          </div>

          <div className="hero-right-col" data-hero-intro="">
            <span className="hero-meta mk">{HERO.meta}</span>
            <a href={HERO.cta.href} className="btn hero-cta" data-magnetic="">
              {HERO.cta.label}
              <span className="btn-ico">
                <Arrow size={14} dir="ne" />
              </span>
            </a>
          </div>
        </div>

        <h1
          id="hero-title"
          className="hero-centerpiece"
          aria-label={`${HERO.name} — ${HERO.role}`}
        >
          <span className="hero-name-main" ref={nameMainRef} aria-hidden="true">
            {nameLetters.map((char, idx) => (
              <span className="hero-char-clip" key={idx}>
                <span className="hero-name-char">{char}</span>
              </span>
            ))}
          </span>
        </h1>

        <div className="hero-role" aria-hidden="true">
          {roleLetters.map((char, idx) => {
            const isAccent = idx >= HERO.roleAccentFrom;
            return (
              <span className={`hero-char-clip${isAccent ? " is-accent" : " is-blend"}`} key={idx}>
                <span className={`hero-role-char${isAccent ? " accent" : ""}`}>
                  {char}
                </span>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
