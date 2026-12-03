"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const KEY = "pf-intro";

function markReady() {
  window.__pfReady = true;
  window.dispatchEvent(new Event("pf:ready"));
}

/**
 * Short name reveal that plays once per browser session. The head script in
 * the root layout adds .intro-seen before paint when it already played, so a
 * repeat visit never flashes it.
 */
export default function Loader({ name = "AVADHUT GIRI", meta = "Portfolio · 2026" }: { name?: string; meta?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const seen = document.documentElement.classList.contains("intro-seen");
    if (!el || seen) {
      markReady();
      return;
    }
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {}
    const count = el.querySelector(".loader-count");
    const n = { v: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        el.style.display = "none";
        document.documentElement.classList.add("intro-seen");
      },
    });
    tl.fromTo(el.querySelectorAll(".loader-name span"), { yPercent: 105, y: 0 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.035 }, 0.1)
      .to(el.querySelector(".loader-bar"), { scaleX: 1, duration: 1.1, ease: "expo.inOut" }, 0.15)
      .to(n, { v: 100, duration: 1.1, ease: "expo.inOut", onUpdate: () => count && (count.textContent = String(Math.round(n.v)).padStart(3, "0")) }, 0.15)
      .add(markReady, 1.35)
      .to(el.querySelector(".loader-in"), { yPercent: -30, autoAlpha: 0, duration: 0.7, ease: "expo.in" }, 1.3)
      .to(el, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.9, ease: "expo.inOut" }, 1.45);
    return () => {
      tl.kill();
    };
  }, []);

  const letters = name.split("");
  return (
    <div className="loader" ref={ref} aria-hidden="true">
      <div className="loader-in">
        <div className="loader-name">
          {letters.map((l, i) => (
            <span key={i}>
              {l === " " ? "\u00a0" : l}
            </span>
          ))}
        </div>
        <div className="loader-bar" />
        <div className="loader-meta mk">
          <span>{meta}</span>
          <span className="loader-count">000</span>
        </div>
      </div>
    </div>
  );
}
