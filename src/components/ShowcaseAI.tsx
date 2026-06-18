"use client";

import { BarChart3, ShieldCheck, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const ICONS: LucideIcon[] = [Wrench, BarChart3, ShieldCheck];

export default function ShowcaseAI() {
  const { t } = useTranslation();
  return (
    <section
      id="ai"
      style={{
        position: "relative",
        margin: "120px auto 0",
        padding: "80px 0",
        background: "linear-gradient(180deg, rgba(139,92,246,0.08), rgba(139,92,246,0) 70%)",
      }}
    >
      <div style={{ width: "min(1180px, 94vw)", margin: "0 auto" }}>
        <div className="flex flex-wrap-reverse items-center gap-12">
          <div className="flex-1 min-w-[300px] basis-[440px] relative">
            <div
              style={{
                padding: 11,
                borderRadius: 22,
                background: "rgba(255,255,255,0.5)",
                backdropFilter: "blur(22px) saturate(165%)",
                WebkitBackdropFilter: "blur(22px) saturate(165%)",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow:
                  "0 24px 64px -22px rgba(124,58,237,0.42), inset 0 1px 0 rgba(255,255,255,0.85)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/ticket-detail.png"
                alt="5thIndustry ticket detail"
                style={{ width: "100%", height: "auto", display: "block", borderRadius: 14 }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                right: -10,
                bottom: -22,
                zIndex: 3,
                width: "min(340px, 80%)",
                padding: "16px 17px",
                borderRadius: 18,
                background: "rgba(255,255,255,0.82)",
                backdropFilter: "blur(26px) saturate(170%)",
                WebkitBackdropFilter: "blur(26px) saturate(170%)",
                border: "1px solid rgba(124,58,237,0.22)",
                boxShadow: "0 22px 50px -16px rgba(124,58,237,0.5)",
              }}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span
                  style={{
                    display: "grid",
                    placeItems: "center",
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: "linear-gradient(135deg,#7C3AED,#9D6BFF)",
                  }}
                >
                  <Sparkles size={15} color="#fff" />
                </span>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    background: "linear-gradient(90deg,#7C3AED,#c4b5fd,#7C3AED)",
                    backgroundSize: "200% 100%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    animation: "ai-shimmer 2.4s linear infinite",
                  }}
                >
                  {t.showcaseAi.insight.label}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.45, color: "#1E293B" }}>
                {t.showcaseAi.insight.message}
              </p>
            </div>
          </div>

          <div className="flex-1 min-w-[300px] basis-[380px]">
            <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#7C3AED", margin: 0 }}>
              {t.showcaseAi.eyebrow}
            </p>
            <h2
              style={{
                margin: "12px 0 0",
                fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                lineHeight: 1.1,
                color: "#0F172A",
              }}
            >
              {t.showcaseAi.heading}
            </h2>
            <p style={{ margin: "16px 0 0", fontSize: "1.08rem", lineHeight: 1.55, color: "#475569" }}>
              {t.showcaseAi.subheading}
            </p>
            <div className="mt-6 flex flex-col gap-[18px]">
              {t.showcaseAi.bullets.map((b, i) => {
                const Icon = ICONS[i] ?? Wrench;
                return (
                  <div key={b.title} className="flex gap-3.5 items-start">
                    <Icon size={20} color="#7C3AED" style={{ flex: "none", marginTop: 2 }} />
                    <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.5, color: "#334155" }}>
                      <strong style={{ color: "#0F172A", fontWeight: 600 }}>{b.title}</strong> {b.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
