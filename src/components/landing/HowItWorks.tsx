import { Kicker } from "@/components/ui/Kicker";

const steps = [
  { number: "01", title: "Select", description: "Browse verified plots, files, and shops across our active projects." },
  { number: "02", title: "Book", description: "Reserve your unit with a down payment and a plan that fits your budget." },
  { number: "03", title: "Pay Installments", description: "Follow your schedule — monthly or quarterly — with full visibility on balances." },
  { number: "04", title: "Receive Receipt on WhatsApp", description: "Every payment you make is confirmed instantly with a WhatsApp receipt." },
];

export function HowItWorks() {
  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Getting Started</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">How It Works</h2>
          <p className="mt-4 text-muted">From browsing to booking, in four simple steps.</p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-start gap-3">
              <span className="font-display text-5xl font-bold text-primary/15">{step.number}</span>
              <h3 className="font-display text-lg font-semibold text-surface">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{step.description}</p>
              {index < steps.length - 1 && (
                <span className="absolute right-0 top-6 hidden h-px w-8 translate-x-full bg-border lg:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
