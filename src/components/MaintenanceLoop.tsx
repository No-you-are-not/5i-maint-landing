"use client";

import { Archive, BrainCircuit, LayoutGrid, Smartphone, Wrench, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const ICONS: LucideIcon[] = [Smartphone, LayoutGrid, Wrench, Archive, BrainCircuit];

export default function MaintenanceLoop() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "96px auto 0", textAlign: "center" }}>
      <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#5b6178", margin: 0 }}>
        {t.loop.eyebrow}
      </p>
      <h2
        style={{
          margin: "12px auto 0",
          maxWidth: "20ch",
          fontSize: "clamp(1.9rem, 4vw, 3rem)",
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.1,
          color: "#0F172A",
        }}
      >
        {t.loop.heading}
      </h2>
      <p
        style={{
          margin: "16px auto 0",
          maxWidth: "58ch",
          fontSize: "1.1rem",
          lineHeight: 1.55,
          color: "#475569",
        }}
      >
        {t.loop.subheading}
      </p>
      <div className="mt-11 flex flex-wrap justify-center gap-3.5">
        {t.loop.steps.map((step, i) => {
          const Icon = ICONS[i] ?? Smartphone;
          const isAi = i === t.loop.steps.length - 1;
          return (
            <div
              key={step.title}
              style={{
                flex: "1 1 170px",
                maxWidth: 200,
                padding: "22px 18px",
                borderRadius: 20,
                background: isAi ? "rgba(124,58,237,0.07)" : "rgba(255,255,255,0.58)",
                backdropFilter: "blur(22px) saturate(165%)",
                WebkitBackdropFilter: "blur(22px) saturate(165%)",
                border: isAi ? "1px solid rgba(124,58,237,0.18)" : "1px solid rgba(255,255,255,0.75)",
                boxShadow: isAi
                  ? "0 10px 34px -16px rgba(124,58,237,0.32), inset 0 1px 0 rgba(255,255,255,0.7)"
                  : "0 10px 34px -16px rgba(46,38,120,0.3), inset 0 1px 0 rgba(255,255,255,0.85)",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 42,
                  height: 42,
                  margin: "0 auto",
                  borderRadius: 13,
                  background: isAi ? "rgba(124,58,237,0.14)" : "rgba(52,97,214,0.1)",
                  color: isAi ? "#7C3AED" : "#3461D6",
                }}
              >
                <Icon size={21} />
              </span>
              <div style={{ marginTop: 14, fontSize: "0.72rem", fontWeight: 600, color: "#7C3AED", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                {step.stepLabel}
              </div>
              <div style={{ marginTop: 3, fontSize: "1.05rem", fontWeight: 600, color: "#0F172A" }}>{step.title}</div>
              <p style={{ margin: "6px 0 0", fontSize: "0.88rem", color: "#5b6178", lineHeight: 1.45 }}>{step.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
