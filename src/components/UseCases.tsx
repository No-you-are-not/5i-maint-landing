"use client";

import { Building2, Factory, Map, type LucideIcon } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

const ICONS: LucideIcon[] = [Factory, Building2, Map];
const ICON_GRADIENTS = [
  "linear-gradient(135deg,#3461D6,#5B4BE0)",
  "linear-gradient(135deg,#5B4BE0,#8B5CF6)",
  "linear-gradient(135deg,#3461D6,#8B5CF6)",
];
const TAG_STYLES: Array<{ bg: string; color: string }> = [
  { bg: "rgba(52,97,214,0.08)", color: "#214399" },
  { bg: "rgba(91,75,224,0.09)", color: "#5B21B6" },
  { bg: "rgba(52,97,214,0.08)", color: "#214399" },
];

export default function UseCases() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "120px auto 0" }}>
      <div style={{ textAlign: "center", maxWidth: "60ch", margin: "0 auto" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#5b6178", margin: 0 }}>
          {t.useCases.eyebrow}
        </p>
        <h2 style={{ margin: "12px 0 0", fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "#0F172A" }}>
          {t.useCases.heading}
        </h2>
      </div>
      <div className="mt-10 flex flex-wrap gap-5">
        {t.useCases.items.map((c, i) => {
          const Icon = ICONS[i] ?? Factory;
          const tagStyle = TAG_STYLES[i] ?? TAG_STYLES[0];
          return (
            <div
              key={c.title}
              className="flex-1 min-w-[290px] basis-[340px]"
              style={{
                padding: 32,
                borderRadius: 22,
                background: "rgba(255,255,255,0.6)",
                backdropFilter: "blur(22px) saturate(165%)",
                WebkitBackdropFilter: "blur(22px) saturate(165%)",
                border: "1px solid rgba(255,255,255,0.75)",
                boxShadow: "0 14px 40px -18px rgba(46,38,120,0.34), inset 0 1px 0 rgba(255,255,255,0.85)",
              }}
            >
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: 50,
                  height: 50,
                  borderRadius: 14,
                  background: ICON_GRADIENTS[i] ?? ICON_GRADIENTS[0],
                  color: "#fff",
                }}
              >
                <Icon size={24} />
              </span>
              <h3 style={{ margin: "20px 0 0", fontSize: "1.4rem", fontWeight: 700, color: "#0F172A", letterSpacing: "-0.01em" }}>
                {c.title}
              </h3>
              <p style={{ margin: "10px 0 0", fontSize: "1.02rem", lineHeight: 1.55, color: "#475569" }}>
                {c.description}
              </p>
              <div className="mt-[18px] flex flex-wrap gap-2">
                {c.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      padding: "6px 13px",
                      borderRadius: 9999,
                      background: tagStyle.bg,
                      color: tagStyle.color,
                      fontSize: "0.84rem",
                      fontWeight: 500,
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
