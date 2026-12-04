"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Arrow } from "@/components/site/Icons";
import { SERVICES_DATA } from "@/data/serviceData";

/**
 * Sticky service index beside six detailed panels. The index follows the
 * panel in the middle of the screen, and its bar fills as you read through.
 */
export default function ServicePanels() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const panels = Array.from(list.querySelectorAll<HTMLElement>(".b-panel"));
    const triggers = panels.map((p, i) =>
      ScrollTrigger.create({
        trigger: p,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    const bar = barRef.current
      ? gsap.fromTo(barRef.current, { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: list, start: "top 55%", end: "bottom 55%", scrub: true } })
      : undefined;
    return () => {
      triggers.forEach((t) => t.kill());
      bar?.scrollTrigger?.kill();
      bar?.kill();
    };
  }, []);

  useEffect(() => {
    listRef.current?.querySelectorAll(".b-panel").forEach((p, i) => p.classList.toggle("is-on", i === active));
  }, [active]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el || !window.__lenis) return;
    e.preventDefault();
    window.__lenis.scrollTo(el, { offset: -100, duration: 1.2 });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="b-svcx">
      <nav className="b-idx" aria-label="Service index">
        <p className="mk mk-row">Six services</p>
        <ol>
          {SERVICES_DATA.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={i === active ? "true" : undefined} onClick={(e) => go(e, s.id)}>
                <span className="mk">{s.number}</span>
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
        <span className="b-idx-bar" aria-hidden="true">
          <span ref={barRef} />
        </span>
      </nav>
      <ol className="b-panels" ref={listRef} id="service-list">
        {SERVICES_DATA.map((s) => (
          <li className="b-panel" id={s.id} key={s.id} data-fade="">
            <span className="b-panel-num" aria-hidden="true">
              {s.number}
            </span>
            <div className="b-panel-head">
              <span className="mk mk-row">{s.number}</span>
              <span className="mk">{s.category}</span>
            </div>
            <h2 className="d-l">{s.title}</h2>
            <p className="t-lead">{s.description}</p>
            <div className="b-panel-foot">
              <div className="chips">
                {s.tags.map((t) => (
                  <span className="chip" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a className="link-u" href="#contact">
                Start a {s.dialLabel.toLowerCase()} project <Arrow size={14} />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
