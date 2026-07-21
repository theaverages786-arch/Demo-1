"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export interface AccordionItemData {
  question: string;
  answer: string;
}

export function Accordion({ items, idPrefix }: { items: AccordionItemData[]; idPrefix: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="flex flex-col divide-y divide-border">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `${idPrefix}-answer-${index}`;
        const buttonId = `${idPrefix}-question-${index}`;

        return (
          <div key={item.question}>
            <button
              type="button"
              id={buttonId}
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span className="font-semibold text-surface">{item.question}</span>
              <span
                className={cn(
                  "shrink-0 text-xl font-bold text-primary transition-transform duration-200",
                  isOpen && "rotate-45"
                )}
                aria-hidden="true"
              >
                +
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={cn(
                "grid overflow-hidden text-sm leading-relaxed text-muted transition-[grid-template-rows] duration-200 motion-reduce:transition-none",
                isOpen ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"
              )}
            >
              <p className="min-h-0 overflow-hidden">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
