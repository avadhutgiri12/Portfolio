"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { isReduced } from "./SiteShell";

/** A statement whose words brighten one by one as it scrolls through view. */
export default function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReduced()) return;
    const words = el.querySelectorAll(".sc-w");
    const tween = gsap.fromTo(
      words,
      { opacity: 0.16 },
      {
        opacity: 1,
        ease: "none",
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 48%", scrub: 0.5 },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <p ref={ref} className={`scrub ${className}`} aria-label={text}>
      {text.split(" ").map((w, i, a) => (
        <span key={i} aria-hidden="true">
          <span className="sc-w">{w}</span>
          {i < a.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
}
