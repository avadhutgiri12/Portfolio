"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initEffects } from "@/lib/motion/effects";

declare global {
  interface Window {
    __lenis?: Lenis;
    __pfReady?: boolean;
  }
}

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function isReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * The one smooth-scroll + motion owner for the site.
 * A single Lenis instance is driven by the GSAP ticker (no second rAF loop),
 * and every ScrollTrigger listens to Lenis. Data-attribute effects are
 * (re)built per route inside a gsap.context so navigation never leaks them.
 */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = isReduced();
    const lenis = new Lenis({ autoRaf: false, lerp: 0.1, smoothWheel: !reduced, syncTouch: false, anchors: { offset: 0 } });
    window.__lenis = lenis;
    Object.assign(window, { gsap, ScrollTrigger });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("load", refresh);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    const reduced = isReduced();
    window.__lenis?.scrollTo(0, { immediate: true, force: true });
    let cleanup = () => {};
    const ctx = gsap.context(() => {
      cleanup = initEffects(document, reduced);
    });
    // children built their own triggers first; put all of them in page order
    ScrollTrigger.sort();
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(id);
      cleanup();
      ctx.revert();
    };
  }, [pathname]);

  return <>{children}</>;
}
