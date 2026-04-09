"use client";

import { CONTACT_EMAIL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";

export default function Footer() {
  const year = new Date().getFullYear();
  const { t } = useTranslation();

  return (
    <footer className="border-t border-light-border bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 sm:flex-row">
        {/* Brand */}
        <div className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white">
            5i
          </span>
          <span className="text-sm font-semibold text-dark">
            5th&nbsp;Industry
          </span>
        </div>

        {/* Links */}
        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-dark/60">
          <a href="#" className="hover:text-primary transition-colors">
            {t.footer.privacyPolicy}
          </a>
          <a href="#" className="hover:text-primary transition-colors">
            {t.footer.termsOfService}
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="hover:text-primary transition-colors"
          >
            {t.footer.contact}
          </a>
        </nav>

        {/* Copyright */}
        <p className="text-xs text-dark/40">
          &copy; {year} 5th Industry GmbH
        </p>
      </div>
    </footer>
  );
}
