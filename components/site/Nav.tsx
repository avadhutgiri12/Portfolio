"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { NAV, PROFILE, SOCIALS } from "@/data/site";
import { Arrow } from "./Icons";

/**
 * Floating pill. Transparent over the top of the page, turns solid once you
 * scroll, slides away while scrolling down and returns on the way up.
 * Below 860px the links move into a full-screen menu.
 */
export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLSpanElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);

  useEffect(() => {
    const nav = navRef.current;
    const bg = bgRef.current;
    if (!nav || !bg) return;
    let last = window.scrollY;
    let hidden = false;
    let solid = false;
    const onScroll = () => {
      const y = window.scrollY;
      const nextSolid = y > 40;
      if (nextSolid !== solid) {
        solid = nextSolid;
        gsap.to(bg, { opacity: solid ? 1 : 0, duration: 0.4, ease: "power2.out" });
      }
      const dy = y - last;
      if (!openRef.current && Math.abs(dy) > 4) {
        const nextHidden = dy > 0 && y > 260;
        if (nextHidden !== hidden) {
          hidden = nextHidden;
          gsap.to(nav, { yPercent: hidden ? -160 : 0, duration: 0.55, ease: hidden ? "power3.in" : "expo.out" });
        }
      }
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    openRef.current = open;
    const m = menuRef.current;
    if (!m) return;
    const items = m.querySelectorAll("li a");
    if (open) {
      window.__lenis?.stop();
      gsap.set(m, { visibility: "visible" });
      gsap.to(m, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "expo.inOut" });
      gsap.fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, delay: 0.25 });
    } else {
      window.__lenis?.start();
      gsap.to(m, {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 0.6,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(m, { visibility: "hidden" });
        },
      });
    }
  }, [open]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isCurrent = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <header className="nav" ref={navRef}>
        <nav className="nav-pill" aria-label="Main">
          <span className="nav-bg" ref={bgRef} />
          <Link href="/" className="nav-logo" aria-label={`${PROFILE.name}, home`}>
            <i />
            {PROFILE.short}
          </Link>
          <ul className="nav-links">
            {NAV.filter((n) => n.href !== "/contact").map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={isCurrent(n.href)}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/business" className="btn btn--ghost nav-cta nav-biz" aria-current={isCurrent("/business")}>
            Business
          </Link>
          <Link href="/contact" className="btn btn--accent nav-cta" data-magnetic="">
            Let&apos;s talk
            <span className="btn-ico">
              <Arrow size={14} />
            </span>
          </Link>
          <button
            className="nav-burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div className="menu" id="site-menu" ref={menuRef} aria-hidden={!open}>
        <ul>
          {[{ label: "Home", href: "/" }, ...NAV, { label: "Business", href: "/business" }].map((n, i) => (
            <li key={n.href}>
              <Link href={n.href} aria-current={n.href === "/" ? (pathname === "/" ? "page" : undefined) : isCurrent(n.href)} tabIndex={open ? 0 : -1}>
                {n.label}
                <span className="mk">{String(i + 1).padStart(2, "0")}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-foot mk">
          <a href={`mailto:${PROFILE.email}`} tabIndex={open ? 0 : -1}>
            {PROFILE.email}
          </a>
          <span>
            {SOCIALS.map((s, i) => (
              <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}>
                {i ? " · " : ""}
                {s.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </>
  );
}
