"use client";

import { useEffect, useRef, useState } from "react";
import { SERVICES_DATA } from "@/data/serviceData";

/**
 * All six services as open panels beside a sticky numbered index (desktop).
 * The index marks the panel crossing the middle of the screen.
 */
export default function ServiceIndex() {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const panels = Array.from(list.querySelectorAll<HTMLElement>(".bz-panel"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(panels.indexOf(e.target as HTMLElement));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el || !window.__lenis) return;
    e.preventDefault();
    window.__lenis.scrollTo(el, { offset: -110, duration: 1.1 });
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="bz-svcx">
      <nav className="bz-idx" aria-label="Service index">
        <p className="bz-mk">Six services</p>
        <ol>
          {SERVICES_DATA.map((s, i) => (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={i === active ? "true" : undefined} onClick={(e) => go(e, s.id)}>
                <span className="bz-idx-n">{s.number}</span>
                <span>{s.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <ol className="bz-panels" ref={listRef} id="service-list">
        {SERVICES_DATA.map((s) => (
          <li className="bz-panel" id={s.id} key={s.id} data-fade="">
            <div className="bz-panel-top">
              <span className="bz-panel-n bz-serif">{s.number}</span>
              <span className="bz-mk">{s.category}</span>
            </div>
            <h2 className="bz-serif">{s.title}</h2>
            <p>{s.description}</p>
            <div className="bz-panel-foot">
              <div className="bz-tags">
                {s.tags.map((t) => (
                  <span className="bz-tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <a className="bz-ulink" href="#contact">
                Start this project <span aria-hidden="true">→</span>
              </a>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
