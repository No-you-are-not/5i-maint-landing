"use client";

import { Check, Gift, Sparkles, TrendingUp, Zap, type LucideIcon } from "lucide-react";
import { SIGNUP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

const KIND_ICONS: Record<string, LucideIcon> = {
  check: Check,
  sparkles: Sparkles,
  trending: TrendingUp,
  zap: Zap,
};

type FeatureItem = string | { kind: string; text: string };

export default function Pricing() {
  const { t } = useTranslation();
  return (
    <section id="pricing" style={{ width: "min(1180px, 94vw)", margin: "120px auto 0" }}>
      <div style={{ textAlign: "center", maxWidth: "60ch", margin: "0 auto" }}>
        <p style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.14em", color: "#5b6178", margin: 0 }}>
          {t.pricing.eyebrow}
        </p>
        <h2 style={{ margin: "12px 0 0", fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.1, color: "#0F172A" }}>
          {t.pricing.heading}
        </h2>
        <p style={{ margin: "16px auto 0", maxWidth: "56ch", fontSize: "1.08rem", lineHeight: 1.55, color: "#475569" }}>
          {t.pricing.subheading}
        </p>
      </div>

      <div className="mt-6 flex justify-center">
        <div
          className="inline-flex items-center gap-3"
          style={{
            padding: "13px 22px",
            borderRadius: 9999,
            background: "rgba(16,185,129,0.1)",
            border: "1px solid rgba(16,185,129,0.28)",
          }}
        >
          <Gift size={20} color="#047857" />
          <span style={{ fontSize: "0.98rem", color: "#065F46" }}>
            <strong style={{ fontWeight: 600 }}>{t.pricing.freePill.bold}</strong> {t.pricing.freePill.rest}
          </span>
        </div>
      </div>

      <div
        className="mt-[34px] grid gap-[18px] items-stretch"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))" }}
      >
        {t.pricing.plans.map((plan) => {
          const isPopular = plan.variant === "popular";
          return (
            <div
              key={plan.name}
              style={{
                display: "flex",
                flexDirection: "column",
                padding: 30,
                borderRadius: 22,
                background: isPopular ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.6)",
                backdropFilter: isPopular ? "blur(26px) saturate(170%)" : "blur(22px) saturate(165%)",
                WebkitBackdropFilter: isPopular ? "blur(26px) saturate(170%)" : "blur(22px) saturate(165%)",
                border: isPopular ? "1.5px solid rgba(124,58,237,0.32)" : "1px solid rgba(255,255,255,0.75)",
                boxShadow: isPopular
                  ? "0 24px 60px -20px rgba(124,58,237,0.42), inset 0 1px 0 rgba(255,255,255,0.9)"
                  : "0 14px 40px -20px rgba(46,38,120,0.32), inset 0 1px 0 rgba(255,255,255,0.85)",
                position: "relative",
              }}
            >
              {isPopular && (
                <span
                  style={{
                    position: "absolute",
                    top: -13,
                    left: "50%",
                    transform: "translateX(-50%)",
                    padding: "6px 16px",
                    borderRadius: 9999,
                    fontSize: "0.74rem",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#fff",
                    background: "linear-gradient(135deg,#5B4BE0,#8B5CF6)",
                    boxShadow: "0 8px 20px -6px rgba(139,92,246,0.6)",
                  }}
                >
                  {t.pricing.mostPopular}
                </span>
              )}
              <h3 style={{ margin: 0, fontSize: "1.25rem", fontWeight: 700, color: "#0F172A" }}>{plan.name}</h3>
              <p style={{ margin: "6px 0 0", fontSize: "0.95rem", color: "#5b6178", lineHeight: 1.45 }}>{plan.tagline}</p>
              <div style={{ marginTop: 18, display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: "2.4rem",
                    fontWeight: 700,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                    background: isPopular ? "var(--neural-grad)" : "linear-gradient(120deg,#3461D6,#7C3AED 70%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >
                  {plan.price}
                </span>
                <span style={{ fontSize: "0.86rem", color: "#5b6178", fontWeight: 500 }}>
                  {t.pricing.pricePeriod}
                </span>
              </div>
              <div style={{ margin: "20px 0 18px", height: 1, background: isPopular ? "rgba(124,58,237,0.16)" : "rgba(76,66,150,0.12)" }} />
              <div className="flex flex-col gap-3" style={{ fontSize: "0.96rem", color: "#334155" }}>
                {(plan.features as FeatureItem[]).map((f, fi) => {
                  if (typeof f === "string") {
                    return (
                      <span key={fi} className="flex gap-2.5 items-start">
                        <Check size={18} color={isPopular ? "#7C3AED" : "#3461D6"} style={{ flex: "none", marginTop: 2 }} />
                        <span>{f}</span>
                      </span>
                    );
                  }
                  const Icon = KIND_ICONS[f.kind] ?? Check;
                  return (
                    <span key={fi} className="flex gap-2.5 items-start">
                      <Icon size={18} color="#7C3AED" style={{ flex: "none", marginTop: 2 }} />
                      <span>{f.text}</span>
                    </span>
                  );
                })}
              </div>
              <div style={{ flex: 1 }} />
              <a
                href={SIGNUP_URL}
                className="hover:brightness-105 transition"
                style={{
                  marginTop: 24,
                  display: "inline-flex",
                  justifyContent: "center",
                  padding: 13,
                  borderRadius: 9999,
                  fontWeight: 600,
                  color: isPopular ? "#fff" : "#214399",
                  background: isPopular ? "var(--neural-grad)" : "rgba(52,97,214,0.08)",
                  border: isPopular ? "none" : "1px solid rgba(52,97,214,0.2)",
                  boxShadow: isPopular ? "0 10px 26px -8px rgba(91,75,224,0.55)" : "none",
                }}
              >
                {plan.cta}
              </a>
            </div>
          );
        })}
      </div>

      <p style={{ margin: "22px auto 0", textAlign: "center", fontSize: "0.92rem", color: "#5b6178", maxWidth: "60ch" }}>
        {t.pricing.note}
      </p>
    </section>
  );
}
