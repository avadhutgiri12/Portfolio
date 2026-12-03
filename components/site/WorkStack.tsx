"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { FEATURED } from "@/data/site";
import { Arrow } from "./Icons";
import { isReduced } from "./SiteShell";

/**
 * Selected work as a pinned stack: the section holds still while each next
 * case study slides up over the last, which shrinks back and dims.
 */
export default function WorkStack() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || isReduced()) return;
    const cards = gsap.utils.toArray<HTMLElement>(".scard", el);
    const dims = gsap.utils.toArray<HTMLElement>(".scard-dim", el);
    const counter = el.querySelector(".stack-count b");
    const ctx = gsap.context(() => {
      gsap.set(cards.slice(1), { yPercent: 150 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${(cards.length - 1) * window.innerHeight * 0.9}`,
          pin: true,
          scrub: 0.4,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (s) => {
            if (counter) counter.textContent = String(Math.min(cards.length, Math.floor(s.progress * (cards.length - 1) + 0.5) + 1)).padStart(2, "0");
          },
        },
      });
      cards.slice(1).forEach((c, i) => {
        tl.to(c, { yPercent: 0, duration: 1 }, i)
          .to(cards[i], { scale: 0.92, yPercent: -3, duration: 1 }, i)
          .to(dims[i], { opacity: 0.6, duration: 1 }, i);
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="stack" ref={ref}>
      <div className="stack-inner">
        <div className="wrap">
          <div className="stack-cards">
            {FEATURED.map((p, i) => (
              <article className="scard" key={p.id} style={{ zIndex: i + 1 }}>
                <div className="scard-info">
                  <div className="scard-top mk">
                    <span>
                      <b>{p.num}</b> / {p.category}
                    </span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="scard-title">{p.title}</h3>
                  <p className="scard-sub">{p.sideText.replace(/\.$/, "")}.</p>
                  <div className="chips">
                    {p.tools.slice(0, 5).map((t) => (
                      <span className="chip" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="scard-go">
                    <Link href={`/work/${p.slug}`} className="btn btn--accent">
                      Read the case study
                      <span className="btn-ico">
                        <Arrow />
                      </span>
                    </Link>
                  </div>
                  <div className="scard-num" aria-hidden="true">
                    {p.num}
                  </div>
                </div>
                <div className="scard-media">
                  <Image src={p.image} alt={`${p.title} preview`} fill sizes="(max-width: 860px) 100vw, 55vw" style={{ objectPosition: p.id === "03" ? "left top" : "center 30%" }} />
                </div>
                <div className="scard-dim" />
              </article>
            ))}
          </div>
        </div>
      </div>
      <p className="stack-count mk" aria-hidden="true">
        <b>01</b> / {String(FEATURED.length).padStart(2, "0")}
      </p>
    </div>
  );
}
