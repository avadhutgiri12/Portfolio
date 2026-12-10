"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PRICING_PLANS, type PricingPlan } from "@/data/pricing";

function Check() {
  return (
    <svg className="bz-pr-ic" viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" focusable="false">
      <circle cx="10" cy="10" r="8.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6.4 10.3l2.4 2.4 4.8-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Price({ plan, tag = "p" }: { plan: PricingPlan; tag?: "p" | "div" }) {
  const T = tag;
  return (
    <T className="bz-pr-price">
      <span className="bz-pr-from">{plan.priceNote}</span>
      <span className="bz-pr-amt">
        <span className="bz-serif">{plan.price}</span>
        <span className="bz-pr-per">/ project</span>
      </span>
    </T>
  );
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Accessible popup with every detail of one plan. */
function PlanDialog({ plan, onClose }: { plan: PricingPlan; onClose: (returnFocus?: boolean) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const headId = `bz-pr-dlg-${plan.id}`;

  useEffect(() => {
    closeRef.current?.focus();
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    const prevPad = html.style.paddingRight;
    const gap = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gap > 0) html.style.paddingRight = `${gap}px`;
    window.__lenis?.stop();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose(true);
        return;
      }
      if (e.key !== "Tab" || !ref.current) return;
      const items = Array.from(ref.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      html.style.paddingRight = prevPad;
      window.__lenis?.start();
    };
  }, [onClose]);

  const startProject = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onClose(false);
    // wait one frame so the scroll lock is released before scrolling
    requestAnimationFrame(() => {
      const target = document.getElementById("contact");
      if (!target) return;
      if (window.__lenis) window.__lenis.scrollTo(target, { offset: -90, duration: 1.1 });
      else target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", "#contact");
      const h = target.querySelector<HTMLElement>("h2");
      if (h) {
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
      }
    });
  };

  return (
    <div className="bz-pr-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose(true)}>
      <div ref={ref} className="bz-pr-dlg" role="dialog" aria-modal="true" aria-labelledby={headId} data-lenis-prevent="">
        <div className="bz-pr-dlg-top">
          <p className="bz-mk bz-pr-eyebrow">Plan details</p>
          <button ref={closeRef} type="button" className="bz-pr-x" onClick={() => onClose(true)} aria-label="Close plan details">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <h2 id={headId} className="bz-serif bz-pr-dlg-h">
          {plan.name}
        </h2>
        <Price plan={plan} tag="div" />
        <dl className="bz-pr-dl">
          {plan.rows.map((r) => (
            <div key={r.label}>
              <dt>{r.label}</dt>
              <dd>{r.full}</dd>
            </div>
          ))}
        </dl>
        <p className="bz-pr-note">This is a starting price. The final quote depends on scope, and we agree on it before any work begins.</p>
        <div className="bz-pr-dlg-foot">
          <a className="bz-btn bz-btn--ink" href="#contact" onClick={startProject}>
            Start a project <span aria-hidden="true">→</span>
          </a>
          <button type="button" className="bz-btn bz-btn--line" onClick={() => onClose(true)}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function PlanCard({ plan, dark, onOpen }: { plan: PricingPlan; dark?: boolean; onOpen: (id: string, btn: HTMLButtonElement) => void }) {
  const headId = `bz-pr-${plan.id}`;
  return (
    <article className={`bz-pr-card${dark ? " bz-pr-card--dark" : ""}`} aria-labelledby={headId} data-fade="">
      <h3 id={headId} className="bz-pr-name">
        {plan.name}
      </h3>
      <Price plan={plan} />
      <span className="bz-pr-rule" aria-hidden="true" />
      <ul className="bz-pr-list" aria-label={`${plan.name}: what's included`}>
        {plan.rows
          .filter((r) => r.label !== "Price")
          .map((r) => (
            <li key={r.label}>
              <Check />
              <span>{r.short}</span>
            </li>
          ))}
      </ul>
      <button
        type="button"
        className="bz-pr-btn"
        aria-haspopup="dialog"
        onClick={(e) => onOpen(plan.id, e.currentTarget)}
      >
        View more<span className="bz-sr"> about {plan.name}</span> <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}

export default function PricingCards() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);

  useEffect(() => setHost(document.querySelector<HTMLElement>(".bz") ?? document.body), []);

  const onOpen = useCallback((id: string, btn: HTMLButtonElement) => {
    opener.current = btn;
    setOpenId(id);
  }, []);
  const onClose = useCallback((returnFocus = true) => {
    setOpenId(null);
    if (returnFocus) requestAnimationFrame(() => opener.current?.focus());
  }, []);

  const [first, ...rest] = PRICING_PLANS;
  const plan = PRICING_PLANS.find((p) => p.id === openId);

  return (
    <>
      <div className="bz-pr-grid">
        <PlanCard plan={first} dark onOpen={onOpen} />
        <div className="bz-pr-panel">
          {rest.map((p) => (
            <PlanCard key={p.id} plan={p} onOpen={onOpen} />
          ))}
        </div>
      </div>
      {plan && host ? createPortal(<PlanDialog plan={plan} onClose={onClose} />, host) : null}
    </>
  );
}
