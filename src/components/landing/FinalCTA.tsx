import { Button } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/constants";

export function FinalCTA() {
  return (
    <section className="bg-primary-light py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold text-surface sm:text-4xl">
          Ready to secure your plot?
        </h2>
        <p className="mt-4 text-surface/70">
          It takes just 30 seconds to reach us on WhatsApp — no forms, no waiting rooms.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href={WHATSAPP_LINK} variant="primary" size="lg">
            Enquire on WhatsApp
          </Button>
        </div>
      </div>
    </section>
  );
}
