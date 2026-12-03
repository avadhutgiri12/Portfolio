"use client";

import { createElement, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { isReduced } from "./SiteShell";

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  /** words from this index on get the accent colour */
  accentFrom?: number;
  /** "scroll": when it enters; "ready": once the intro loader is done */
  trigger?: "scroll" | "ready";
  delay?: number;
  stagger?: number;
  id?: string;
};

/** Masked word reveal: each word rises out of its own clipping box. */
export default function Split({
  text,
  as = "h2",
  className = "",
  accentFrom,
  trigger = "scroll",
  delay = 0,
  stagger = 0.07,
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll<HTMLElement>(".sw-i");
    if (isReduced()) {
      el.removeAttribute("data-split-hidden");
      return;
    }
    let tween: gsap.core.Tween | undefined;
    const play = () => {
      tween = gsap.fromTo(
        words,
        { yPercent: 112, y: 0 },
        {
          yPercent: 0,
          duration: 1.15,
          ease: "expo.out",
          stagger,
          delay,
          onStart: () => el.removeAttribute("data-split-hidden"),
        },
      );
    };
    let st: ScrollTrigger | undefined;
    const onReady = () => play();
    if (trigger === "ready") {
      if (window.__pfReady) play();
      else window.addEventListener("pf:ready", onReady, { once: true });
    } else {
      st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: play });
    }
    return () => {
      window.removeEventListener("pf:ready", onReady);
      st?.kill();
      tween?.kill();
    };
  }, [delay, stagger, trigger]);

  const words = text.split(" ");
  return createElement(
    as,
    { ref, className: `split ${className}`, "aria-label": text, "data-split-hidden": "", id },
    words.map((w, i) => (
      <span key={i} aria-hidden="true">
        <span className="sw">
          <span className={`sw-i${accentFrom !== undefined && i >= accentFrom ? " accent" : ""}`}>{w}</span>
        </span>
        {i < words.length - 1 ? " " : null}
      </span>
    )),
  );
}
