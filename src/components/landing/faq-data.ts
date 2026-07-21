export interface FaqCategory {
  category: string;
  items: { question: string; answer: string }[];
}

export const faqCategories: FaqCategory[] = [
  {
    category: "Basics",
    items: [
      {
        question: "What is a plot, file, and shop — and what's the difference?",
        answer:
          "A plot is a physically demarcated piece of land in a developed society. A file is a booking/allotment document for a unit in a project that is still under development, which converts into a physical plot once development is complete. A shop is a commercial unit, usually in a plaza or arcade. NanStack manages all three under one payment and tracking system.",
      },
      {
        question: "What is NanStack and who is it for?",
        answer:
          "NanStack is a plot, file, and shop investment platform built for buyers and investors in Pakistan who want a transparent, installment-based way to invest in real estate — without chasing paperwork or payment confirmations manually.",
      },
      {
        question: "Why buy through NanStack instead of directly from a society?",
        answer:
          "Every unit listed through NanStack is verified before it's offered, and every payment you make is tracked and receipted automatically over WhatsApp — so you always know where you stand without visiting an office.",
      },
      {
        question: "Do I need to create an account to buy or track payments?",
        answer:
          "No. NanStack customers never need to log in — every update, receipt, and reminder is sent directly to your WhatsApp number, so there's nothing extra to install or remember.",
      },
      {
        question: "Is NanStack suitable for individuals as well as companies?",
        answer:
          "Yes. Individual buyers, families, and companies looking for commercial units or bulk investment opportunities can all book through the same process.",
      },
    ],
  },
  {
    category: "Company",
    items: [
      {
        question: "How long has NanStack been in business?",
        answer:
          "NanStack has been managing plot, file, and shop sales across multiple projects in Pakistan for over a decade, working with verified societies and developers.",
      },
      {
        question: "How can I be sure NanStack is a legitimate company?",
        answer:
          "Every project listed is legally vetted before it goes live, and all documentation is shared with buyers before any payment is made. Our team is reachable directly on WhatsApp for any verification questions.",
      },
      {
        question: "Is support available after I've booked a unit?",
        answer:
          "Yes — support continues for the full life of your booking, from your first installment through to ownership transfer, all handled over WhatsApp.",
      },
    ],
  },
  {
    category: "Pricing",
    items: [
      {
        question: "How much does it cost to book a plot, file, or shop?",
        answer:
          "Pricing varies by project, location, and unit size. Our current installment plans start with a 20% down payment on 24 monthly installments, a 30% down payment on 8 quarterly installments, or a 50% down payment on 12 monthly installments for faster ownership.",
      },
      {
        question: "Is there a free consultation before I commit to a plan?",
        answer:
          "Yes — message us on WhatsApp and our team will walk you through available units, pricing, and the installment plan that fits your budget before you pay anything.",
      },
      {
        question: "Are there any hidden charges?",
        answer:
          "No. Every fee is disclosed upfront as part of your payment plan, and every installment you pay is confirmed with a receipt so there's a clear record of what's been paid and what's outstanding.",
      },
    ],
  },
  {
    category: "Features",
    items: [
      {
        question: "What's included when I book through NanStack?",
        answer:
          "Title verification, a tracked installment schedule, instant WhatsApp receipts on every payment, and full support through ownership transfer once your unit is paid off.",
      },
      {
        question: "Can I customize my installment schedule?",
        answer:
          "Within each project's available plans, yes — our team can adjust down payment percentages and installment frequency (monthly or quarterly) to fit your budget.",
      },
      {
        question: "How does investor profit-sharing work?",
        answer:
          "For investors partnering on a project rather than buying an individual unit, profit-share terms are agreed and confirmed in writing before any capital changes hands. Message our investor team on WhatsApp for the current terms on active projects.",
      },
      {
        question: "How do I book a site visit or get a demo of a project?",
        answer:
          "Tap \"Book a Site Visit\" in the top bar or message us on WhatsApp with the project you're interested in, and our team will arrange a visit at a time that works for you.",
      },
    ],
  },
  {
    category: "Compare",
    items: [
      {
        question: "Should I buy a plot, a file, or a shop?",
        answer:
          "Plots suit buyers who want a physical, ready piece of land now. Files suit investors comfortable buying early in a project's development for a lower entry price. Shops suit those looking for rental income or a commercial location. Our team can help you compare based on your goals.",
      },
      {
        question: "What factors should I consider before investing?",
        answer:
          "Location, developer/society track record, title verification status, payment plan flexibility, and how responsive the seller is after you've paid — not just the headline price.",
      },
      {
        question: "How often should I re-evaluate my investment plan?",
        answer:
          "It's worth checking in with our team whenever your budget changes or a new project phase launches — installment plans and available units are updated regularly.",
      },
    ],
  },
];
