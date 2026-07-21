import { PromoBanner } from "@/components/landing/PromoBanner";
import { UtilityBar } from "@/components/landing/UtilityBar";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { FloatingDemoWidget } from "@/components/landing/FloatingDemoWidget";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PromoBanner />
      <UtilityBar />
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingDemoWidget />
    </>
  );
}
