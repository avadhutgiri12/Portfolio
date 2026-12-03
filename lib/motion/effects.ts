"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Opt-in scroll effects, wired by data attributes so pages stay server
 * components. Called once per route by SiteShell inside a gsap.context, so
 * a route change reverts every tween and ScrollTrigger it made.
 *
 *  data-fade            fade + rise when it enters      (data-delay="0.1")
 *  data-line            hairline draws in from the left
 *  data-clip            clip-path reveal, inner <img>/<video> settles
 *  data-parallax="0.2"  drifts against the scroll (fraction of its height)
 *  data-draw            strokes inside an <svg> draw with the scroll
 *  data-magnetic        follows the pointer a little   (desktop only)
 */
export function initEffects(root: ParentNode, reduced: boolean): () => void {
  const cleanups: (() => void)[] = [];
  const q = <T extends Element = HTMLElement>(sel: string) => Array.from(root.querySelectorAll<T>(sel) as NodeListOf<T>);

  if (reduced) {
    q<SVGElement>("[data-draw] path, [data-draw] circle, [data-draw] line").forEach((p) => {
      p.style.strokeDashoffset = "0";
    });
    return () => {};
  }

  q("[data-fade]").forEach((el) => {
    const intro = el.dataset.fade === "intro";
    const tw = gsap.fromTo(
      el,
      { autoAlpha: 0, y: 28 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: "expo.out",
        delay: parseFloat(el.dataset.delay || "0"),
        paused: intro,
        scrollTrigger: intro ? undefined : { trigger: el, start: "top 90%", once: true },
      },
    );
    if (intro) {
      const go = () => tw.play();
      if (window.__pfReady) go();
      else {
        window.addEventListener("pf:ready", go, { once: true });
        cleanups.push(() => window.removeEventListener("pf:ready", go));
      }
    }
  });

  q("[data-line]").forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.4,
        ease: "expo.inOut",
        delay: parseFloat(el.dataset.delay || "0"),
        scrollTrigger: { trigger: el, start: "top 94%", once: true },
      },
    );
  });

  q("[data-clip]").forEach((el) => {
    const inner = el.querySelector("img, video");
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 86%", once: true } });
    tl.fromTo(
      el,
      { clipPath: "inset(100% 0% 0% 0% round 26px)" },
      { clipPath: "inset(0% 0% 0% 0% round 26px)", duration: 1.4, ease: "expo.inOut" },
    );
    if (inner) tl.fromTo(inner, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out" }, 0.1);
  });

  q("[data-parallax]").forEach((el) => {
    const amt = parseFloat(el.dataset.parallax || "0.15");
    gsap.fromTo(
      el,
      { yPercent: -amt * 50 },
      {
        yPercent: amt * 50,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: true },
      },
    );
  });

  q("[data-draw]").forEach((svg) => {
    const strokes = Array.from(svg.querySelectorAll<SVGGeometryElement>("path, circle, line, polyline, ellipse"));
    strokes.forEach((s) => {
      const len = Math.ceil(s.getTotalLength ? s.getTotalLength() : 400) + 2;
      s.style.strokeDasharray = `${len}`;
      s.style.strokeDashoffset = `${len}`;
    });
    gsap.to(strokes, {
      strokeDashoffset: 0,
      ease: "none",
      stagger: 0.04,
      scrollTrigger: {
        trigger: svg,
        start: svg.dataset.drawStart || "top 85%",
        end: svg.dataset.drawEnd || "bottom 45%",
        scrub: 0.6,
      },
    });
  });

  if (window.matchMedia("(pointer: fine)").matches) {
    q("[data-magnetic]").forEach((el) => {
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.3);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.4);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      });
    });
  }

  ScrollTrigger.sort();
  return () => cleanups.forEach((c) => c());
}
