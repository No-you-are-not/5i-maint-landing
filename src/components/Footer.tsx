"use client";

import Link from "next/link";
import { APP_URL, CONTACT_EMAIL } from "@/lib/constants";
import { useTranslation } from "@/lib/i18n";
import Logo from "./Logo";

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  return (
    <footer
      style={{
        width: "min(1180px, 94vw)",
        margin: "64px auto 0",
        padding: "40px 0 56px",
        borderTop: "1px solid rgba(76,66,150,0.12)",
      }}
    >
      <div className="flex flex-wrap gap-10 justify-between">
        <div className="flex-1 min-w-[280px] max-w-[340px]">
          <div className="flex items-center gap-2.5">
            <Logo size={26} />
            <span style={{ fontSize: "1.08rem", letterSpacing: "-0.02em" }}>
              <strong style={{ fontWeight: 700, color: "#0F172A" }}>5th</strong>
              <span style={{ fontWeight: 300, color: "#334155" }}>Industry</span>
            </span>
          </div>
          <p style={{ margin: "14px 0 0", fontSize: "0.94rem", lineHeight: 1.55, color: "#5b6178", maxWidth: "34ch" }}>
            {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap gap-12">
          <div>
            <div style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0F172A" }}>
              {t.footer.columns.platform.heading}
            </div>
            <div className="mt-3.5 flex flex-col gap-3" style={{ fontSize: "0.94rem", color: "#5b6178" }}>
              {t.footer.columns.platform.links.map((l) => (
                <a key={l.label} href={l.href} className="hover:text-[#3461D6] transition-colors">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0F172A" }}>
              {t.footer.columns.company.heading}
            </div>
            <div className="mt-3.5 flex flex-col gap-3" style={{ fontSize: "0.94rem", color: "#5b6178" }}>
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#3461D6] transition-colors">{t.footer.contact}</a>
              <a href={APP_URL} className="hover:text-[#3461D6] transition-colors">{t.footer.signIn}</a>
            </div>
          </div>
          <div>
            <div style={{ fontSize: "0.78rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.1em", color: "#0F172A" }}>
              {t.footer.columns.legal.heading}
            </div>
            <div className="mt-3.5 flex flex-col gap-3" style={{ fontSize: "0.94rem", color: "#5b6178" }}>
              <a href="#" className="hover:text-[#3461D6] transition-colors">{t.footer.columns.legal.privacy}</a>
              <a href="#" className="hover:text-[#3461D6] transition-colors">{t.footer.columns.legal.terms}</a>
              <Link href="/impressum" className="hover:text-[#3461D6] transition-colors">{t.footer.columns.legal.impressum}</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-9 flex flex-wrap gap-3 items-center" style={{ fontSize: "0.86rem", color: "#9097A8" }}>
        <span>© {year} 5thIndustry. {t.footer.copyright}</span>
      </div>
    </footer>
  );
}
