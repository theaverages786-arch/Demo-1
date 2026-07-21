import { Button } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/constants";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-hero-pattern">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-start px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
        <span className="mb-6 inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1.5 text-sm font-medium text-secondary-light">
          Trusted Plot &amp; File Investment Partner
        </span>

        <h1 className="max-w-3xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
          Secure your plot, file, or shop — on installments you can actually plan around.
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
          NanStack manages verified real estate inventory across Pakistan with transparent
          payment tracking, easy installment plans, and instant WhatsApp receipts — so your
          investment stays accountable from booking to ownership transfer.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href={WHATSAPP_LINK} variant="secondary" size="lg">
            Enquire on WhatsApp
          </Button>
          <Button href="#projects" variant="outline" size="lg">
            View Projects
          </Button>
        </div>
      </div>
    </section>
  );
}
