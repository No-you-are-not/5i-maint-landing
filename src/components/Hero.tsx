"use client";

import { SIGNUP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

export default function Hero() {
  const { t } = useTranslation();

  const dashboardCards = [
    { label: t.hero.dashboardCards.openWorkOrders, value: "12", color: "bg-primary" },
    { label: t.hero.dashboardCards.assetsTracked, value: "48", color: "bg-blue" },
    { label: t.hero.dashboardCards.completedThisMonth, value: "36", color: "bg-lime" },
    { label: t.hero.dashboardCards.overdueTasks, value: "3", color: "bg-orange" },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-dark via-dark-alt to-dark-paper">
      {/* Decorative gradient orb */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:py-40">
        <div className="max-w-3xl">
          <p className="mb-4 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary-light">
            {t.hero.badge}
          </p>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-tight">
            {t.hero.heading}{" "}
            <span className="text-primary-btn">{t.hero.headingHighlight}</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
            {t.hero.subheading}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={SIGNUP_URL}
              className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
            >
              {t.hero.ctaPrimary}
            </a>
            <a
              href="/#how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-white/15 px-8 py-3.5 text-base font-semibold text-white hover:bg-white/5 transition-colors"
            >
              {t.hero.ctaSecondary}
            </a>
          </div>
        </div>

        {/* Mockup placeholder */}
        <div className="mt-16 overflow-hidden rounded-xl border border-white/10 bg-dark-paper/60 shadow-2xl lg:mt-20">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-alert/60" />
            <span className="h-3 w-3 rounded-full bg-yellow/60" />
            <span className="h-3 w-3 rounded-full bg-lime/60" />
          </div>
          <div className="grid grid-cols-4 gap-4 p-6 sm:p-8">
            {dashboardCards.map((card) => (
              <div
                key={card.label}
                className="col-span-4 flex flex-col gap-2 rounded-lg bg-white/5 p-5 sm:col-span-2 lg:col-span-1"
              >
                <div className={`h-1.5 w-10 rounded-full ${card.color}`} />
                <p className="text-2xl font-bold text-white">{card.value}</p>
                <p className="text-xs text-text-muted">{card.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
