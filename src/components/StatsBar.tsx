const stats = [
  { value: "15+", label: "Configurable Roles" },
  { value: "4", label: "Languages Supported" },
  { value: "iOS & Android", label: "Mobile Apps" },
  { value: "14-day", label: "Free Trial" },
];

export default function StatsBar() {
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
