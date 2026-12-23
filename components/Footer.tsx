import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";
import { SITE_NAME, SITE_SOCIAL_URLS } from "@/lib/site";

const SOCIAL_LABELS = ["Facebook", "Pinterest", "Quora", "LinkedIn"];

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
            A new guide and one tip to pay less for insurance. No spam, and
            you can leave anytime.
          </p>
          <NewsletterForm />
        </div>
        <div className="mt-8 grid gap-8 sm:grid-cols-3">
          <div>
            <p className="text-lg font-extrabold tracking-tight text-slate-900">
              <span className="text-teal-700">Paw</span> &amp;{" "}
              <span className="text-teal-700">Policy</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Beginner-friendly guides to car and pet insurance costs in the
              US, written in plain English, with real price ranges and
              sources.
            </p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
              {SITE_SOCIAL_URLS.map((url, i) => (
                <li key={url}>
                  <a
                    href={url}
                    rel="me noopener"
                    className="hover:text-teal-700"
                  >
                    {SOCIAL_LABELS[i]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav aria-label="Explore">
            <p className="text-sm font-bold uppercase tracking-wide text-slate-900">
              Explore
            </p>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/auto" className="hover:text-teal-700">
                  Auto Insurance
                </Link>
              </li>
              <li>
                <Link href="/pet" className="hover:text-teal-700">
                  Pet Insurance
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-teal-700">
                  Insurance Tools
                </Link>
              </li>
              <li>
                <Link href="/compare-states" className="hover:text-teal-700">
                  Compare Costs by State
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-teal-700">
                  Compare Insurers
                </Link>
              </li>
              <li>
                <Link href="/start-here" className="hover:text-teal-700">
                  Start Here
                </Link>
              </li>
              <li>
                <Link href="/glossary" className="hover:text-teal-700">
                  Insurance Glossary
                </Link>
              </li>
              <li>
                <Link href="/how-we-research" className="hover:text-teal-700">
                  How We Research
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-teal-700">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-700">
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
                <Link href="/privacy-policy" className="hover:text-teal-700">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/disclaimer" className="hover:text-teal-700">
                  Disclaimer
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal-700">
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
