"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Check, Factory } from "lucide-react";
import { SIGNUP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

type HeroMode = "ambient" | "split";
const STORAGE_KEY = "hero-mode";

export default function Hero() {
  const [mode, setMode] = useState<HeroMode>("ambient");
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount so the user's last pick survives reloads.
  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(STORAGE_KEY) : null;
    if (saved === "ambient" || saved === "split") setMode(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, mode);
    }
  }, [mode, hydrated]);

  return (
    <>
      {mode === "ambient" ? <HeroAmbient /> : <HeroSplit />}
      <HeroModeToggle mode={mode} onChange={setMode} />
    </>
  );
}

/* ============================================================================
   Variant A — Ambient (video as full-bleed backdrop behind left-aligned text)
   ========================================================================= */
function HeroAmbient() {
  const { t } = useTranslation();

  return (
    <header
      id="top"
      style={{
        position: "relative",
        width: "100%",
        overflow: "hidden",
        padding: "200px 0 260px",
        isolation: "isolate",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <video
          src="/hero-animation.mp4"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            minWidth: "100%",
            minHeight: "100%",
            width: "auto",
            height: "auto",
            objectFit: "cover",
            opacity: 1,
            maskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 6%, #000 18%, #000 82%, rgba(0,0,0,0.3) 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.3) 6%, #000 18%, #000 82%, rgba(0,0,0,0.3) 94%, transparent 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, rgba(237,239,245,0.78) 0%, rgba(237,239,245,0.6) 28%, rgba(237,239,245,0.22) 60%, rgba(237,239,245,0.05) 100%)",
          }}
        />
      </div>

      <div
        style={{
          position: "relative",
          paddingLeft: "clamp(16px, 3.5vw, 56px)",
          paddingRight: "clamp(24px, 6vw, 96px)",
          textAlign: "left",
        }}
      >
        <div style={{ maxWidth: "44ch" }}>
          <HeroBadge t={t} />
          <HeroHeading t={t} />
          <HeroSubhead t={t} />
          <HeroCtas t={t} />
          <HeroTrustChecks t={t} align="start" />
        </div>
      </div>
    </header>
  );
}

/* ============================================================================
   Variant B — Split (text left, framed video card right)
   ========================================================================= */
function HeroSplit() {
  const { t } = useTranslation();

  return (
    <header
      id="top"
      style={{
        position: "relative",
        width: "min(1180px, 94vw)",
        margin: "0 auto",
        padding: "80px 0 100px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 48,
        }}
      >
        {/* Left — copy */}
        <div style={{ flex: "1 1 420px", minWidth: 300, maxWidth: "52ch" }}>
          <HeroBadge t={t} />
          <HeroHeading t={t} />
          <HeroSubhead t={t} />
          <HeroCtas t={t} />
          <HeroTrustChecks t={t} align="start" />
        </div>

        {/* Right — framed video. Inner wrapper clips the slight zoom we apply
            to the video so the 3D subject fills more of the visible frame
            instead of floating in render whitespace. */}
        <div style={{ flex: "1 1 440px", minWidth: 300 }}>
          <div
            style={{
              position: "relative",
              padding: 8,
              borderRadius: 28,
              background: "var(--glass-bg)",
              backdropFilter: "var(--glass-blur)",
              WebkitBackdropFilter: "var(--glass-blur)",
              border: "1px solid var(--glass-border)",
              boxShadow: "var(--glass-shadow-lg), var(--glass-highlight)",
            }}
          >
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 22,
                aspectRatio: "16 / 10",
                background: "var(--bg-canvas)",
              }}
            >
              <video
                src="/hero-animation.mp4"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  transform: "translate(-50%, -50%) scale(1.2)",
                  transformOrigin: "center",
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ============================================================================
   Shared bits — keep both variants in lockstep on copy + styling.
   ========================================================================= */

type T = ReturnType<typeof useTranslation>["t"];

function HeroBadge({ t }: { t: T }) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "7px 16px",
        borderRadius: 9999,
        background: "rgba(255,255,255,0.62)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.75)",
        fontSize: "0.78rem",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.12em",
        color: "#2548B0",
        boxShadow: "0 6px 18px -10px rgba(46,38,120,0.3)",
      }}
    >
      <Factory size={15} /> {t.hero.badge}
    </span>
  );
}

