import { Hero } from "@/components/landing/Hero";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { LeadForm } from "@/components/landing/LeadForm";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { FeatureShowcase } from "@/components/landing/FeatureShowcase";
import { InstallmentPlans } from "@/components/landing/InstallmentPlans";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { PortfolioTypes } from "@/components/landing/PortfolioTypes";
import { ProjectsShowcase } from "@/components/landing/ProjectsShowcase";
import { TestimonialSlider } from "@/components/landing/TestimonialSlider";
import { SupportProof } from "@/components/landing/SupportProof";
import { PaymentPartners } from "@/components/landing/PaymentPartners";
import { FAQ } from "@/components/landing/FAQ";
import { FinalCTA } from "@/components/landing/FinalCTA";
import { ContactSection } from "@/components/landing/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <LeadForm />
      <WhyChooseUs />
      <FeatureShowcase />
      <InstallmentPlans />
      <HowItWorks />
      <PortfolioTypes />
      <ProjectsShowcase />
      <TestimonialSlider />
      <SupportProof />
      <PaymentPartners />
      <FAQ />
      <FinalCTA />
      <ContactSection />
    </>
  );
}
