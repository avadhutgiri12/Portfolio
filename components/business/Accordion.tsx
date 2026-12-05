"use client";

import { useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SERVICES_DATA } from "@/data/serviceData";

/**
 * The six services as a numbered accordion. One row is open at a time; the
 * panel's height eases open with a grid-rows transition, and closed panels are
 * inert so their links stay out of the tab order.
 */
export default function ServiceAccordion({ initial = 0 }: { initial?: number }) {
  const [open, setOpen] = useState<number | null>(initial);
  const toggle = (i: number) => {
    setOpen((o) => (o === i ? null : i));
    // page height changes, so scroll-linked reveals below need fresh positions
    window.setTimeout(() => ScrollTrigger.refresh(), 520);
  };
  return (
    <ol className="bz-acc" data-fade="">
      {SERVICES_DATA.map((s, i) => {
        const on = open === i;
        return (
          <li key={s.id} id={s.id} className={on ? "is-open" : undefined}>
            <h3 className="bz-acc-h">
              <button
                type="button"
                className="bz-acc-row"
                aria-expanded={on}
                aria-controls={`${s.id}-panel`}
                id={`${s.id}-btn`}
                onClick={() => toggle(i)}
              >
                <span className="bz-acc-n">{s.number}</span>
                <span className="bz-acc-t">{s.title}</span>
                <span className="bz-acc-cat">{s.category}</span>
                <span className="bz-tog" aria-hidden="true">
                  <i />
                  <i />
                </span>
              </button>
            </h3>
            <div
              className="bz-acc-panel"
              id={`${s.id}-panel`}
              role="region"
              aria-labelledby={`${s.id}-btn`}
              inert={!on}
            >
              <div className="bz-acc-in">
                <div className="bz-acc-body">
                  <p>{s.description}</p>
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
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
