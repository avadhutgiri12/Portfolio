"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Code2, FileText, FolderOpen, X } from "lucide-react";
import { ROOM_DATA } from "@/data/roomContent";
import type { CaseStudy } from "@/data/site";

export type MonitorFolder = "home" | "cases" | "labs" | "services";

interface MonitorOverlayProps {
  initialFolder?: MonitorFolder;
  initialProjectSlug?: string | null;
  onClose: () => void;
  onOpenNotes: () => void;
  onOpenConsole: () => void;
}

export default function MonitorOverlay({
  initialFolder = "home",
  initialProjectSlug = null,
  onClose,
  onOpenNotes,
  onOpenConsole,
}: MonitorOverlayProps) {
  const [folder, setFolder] = useState<MonitorFolder>(initialProjectSlug ? "cases" : initialFolder);
  const [activeIdx, setActiveIdx] = useState(() => {
    if (!initialProjectSlug) return 0;
    const found = ROOM_DATA.caseStudies.findIndex((c) => c.slug === initialProjectSlug);
    return found >= 0 ? found : 0;
  });
  const [detail, setDetail] = useState<CaseStudy | null>(() => {
    if (!initialProjectSlug) return null;
    return ROOM_DATA.caseStudies.find((c) => c.slug === initialProjectSlug) ?? null;
  });
  const [clock, setClock] = useState("09:32 AM");

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(new Date()),
        );
      } catch {
        setClock(new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const cases = ROOM_DATA.caseStudies;
  const labs = ROOM_DATA.alsoShipped;
  const currentCase = cases[activeIdx % cases.length];
  const currentLab = labs[activeIdx % labs.length];

  const switchFolder = (next: MonitorFolder) => {
    setFolder(next);
    setActiveIdx(0);
    setDetail(null);
  };

  return (
    <div className="rm-modal-backdrop" role="dialog" aria-modal="true" aria-label="Projects CRT Monitor" onClick={onClose}>
      <div className="rm-crt-bezel" onClick={(e) => e.stopPropagation()}>
        <span className="rm-crt-sticker-star" aria-hidden="true">★</span>
        <div className="rm-crt-screen">
          {/* OS Status bar */}
          <div className="rm-os-bar">
            <span className="rm-os-brand">{ROOM_DATA.profile.name}</span>
            <div className="rm-os-bar-right">
              <span>{clock}</span>
              <button type="button" className="rm-os-close" onClick={onClose} aria-label="Close monitor">
                <X size={14} />
              </button>
            </div>
          </div>

          {detail ? (
            <div className="rm-os-detail">
              <div className="rm-os-detail-head">
                <button type="button" className="rm-os-chip-btn" onClick={() => setDetail(null)}>
                  <ArrowLeft size={14} /> Back to projects
                </button>
                <div className="rm-os-detail-links">
                  {detail.liveSiteUrl && (
                    <a href={detail.liveSiteUrl} target="_blank" rel="noopener noreferrer" className="rm-os-primary">
                      Live site <ArrowUpRight size={14} />
                    </a>
                  )}
                  {detail.repositoryUrl && (
                    <a href={detail.repositoryUrl} target="_blank" rel="noopener noreferrer" className="rm-os-chip-btn">
                      <Code2 size={14} /> GitHub
                    </a>
                  )}
                </div>
              </div>

              <div className="rm-os-detail-body">
                <div className="rm-os-detail-hero">
                  <div>
                    <span className="rm-os-kicker">{detail.num} · {detail.category} · {detail.year}</span>
                    <h2>{detail.title}</h2>
                    <p>{detail.description}</p>
                    <div className="rm-os-tags">
                      {detail.tools.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={detail.image} alt={detail.title} className="rm-os-detail-img" />
                </div>

                {detail.metrics.length > 0 && (
                  <div className="rm-os-metrics">
                    {detail.metrics.map((m) => (
                      <div key={m.label}>
                        <strong>{m.value}</strong>
                        <span>{m.label}</span>
                      </div>
                    ))}
                  </div>
                )}

                {detail.steps.length > 0 && (
                  <div className="rm-os-steps-sec">
                    <h3>{detail.explainerTitle}</h3>
                    <div className="rm-os-steps">
                      {detail.steps.map((s, i) => (
                        <div key={s.key} className="rm-os-step">
                          <span className="rm-mono">0{i + 1}</span>
                          <strong>{s.title}</strong>
                          <p>{s.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {detail.fixes && detail.fixes.length > 0 && (
                  <div className="rm-os-steps-sec">
                    <h3>{detail.fixesTitle}</h3>
                    <div className="rm-os-fixes">
                      {detail.fixes.map((f) => (
                        <div key={f.title} className="rm-os-fix">
                          <strong>{f.title}</strong>
                          <p>{f.body}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ) : folder === "home" ? (
            <div className="rm-os-desktop">
              <div className="rm-os-folders">
                <button type="button" className="rm-os-folder" onClick={() => switchFolder("cases")}>
                  <div className="rm-folder-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/fall-detection.jpeg" alt="" className="p1" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/house-price-prediction.jpeg" alt="" className="p2" />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/libraryhub-dashboard.png" alt="" className="p3" />
                  </div>
                  <div className="rm-folder-face">
                    <div className="rm-folder-top">
                      <span>{cases.length}</span>
                      <span className="rm-dot-badge blue">Live ●</span>
                    </div>
                    <FolderOpen size={18} className="rm-muted-ico" />
                  </div>
                  <strong>Case Studies</strong>
                  <small>{cases.length} projects · ML &amp; Full-Stack</small>
                </button>

                <button type="button" className="rm-os-folder" onClick={() => switchFolder("labs")}>
                  <div className="rm-folder-preview">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/images/hirecraft.webp" alt="" className="p1" />
                    <div className="rm-mini-tile p2">PDFs</div>
                    <div className="rm-mini-tile p3 dark">CLI</div>
                  </div>
                  <div className="rm-folder-face">
                    <div className="rm-folder-top">
                      <span>{labs.length + 1}</span>
                      <span className="rm-dot-badge green">Open ●</span>
                    </div>
                    <FolderOpen size={18} className="rm-muted-ico" />
                  </div>
                  <strong>Labs &amp; Notes</strong>
                  <small>Shipped tools + {ROOM_DATA.notes.length} free guides</small>
                </button>

                <button type="button" className="rm-os-folder" onClick={() => switchFolder("services")}>
                  <div className="rm-folder-preview">
                    <div className="rm-mini-tile p1 accent">Web</div>
                    <div className="rm-mini-tile p2">ML</div>
                    <div className="rm-mini-tile p3 dark">₹4.9k+</div>
                  </div>
                  <div className="rm-folder-face">
                    <div className="rm-folder-top">
                      <span>{ROOM_DATA.services.length}</span>
                      <span className="rm-dot-badge purple">Hire ●</span>
                    </div>
                    <FolderOpen size={18} className="rm-muted-ico" />
                  </div>
                  <strong>Services &amp; Pricing</strong>
                  <small>Freelance builds &amp; plans</small>
                </button>
              </div>
            </div>
          ) : (
            <div className="rm-os-window">
              <div className="rm-os-tabs-row">
                <div className="rm-os-tabs">
                  <button type="button" className={folder === "cases" ? "active" : ""} onClick={() => switchFolder("cases")}>
                    Case Studies
                  </button>
                  <button type="button" className={folder === "labs" ? "active" : ""} onClick={() => switchFolder("labs")}>
                    Labs &amp; Notes
                  </button>
                  <button type="button" className={folder === "services" ? "active" : ""} onClick={() => switchFolder("services")}>
                    Services &amp; Pricing
                  </button>
                </div>
                <button type="button" className="rm-os-round-x" onClick={() => switchFolder("home")} aria-label="Back to folders">
                  <X size={14} />
                </button>
              </div>

              {folder === "cases" && (
                <>
                  <div className="rm-os-carousel">
                    <button
                      type="button"
                      className="rm-os-arrow"
                      onClick={() => setActiveIdx((i) => (i - 1 + cases.length) % cases.length)}
                      aria-label="Previous project"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <div className="rm-os-cards-track">
                      {cases.map((c, idx) => {
                        const offset = idx - (activeIdx % cases.length);
                        const isCenter = offset === 0;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            className={`rm-os-card${isCenter ? " is-center" : ""}`}
                            onClick={() => (isCenter ? setDetail(c) : setActiveIdx(idx))}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={c.image} alt={c.title} />
                            <div className="rm-os-card-foot">
                              <strong>{c.title}</strong>
                              <span>{c.subtitle}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      className="rm-os-arrow"
                      onClick={() => setActiveIdx((i) => (i + 1) % cases.length)}
                      aria-label="Next project"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>

                  <div className="rm-os-bottom">
                    <div>
                      <h3>{currentCase.title}</h3>
                      <p>{currentCase.sideText}</p>
                    </div>
                    <button type="button" className="rm-os-primary" onClick={() => setDetail(currentCase)}>
                      Open project
                    </button>
                  </div>
                </>
              )}

              {folder === "labs" && (
                <>
                  <div className="rm-os-carousel">
                    <div className="rm-os-cards-track">
                      {labs.map((l, idx) => (
                        <div
                          key={l.title}
                          className={`rm-os-card${idx === activeIdx % labs.length ? " is-center" : ""}`}
                          onClick={() => setActiveIdx(idx)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === "Enter" && setActiveIdx(idx)}
                        >
                          {l.image ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img src={l.image} alt={l.title} />
                          ) : (
                            <div className="rm-os-code-art">
                              <Code2 size={36} />
                              <span>MIT · OPEN SOURCE</span>
                            </div>
                          )}
                          <div className="rm-os-card-foot">
                            <strong>{l.title}</strong>
                            <span>{l.kind}</span>
                          </div>
                        </div>
                      ))}
                      <button type="button" className="rm-os-card rm-notes-card-tile" onClick={onOpenNotes}>
                        <div className="rm-os-code-art is-purple">
                          <FileText size={36} />
                          <span>{ROOM_DATA.notes.length} FREE PDFs</span>
                        </div>
                        <div className="rm-os-card-foot">
                          <strong>Free Notes &amp; Guides</strong>
                          <span>Roadmaps, Git &amp; AI</span>
                        </div>
                      </button>
                    </div>
                  </div>
                  <div className="rm-os-bottom">
                    <div>
                      <h3>{currentLab.title}</h3>
                      <p>{currentLab.body}</p>
                    </div>
                    <div className="rm-os-detail-links">
                      <button type="button" className="rm-os-chip-btn" onClick={onOpenNotes}>
                        Free PDFs
                      </button>
                      {(currentLab.live || currentLab.repo) && (
                        <a
                          href={currentLab.live || currentLab.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="rm-os-primary"
                        >
                          Open <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </>
              )}

              {folder === "services" && (
                <div className="rm-os-services">
                  <div className="rm-services-list">
                    {ROOM_DATA.services.map((s) => (
                      <div key={s.id} className="rm-service-chip">
                        <span className="rm-mono">{s.number}</span>
                        <strong>{s.title}</strong>
                        <p>{s.description}</p>
                      </div>
                    ))}
                  </div>
                  <div className="rm-pricing-strip">
                    {ROOM_DATA.pricing.map((p) => (
                      <div key={p.id} className="rm-price-card">
                        <span className="rm-os-kicker">{p.priceNote}</span>
                        <h4>{p.name}</h4>
                        <strong>{p.price}</strong>
                        <ul>
                          {p.rows.slice(1, 5).map((r) => (
                            <li key={r.label}>{r.short}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="rm-os-bottom">
                    <div>
                      <h3>Ready to start a build?</h3>
                      <p>Reach out directly or play Link Quest to find every link.</p>
                    </div>
                    <div className="rm-os-detail-links">
                      <a href={`mailto:${ROOM_DATA.profile.email}`} className="rm-os-chip-btn">
                        Email me
                      </a>
                      <button type="button" className="rm-os-primary" onClick={onOpenConsole}>
                        Open Link Quest
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
