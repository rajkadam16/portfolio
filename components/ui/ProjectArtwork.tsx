"use client";

import type { ProjectItem } from "@/data/resume";

/**
 * Editorial blueprint artwork rendered inside project preview cards when no
 * raster screenshot (`project.image`) is provided. Uses CSS custom properties
 * so it adapts automatically between dark and light themes.
 */
export function ProjectArtwork({ project, index }: { project: ProjectItem; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const variant = index % 5;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between p-6 md:p-7 overflow-hidden select-none"
      style={{
        backgroundColor: "var(--color-card)",
        backgroundImage:
          "linear-gradient(to right, var(--color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border) 1px, transparent 1px)",
        backgroundSize: "36px 36px",
      }}
    >
      {/* Top telemetry bar */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span
          className="text-mono-sm px-2.5 py-1 rounded-sm"
          style={{
            backgroundColor: "var(--color-bg)",
            border: "1px solid var(--color-border)",
            color: "var(--color-accent)",
          }}
        >
          {project.caption}
        </span>
        <span
          className="text-mono-sm px-2.5 py-1 rounded-sm"
          style={{
            backgroundColor: "var(--color-bg)",
            border: "1px solid var(--color-border)",
            color: "var(--color-fg)",
          }}
        >
          {project.accentLabel}
        </span>
      </div>

      {/* Center geometric / wireframe motif per project */}
      <div className="relative z-10 my-auto flex items-center justify-between gap-4">
        <svg
          viewBox="0 0 220 110"
          className="w-48 md:w-56 h-auto opacity-85"
          fill="none"
          aria-hidden="true"
        >
          {variant === 0 && (
            <>
              <rect x="6" y="10" width="90" height="88" rx="2" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <rect x="18" y="22" width="66" height="32" stroke="var(--color-accent)" strokeWidth="1.2" />
              <line x1="18" y1="68" x2="72" y2="68" stroke="var(--color-muted)" strokeWidth="1.5" />
              <line x1="18" y1="78" x2="54" y2="78" stroke="var(--color-muted)" strokeWidth="1.5" />
              <rect x="112" y="10" width="100" height="40" rx="2" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <rect x="112" y="58" width="100" height="40" rx="2" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <circle cx="196" cy="30" r="5" fill="var(--color-accent)" />
              <path d="M126 78 H186" stroke="var(--color-fg)" strokeWidth="1.5" />
            </>
          )}
          {variant === 1 && (
            <>
              <circle cx="52" cy="55" r="36" stroke="var(--color-border-strong)" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="52" cy="55" r="20" stroke="var(--color-accent)" strokeWidth="1.5" />
              <circle cx="52" cy="55" r="5" fill="var(--color-accent)" />
              <path d="M88 55 H132" stroke="var(--color-muted)" strokeWidth="1.2" />
              <rect x="132" y="20" width="76" height="16" stroke="var(--color-fg)" strokeWidth="1.2" />
              <rect x="132" y="47" width="76" height="16" stroke="var(--color-accent)" strokeWidth="1.2" />
              <rect x="132" y="74" width="52" height="16" stroke="var(--color-border-strong)" strokeWidth="1.2" />
            </>
          )}
          {variant === 2 && (
            <>
              <rect x="10" y="12" width="200" height="86" rx="3" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <line x1="10" y1="30" x2="210" y2="30" stroke="var(--color-border-strong)" strokeWidth="1" />
              <circle cx="22" cy="21" r="3" fill="var(--color-accent)" />
              <circle cx="32" cy="21" r="3" fill="var(--color-muted)" />
              <path d="M24 48 H118 M24 62 H164 M24 76 H96" stroke="var(--color-fg)" strokeWidth="1.5" />
              <path d="M132 48 H188" stroke="var(--color-accent)" strokeWidth="1.5" />
            </>
          )}
          {variant === 3 && (
            <>
              <line x1="18" y1="92" x2="202" y2="92" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <rect x="28" y="54" width="20" height="38" stroke="var(--color-muted)" strokeWidth="1.2" />
              <rect x="64" y="36" width="20" height="56" stroke="var(--color-fg)" strokeWidth="1.2" />
              <rect x="100" y="20" width="20" height="72" fill="var(--color-accent)" fillOpacity="0.22" stroke="var(--color-accent)" strokeWidth="1.4" />
              <rect x="136" y="42" width="20" height="50" stroke="var(--color-fg)" strokeWidth="1.2" />
              <rect x="172" y="28" width="20" height="64" stroke="var(--color-muted)" strokeWidth="1.2" />
              <polyline points="38,48 74,30 110,16 146,36 182,22" stroke="var(--color-accent)" strokeWidth="1.5" />
            </>
          )}
          {variant === 4 && (
            <>
              <rect x="12" y="14" width="124" height="82" stroke="var(--color-border-strong)" strokeWidth="1.2" />
              <line x1="26" y1="34" x2="108" y2="34" stroke="var(--color-accent)" strokeWidth="2" />
              <line x1="26" y1="50" x2="120" y2="50" stroke="var(--color-fg)" strokeWidth="1.2" />
              <line x1="26" y1="64" x2="96" y2="64" stroke="var(--color-muted)" strokeWidth="1.2" />
              <line x1="26" y1="78" x2="114" y2="78" stroke="var(--color-muted)" strokeWidth="1.2" />
              <rect x="150" y="14" width="56" height="82" stroke="var(--color-accent)" strokeWidth="1.2" strokeDasharray="3 3" />
              <text x="164" y="60" fill="var(--color-fg)" fontSize="14" fontFamily="monospace">CMS</text>
            </>
          )}
        </svg>

        <span
          className="text-7xl md:text-8xl font-bold leading-none tracking-tighter"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--color-fg)",
            opacity: 0.12,
          }}
        >
          {num}
        </span>
      </div>

      {/* Bottom stack summary */}
      <div className="relative z-10 flex items-center justify-between pt-3 border-t border-[var(--color-border)]">
        <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
          {project.techStack.slice(0, 3).join(" / ")}
        </span>
        <span className="text-mono-sm" style={{ color: "var(--color-fg)" }}>
          OPEN CASE →
        </span>
      </div>
    </div>
  );
}
