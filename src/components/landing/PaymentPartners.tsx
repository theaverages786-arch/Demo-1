import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/constants";

const partners = ["EasyPaisa", "JazzCash", "Bank Transfer", "Cheque", "Pay Order", "Cash", "HBL", "UBL", "MCB", "Allied Bank"];

export function PaymentPartners() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Payments</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Pay your way, verified every step
          </h2>
          <p className="mt-4 text-muted">
            Every plan supports the payment methods you already use — cash, cheque, pay order,
            bank transfer, or mobile wallets — all logged and receipted the same way.
          </p>
        </div>

        <p className="mt-12 text-center text-xs font-bold uppercase tracking-wide text-muted">
          Accepted payment methods
        </p>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-5">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex h-16 items-center justify-center rounded-xl border border-border bg-canvas px-4 text-sm font-bold text-muted transition-colors hover:text-surface"
            >
              {partner}
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Button href={WHATSAPP_LINK} variant="secondary">
            Ask About Payment Options
          </Button>
        </div>
      </div>
    </section>
  );
}
