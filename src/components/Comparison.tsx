"use client";

import { useTranslation } from "@/lib/i18n";

export default function Comparison() {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {t.comparison.label}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            {t.comparison.heading}
          </h2>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-light-border">
          {/* Header */}
          <div className="grid grid-cols-3 bg-dark text-white text-sm font-semibold">
            <div className="px-5 py-3" />
            <div className="px-5 py-3 text-center text-alert/90">{t.comparison.withoutHeader}</div>
            <div className="px-5 py-3 text-center text-primary-btn">{t.comparison.withHeader}</div>
          </div>

          {/* Rows */}
          {t.comparison.rows.map((row, i) => (
            <div
              key={i}
              className={`grid grid-cols-3 text-sm ${
                i % 2 === 0 ? "bg-white" : "bg-light-bg/40"
              }`}
            >
              <div className="px-5 py-4 font-medium text-dark">
                {row.label}
              </div>
              <div className="flex items-center justify-center gap-2 px-5 py-4 text-center text-dark/50">
                <svg className="h-4 w-4 shrink-0 text-alert/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
                <span>{row.without}</span>
              </div>
              <div className="flex items-center justify-center gap-2 px-5 py-4 text-center text-dark/80">
                <svg className="h-4 w-4 shrink-0 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <span>{row.with}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
