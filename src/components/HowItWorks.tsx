"use client";

import { useTranslation } from "@/lib/i18n";

export default function HowItWorks() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "120px auto 0" }}>
      <div style={{ textAlign: "center", maxWidth: "60ch", margin: "0 auto" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#5b6178", margin: 0 }}>
          {t.howItWorks.eyebrow}
        </p>
        <h2 style={{ margin: "12px 0 0", fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "#0F172A" }}>
          {t.howItWorks.heading}
        </h2>
        <p style={{ margin: "16px auto 0", maxWidth: "54ch", fontSize: "1.08rem", lineHeight: 1.55, color: "#475569" }}>
          {t.howItWorks.subheading}
        </p>
      </div>
      <div
        className="mt-10 grid gap-[18px]"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
      >
        {t.howItWorks.steps.map((step) => (
          <div
            key={step.number}
            style={{
              padding: 30,
              borderRadius: 20,
              background: "rgba(255,255,255,0.58)",
              backdropFilter: "blur(22px) saturate(165%)",
              WebkitBackdropFilter: "blur(22px) saturate(165%)",
              border: "1px solid rgba(255,255,255,0.75)",
              boxShadow: "0 10px 34px -16px rgba(46,38,120,0.3), inset 0 1px 0 rgba(255,255,255,0.85)",
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: "2.2rem",
                fontWeight: 700,
                background: "linear-gradient(120deg,#3461D6,#7C3AED 70%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                WebkitTextFillColor: "transparent",
                color: "transparent",
                lineHeight: 1,
              }}
            >
              {step.number}
            </div>
            <h3 style={{ margin: "14px 0 0", fontSize: "1.2rem", fontWeight: 600, color: "#0F172A" }}>
              {step.title}
            </h3>
            <p style={{ margin: "8px 0 0", fontSize: "0.98rem", lineHeight: 1.5, color: "#5b6178" }}>
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
