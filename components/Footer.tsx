import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { SITE_NAME } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-base font-bold text-slate-900">
            One money-saving tip a month
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            A new guide and one tip to pay less for insurance — no spam, and
            you can leave anytime.
          </p>
          <NewsletterForm />
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-slate-900">
              <span className="text-brand-navy">Paw</span> &amp;{" "}
              <span className="text-brand-navy">Policy</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Beginner-friendly guides to car and pet insurance costs in the
              US — written in plain English, with real price ranges and
              sources.
            </p>
          </div>
          <nav aria-label="Explore">
            <p className="text-sm font-bold uppercase tracking-wide text-slate-900">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/auto" className="hover:text-brand-navy">
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link href="/pet" className="hover:text-brand-navy">
                  Pet Insurance
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-brand-navy">
                  Insurance Tools
                </Link>
              </li>
              <li>
                <Link href="/compare-states" className="hover:text-brand-navy">
                  Compare Costs by State
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-brand-navy">
                  Compare Insurers
                </Link>
              </li>
              <li>
                <Link href="/start-here" className="hover:text-brand-navy">
                  Start Here
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="hover:text-brand-navy">
                  Insurance Glossary
                </Link>
              </li>
              <li>
                <Link href="/how-we-research" className="hover:text-brand-navy">
                  How We Research
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-navy">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand-navy">
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Legal">
            <p className="text-sm font-bold uppercase tracking-wide text-slate-900">
              Legal
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/privacy-policy" className="hover:text-brand-navy">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-brand-navy">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand-navy">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
          <p>
            {SITE_NAME} is an educational guide. We are not an insurance
            company, agent, or broker, and nothing on this site is a quote or
            an offer of insurance.
          </p>
          <p className="mt-2">
            © {year} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
