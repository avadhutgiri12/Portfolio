export function Arrow({ size = 16, dir = "ne" }: { size?: number; dir?: "ne" | "e" | "s" | "down" }) {
  const rot = dir === "e" ? 45 : dir === "s" || dir === "down" ? 135 : 0;
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" style={{ transform: `rotate(${rot}deg)` }}>
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Btn({
  href,
  children,
  variant = "",
  external,
  download,
  magnetic = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "" | "accent" | "ink" | "ghost";
  external?: boolean;
  download?: boolean;
  magnetic?: boolean;
  className?: string;
}) {
  const cls = `btn${variant ? ` btn--${variant}` : ""} ${className}`;
  return (
    <a
      href={href}
      className={cls}
      data-magnetic={magnetic ? "" : undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
      {variant !== "ghost" && (
        <span className="btn-ico">
          <Arrow dir={download ? "down" : "ne"} />
        </span>
      )}
    </a>
  );
}
