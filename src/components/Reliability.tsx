"use client";

import { useTranslation } from "@/lib/i18n";

export default function Reliability() {
  const { t } = useTranslation();
  return (
    <section id="reliability" style={{ width: "min(1180px, 94vw)", margin: "48px auto 0" }}>
      <div style={{ textAlign: "center", maxWidth: "62ch", margin: "0 auto" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#3461D6", margin: 0 }}>
          {t.reliability.eyebrow}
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
          {t.reliability.heading}
        </h2>
        <p style={{ margin: "16px 0 0", fontSize: "1.08rem", lineHeight: 1.55, color: "#475569" }}>
          {t.reliability.subheading}
        </p>
      </div>

      <div className="mt-[34px] flex flex-wrap justify-center gap-3">
        {t.reliability.metrics.map((m) => (
          <div
            key={m.label}
            style={{
              flex: "1 1 150px",
              maxWidth: 220,
              textAlign: "center",
              padding: "20px 16px",
              borderRadius: 18,
              background: "rgba(255,255,255,0.58)",
              backdropFilter: "blur(22px) saturate(165%)",
              WebkitBackdropFilter: "blur(22px) saturate(165%)",
              border: "1px solid rgba(255,255,255,0.75)",
              boxShadow: "0 10px 30px -16px rgba(46,38,120,0.3)",
            }}
          >
            <div className="font-mono" style={{ fontSize: "1.9rem", fontWeight: 700, color: "#0F172A" }}>
              {m.value}
            </div>
            <div style={{ fontSize: "0.82rem", color: "#5b6178", marginTop: 2 }}>
              {m.label}{m.delta ? <> <span style={{ color: "#10B981" }}>{m.delta}</span></> : null}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-[34px] flex flex-wrap gap-[22px] items-start">
        <div
          className="flex-[2_1_460px] min-w-[300px]"
          style={{
            padding: 11,
            borderRadius: 22,
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(22px) saturate(165%)",
            WebkitBackdropFilter: "blur(22px) saturate(165%)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "0 24px 64px -22px rgba(46,38,120,0.4), inset 0 1px 0 rgba(255,255,255,0.85)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/reports.png" alt="5thIndustry reports overview" style={{ width: "100%", height: "auto", display: "block", borderRadius: 14 }} />
        </div>
        <div
          className="flex-[1_1_280px] min-w-[260px]"
          style={{
            padding: 11,
            borderRadius: 22,
            background: "rgba(255,255,255,0.5)",
            backdropFilter: "blur(22px) saturate(165%)",
            WebkitBackdropFilter: "blur(22px) saturate(165%)",
            border: "1px solid rgba(255,255,255,0.7)",
            boxShadow: "0 24px 64px -22px rgba(46,38,120,0.4), inset 0 1px 0 rgba(255,255,255,0.85)",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/asset-health.png" alt="5thIndustry asset health" style={{ width: "100%", height: "auto", display: "block", borderRadius: 14 }} />
        </div>
      </div>
    </section>
  );
}
