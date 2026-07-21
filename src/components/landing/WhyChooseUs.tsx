import { Kicker } from "@/components/ui/Kicker";

const pillars = [
  {
    title: "Verified Titles",
    description:
      "Every plot and file is legally vetted before it's listed, so your investment is built on clear title.",
  },
  {
    title: "Transparent Payments",
    description:
      "Track every installment, due date, and balance in one place — no surprises, no hidden charges.",
  },
  {
    title: "Dedicated Investor Support",
    description:
      "Instant WhatsApp receipts and hands-on ownership transfer — our team stays with you after you book.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Why NanStack</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            More verification. More transparency. More support.
          </h2>
          <p className="mt-4 text-muted">
            Built for investors who want accountability at every step of the buying journey —
            from the first WhatsApp message to the day the title transfers into your name.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group rounded-2xl border border-border bg-white p-8 text-center shadow-card transition-transform duration-200 hover:-translate-y-1"
            >
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <span className="h-3 w-3 rounded-full bg-primary" />
              </div>
              <h3 className="font-display text-lg font-semibold text-surface">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.description}</p>
              <a
                href="#platform-features"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary group-hover:underline"
              >
                Learn More <span aria-hidden="true">›</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
