import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { WHATSAPP_LINK } from "@/lib/constants";

const plans = [
  {
    name: "Easy Start",
    downPayment: "20% Down Payment",
    schedule: "24 Monthly Installments",
    highlight: false,
  },
  {
    name: "Balanced Plan",
    downPayment: "30% Down Payment",
    schedule: "8 Quarterly Installments",
    highlight: true,
  },
  {
    name: "Quick Own",
    downPayment: "50% Down Payment",
    schedule: "12 Monthly Installments",
    highlight: false,
  },
];

export function InstallmentPlans() {
  return (
    <section id="plans" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Pricing</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Installment plans for every budget
          </h2>
          <p className="mt-4 text-muted">
            Choose a down payment and installment schedule that fits your cash flow — every plan
            is tracked transparently with automated receipts.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={
                plan.highlight
                  ? "relative border-2 border-primary shadow-card md:-translate-y-3"
                  : ""
              }
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  Most Popular
                </span>
              )}
              <CardBody className="flex flex-col items-center gap-4 py-10 text-center">
                <h3 className="font-display text-xl font-semibold text-surface">{plan.name}</h3>
                <p className="text-3xl font-bold text-primary">{plan.downPayment}</p>
                <p className="text-sm font-medium text-muted">{plan.schedule}</p>
                <Button href={WHATSAPP_LINK} variant={plan.highlight ? "primary" : "secondary"} className="mt-2 w-full justify-center">
                  Get This Plan
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
