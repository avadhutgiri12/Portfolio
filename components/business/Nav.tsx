"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export const BIZ_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Business", href: "/business" },
  { label: "Services", href: "/business/services" },
  { label: "Free notes", href: "/business/notes" },
];

/** Paper nav for /business. Sticks to the top and gains a hairline once you scroll. */
export default function BizNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className={`bz-nav${solid ? " is-solid" : ""}${open ? " is-open" : ""}`}>
      <div className="bz-wrap bz-nav-row">
        <Link href="/business" className="bz-logo" aria-label="TECHIE.ADDY for business, home">
          TECHIE.<b>ADDY</b>
        </Link>
        <nav aria-label="Business" className="bz-nav-links">
          <ul>
            {BIZ_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="bz-pill bz-nav-cta" href="#contact">
          Start a project <span aria-hidden="true">→</span>
        </a>
        <button
          className="bz-burger"
          aria-expanded={open}
          aria-controls="bz-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <div className="bz-menu" id="bz-menu" hidden={!open}>
        <ul className="bz-wrap">
          {BIZ_LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a href="#contact" onClick={() => setOpen(false)} className="bz-menu-cta">
              Start a project <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
