import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/Kicker";
import { WHATSAPP_LINK } from "@/lib/constants";
import { StatusBadge } from "@/components/ui/Badge";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-surface">
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-[0.06] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      <div className="relative mx-auto grid max-w-container gap-12 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="flex flex-col items-start">
          <Kicker className="text-primary-light">Plot, File &amp; Shop Investment Platform</Kicker>

          <h1 className="mt-4 max-w-xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-[52px]">
            Built to keep your investment ahead of what&apos;s next.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            NanStack manages verified real estate inventory across Pakistan with transparent
            payment tracking, easy installment plans, and instant WhatsApp receipts — so your
            investment stays accountable from booking to ownership transfer.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={WHATSAPP_LINK} variant="primary" size="lg">
              Enquire on WhatsApp
            </Button>
            <Button href="#projects" variant="outline" size="lg">
              View Projects
            </Button>
          </div>
        </div>

        <div className="relative hidden lg:block" aria-hidden="true">
          <div className="rounded-2xl bg-white p-5 shadow-card">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <p className="font-display text-sm font-bold text-surface">Payment Tracker</p>
              <StatusBadge status="Booked" />
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {[
                { label: "Plot 214 · Green Valley Enclave", amount: "PKR 850,000 paid" },
                { label: "File FN-108 · Al-Noor City", amount: "PKR 412,500 paid" },
              ].map((row) => (
                <div key={row.label} className="rounded-lg bg-canvas p-3">
                  <p className="text-xs font-semibold text-surface">{row.label}</p>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-canvas-soft">
                    <div className="h-full w-2/3 rounded-full bg-primary" />
                  </div>
                  <p className="mt-1.5 text-xs text-muted">{row.amount}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute -bottom-8 -left-8 w-52 rounded-2xl bg-surface p-4 shadow-card ring-1 ring-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wide text-primary-light">WhatsApp Receipt</p>
            <p className="mt-2 text-sm font-semibold text-white">Payment of PKR 150,000 received.</p>
            <p className="mt-1 text-xs text-white/50">Thank you — receipt attached.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
