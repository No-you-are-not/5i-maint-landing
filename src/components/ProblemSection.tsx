const painPoints = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Scattered spreadsheets",
    description:
      "Maintenance logs buried in spreadsheets, emails, and paper forms make it impossible to see the full picture.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Missed maintenance",
    description:
      "Without automated scheduling, preventive tasks slip through the cracks, leading to costly unplanned downtime.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    title: "No team visibility",
    description:
      "Technicians, operators, and managers work in silos with no shared view of what's been done or what's overdue.",
  },
];

export default function ProblemSection() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            Still managing maintenance with spreadsheets?
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            Small teams lose hours every week to manual tracking, missed
            inspections, and miscommunication. There&apos;s a better way.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {painPoints.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-light-border bg-light-bg/50 p-8"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-alert/10 text-alert">
                {item.icon}
              </div>
              <h3 className="text-lg font-semibold text-dark">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dark/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
