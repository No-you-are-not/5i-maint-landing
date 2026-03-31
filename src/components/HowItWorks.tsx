const steps = [
  {
    number: "01",
    title: "Register your team",
    description:
      "Sign up in under a minute. Add your company name, invite team members, and organize them into teams with the right roles and permissions.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Add your assets",
    description:
      "Register your equipment, machines, and facilities. Attach specs, manuals, and spare part lists. Generate QR codes for quick mobile access.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Start managing maintenance",
    description:
      "Create work orders, set up recurring schedules, and track everything on your dashboard. Your team gets notified instantly when tasks are assigned.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Quick start
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            Up and running in minutes
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            No complex setup, no training required. Get your team on board in
            three simple steps.
          </p>
        </div>

        <div className="relative mt-16 grid gap-12 lg:grid-cols-3 lg:gap-8">
          {/* Connector line (desktop) — vertically centered on the circles */}
          <div className="pointer-events-none absolute top-[64px] left-[16.67%] right-[16.67%] hidden h-0.5 bg-gradient-to-r from-primary/20 via-primary to-primary/20 lg:block" />

          {steps.map((step) => (
            <div key={step.number} className="relative z-10 text-center">
              <div className="relative mx-auto mb-6 flex h-32 w-32 items-center justify-center">
                {/* Background circle — opaque so it sits on top of the line */}
                <div className="absolute inset-0 rounded-full bg-white border border-primary/15 shadow-sm" />
                {/* Number badge */}
                <div className="relative flex flex-col items-center gap-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Step {step.number}
                  </span>
                  <div className="text-primary">{step.icon}</div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-dark">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-dark/60">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
