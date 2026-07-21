import Link from "next/link";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-white/10 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold text-white">NanStack</p>
            <p className="mt-1 text-sm text-white/50">Plot, File &amp; Shop Investment, Managed Right.</p>
          </div>

          <div className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm text-white/60 hover:text-white">
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-sm text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} NanStack. All rights reserved.</p>
          <Link href="/login" className="text-white/40 hover:text-white/70">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
