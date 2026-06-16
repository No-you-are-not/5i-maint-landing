"use client";

import { Columns3, QrCode, Users, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const ICONS: LucideIcon[] = [QrCode, Columns3, Users];

export default function ShowcaseTriage() {
  const { t } = useTranslation();
  return (
    <section id="platform" style={{ width: "min(1180px, 94vw)", margin: "120px auto 0" }}>
      <div className="flex flex-wrap items-center gap-12">
        <div className="flex-1 min-w-[300px] basis-[380px]">
          <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#3461D6", margin: 0 }}>
            {t.showcaseTriage.eyebrow}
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
            {t.showcaseTriage.heading}
          </h2>
          <p style={{ margin: "16px 0 0", fontSize: "1.08rem", lineHeight: 1.55, color: "#475569" }}>
            {t.showcaseTriage.subheading}
          </p>
          <div className="mt-6 flex flex-col gap-[18px]">
            {t.showcaseTriage.bullets.map((b, i) => {
              const Icon = ICONS[i] ?? QrCode;
              return (
                <div key={b.title} className="flex gap-3.5 items-start">
                  <Icon size={20} color="#3461D6" style={{ flex: "none", marginTop: 2 }} />
                  <p style={{ margin: 0, fontSize: "1.02rem", lineHeight: 1.5, color: "#334155" }}>
                    <strong style={{ color: "#0F172A", fontWeight: 600 }}>{b.title}</strong> {b.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="flex-1 min-w-[300px] basis-[420px]">
          <div
            style={{
              padding: 11,
              borderRadius: 22,
              background: "rgba(255,255,255,0.5)",
              backdropFilter: "blur(22px) saturate(165%)",
              WebkitBackdropFilter: "blur(22px) saturate(165%)",
              border: "1px solid rgba(255,255,255,0.7)",
              boxShadow:
                "0 24px 64px -22px rgba(46,38,120,0.4), inset 0 1px 0 rgba(255,255,255,0.85)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/board.png"
              alt="5thIndustry kanban board"
              style={{ width: "100%", height: "auto", display: "block", borderRadius: 14 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
