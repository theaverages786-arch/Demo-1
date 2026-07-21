import { Checklist } from "@/components/ui/Checklist";

const bullets = [
  "Real replies on WhatsApp within minutes, not hours",
  "Every payment confirmed with a receipt the same day",
  "Dedicated support from booking through ownership transfer",
];

export function SupportProof() {
  return (
    <section className="bg-surface py-20 sm:py-24">
      <div className="mx-auto grid max-w-container gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="text-center lg:text-left">
          <p className="font-display text-6xl font-bold text-primary-light sm:text-7xl">95%</p>
          <p className="mt-2 text-lg font-semibold text-white">Customer Satisfaction Rating</p>
        </div>

        <div>
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            Accountability is our middle name
          </h2>
          <p className="mt-4 text-white/60">
            Because customers never log in, every interaction happens on WhatsApp — which means
            our support has to be fast, clear, and consistent every single time.
          </p>
          <Checklist items={bullets} tone="dark" className="mt-6" />

          <div className="mt-8 flex flex-wrap gap-6">
            <a href="#contact" className="text-sm font-bold text-primary-light hover:underline">
              Customer Care ›
            </a>
            <a href="#platform-features" className="text-sm font-bold text-primary-light hover:underline">
              How It Works ›
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
