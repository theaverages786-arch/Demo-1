"use client";

import { useState } from "react";
import Link from "next/link";

export function PromoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-primary-light">
      <div className="mx-auto flex max-w-container items-center gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center justify-center rounded-md bg-primary px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-white sm:inline-flex">
          New Project
        </span>
        <p className="flex-1 truncate text-sm font-medium text-surface">
          Al-Noor City is now open for booking — verified files starting at low down payment.
        </p>
        <Link
          href="#projects"
          className="shrink-0 whitespace-nowrap text-sm font-bold text-primary-dark underline-offset-2 hover:underline"
        >
          View Details
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="ml-1 shrink-0 rounded p-1 text-surface/60 hover:text-surface"
        >
          <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M3 3L13 13M13 3L3 13"
              stroke="currentColor"
              strokeWidth={1.5}
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
