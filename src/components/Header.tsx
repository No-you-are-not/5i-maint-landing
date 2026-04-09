"use client";

import { useState } from "react";
import Link from "next/link";
import { SIGNUP_URL, APP_URL } from "@/lib/constants";
import { useTranslation, type Locale } from "@/lib/i18n";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, t, setLocale } = useTranslation();

  const toggleLocale = () => setLocale(locale === "en" ? "de" : "en");

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-light-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo + Language toggle */}
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
              5i
            </span>
            <span className="text-lg font-semibold text-dark">
              5th&nbsp;Industry
            </span>
          </Link>
          <div className="hidden md:flex rounded-full bg-light-bg p-0.5" role="radiogroup" aria-label="Language">
            <button
              onClick={() => setLocale("en")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                locale === "en"
                  ? "bg-white text-dark shadow-sm"
                  : "text-dark/40 hover:text-dark/60"
              }`}
              aria-checked={locale === "en"}
              role="radio"
            >
              EN
            </button>
            <button
              onClick={() => setLocale("de")}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                locale === "de"
                  ? "bg-white text-dark shadow-sm"
                  : "text-dark/40 hover:text-dark/60"
              }`}
              aria-checked={locale === "de"}
              role="radio"
            >
              DE
            </button>
          </div>
        </div>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-dark/70 hover:text-primary transition-colors">
            {t.nav.features}
          </a>
          <a href="#how-it-works" className="text-sm font-medium text-dark/70 hover:text-primary transition-colors">
            {t.nav.howItWorks}
          </a>
          <a href="#pricing" className="text-sm font-medium text-dark/70 hover:text-primary transition-colors">
            {t.nav.pricing}
          </a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={APP_URL}
            className="text-sm font-medium text-dark/70 hover:text-primary transition-colors"
          >
            {t.nav.signIn}
          </a>
          <a
            href={SIGNUP_URL}
            className="rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-primary-dark transition-colors"
          >
            {t.nav.startFreeTrial}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`block h-0.5 w-6 bg-dark transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-dark transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-dark transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="border-t border-light-border bg-white px-6 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#features" className="text-sm font-medium text-dark/70" onClick={() => setMenuOpen(false)}>{t.nav.features}</a>
            <a href="#how-it-works" className="text-sm font-medium text-dark/70" onClick={() => setMenuOpen(false)}>{t.nav.howItWorks}</a>
            <a href="#pricing" className="text-sm font-medium text-dark/70" onClick={() => setMenuOpen(false)}>{t.nav.pricing}</a>
            <hr className="border-light-border" />
            <div className="self-start flex rounded-full bg-light-bg p-0.5" role="radiogroup" aria-label="Language">
              <button
                onClick={() => setLocale("en")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  locale === "en"
                    ? "bg-white text-dark shadow-sm"
                    : "text-dark/40 hover:text-dark/60"
                }`}
                aria-checked={locale === "en"}
                role="radio"
              >
                EN
              </button>
              <button
                onClick={() => setLocale("de")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-all ${
                  locale === "de"
                    ? "bg-white text-dark shadow-sm"
                    : "text-dark/40 hover:text-dark/60"
                }`}
                aria-checked={locale === "de"}
                role="radio"
              >
                DE
              </button>
            </div>
            <a href={APP_URL} className="text-sm font-medium text-dark/70">{t.nav.signIn}</a>
            <a
              href={SIGNUP_URL}
              className="rounded-lg bg-primary px-5 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t.nav.startFreeTrial}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
