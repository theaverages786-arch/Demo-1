"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { WHATSAPP_LINK } from "@/lib/constants";
import type { FormEvent } from "react";

const columnOne = [
  { label: "Featured Inventory", href: "#projects" },
  { label: "Installment Plans", href: "#plans" },
  { label: "How It Works", href: "#platform-features" },
  { label: "Why Us", href: "#why-us" },
  { label: "FAQ", href: "#faq" },
];

const columnTwo = [
  { label: "Contact", href: "#contact" },
  { label: "Portfolio Types", href: "#portfolio-types" },
  { label: "Partner With Us", href: "#" },
  { label: "Referral Program", href: "#" },
  { label: "Admin Login", href: "/login" },
];

const reviewBadges = ["Rated 4.8★ by Investors", "Verified Societies Only", "12+ Years in Business"];

const socialLinks = ["Facebook", "LinkedIn", "Instagram"];

export function Footer() {
  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <footer className="bg-surface">
      <div className="mx-auto max-w-container px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold text-white">NanStack</p>
            <p className="mt-1 text-sm text-white/50">Plot, File &amp; Shop Investment, Managed Right.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button href="#projects" variant="outline">
              View Projects
            </Button>
            <Button href={WHATSAPP_LINK} variant="primary">
              Enquire on WhatsApp
            </Button>
          </div>
        </div>

        <div className="grid gap-10 border-b border-white/10 py-10 md:grid-cols-3">
          <div>
            <p className="font-display text-sm font-bold text-white">Get new project alerts</p>
            <p className="mt-2 text-sm text-white/50">
              Occasional updates when new plots, files, or shops open for booking.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-4 flex gap-2">
              <Input
                type="email"
                required
                placeholder="you@email.com"
                aria-label="Email address"
                className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
              />
              <Button type="submit" variant="primary" className="shrink-0">
                Subscribe
              </Button>
            </form>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white/40">Explore</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {columnOne.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-white/40">Company</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {columnTwo.map((link) => (
                <li key={link.label}>
                  {link.href.startsWith("/") ? (
                    <Link href={link.href} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={link.href} className="text-sm text-white/70 hover:text-white">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 py-8">
          <div className="flex flex-wrap gap-3">
            {reviewBadges.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center rounded-full bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/70"
              >
                {badge}
              </span>
            ))}
          </div>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <a key={social} href="#" aria-label={social} className="text-sm text-white/50 hover:text-white">
                {social}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 py-6 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} NanStack. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <span>Website Terms</span>
            <span>Privacy Policy</span>
            <span>Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
