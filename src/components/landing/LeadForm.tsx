"use client";

import { useState, type FormEvent } from "react";
import { Card, CardBody } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_NUMBER } from "@/lib/constants";

const projectInterests = ["Residential Plot", "Investment File", "Commercial Shop", "Not Sure Yet"];
const budgetRanges = ["Under PKR 2.5M", "PKR 2.5M – 8M", "PKR 8M – 15M", "Above PKR 15M"];

export function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(projectInterests[0]);
  const [budget, setBudget] = useState(budgetRanges[0]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = `Hi NanStack, I'd like a callback.\nName: ${name}\nPhone: ${phone}\nInterested in: ${interest}\nBudget: ${budget}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-surface sm:text-4xl">
            Reserve your unit today
          </h2>
          <p className="mt-4 text-muted">
            It takes just 30 seconds. Share your details and our team will confirm availability
            and next steps over WhatsApp.
          </p>
        </div>

        <Card className="mx-auto mt-10 max-w-3xl rounded-2xl p-2 sm:p-4">
          <CardBody>
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <Input
                label="Full Name"
                id="lead-name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
              <Input
                label="Phone Number"
                id="lead-phone"
                type="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />

              <div className="flex flex-col gap-1.5">
                <label htmlFor="lead-interest" className="text-sm font-medium text-neutral-700">
                  Interested In
                </label>
                <select
                  id="lead-interest"
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                  className="rounded-lg border border-border bg-white px-4 py-2.5 text-surface outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {projectInterests.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="lead-budget" className="text-sm font-medium text-neutral-700">
                  Budget Range
                </label>
                <select
                  id="lead-budget"
                  value={budget}
                  onChange={(event) => setBudget(event.target.value)}
                  className="rounded-lg border border-border bg-white px-4 py-2.5 text-surface outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20"
                >
                  {budgetRanges.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <Button type="submit" variant="primary" size="lg" className="w-full justify-center">
                  Request a Callback
                </Button>
                <p className="mt-3 text-center text-xs text-muted">
                  We&apos;ll reply on WhatsApp. No spam, ever.
                </p>
              </div>
            </form>
          </CardBody>
        </Card>
      </div>
    </section>
  );
}
