import { SIGNUP_URL } from "@/lib/constants";

const plans = [
  {
    name: "5i Starter",
    price: "$29",
    period: "/month",
    description: "For small teams getting started with digital maintenance.",
    features: [
      "Up to 10 users",
      "3 teams",
      "All core features",
      "Work orders & asset tracking",
      "Preventive maintenance scheduler",
      "Standard support",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "5i Professional",
    price: "$99",
    period: "/month",
    description:
      "For growing operations that need more capacity and deeper insights.",
    features: [
      "Up to 50 users",
      "10 teams",
      "All core features",
      "Work orders & asset tracking",
      "Preventive maintenance scheduler",
      "Advanced reports & analytics",
      "Priority support",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="bg-light-bg/50 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            Simple pricing
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-dark sm:text-4xl">
            Choose the plan that fits your team
          </h2>
          <p className="mt-4 text-lg text-dark/60">
            Start with a 14-day free trial. No credit card required. Cancel
            anytime.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-4xl gap-8 lg:grid-cols-2">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 ${
                plan.highlighted
                  ? "border-2 border-primary bg-white shadow-xl shadow-primary/10"
                  : "border border-light-border bg-white shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                  Recommended
                </span>
              )}

              <h3 className="text-lg font-semibold text-dark">{plan.name}</h3>
              <p className="mt-1 text-sm text-dark/60">{plan.description}</p>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-dark">
                  {plan.price}
                </span>
                <span className="text-sm text-dark/60">{plan.period}</span>
              </div>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-dark/80">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={SIGNUP_URL}
                className={`mt-8 block w-full rounded-lg py-3 text-center text-sm font-semibold transition-colors ${
                  plan.highlighted
                    ? "bg-primary text-white hover:bg-primary-dark"
                    : "border border-primary text-primary hover:bg-primary hover:text-white"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
