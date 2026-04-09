"use client";

import { useTranslation } from "@/lib/i18n";

export default function StatsBar() {
  const { t } = useTranslation();

  const stats = [
    { value: "15+", label: t.stats.configurableRoles },
    { value: "4", label: t.stats.languagesSupported },
    { value: "iOS & Android", label: t.stats.mobileApps },
    { value: "14-day", label: t.stats.freeTrial },
  ];

  return (
    <section className="border-b border-light-border bg-white py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-extrabold text-primary sm:text-3xl">
              {stat.value}
            </p>
            <p className="mt-1 text-sm text-dark/60">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
