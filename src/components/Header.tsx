"use client";

import { useState } from "react";
import Link from "next/link";
import { SIGNUP_URL, APP_URL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";
import Logo from "./Logo";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { locale, t, setLocale } = useTranslation();

  return (
    <header style={{ position: "sticky", top: 14, zIndex: 50, width: "min(1180px, 94vw)", margin: "14px auto 0" }}>
      <nav
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          padding: "10px 12px 10px 18px",
          borderRadius: 9999,
          background: "rgba(255,255,255,0.62)",
          backdropFilter: "blur(22px) saturate(165%)",
          WebkitBackdropFilter: "blur(22px) saturate(165%)",
          border: "1px solid rgba(255,255,255,0.75)",
          boxShadow:
            "0 10px 34px -12px rgba(46,38,120,0.28), inset 0 1px 0 rgba(255,255,255,0.85)",
        }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <Logo size={28} />
          <span style={{ fontSize: "1.12rem", letterSpacing: "-0.02em" }}>
            <strong style={{ fontWeight: 700, color: "#0F172A" }}>5th</strong>
            <span style={{ fontWeight: 300, color: "#334155" }}>Industry</span>
          </span>
        </Link>

        {/* Desktop nav + locale + CTA */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7">
          <div className="flex items-center gap-6">
            <a href="#platform" className="text-[0.95rem] font-medium text-slate-700 hover:text-[#3461D6] transition-colors">{t.nav.platform}</a>
            <a href="#ai" className="text-[0.95rem] font-medium text-slate-700 hover:text-[#7C3AED] transition-colors">{t.nav.ai}</a>
            <a href="#reliability" className="text-[0.95rem] font-medium text-slate-700 hover:text-[#3461D6] transition-colors">{t.nav.reliability}</a>
            <a href="#pricing" className="text-[0.95rem] font-medium text-slate-700 hover:text-[#3461D6] transition-colors">{t.nav.pricing}</a>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="flex rounded-full bg-white/40 p-0.5 border border-white/60" role="radiogroup" aria-label="Language">
              <button
                onClick={() => setLocale("en")}
                className={`rounded-full px-2.5 py-1 text-[0.72rem] font-semibold transition ${
                  locale === "en" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
                aria-checked={locale === "en"}
                role="radio"
              >
                EN
              </button>
              <button
                onClick={() => setLocale("de")}
                className={`rounded-full px-2.5 py-1 text-[0.72rem] font-semibold transition ${
                  locale === "de" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
                aria-checked={locale === "de"}
                role="radio"
              >
                DE
              </button>
            </div>
            <a href={APP_URL} className="text-[0.95rem] font-semibold text-[#214399] px-3 py-2">
              {t.nav.signIn}
            </a>
            <a
              href={SIGNUP_URL}
              className="hover:brightness-105 transition"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "11px 20px",
                borderRadius: 9999,
                fontWeight: 600,
                fontSize: "0.95rem",
                color: "#fff",
                background: "var(--neural-grad)",
                boxShadow: "0 8px 22px -8px rgba(91,75,224,0.6)",
              }}
            >
              {t.nav.startFreeTrial}
            </a>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          <span className={`block h-0.5 w-6 bg-slate-900 transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`block h-0.5 w-6 bg-slate-900 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-6 bg-slate-900 transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <nav
          className="mt-3 px-6 py-5 md:hidden"
          style={{
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(22px) saturate(165%)",
            WebkitBackdropFilter: "blur(22px) saturate(165%)",
            border: "1px solid rgba(255,255,255,0.75)",
            borderRadius: 22,
            boxShadow: "0 10px 34px -12px rgba(46,38,120,0.28)",
          }}
        >
          <div className="flex flex-col gap-4">
            <a href="#platform" className="text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>{t.nav.platform}</a>
            <a href="#ai" className="text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>{t.nav.ai}</a>
            <a href="#reliability" className="text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>{t.nav.reliability}</a>
            <a href="#pricing" className="text-sm font-medium text-slate-700" onClick={() => setMenuOpen(false)}>{t.nav.pricing}</a>
            <hr className="border-slate-200" />
            <div className="self-start flex rounded-full bg-white/60 p-0.5 border border-white/70" role="radiogroup" aria-label="Language">
              <button
                onClick={() => setLocale("en")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  locale === "en" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
                aria-checked={locale === "en"}
                role="radio"
              >
                EN
              </button>
              <button
                onClick={() => setLocale("de")}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  locale === "de" ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"
                }`}
                aria-checked={locale === "de"}
                role="radio"
              >
                DE
              </button>
            </div>
            <a href={APP_URL} className="text-sm font-semibold text-[#214399]">{t.nav.signIn}</a>
            <a
              href={SIGNUP_URL}
              className="rounded-full px-5 py-2.5 text-center text-sm font-semibold text-white"
              style={{ background: "var(--neural-grad)", boxShadow: "var(--glow-brand)" }}
            >
              {t.nav.startFreeTrial}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
