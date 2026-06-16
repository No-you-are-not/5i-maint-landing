"use client";

import { useTranslation } from "@/lib/i18n";

export default function IndustryStrip() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "64px auto 0" }}>
      <p
        style={{
          textAlign: "center",
          fontSize: "0.78rem",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.14em",
          color: "#5b6178",
          margin: "0 0 18px",
        }}
      >
        {t.industry.label}
      </p>
      <div className="flex flex-wrap justify-center gap-2.5">
        {t.industry.tags.map((tag) => (
          <span
            key={tag}
            style={{
              padding: "9px 16px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.55)",
              border: "1px solid rgba(76,66,150,0.12)",
              fontSize: "0.9rem",
              color: "#334155",
              fontWeight: 500,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </section>
  );
}
