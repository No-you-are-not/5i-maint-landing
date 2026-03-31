import { SIGNUP_URL } from "@/lib/constants";

export default function FinalCTA() {
  return (
    <section className="bg-gradient-to-br from-dark via-dark-alt to-dark-paper py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Ready to take control of your maintenance?
        </h2>
        <p className="mt-4 text-lg text-text-muted">
          Join teams that have ditched spreadsheets and paper forms for a
          smarter, faster way to manage maintenance. Start your 14-day free
          trial today.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:bg-primary-dark transition-colors"
          >
            Get Started Free
          </a>
          <p className="text-sm text-text-muted">
            No credit card required &middot; Cancel anytime
          </p>
        </div>
      </div>
    </section>
  );
}
