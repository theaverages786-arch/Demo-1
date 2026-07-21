"use client";

import { useEffect, useState } from "react";
import { Kicker } from "@/components/ui/Kicker";
import { testimonials } from "@/components/landing/testimonials-data";

export function TestimonialSlider() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const current = testimonials[active];

  return (
    <section className="bg-canvas py-20 sm:py-24">
      <div className="mx-auto max-w-container px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-2 text-center">
          <Kicker>Customer Stories</Kicker>
          <h2 className="mt-2 font-display text-3xl font-bold text-surface sm:text-4xl">
            Here&apos;s what people are saying about NanStack
          </h2>
          <a href="#faq" className="mt-2 text-sm font-semibold text-primary hover:underline">
            Explore Customer Stories ›
          </a>
        </div>

        <div className="relative mx-auto mt-12 max-w-3xl">
          <div className="rounded-2xl bg-white p-8 shadow-card sm:p-12">
            <svg viewBox="0 0 32 24" className="h-8 w-10 text-primary/25" aria-hidden="true">
              <path
                fill="currentColor"
                d="M0 24V13.5C0 6 4.5 1 12 0l1 4c-4.5 1-7 3.5-7 8h6v12H0Zm18 0V13.5C18 6 22.5 1 30 0l1 4c-4.5 1-7 3.5-7 8h6v12H18Z"
              />
            </svg>
            <p className="mt-4 text-lg leading-relaxed text-surface">{current.quote}</p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-surface">{current.name}</p>
                <p className="text-sm text-muted">{current.role}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
                {current.badge}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
            aria-label="Previous testimonial"
            className="absolute left-0 top-1/2 -translate-x-4 -translate-y-1/2 rounded-full bg-white p-2 shadow-card hover:text-primary sm:-translate-x-6"
          >
            <Arrow direction="left" />
          </button>
          <button
            type="button"
            onClick={() => setActive((prev) => (prev + 1) % testimonials.length)}
            aria-label="Next testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 rounded-full bg-white p-2 shadow-card hover:text-primary sm:translate-x-6"
          >
            <Arrow direction="right" />
          </button>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.name}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show testimonial from ${testimonial.name}`}
              aria-current={index === active}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                index === active ? "bg-primary" : "bg-border"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d={direction === "left" ? "M12.5 15L7.5 10L12.5 5" : "M7.5 15L12.5 10L7.5 5"}
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
