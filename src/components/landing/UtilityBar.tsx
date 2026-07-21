import Link from "next/link";
import { WHATSAPP_LINK } from "@/lib/constants";

export function UtilityBar() {
  return (
    <div className="hidden border-b border-white/10 bg-surface sm:block">
      <div className="mx-auto flex max-w-container items-center justify-end gap-6 px-4 py-1.5 text-xs font-medium text-white/70 sm:px-6 lg:px-8">
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white">
          Book a Site Visit
        </a>
        <Link href="/login" className="hover:text-white">
          Admin Sign In
        </Link>
      </div>
    </div>
  );
}
