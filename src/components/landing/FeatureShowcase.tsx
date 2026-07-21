"use client";

import { useState } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { Tabs } from "@/components/ui/Tabs";
import { Checklist } from "@/components/ui/Checklist";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/constants";

const panels = [
  {
    tab: "Verification",
    title: "Verified files, every time",
    description:
      "Every plot, file, and shop is legally vetted before it ever reaches a listing — so you know exactly what you're buying into.",
    bullets: [
      "Title and chain-of-ownership checked before listing",
      "Society and development-authority approvals confirmed",
      "Full documentation shared before you commit",
    ],
    cta: "View Verification Process",
  },
  {
    tab: "Installments",
    title: "Installments that fit your budget",
    description:
      "Choose a down payment and schedule that works for you — every plan is tracked transparently from day one.",
    bullets: [
      "Monthly or quarterly installment schedules",
      "Clear breakdown of down payment and balance",
      "Reminders before every due date",
    ],
    cta: "View Installment Plans",
  },
  {
    tab: "Payments & Receipts",
    title: "Every payment, accounted for",
    description:
      "No cash disappearing into a ledger somewhere — every payment you make is logged and confirmed the same day.",
    bullets: [
      "Cash, cheque, pay order, and bank transfer accepted",
      "Instant WhatsApp receipt on every payment",
      "Full payment history available on request",
    ],
    cta: "See How Payments Work",
  },
  {
    tab: "Ownership Transfer",
    title: "Transfer, handled end-to-end",
    description:
      "Once your file is fully paid, our team manages the transfer paperwork so ownership changes hands smoothly and on record.",
    bullets: [
      "Transfer paperwork prepared and filed by our team",
      "Progress updates until the transfer is complete",
      "Final documents delivered directly to you",
    ],
    cta: "Learn About Transfers",
  },
  {
    tab: "Investor Profit-Share",
    title: "Transparent investor reporting",
    description:
      "For partners investing alongside us, profit-share terms and reporting are laid out clearly before you commit any capital.",
    bullets: [
      "Profit-share terms confirmed in writing upfront",
      "Regular reporting on project progress",
      "Dedicated point of contact for investor partners",
    ],
    cta: "Talk To Our Investor Team",
  },
  {
    tab: "WhatsApp Support",
    title: "Support where you already are",
    description:
      "No portals to log into, no apps to download — every update, receipt, and answer comes straight to your WhatsApp.",
    bullets: [
      "Real replies from a real team, not a bot queue",
      "Receipts and reminders sent automatically",
      "One thread for your entire buying journey",
    ],
    cta: "Chat With Us Now",
  },
];

export function FeatureShowcase() {
  const [active, setActive] = useState(0);
  const panel = panels[active];

  return (
    <section id="platform-features" className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>What We Handle For You</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Every step. One accountable platform.
          </h2>
        </div>

        <div className="mt-10">
          <Tabs
            idPrefix="feature"
            tabs={panels.map((p) => p.tab)}
            active={active}
            onChange={setActive}
            className="justify-center"
          />
        </div>

        <div
          role="tabpanel"
          id={`feature-panel-${active}`}
          aria-labelledby={`feature-tab-${active}`}
          className="mt-10 grid gap-10 rounded-2xl bg-white p-8 shadow-card lg:grid-cols-2 lg:items-center lg:p-12"
        >
          <div>
            <h3 className="font-display text-2xl font-bold text-surface">{panel.title}</h3>
            <p className="mt-4 text-muted">{panel.description}</p>
            <Checklist items={panel.bullets} className="mt-6" />
            <Button href={WHATSAPP_LINK} variant="secondary" className="mt-8">
              {panel.cta}
            </Button>
          </div>

          <div className="hidden justify-center lg:flex" aria-hidden="true">
            <div className="flex h-56 w-full max-w-sm items-center justify-center rounded-xl bg-canvas">
              <span className="font-display text-lg font-semibold text-primary">{panel.tab}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={WHATSAPP_LINK} variant="primary" size="lg">
            Enquire on WhatsApp
          </Button>
          <Button href="#projects" variant="ghost" size="lg">
            View All Features
          </Button>
        </div>
      </div>
    </section>
  );
}
