"use client";

import { SIGNUP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

export default function FinalCTA() {
  const { t } = useTranslation();

  return (
    <section className="bg-gradient-to-br from-dark via-dark-alt to-dark-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {t.finalCta.heading}
        </h2>
        <p className="mt-4 text-lg text-text-muted">
          {t.finalCta.subheading}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
          >
            {t.finalCta.cta}
          </a>
          <p className="text-sm text-text-muted">
            {t.finalCta.note}
          </p>
        </div>
      </div>
    </section>
  );
}
