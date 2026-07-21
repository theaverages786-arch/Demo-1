"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { WHATSAPP_LINK } from "@/lib/constants";

const platformColumns = [
  {
    heading: "How It Works",
    links: ["Verified Files", "Installment Plans", "Payment Tracking", "WhatsApp Receipts", "Ownership Transfer", "Investor Profit-Share"],
  },
  {
    heading: "Key Features",
    links: [
      { title: "Verified Titles", desc: "Every plot and file legally vetted before listing." },
      { title: "Easy Installments", desc: "Monthly or quarterly plans that fit your budget." },
      { title: "Payment Tracking", desc: "See every due date and balance in one place." },
      { title: "WhatsApp Receipts", desc: "Instant confirmation the moment you pay." },
      { title: "Ownership Transfer", desc: "End-to-end paperwork handled by our team." },
      { title: "Investor Profit-Share", desc: "Transparent reporting for investor partners." },
    ],
  },
  {
    heading: "Customer Success",
    links: ["Help Center", "Book a Site Visit", "Customer Stories", "Data Security", "Resources", "All Features"],
  },
];

const portfolioLinks = [
  "Residential Plots",
  "Investment Files",
  "Commercial Shops",
  "Mixed-Use Developments",
  "Corner & Boulevard Plots",
  "Overseas Investor Plans",
];

const resourceLinks = ["All Resources", "Buying Guides", "Customer Stories", "Market Research", "FAQ", "Help Center"];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

type MenuKey = "platform" | "portfolios" | "resources" | null;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);

  const toggleMenu = (key: MenuKey) => setOpenMenu((prev) => (prev === key ? null : key));

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10 bg-surface/95 backdrop-blur"
      onMouseLeave={() => setOpenMenu(null)}
    >
      <nav className="mx-auto flex max-w-container items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#home" className="flex items-baseline gap-1 font-display text-xl font-bold text-white">
          NanStack
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <div onMouseEnter={() => setOpenMenu("platform")}>
            <button
              type="button"
              onClick={() => toggleMenu("platform")}
              aria-expanded={openMenu === "platform"}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              Investments
              <Chevron open={openMenu === "platform"} />
            </button>
          </div>

          <div onMouseEnter={() => setOpenMenu("portfolios")}>
            <button
              type="button"
              onClick={() => toggleMenu("portfolios")}
              aria-expanded={openMenu === "portfolios"}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              Project Types
              <Chevron open={openMenu === "portfolios"} />
            </button>
          </div>

          <a
            href="#plans"
            onMouseEnter={() => setOpenMenu(null)}
            className="rounded-md px-3 py-2 text-sm font-semibold text-white/85 hover:text-white"
          >
            Installment Plans
          </a>

          <div onMouseEnter={() => setOpenMenu("resources")}>
            <button
              type="button"
              onClick={() => toggleMenu("resources")}
              aria-expanded={openMenu === "resources"}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-white/85 hover:text-white"
            >
              Resources
              <Chevron open={openMenu === "resources"} />
            </button>
          </div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button href="/login" variant="outline" size="sm">
            Admin Login
          </Button>
          <Button href={WHATSAPP_LINK} variant="primary" size="sm">
            Enquire on WhatsApp
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-md p-2 text-white md:hidden"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Desktop dropdown panels */}
      {openMenu === "platform" && (
        <div className="hidden border-t border-white/10 bg-white shadow-card md:block" onMouseEnter={() => setOpenMenu("platform")}>
          <div className="mx-auto grid max-w-container grid-cols-3 gap-8 px-4 py-8 sm:px-6 lg:px-8">
            {platformColumns.map((col) => (
              <div key={col.heading}>
                <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">{col.heading}</p>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) =>
                    typeof link === "string" ? (
                      <li key={link}>
                        <a href="#" className="text-sm text-surface hover:text-primary">
                          {link}
                        </a>
                      </li>
                    ) : (
                      <li key={link.title}>
                        <a href="#" className="block text-sm">
                          <span className="font-semibold text-surface hover:text-primary">{link.title}</span>
                          <span className="mt-0.5 block text-xs text-muted">{link.desc}</span>
                        </a>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {openMenu === "portfolios" && (
        <div className="hidden border-t border-white/10 bg-white shadow-card md:block" onMouseEnter={() => setOpenMenu("portfolios")}>
          <div className="mx-auto max-w-container px-4 py-6 sm:px-6 lg:px-8">
            <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
              {portfolioLinks.map((link) => (
                <li key={link}>
                  <a href="#portfolio-types" className="text-sm text-surface hover:text-primary">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {openMenu === "resources" && (
        <div className="hidden border-t border-white/10 bg-white shadow-card md:block" onMouseEnter={() => setOpenMenu("resources")}>
          <div className="mx-auto max-w-container px-4 py-6 sm:px-6 lg:px-8">
            <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-3">
              {resourceLinks.map((link) => (
                <li key={link}>
                  <a href="#faq" className="text-sm text-surface hover:text-primary">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isOpen && (
        <div className="border-t border-white/10 bg-surface md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <Link href="/login" onClick={() => setIsOpen(false)} className="rounded-md px-3 py-2 text-sm font-medium text-white/80 hover:bg-white/5 hover:text-white">
              Admin Login
            </Link>
            <Button href={WHATSAPP_LINK} variant="primary" size="sm" className="mt-2 w-full">
              Enquire on WhatsApp
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 12 8"
      fill="none"
      className={`h-2.5 w-2.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      aria-hidden="true"
    >
      <path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
