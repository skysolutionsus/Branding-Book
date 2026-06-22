/**
 * Sky Solutions — React Component Library
 *
 * Copy this file into any new React project.
 * Requires design-tokens.css + sky-base.css loaded globally.
 *
 * Exports:
 *   SkyIcon            — SVG icon system (17 named icons)
 *   SkyLogo            — Sky Solutions logo with airplane icon
 *   SkyPanel           — Glassmorphic card panel
 *   SkyWorkspaceHeader — Section banner with eyebrow + teal accent line
 *   SkyKpi             — Clickable KPI card with icon, label, value
 *   SkyBadge           — Inline status pill (default / gold / red / green)
 *   SkyBar             — Horizontal progress bar
 *   SkySearchBox       — Search input with icon
 *   SkyModal           — Accessible dialog backdrop + panel
 *   LineTrend          — SVG sparkline chart
 *   RankedBars         — Horizontal ranked bar chart
 *   QualityGauge       — Conic-gradient ring gauge
 *   FeedbackSplit      — Stacked thumbs up/down bar
 */

import React from "react";

/* ─────────────────────────────────────────────────────────────
   SkyIcon
   Usage: <SkyIcon name="refresh" size={20} />
   Available names: refresh, chat, document, alert, cluster,
     gauge, database, bars, lock, arrowRight, logout, shield,
     eye, search, agent, send, thumbUp, thumbDown
───────────────────────────────────────────────────────────── */
export function SkyIcon({ name, size = 20, className = "" }) {
  const paths = {
    refresh: (
      <>
        <path d="M17 6.5A6.8 6.8 0 0 0 5.4 4.2L3.6 6" />
        <path d="M3.5 2.8V6h3.2" />
        <path d="M3 13.5a6.8 6.8 0 0 0 11.6 2.3l1.8-1.8" />
        <path d="M16.5 17.2V14h-3.2" />
      </>
    ),
    chat: (
      <>
        <path d="M4 5.5h12v8H8l-4 3v-11Z" />
        <path d="M7 8h6" />
        <path d="M7 11h4" />
      </>
    ),
    document: (
      <>
        <path d="M5 3.5h7l3 3v10H5v-13Z" />
        <path d="M12 3.5v3h3" />
        <path d="M7.5 9h5" />
        <path d="M7.5 12h4" />
      </>
    ),
    alert: (
      <>
        <path d="M10 3.5 17 16H3L10 3.5Z" />
        <path d="M10 7.5v3.5" />
        <path d="M10 14h.01" />
      </>
    ),
    cluster: (
      <>
        <path d="M5 6.5h4v4H5z" />
        <path d="M11 4h4v4h-4z" />
        <path d="M11 12h4v4h-4z" />
        <path d="M9 8 11 6" />
        <path d="M9 10l2 3" />
      </>
    ),
    gauge: (
      <>
        <path d="M4 14a6 6 0 1 1 12 0" />
        <path d="M10 14l3.6-4.2" />
        <path d="M6.5 14h7" />
      </>
    ),
    database: (
      <>
        <ellipse cx="10" cy="5" rx="5.5" ry="2.2" />
        <path d="M4.5 5v5c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2V5" />
        <path d="M4.5 10v4c0 1.2 2.5 2.2 5.5 2.2s5.5-1 5.5-2.2v-4" />
      </>
    ),
    bars: (
      <>
        <path d="M4 16V9" />
        <path d="M10 16V4" />
        <path d="M16 16v-6" />
        <path d="M3 16.5h14" />
      </>
    ),
    lock: (
      <>
        <path d="M5 8h10v8H5z" />
        <path d="M7.5 8V6.5a2.5 2.5 0 0 1 5 0V8" />
      </>
    ),
    arrowRight: (
      <>
        <path d="M4 10h11" />
        <path d="m11 6 4 4-4 4" />
      </>
    ),
    logout: (
      <>
        <path d="M8.5 4H5v12h3.5" />
        <path d="M10 10h7" />
        <path d="m14 7 3 3-3 3" />
      </>
    ),
    shield: (
      <>
        <path d="M10 3.5 15.5 6v4.2c0 3.1-2.2 5.2-5.5 6.3-3.3-1.1-5.5-3.2-5.5-6.3V6L10 3.5Z" />
        <path d="M7.5 10 9.3 12l3.4-4" />
      </>
    ),
    eye: (
      <>
        <path d="M3 10s2.7-5 7-5 7 5 7 5-2.7 5-7 5-7-5-7-5Z" />
        <path d="M10 7.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z" />
      </>
    ),
    search: (
      <>
        <circle cx="8.5" cy="8.5" r="4.5" />
        <path d="m12 12 4 4" />
      </>
    ),
    agent: (
      <>
        <path d="M5 7.5h10v7H5z" />
        <path d="M8 7.5 10 4l2 3.5" />
        <path d="M8 11h.01" />
        <path d="M12 11h.01" />
        <path d="M8 14h4" />
      </>
    ),
    send: (
      <>
        <path d="M3.5 4.5 17 10 3.5 15.5 6 10 3.5 4.5Z" />
        <path d="M6 10h5" />
      </>
    ),
    thumbUp: (
      <>
        <path d="M7 9v7H4V9h3Z" />
        <path d="M7 9 10.5 4c.9.4 1.2 1.1 1 2.1L11 8h4.8c.7 0 1.2.7 1 1.4l-1.2 5.2c-.2.8-.8 1.4-1.6 1.4H7" />
      </>
    ),
    thumbDown: (
      <>
        <path d="M7 11V4H4v7h3Z" />
        <path d="M7 11 10.5 16c.9-.4 1.2-1.1 1-2.1L11 12h4.8c.7 0 1.2-.7 1-1.4L15.6 5.4C15.4 4.6 14.8 4 14 4H7" />
      </>
    ),
  };

  return (
    <svg
      className={`sky-icon${className ? ` ${className}` : ""}`}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      aria-hidden="true"
      style={{ display: "inline-block", flex: "0 0 auto", color: "currentColor" }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round">
        {paths[name] ?? null}
      </g>
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyLogo
   Usage: <SkyLogo appName="SkyView" size="large" />
   size: "large" (login/hero) | "small" (sidebar)
   Requires /sky-solutions-airplane-icon.png in /public
───────────────────────────────────────────────────────────── */
export function SkyLogo({ appName = "SkyView", size = "large", className = "" }) {
  const isLarge = size === "large";
  return (
    <div
      className={className}
      aria-label={`Sky Solutions ${appName}`}
      style={{
        display: "flex",
        alignItems: "center",
        lineHeight: 1,
        color: "#f8fbff",
        filter: "drop-shadow(0 0 18px rgba(33, 150, 243, 0.18))",
        width: "fit-content",
      }}
    >
      <img
        src="/sky-solutions-airplane-icon.png"
        alt=""
        aria-hidden="true"
        style={{ display: "block", width: isLarge ? 156 : 80, height: "auto", flex: "0 0 auto" }}
      />
      <span
        style={{
          marginLeft: isLarge ? 8 : 4,
          fontFamily: "\"Roboto Condensed\", \"Helvetica Neue\", Arial, sans-serif",
          fontSize: isLarge ? 58 : 33,
          fontWeight: 300,
          letterSpacing: "0.01em",
        }}
      >
        {appName}
      </span>
      <sup
        style={{
          alignSelf: "flex-start",
          marginLeft: 3,
          marginTop: isLarge ? 13 : 7,
          fontFamily: "\"Roboto Condensed\", \"Helvetica Neue\", Arial, sans-serif",
          fontSize: isLarge ? 16 : 10,
          fontWeight: 400,
        }}
      >
        ™
      </sup>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyPanel
   Usage: <SkyPanel>content</SkyPanel>
   Glassmorphic card with border and shadow.
───────────────────────────────────────────────────────────── */
export function SkyPanel({ children, style = {}, className = "", ...props }) {
  return (
    <div
      className={`sky-panel${className ? ` ${className}` : ""}`}
      style={style}
      {...props}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyWorkspaceHeader
   Usage: <SkyWorkspaceHeader eyebrow="Demand" title="Where users focus" subtitle="..." />
───────────────────────────────────────────────────────────── */
export function SkyWorkspaceHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="sky-workspace-header">
      <p className="sky-eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {subtitle && <span className="sky-subtitle">{subtitle}</span>}
    </section>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyKpi
   Usage: <SkyKpi icon={<SkyIcon name="chat" />} label="Chats" value="1,204" subtitle="Open trend" onClick={fn} />
───────────────────────────────────────────────────────────── */
export function SkyKpi({ icon, label, value, subtitle, onClick }) {
  return (
    <article
      className="sky-metric-card"
      onClick={onClick}
      style={{ cursor: onClick ? "pointer" : "default" }}
    >
      <button
        style={{ display: "grid", width: "100%", border: 0, background: "transparent", padding: 0, textAlign: "left", cursor: "inherit" }}
        onClick={onClick}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--sky-teal)", marginBottom: 8 }}>
          {icon && <div className="sky-metric-icon">{icon}</div>}
          <span style={{ color: "var(--sky-muted)", fontSize: 13, fontWeight: 700 }}>{label}</span>
        </div>
        <strong style={{ display: "block", fontSize: 28, margin: "5px 0", color: "var(--sky-ink)" }}>{value}</strong>
        {subtitle && <p style={{ margin: "7px 0 0", color: "var(--sky-muted)", fontSize: 13, lineHeight: 1.42 }}>{subtitle}</p>}
      </button>
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyBadge
   Usage: <SkyBadge variant="gold">Watch</SkyBadge>
   variant: "default" | "gold" | "red" | "green"
───────────────────────────────────────────────────────────── */
export function SkyBadge({ children, variant = "default" }) {
  const variantClass = variant !== "default" ? ` sky-badge-${variant}` : "";
  return <span className={`sky-badge${variantClass}`}>{children}</span>;
}

/* ─────────────────────────────────────────────────────────────
   SkyBar
   Usage: <SkyBar value={75} max={100} />
   value and max are numbers; renders as percentage width.
───────────────────────────────────────────────────────────── */
export function SkyBar({ value, max = 100, accent = "primary" }) {
  const pct = Math.max(4, (value / Math.max(max, 1)) * 100);
  const fill = accent === "risk"
    ? "linear-gradient(90deg, #ef4444, #f59e0b)"
    : "linear-gradient(90deg, #29b6f6, #2196f3)";
  return (
    <div className="sky-bar">
      <span style={{ width: `${pct}%`, background: fill }} />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkySearchBox
   Usage: <SkySearchBox value={q} onChange={setQ} placeholder="Search..." />
───────────────────────────────────────────────────────────── */
export function SkySearchBox({ value, onChange, placeholder = "Search…" }) {
  return (
    <label className="sky-search-box">
      <SkyIcon name="search" size={16} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </label>
  );
}

/* ─────────────────────────────────────────────────────────────
   SkyModal
   Usage:
     <SkyModal title="Detail" eyebrow="SkyView metric" onClose={fn}>
       content
     </SkyModal>
───────────────────────────────────────────────────────────── */
export function SkyModal({ title, eyebrow, onClose, children }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        display: "grid",
        placeItems: "center",
        padding: 28,
        background: "rgba(3, 8, 18, 0.68)",
        backdropFilter: "blur(12px)",
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "relative",
          width: "min(920px, 100%)",
          maxHeight: "min(760px, calc(100vh - 56px))",
          overflow: "auto",
          border: "1px solid rgba(100, 181, 246, 0.28)",
          borderRadius: 14,
          background: "radial-gradient(760px 220px at 16% 0%, rgba(33, 150, 243, 0.18), transparent 68%), linear-gradient(145deg, rgba(15, 40, 71, 0.96), rgba(6, 15, 30, 0.98))",
          boxShadow: "0 32px 90px rgba(0,0,0,0.54), inset 0 1px 0 rgba(255,255,255,0.04)",
          padding: 26,
        }}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          style={{
            position: "absolute", top: 18, right: 18, width: 34, minHeight: 34,
            borderRadius: "50%", padding: 0, color: "#cbd5e1", fontSize: 24, fontWeight: 300,
          }}
        >
          ×
        </button>
        {eyebrow && <p className="sky-eyebrow">{eyebrow}</p>}
        <h2 style={{ margin: "4px 0 7px", fontSize: "clamp(26px, 3vw, 38px)", lineHeight: 1.05 }}>{title}</h2>
        {children}
      </section>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   LineTrend
   Usage: <LineTrend values={[88, 104, 122, 149, 171, 224]} />
   Renders an SVG sparkline path with dot endpoints.
───────────────────────────────────────────────────────────── */
export function LineTrend({ values }) {
  const width = 360;
  const height = 126;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y = height - ((v - min) / (max - min || 1)) * (height - 18) - 9;
    return `${x},${y}`;
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      style={{ width: "100%", height: 132, overflow: "visible" }}
      role="img"
      aria-label="Trend line chart"
    >
      <path
        d={`M${points.join(" L")}`}
        fill="none"
        stroke="#29b6f6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {values.map((v, i) => {
        const [x, y] = points[i].split(",").map(Number);
        return (
          <circle
            key={`${v}-${i}`}
            cx={x}
            cy={y}
            r="3.2"
            fill="#0a1628"
            stroke="#64b5f6"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   RankedBars
   Usage: <RankedBars rows={[["Topic A", 240], ["Topic B", 180]]} accent="primary" />
   accent: "primary" (teal→blue) | "risk" (red→amber)
───────────────────────────────────────────────────────────── */
export function RankedBars({ rows, accent = "primary" }) {
  const max = Math.max(...rows.map(([, v]) => v), 1);
  const fill = accent === "risk"
    ? "linear-gradient(90deg, #ef4444, #f59e0b)"
    : "linear-gradient(90deg, #1565c0, #29b6f6)";

  return (
    <div style={{ display: "grid", gap: 8 }}>
      {rows.map(([label, value]) => (
        <div
          key={label}
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0,1fr) minmax(92px,0.9fr) 42px",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span style={{ overflow: "hidden", color: "#cbd5e1", fontSize: 11, fontWeight: 620, textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {label}
          </span>
          <div style={{ height: 8, overflow: "hidden", borderRadius: 999, background: "rgba(148,163,184,0.12)" }}>
            <i style={{ display: "block", height: "100%", borderRadius: "inherit", background: fill, width: `${Math.max(7, (value / max) * 100)}%` }} />
          </div>
          <strong style={{ margin: 0, color: "#f1f5f9", fontSize: 12, textAlign: "right" }}>{value}</strong>
        </div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   QualityGauge
   Usage: <QualityGauge value={82} label="Cited answer rate" />
   value: 0–100 (percentage)
───────────────────────────────────────────────────────────── */
export function QualityGauge({ value, label }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "94px minmax(0,1fr)", alignItems: "center", gap: 14 }}>
      <div
        style={{
          display: "grid",
          width: 86,
          height: 86,
          placeItems: "center",
          borderRadius: "50%",
          background: `conic-gradient(#29b6f6 ${value * 3.6}deg, rgba(148,163,184,0.16) 0), rgba(10,22,40,0.7)`,
        }}
      >
        <strong
          style={{
            display: "grid",
            width: 62,
            height: 62,
            placeItems: "center",
            borderRadius: "50%",
            background: "#0a1628",
            fontSize: 18,
            color: "var(--sky-ink)",
          }}
        >
          {value}%
        </strong>
      </div>
      <div>
        <span style={{ color: "#f1f5f9", fontSize: 13, fontWeight: 700 }}>{label}</span>
        <p style={{ margin: "5px 0 0", color: "var(--sky-muted)", fontSize: 12, lineHeight: 1.35 }}>
          {100 - value}% remains in follow-up or unresolved states.
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   FeedbackSplit
   Usage: <FeedbackSplit up={142} down={18} />
   Renders a stacked thumbs-up / thumbs-down bar.
───────────────────────────────────────────────────────────── */
export function FeedbackSplit({ up = 0, down = 0 }) {
  const total = Math.max(up + down, 1);
  return (
    <div style={{ display: "grid", gap: 10 }}>
      <div style={{ display: "flex", height: 18, overflow: "hidden", borderRadius: 999, background: "rgba(148,163,184,0.12)" }}>
        <span style={{ background: "linear-gradient(90deg,#10b981,#29b6f6)", width: `${(up / total) * 100}%` }} />
        <i style={{ background: "linear-gradient(90deg,#f59e0b,#ef4444)", width: `${(down / total) * 100}%` }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", gap: 10, color: "var(--sky-muted)", fontSize: 12, fontWeight: 650 }}>
        <span>Positive: {up}</span>
        <span>Needs review: {down}</span>
      </div>
    </div>
  );
}
