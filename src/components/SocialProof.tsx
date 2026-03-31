{/*
  PLACEHOLDER: Replace these with real testimonials and company logos
  once they are available. The structure is ready for real content.
*/}

const testimonials = [
  {
    quote:
      "We replaced three separate tools with 5th Industry. Our maintenance team finally has one source of truth.",
    author: "Placeholder Name",
    role: "Maintenance Manager",
    company: "Manufacturing Co.",
  },
  {
    quote:
      "Setting up preventive schedules saved us from two major breakdowns last quarter alone.",
    author: "Placeholder Name",
    role: "Operations Lead",
    company: "Industrial Services Ltd.",
  },
  {
    quote:
      "The mobile app lets our technicians log work orders on the spot. No more paperwork at the end of the day.",
    author: "Placeholder Name",
    role: "Field Technician Lead",
    company: "Facility Group GmbH",
  },
];

export default function SocialProof() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Trusted by teams
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            What our customers say
          </h2>
        </div>

        {/* PLACEHOLDER: Company logos */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 opacity-40">
          {["Partner A", "Partner B", "Partner C", "Partner D"].map((name) => (
            <div
              key={name}
              className="flex h-12 w-32 items-center justify-center rounded-lg border border-light-border bg-light-bg text-xs font-medium text-dark/40"
            >
              {name} Logo
            </div>
          ))}
        </div>

        {/* PLACEHOLDER: Testimonial cards */}
        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-xl border border-light-border bg-light-bg/30 p-8"
            >
              {/* Star rating placeholder */}
              <div className="mb-4 flex gap-1 text-yellow">
                {Array.from({ length: 5 }).map((_, j) => (
                  <svg key={j} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <blockquote className="text-sm leading-relaxed text-dark/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                {/* Avatar placeholder */}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                  {t.author.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <p className="text-sm font-semibold text-dark">
                    {t.author}{" "}
                    <span className="font-normal text-dark/40">
                      (placeholder)
                    </span>
                  </p>
                  <p className="text-xs text-dark/60">
                    {t.role}, {t.company}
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
