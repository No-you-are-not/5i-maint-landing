"use client";

import { useTranslation } from "@/lib/i18n";

export default function SocialProof() {
  const { t } = useTranslation();

  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            {t.socialProof.label}
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            {t.socialProof.heading}
          </h2>
        </div>

        {/* Testimonial cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {t.socialProof.testimonials.map((item, i) => (
            <div
              key={i}
              className="rounded-xl border border-light-border bg-light-bg/30 p-8"
            >
              {/* Star rating */}
              <div className="mb-4 flex gap-1 text-yellow">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-sm leading-relaxed text-dark/80">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {item.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark">
                    {item.author}
                  </p>
                  <p className="text-xs text-dark/60">
                    {item.role}, {item.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
