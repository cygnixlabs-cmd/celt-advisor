import { AdvisorProvider } from "@/components/AdvisorProvider";
import { AdvisorWidget } from "@/components/AdvisorWidget";
import { Footer } from "@/components/landing/Footer";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LeadForm } from "@/components/landing/LeadForm";
import { Programmes } from "@/components/landing/Programmes";
import { Services } from "@/components/landing/Services";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { WhyCelt } from "@/components/landing/WhyCelt";

export function LandingPage() {
  return (
    <AdvisorProvider>
      <div className="landing min-h-[100dvh] bg-navy-deep">
        <Header />
        <main>
          <Hero />
          <StatsStrip />
          <Services />
          <Programmes />
          <HowItWorks />
          <WhyCelt />
          <LeadForm />
        </main>
        <Footer />
        <AdvisorWidget />
      </div>
    </AdvisorProvider>
  );
}
