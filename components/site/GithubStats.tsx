"use client";

import { useEffect, useState } from "react";

type Data = { commits: number; repositories: number; stars: number; totalContributions: number; weeks: { contributionDays: { contributionCount: number }[] }[] };

/** Live numbers from the existing /api/github route (GitHub GraphQL). */
export default function GithubStats() {
  const [d, setD] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    fetch("/api/github")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(setD)
      .catch(() => setFailed(true));
  }, []);
  const v = (n?: number) => (d && typeof n === "number" ? n.toLocaleString("en-IN") : failed ? "—" : "··");
  const days = d?.weeks?.slice(-26).flatMap((w) => w.contributionDays) ?? [];
  const max = Math.max(1, ...days.map((x) => x.contributionCount));
  return (
    <div>
      <div className="stats">
        {[
          { l: "Contributions this year", n: d?.totalContributions },
          { l: "Commits", n: d?.commits },
          { l: "Public repositories", n: d?.repositories },
          { l: "Stars", n: d?.stars },
        ].map((s, i) => (
          <div className="stat" key={s.l} data-fade="" data-delay={String(i * 0.06)}>
            <span className="mk">{s.l}</span>
            <strong>{v(s.n)}</strong>
          </div>
        ))}
      </div>
      {days.length > 0 && (
        <div className="mt-m" aria-label="Contributions over the last 26 weeks" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.ceil(days.length / 7)}, 1fr)`, gridTemplateRows: "repeat(7, 1fr)", gridAutoFlow: "column", gap: 4 }}>
          {days.map((x, i) => (
            <i key={i} style={{ aspectRatio: "1", borderRadius: 3, background: x.contributionCount ? `rgba(107,140,255,${0.25 + 0.75 * (x.contributionCount / max)})` : "rgba(243,245,248,0.06)" }} />
          ))}
        </div>
      )}
      <p className="mk mt-s">Live from GitHub · @avadhutgiri12</p>
    </div>
  );
}
