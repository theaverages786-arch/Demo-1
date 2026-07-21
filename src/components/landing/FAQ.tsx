"use client";

import { useState } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { Tabs } from "@/components/ui/Tabs";
import { Accordion } from "@/components/ui/Accordion";
import { faqCategories } from "@/components/landing/faq-data";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqCategories.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }))
  ),
};

export function FAQ() {
  const [active, setActive] = useState(0);
  const category = faqCategories[active];

  return (
    <section id="faq" className="bg-canvas py-20 sm:py-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Kicker>Support</Kicker>
          <h2 className="mt-3 font-display text-3xl font-bold text-surface sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="mt-10">
          <Tabs
            idPrefix="faq"
            tabs={faqCategories.map((c) => c.category)}
            active={active}
            onChange={setActive}
            className="justify-center"
          />
        </div>

        <div
          role="tabpanel"
          id={`faq-panel-${active}`}
          aria-labelledby={`faq-tab-${active}`}
          className="mx-auto mt-8 max-w-3xl rounded-2xl bg-white p-6 shadow-card sm:p-8"
        >
          <Accordion items={category.items} idPrefix={`faq-${category.category}`} />
        </div>
      </div>
    </section>
  );
}