function HeroHeading({ t }: { t: T }) {
  return (
    <h1
      style={{
        margin: "20px 0 0",
        fontSize: "clamp(1.65rem, 3.4vw, 2.6rem)",
        fontWeight: 800,
        lineHeight: 1.08,
        letterSpacing: "-0.02em",
        color: "#0F172A",
      }}
    >
      {t.hero.headingLead}{" "}
      <span className="neural-gradient-text">{t.hero.headingHighlight}</span>
    </h1>
  );
}

function HeroSubhead({ t }: { t: T }) {
  return (
    <p
      style={{
        margin: "18px 0 0",
        fontSize: "clamp(0.92rem, 1.1vw, 1rem)",
        lineHeight: 1.55,
        color: "#475569",
      }}
    >
      {t.hero.subheading}
    </p>
  );
}

function HeroCtas({ t }: { t: T }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3.5 justify-start">
      <a
        href={SIGNUP_URL}
        className="hover:brightness-105 hover:-translate-y-px transition"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 9,
          padding: "15px 30px",
          borderRadius: 9999,
          fontWeight: 600,
          fontSize: "1.05rem",
          color: "#fff",
          background: "var(--neural-grad)",
          boxShadow: "0 10px 30px -8px rgba(91,75,224,0.55)",
        }}
      >
        {t.hero.ctaPrimary} <ArrowRight size={18} />
      </a>
      <a
        href="#platform"
        className="hover:bg-white/95 hover:-translate-y-px transition"
        style={{
          display: "inline-flex",
          alignItems: "center",
          padding: "15px 28px",
          borderRadius: 9999,
          fontWeight: 600,
          fontSize: "1.05rem",
          color: "#0F172A",
          background: "rgba(255,255,255,0.74)",
          backdropFilter: "blur(22px)",
          WebkitBackdropFilter: "blur(22px)",
          border: "1px solid rgba(255,255,255,0.8)",
        }}
      >
        {t.hero.ctaSecondary}
      </a>
    </div>
  );
}

function HeroTrustChecks({ t, align }: { t: T; align: "start" | "center" }) {
  return (
    <p
      className={`mt-4 text-[0.9rem] text-[#5b6178] flex flex-wrap gap-x-5 gap-y-1.5 ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.free}</span>
      <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.noCard}</span>
      <span className="inline-flex items-center gap-1.5"><Check size={15} color="#10B981" /> {t.hero.trustChecks.live}</span>
    </p>
  );
}

/* ============================================================================
   Mode toggle — fixed pill in the bottom-left corner.
   ========================================================================= */
function HeroModeToggle({ mode, onChange }: { mode: HeroMode; onChange: (m: HeroMode) => void }) {
  const opt = (value: HeroMode, label: string) => (
    <button
      onClick={() => onChange(value)}
      aria-pressed={mode === value}
      style={{
        padding: "7px 13px",
        borderRadius: 9999,
        fontSize: "0.74rem",
        fontWeight: 600,
        letterSpacing: "0.02em",
        color: mode === value ? "#fff" : "#475569",
        background: mode === value ? "var(--neural-grad)" : "transparent",
        boxShadow: mode === value ? "0 6px 18px -6px rgba(91,75,224,0.45)" : "none",
        border: "none",
        cursor: "pointer",
        transition: "color 140ms ease, background 140ms ease",
      }}
    >
      {label}
    </button>
  );

  return (
    <div
      role="radiogroup"
      aria-label="Hero layout"
      style={{
        position: "fixed",
        left: 20,
        bottom: 20,
        zIndex: 60,
        display: "flex",
        alignItems: "center",
        gap: 6,
        padding: 4,
        borderRadius: 9999,
        background: "rgba(255,255,255,0.78)",
        backdropFilter: "blur(22px) saturate(165%)",
        WebkitBackdropFilter: "blur(22px) saturate(165%)",
        border: "1px solid rgba(255,255,255,0.75)",
        boxShadow:
          "0 10px 34px -12px rgba(46,38,120,0.28), inset 0 1px 0 rgba(255,255,255,0.85)",
      }}
    >
      <span
        style={{
          fontSize: "0.66rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.1em",
          color: "#5b6178",
          padding: "0 8px 0 10px",
        }}
      >
        Hero
      </span>
      {opt("ambient", "Ambient")}
      {opt("split", "Split")}
    </div>
  );
}
