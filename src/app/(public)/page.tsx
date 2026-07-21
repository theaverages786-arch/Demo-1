import { Hero } from "@/components/landing/Hero";
import { StatsStrip } from "@/components/landing/StatsStrip";
import { ProjectsShowcase } from "@/components/landing/ProjectsShowcase";
import { InstallmentPlans } from "@/components/landing/InstallmentPlans";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { ContactSection } from "@/components/landing/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ProjectsShowcase />
      <InstallmentPlans />
      <WhyChooseUs />
      <HowItWorks />
      <ContactSection />
    </>
  );
}
