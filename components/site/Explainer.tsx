"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import type { Step } from "@/data/site";
import { isReduced } from "./SiteShell";

/**
 * Pinned, scroll-driven "how it works". The section holds while the reader
 * scrolls; a yellow rail fills node by node down the pipeline and the panel
 * on the right swaps to that step. Everything is one scrubbed timeline, so
 * it runs exactly forwards and backwards with the scroll.
 */
export default function Explainer({ steps, title, lead, projectId }: { steps: Step[]; title: string; lead: string; projectId: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const panels = gsap.utils.toArray<HTMLElement>(".ex-panel", el);
    const dots = gsap.utils.toArray<HTMLElement>(".ex-dot-on", el);
    const nums = gsap.utils.toArray<HTMLElement>(".ex-num", el);
    const labels = gsap.utils.toArray<HTMLElement>(".ex-label", el);
    const bars = gsap.utils.toArray<HTMLElement>(".ex-progress b", el);
    const fill = el.querySelector(".ex-rail-fill");
    const box = el.querySelector(".fall-box");
    const vertical = window.matchMedia("(min-width: 901px)").matches;

    if (isReduced()) {
      gsap.set(panels, { autoAlpha: 0 });
      gsap.set(panels[0], { autoAlpha: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(panels, { autoAlpha: 0, y: 30 });
      gsap.set(panels[0], { autoAlpha: 1, y: 0 });
      gsap.set(dots[0], { scale: 1 });
      gsap.set(nums[0], { color: "#0f0e0c" });
      gsap.set(labels, { opacity: 0.45 });
      gsap.set(labels[0], { opacity: 1 });
      gsap.set(bars[0], { scaleX: 1 });
      const n = steps.length;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${(n - 1) * window.innerHeight * 0.75}`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      if (fill) tl.to(fill, vertical ? { scaleY: 1, duration: n - 1 } : { scaleX: 1, duration: n - 1 }, 0);
      for (let i = 1; i < n; i++) {
        const at = i - 0.5;
        tl.to(panels[i - 1], { autoAlpha: 0, y: -30, duration: 0.3 }, at - 0.15)
          .fromTo(panels[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.3 }, at + 0.1)
          .to(dots[i], { scale: 1, duration: 0.2, ease: "back.out(2)" }, at)
          .to(nums[i], { color: "#0f0e0c", duration: 0.1 }, at)
          .to(labels[i - 1], { opacity: 0.45, duration: 0.2 }, at)
          .to(labels[i], { opacity: 1, duration: 0.2 }, at)
          .to(bars[i], { scaleX: 1, duration: 0.2 }, at);
      }
      // the fall rule step tips the person's box from tall to wide
      const ruleIdx = steps.findIndex((s) => s.key === "rule");
      if (box && ruleIdx > 0) {
        tl.fromTo(box, { width: 44, height: 92, borderColor: "rgba(241,235,223,0.5)" }, { width: 104, height: 40, borderColor: "#ff5a3c", duration: 0.5 }, ruleIdx - 0.2);
      }
      tl.to({}, { duration: 0.4 }, n - 1); // breathing room before unpin
    }, el);
    return () => ctx.revert();
  }, [steps]);

  return (
    <section className="ex" ref={ref} aria-label={title} style={{ ["--n" as string]: steps.length }}>
      <div className="ex-inner wrap">
        <div className="ex-head">
          <div>
            <p className="mk mk-row">How it works</p>
            <h2 className="d-m mt-s">{title}</h2>
          </div>
          <p className="t-body" style={{ maxWidth: "34ch" }}>
            {lead}
          </p>
        </div>
        <div className="ex-grid">
          <ol className="ex-pipe" aria-label="Pipeline">
            <span className="ex-rail" aria-hidden="true" />
            <span className="ex-rail-fill" aria-hidden="true" />
            {steps.map((s, i) => (
              <li className="ex-node" key={s.key}>
                <span className="ex-dot">
                  <span className="ex-dot-on" style={{ transform: "scale(0)" }} />
                  <span className="ex-num">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <span className="ex-label">
                  <strong>{s.node}</strong>
                  <span className="mk">{s.sub}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="ex-panels">
            {steps.map((s, i) => (
              <article className="ex-panel" key={s.key} style={i ? { opacity: 0 } : undefined}>
                <p className="mk">
                  <b>{String(i + 1).padStart(2, "0")}</b> / {String(steps.length).padStart(2, "0")} · {s.node}
                </p>
                <h3 className="d-m">{s.title}</h3>
                <p className="t-body">{s.body}</p>
                {projectId === "02" && s.key === "rule" && (
                  <div className="ex-visual" aria-hidden="true">
                    <div style={{ position: "absolute", left: 24, bottom: 18, display: "flex", alignItems: "flex-end", gap: 18 }}>
                      <div
                        className="fall-box"
                        style={{ width: 44, height: 92, border: "2px dashed rgba(241,235,223,0.5)", borderRadius: 6 }}
                      />
                      <span className="mk">conf &gt; 0.6 and width &gt; height → fall</span>
                    </div>
                  </div>
                )}
                {projectId === "02" && s.key === "alert" && (
                  <div className="ex-visual" aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: 16, padding: "0 22px" }}>
                    <span style={{ width: 40, height: 40, borderRadius: 12, background: "#ff5a3c", display: "grid", placeItems: "center", color: "#0f0e0c", fontWeight: 600 }}>!</span>
                    <span>
                      <strong style={{ display: "block", fontWeight: 500 }}>Fall detected — please check</strong>
                      <span className="mk">CareSight AI · 1 alert per minute per session</span>
                    </span>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="ex-progress" aria-hidden="true">
        {steps.map((s) => (
          <i key={s.key}>
            <b />
          </i>
        ))}
      </div>
    </section>
  );
}
