import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maintenance by 5th Industry — Smart Maintenance Management for Modern Teams",
  description:
    "Digitize your maintenance operations with Maintenance by 5th Industry. Track assets, manage work orders, schedule preventive maintenance, and keep your team in sync — all in one platform.",
  keywords: [
    "CMMS",
    "maintenance management",
    "asset management",
    "work orders",
    "preventive maintenance",
    "factory software",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <I18nProvider>{children}</I18nProvider>
      </body>
    </html>
  );
}
