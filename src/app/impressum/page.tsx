import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Impressum — 5th Industry GmbH",
};

export default function Impressum() {
  return (
    <>
      <Header />
      <main>
        {/* Hero banner */}
        <section className="relative overflow-hidden bg-gradient-to-br from-dark via-dark-alt to-dark-paper py-16 sm:py-24">
          <div className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full bg-primary/20 blur-[120px]" />
          <div className="relative mx-auto max-w-3xl px-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-primary-light">
              Legal
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Impressum
            </h1>
          </div>
        </section>

        {/* Content */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto grid max-w-4xl gap-8 px-6 sm:grid-cols-2">
            {/* Company info */}
            <div className="rounded-xl border border-light-border bg-light-bg/30 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
                Angaben gem&auml;&szlig; &sect; 5 TMG
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark/80">
                5thIndustry GmbH
                <br />
                Linzenburg 7
                <br />
                96135 Stegaurach
                <br />
                Deutschland
              </p>
            </div>

            {/* Representatives */}
            <div className="rounded-xl border border-light-border bg-light-bg/30 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
                Vertreten durch
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark/80">
                Gesch&auml;ftsf&uuml;hrer:
                <br />
                Dr. Robert Harms
                <br />
                Sebastian Schumann
              </p>
            </div>

            {/* Contact */}
            <div className="rounded-xl border border-light-border bg-light-bg/30 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
                Kontakt
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark/80">
                Telefon: +49 (0) 30 914 70325
                <br />
                E-Mail:{" "}
                <a
                  href="mailto:info@5thindustry.de"
                  className="text-primary hover:underline"
                >
                  info@5thindustry.de
                </a>
              </p>
            </div>

            {/* Registry */}
            <div className="rounded-xl border border-light-border bg-light-bg/30 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
                Registereintrag
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark/80">
                Eintragung im Handelsregister
                <br />
                Registergericht: Amtsgericht Berlin
                <br />
                Registernummer: HRB 197096
              </p>
            </div>

            {/* VAT */}
            <div className="rounded-xl border border-light-border bg-light-bg/30 p-6 sm:col-span-2">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-primary">
                Umsatzsteuer-ID
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-dark/80">
                Umsatzsteuer-Identifikationsnummer gem&auml;&szlig; &sect; 27 a
                Umsatzsteuergesetz: 315051865
              </p>
            </div>
          </div>
        </section>

        {/* Disclaimer */}
        <section className="border-t border-light-border bg-light-bg/50 py-16 sm:py-24">
          <div className="mx-auto max-w-4xl px-6">
            <h2 className="text-center text-sm font-semibold uppercase tracking-wide text-primary">
              Haftungsausschluss
            </h2>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="rounded-xl border border-light-border bg-white p-6">
                <h3 className="text-base font-semibold text-dark">
                  Haftung f&uuml;r Inhalte
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/60">
                  Als Diensteanbieter sind wir gem&auml;&szlig; &sect; 7 Abs.1
                  TMG f&uuml;r eigene Inhalte auf diesen Seiten nach den
                  allgemeinen Gesetzen verantwortlich. Nach &sect;&sect; 8 bis 10
                  TMG sind wir als Diensteanbieter jedoch nicht verpflichtet,
                  &uuml;bermittelte oder gespeicherte fremde Informationen zu
                  &uuml;berwachen oder nach Umst&auml;nden zu forschen, die auf
                  eine rechtswidrige T&auml;tigkeit hinweisen.
                </p>
              </div>

              <div className="rounded-xl border border-light-border bg-white p-6">
                <h3 className="text-base font-semibold text-dark">
                  Haftung f&uuml;r Links
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dark/60">
                  Unser Angebot enth&auml;lt Links zu externen Websites Dritter,
                  auf deren Inhalte wir keinen Einfluss haben. Deshalb
                  k&ouml;nnen wir f&uuml;r diese fremden Inhalte auch keine
                  Gew&auml;hr &uuml;bernehmen. F&uuml;r die Inhalte der
                  verlinkten Seiten ist stets der jeweilige Anbieter oder
                  Betreiber der Seiten verantwortlich.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
