export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  badge: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "I booked a file in Al-Noor City on installments and never had to chase anyone for a receipt — every payment showed up on WhatsApp within minutes. When the file was fully paid, the transfer paperwork was done in under three weeks.",
    name: "Ahsan Raza",
    role: "Investor, Gujranwala",
    badge: "2 Files Purchased",
  },
  {
    quote:
      "What sold me was the transparency. I could see exactly how much I'd paid and what was left before I even asked. Booking a corner plot in Green Valley Enclave was the smoothest property transaction I've had.",
    name: "Sana Malik",
    role: "Investor, Lahore",
    badge: "Plot Owner Since 2023",
  },
  {
    quote:
      "As an overseas investor I was nervous about buying a shop I couldn't inspect in person. The verification documents and regular WhatsApp updates gave me enough confidence to go ahead — and the unit is now fully leased.",
    name: "Imran Sheikh",
    role: "Overseas Investor, Dubai",
    badge: "Commercial Shop Owner",
  },
];
