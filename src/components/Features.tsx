"use client";

import { FileSearch, History, ListChecks, Network, Package, Repeat, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const ICONS: LucideIcon[] = [Network, Repeat, Package, ListChecks, History, FileSearch];

export default function Features() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "120px auto 0" }}>
      <div style={{ textAlign: "center", maxWidth: "60ch", margin: "0 auto" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#5b6178", margin: 0 }}>
          {t.features.eyebrow}
        </p>
        <h2 style={{ margin: "12px 0 0", fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "#0F172A" }}>
          {t.features.heading}
        </h2>
      </div>
      <div
        className="mt-10 grid gap-[18px]"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
      >
        {t.features.items.map((item, i) => {
          const Icon = ICONS[i] ?? Network;
          const isAi = (item as { ai?: boolean }).ai === true;
          return (
            <div
              key={item.title}
              className="dc-feature-card"
              style={{
                padding: 26,
                borderRadius: 20,
                background: isAi ? "rgba(124,58,237,0.06)" : "rgba(255,255,255,0.58)",
                backdropFilter: "blur(22px) saturate(165%)",
                WebkitBackdropFilter: "blur(22px) saturate(165%)",
                border: isAi ? "1px solid rgba(124,58,237,0.18)" : "1px solid rgba(255,255,255,0.75)",
                boxShadow: isAi
                  ? "0 10px 34px -16px rgba(124,58,237,0.3), inset 0 1px 0 rgba(255,255,255,0.7)"
                  : "0 10px 34px -16px rgba(46,38,120,0.3), inset 0 1px 0 rgba(255,255,255,0.85)",
                transition: "transform .18s ease, box-shadow .18s ease",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 46,
                  height: 46,
                  borderRadius: 13,
                  background: isAi ? "rgba(124,58,237,0.14)" : "rgba(52,97,214,0.1)",
                  color: isAi ? "#7C3AED" : "#3461D6",
                }}
              >
                <Icon size={22} />
              </span>
              <h3 style={{ margin: "18px 0 0", fontSize: "1.18rem", fontWeight: 600, color: "#0F172A" }}>
                {item.title}
              </h3>
              <p style={{ margin: "8px 0 0", fontSize: "0.98rem", lineHeight: 1.5, color: "#5b6178" }}>
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
