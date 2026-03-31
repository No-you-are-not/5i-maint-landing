import Header from "@/components/Header";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import ProblemSection from "@/components/ProblemSection";
import Features from "@/components/Features";
import WhyUs from "@/components/WhyUs";
import Comparison from "@/components/Comparison";
import UseCases from "@/components/UseCases";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import SocialProof from "@/components/SocialProof";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <StatsBar />
        <ProblemSection />
        <Features />
        <WhyUs />
        <Comparison />
        <UseCases />
        <HowItWorks />
        <Pricing />
        <SocialProof />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
