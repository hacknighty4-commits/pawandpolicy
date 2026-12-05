import Link from "next/link";
import MobileMenu from "@/components/MobileMenu";
import { SITE_NAME } from "@/lib/site";

const NAV_LINKS = [
  { href: "/start-here", label: "Start Here" },
  { href: "/auto", label: "Auto Insurance" },
  { href: "/pet", label: "Pet Insurance" },
  { href: "/tools", label: "Tools" },
  { href: "/compare", label: "Compare Insurers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="shrink-0 text-xl font-extrabold tracking-tight text-slate-900">
          <span className="text-brand-navy">Paw</span> &amp;{" "}
          <span className="text-brand-navy">Policy</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 text-sm font-medium text-slate-600 sm:gap-2 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={
                link.href === "/start-here"
                  ? "whitespace-nowrap rounded-md px-2 py-1.5 font-bold text-brand-navy hover:bg-brand-navy-tint sm:px-3"
                  : "whitespace-nowrap rounded-md px-2 py-1.5 hover:bg-slate-100 hover:text-slate-900 sm:px-3"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <MobileMenu links={NAV_LINKS} />
      </div>
    </header>
  );
}
