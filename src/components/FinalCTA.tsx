"use client";

import { ArrowRight } from "lucide-react";
import { SIGNUP_URL, CONTACT_EMAIL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

export default function FinalCTA() {
  const { t } = useTranslation();
  return (
    <section style={{ width: "min(1180px, 94vw)", margin: "110px auto 0" }}>
      <div
        style={{
          position: "relative",
          overflow: "hidden",
          borderRadius: 32,
          padding: "clamp(40px, 6vw, 72px)",
          textAlign: "center",
          background:
            "radial-gradient(circle at 80% 0%, rgba(139,92,246,0.4), transparent 55%), radial-gradient(circle at 0% 100%, rgba(52,97,214,0.45), transparent 55%), linear-gradient(135deg, #0F1224 0%, #181C3A 55%, #232752 100%)",
          boxShadow: "0 40px 90px -30px rgba(46,38,120,0.6)",
        }}
      >
        <h2
          style={{
            margin: "0 auto",
            maxWidth: "20ch",
            fontSize: "clamp(2rem, 4.4vw, 3.2rem)",
            fontWeight: 800,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
            color: "#fff",
          }}
        >
          {t.finalCta.heading}
        </h2>
        <p
          style={{
            margin: "18px auto 0",
            maxWidth: "54ch",
            fontSize: "1.12rem",
            lineHeight: 1.55,
            color: "rgba(255,255,255,0.78)",
          }}
        >
          {t.finalCta.subheading}
        </p>
        <div className="mt-8 flex flex-wrap gap-3.5 justify-center">
          <a
            href={SIGNUP_URL}
            className="hover:brightness-110 hover:-translate-y-px transition"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              padding: "15px 30px",
              borderRadius: 9999,
              fontWeight: 600,
              fontSize: "1.05rem",
              color: "#fff",
              background: "linear-gradient(135deg,#4470E6 0%,#6D49E6 50%,#9D6BFF 100%)",
              boxShadow: "0 12px 34px -8px rgba(139,92,246,0.7)",
            }}
          >
            {t.finalCta.ctaPrimary} <ArrowRight size={18} />
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:bg-white/20 transition"
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "15px 28px",
              borderRadius: 9999,
              fontWeight: 600,
              fontSize: "1.05rem",
              color: "#fff",
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.24)",
              backdropFilter: "blur(8px)",
            }}
          >
            {t.finalCta.ctaSecondary}
          </a>
        </div>
        <p style={{ marginTop: 20, fontSize: "0.9rem", color: "rgba(255,255,255,0.62)" }}>
          {t.finalCta.note}
        </p>
      </div>
    </section>
  );
}
