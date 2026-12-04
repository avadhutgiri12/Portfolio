"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { Btn } from "@/components/site/Icons";
import { isReduced } from "@/components/site/SiteShell";
import { BIZ_HERO_DATA } from "@/data/Business";
import { SERVICES_DATA } from "@/data/serviceData";

const N = SERVICES_DATA.length;
const STEP = 360 / N;
// dial geometry (viewBox 0 0 600 600)
const C = 300;
const R_OUT = 286;
const R_TICK = 262;
const R_LABEL = 222;
const R_IN = 168;

/**
 * Business hero. The two title lines rise out of masks letter by letter once
 * the loader is done; the service dial turns with the scroll through the
 * hero, landing one service at a time under the pointer.
 */
export default function BizHomeHero() {
  const secRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const dialRef = useRef<SVGGElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const nameRef = useRef<HTMLAnchorElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sec = secRef.current;
    const title = titleRef.current;
    const dial = dialRef.current;
    if (!sec || !title || !dial) return;
    const reduced = isReduced();
    const labels = Array.from(dial.querySelectorAll<SVGTextElement>(".bh-label"));
    let active = -1;
    const setActive = (i: number) => {
      if (i === active) return;
      active = i;
      labels.forEach((l, k) => l.classList.toggle("on", k === i));
      const s = SERVICES_DATA[i];
      if (numRef.current) numRef.current.textContent = s.number;
      if (nameRef.current) {
        nameRef.current.textContent = s.category;
        nameRef.current.href = `/business/services#${s.id}`;
      }
      if (!reduced && nameRef.current) gsap.fromTo([numRef.current, nameRef.current], { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.5, ease: "expo.out", overwrite: true });
    };
    setActive(0);

    if (reduced) {
      title.removeAttribute("data-hidden");
      return;
    }

    const ctx = gsap.context(() => {
      // masked letter reveal + dial rings drawing in
      const chars = title.querySelectorAll(".bh-ch");
      const rings = sec.querySelectorAll<SVGCircleElement>(".bh-ring");
      rings.forEach((r) => {
        const len = Math.ceil(r.getTotalLength()) + 2;
        r.style.strokeDasharray = `${len}`;
        r.style.strokeDashoffset = `${len}`;
      });
      gsap.set(chars, { yPercent: 115, y: 0 });
      gsap.set(".bh-dial", { autoAlpha: 0, scale: 0.86, rotate: -40 });
      const tl = gsap.timeline({ paused: true });
      tl.add(() => title.removeAttribute("data-hidden"), 0)
        .to(chars, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.035 }, 0)
        .to(".bh-dial", { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.8, ease: "expo.out" }, 0.15)
        .to(rings, { strokeDashoffset: 0, duration: 1.8, ease: "expo.inOut", stagger: 0.12 }, 0.1)
        .fromTo(".bh-tick", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.02, stagger: 0.012 }, 0.4);
      const play = () => tl.play();
      if (window.__pfReady) play();
      else window.addEventListener("pf:ready", play, { once: true });

      // dial: one full turn across the hero's scroll, lands on each service
      const rot = { v: 0 };
      gsap.to(rot, {
        v: (N - 1) / N,
        ease: "none",
        scrollTrigger: {
          trigger: sec,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          onUpdate: () => {
            gsap.set(dial, { rotation: -rot.v * 360, svgOrigin: `${C} ${C}` });
            const i = Math.min(N - 1, Math.round(rot.v * N));
            setActive(i);
            if (barRef.current) gsap.set(barRef.current, { scaleX: rot.v / ((N - 1) / N) });
          },
        },
      });
      // copy eases back a touch as the dial takes over
      gsap.to(".bh-copy", {
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: sec, start: "top top", end: "bottom bottom", scrub: true },
      });
      return () => window.removeEventListener("pf:ready", play);
    }, sec);
    return () => ctx.revert();
  }, []);

  const h = BIZ_HERO_DATA;
  const line = (text: string, accent?: boolean) => (
    <span className={`bh-line${accent ? " accent" : ""}`} aria-hidden="true">
      {text.split("").map((c, i) => (
        <span className="bh-ch" key={i}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </span>
  );

  return (
    <section className="bh" ref={secRef} aria-labelledby="bh-title">
      <div className="bh-sticky">
        <div className="bh-top mk">
          <span className="mk-row">techie.addy · Udgir, IN</span>
          <span className="bh-top-r">Websites · Web apps · AI tools</span>
        </div>
        <div className="wrap bh-grid">
          <div className="bh-copy">
            <p className="mk" data-fade="intro">
              {h.eyebrow}
            </p>
            <h1 className="bh-title" id="bh-title" ref={titleRef} data-hidden="" aria-label={`${h.heading.line1} ${h.heading.line2}`}>
              {line(h.heading.line1)}
              {line(h.heading.line2, true)}
            </h1>
            <span className="bh-badge mk" data-fade="intro" data-delay="0.55">
              <i aria-hidden="true" />
              {h.badge}
            </span>
            <p className="t-body bh-desc" data-fade="intro" data-delay="0.6">
              {h.description}
            </p>
            <div className="bh-actions" data-fade="intro" data-delay="0.7">
              <Btn href={h.actions.primary.href} variant="accent">
                {h.actions.primary.text}
              </Btn>
              <Btn href={h.actions.secondary.href} variant="ghost">
                {h.actions.secondary.text}
              </Btn>
            </div>
          </div>

          <div className="bh-dialwrap">
            <svg className="bh-dial" viewBox="0 0 600 600" role="img" aria-label="Service dial: six services">
              <circle className="bh-ring" cx={C} cy={C} r={R_OUT} />
              <circle className="bh-ring bh-ring--in" cx={C} cy={C} r={R_IN} />
              <g ref={dialRef}>
                {Array.from({ length: 72 }, (_, k) => {
                  const major = k % (72 / N) === 0;
                  const a = ((k * 5 - 90) * Math.PI) / 180;
                  const r1 = major ? R_TICK - 18 : R_TICK - 7;
                  return (
                    <line
                      key={k}
                      className={`bh-tick${major ? " bh-tick--major" : ""}`}
                      x1={C + Math.cos(a) * r1}
                      y1={C + Math.sin(a) * r1}
                      x2={C + Math.cos(a) * R_TICK}
                      y2={C + Math.sin(a) * R_TICK}
                    />
                  );
                })}
                {SERVICES_DATA.map((s, i) => (
                  <text key={s.id} className="bh-label" x={C} y={C - R_LABEL} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${i * STEP} ${C} ${C})`}>
                    {s.dialLabel}
                  </text>
                ))}
                {SERVICES_DATA.map((s, i) => (
                  <text key={s.id + "n"} className="bh-labeln" x={C} y={C - R_LABEL + 30} textAnchor="middle" dominantBaseline="middle" transform={`rotate(${i * STEP} ${C} ${C})`}>
                    {s.number}
                  </text>
                ))}
              </g>
              <path className="bh-pointer" d={`M${C - 9} ${C - R_OUT - 2} L${C + 9} ${C - R_OUT - 2} L${C} ${C - R_OUT + 14} Z`} />
            </svg>
            <div className="bh-readout">
              <span className="mk">Service</span>
              <span className="bh-num" ref={numRef}>
                01
              </span>
              <a className="bh-name link-u" ref={nameRef} href={`/business/services#${SERVICES_DATA[0].id}`}>
                {SERVICES_DATA[0].category}
              </a>
              <span className="bh-bar" aria-hidden="true">
                <span ref={barRef} />
              </span>
            </div>
          </div>
        </div>
        <div className="bh-foot mk wrap">
          <span>Scroll to turn the dial</span>
          <span>{N} services below</span>
        </div>
      </div>
    </section>
  );
}
