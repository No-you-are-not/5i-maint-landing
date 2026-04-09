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
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg">
            5i
          </span>
          <span className="text-lg font-semibold text-dark">
            5th&nbsp;Industry
          </span>
        </Link>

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

        {/* Desktop CTA + Language toggle */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={toggleLocale}
            className="rounded-md border border-light-border px-2.5 py-1.5 text-xs font-semibold text-dark/70 hover:text-primary hover:border-primary/30 transition-colors"
            aria-label="Switch language"
          >
            {locale === "en" ? "DE" : "EN"}
          </button>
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
            <button
              onClick={toggleLocale}
              className="self-start rounded-md border border-light-border px-3 py-1.5 text-sm font-semibold text-dark/70 hover:text-primary hover:border-primary/30 transition-colors"
            >
              {locale === "en" ? "Deutsch" : "English"}
            </button>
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
