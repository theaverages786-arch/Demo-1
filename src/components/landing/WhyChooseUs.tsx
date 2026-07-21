import { Card, CardBody } from "@/components/ui/Card";

const features = [
  {
    title: "Verified Files",
    description: "Every plot and file is legally vetted before it's listed, so your investment is built on clear title.",
  },
  {
    title: "Transparent Payments",
    description: "Track every installment, due date, and balance in one place — no surprises, no hidden charges.",
  },
  {
    title: "Instant WhatsApp Receipts",
    description: "Get a receipt on WhatsApp the moment your payment is recorded — no waiting, no paperwork chasing.",
  },
  {
    title: "Ownership Transfer Support",
    description: "Our team handles transfer paperwork end-to-end so change of ownership is smooth and documented.",
  },
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-surface py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">Why Choose NanStack</h2>
          <p className="mt-4 text-white/60">
            Built for investors who want accountability at every step of the buying journey.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card key={feature.title} className="border-white/10 bg-white/5 shadow-none">
              <CardBody>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/15 text-secondary">
                  <span className="h-2.5 w-2.5 rounded-full bg-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{feature.description}</p>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
