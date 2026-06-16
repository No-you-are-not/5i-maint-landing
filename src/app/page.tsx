import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndustryStrip from "@/components/IndustryStrip";
import MaintenanceLoop from "@/components/MaintenanceLoop";
import ShowcaseTriage from "@/components/ShowcaseTriage";
import ShowcaseAI from "@/components/ShowcaseAI";
import Reliability from "@/components/Reliability";
import Features from "@/components/Features";
import UseCases from "@/components/UseCases";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div style={{ position: "relative", zIndex: 1, overflowX: "hidden" }}>
      {/* Animated gradient backdrop — fixed, behind everything */}
      <div
        className="neural-bg"
        style={{ position: "fixed", inset: 0, zIndex: 0 }}
        aria-hidden="true"
      >
        <i className="blob blob-1" />
        <i className="blob blob-2" />
        <i className="blob blob-3" />
        <i className="blob blob-4" />
      </div>

      <Header />
      <main>
        <Hero />
        <IndustryStrip />
        <MaintenanceLoop />
        <ShowcaseTriage />
        <ShowcaseAI />
        <Reliability />
        <Features />
        <UseCases />
        <HowItWorks />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
