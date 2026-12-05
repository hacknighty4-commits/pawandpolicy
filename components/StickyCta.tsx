"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { ArticleCategory } from "@/lib/articles";

// Site navigation to our own free tool — not an ad. The bar/card only
// appears after the reader has scrolled past the CostChart, disappears
// when the CalculatorCard comes into view, and also disappears when the
// site footer comes into view, so the fixed mobile bar can never cover
// the last lines of page content (the bar is fixed, so a spacer inside
// the article sidebar cannot protect the footer below it). It can be
// dismissed, and there is no entrance animation, so prefers-reduced-motion
// needs no special case — nothing moves.

const TOOL_LINKS: Record<
  ArticleCategory,
  { href: string; label: string }
> = {
  auto: {
    href: "/tools/car-insurance-cost-estimator",
    label: "Car Insurance Cost Estimator",
  },
  pet: {
    href: "/tools/pet-vet-bill-calculator",
    label: "Pet Vet Bill Calculator",
  },
};

interface StickyCtaProps {
  category: ArticleCategory;
}

export default function StickyCta({ category }: StickyCtaProps) {
  const [dismissed, setDismissed] = useState(false);
  const [pastChart, setPastChart] = useState(false);
  const [calculatorVisible, setCalculatorVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const chart = document.getElementById("cost-chart");
    const card = document.getElementById("calculator-card");
    const footer = document.querySelector("footer");
    // Without a CostChart there is no scroll trigger, so the CTA stays
    // hidden — it must never appear before the reader has scrolled.
    if (!chart && !card) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.target.id === "cost-chart") {
          // Past the chart once it has left the viewport upward.
          setPastChart(
            !entry.isIntersecting && entry.boundingClientRect.top < 0,
          );
        } else if (entry.target.id === "calculator-card") {
          setCalculatorVisible(entry.isIntersecting);
        } else if (entry.target.tagName === "FOOTER") {
          setFooterVisible(entry.isIntersecting);
        }
      }
    });

    if (chart) observer.observe(chart);
    if (card) observer.observe(card);
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible =
    !dismissed && pastChart && !calculatorVisible && !footerVisible;
  if (!visible) return null;

  const tool = TOOL_LINKS[category];

  return (
    <>
      {/* Mobile: thin fixed bar at the bottom of the viewport. */}
      <div className="fixed inset-x-0 bottom-0 z-40 lg:hidden">
        <div className="flex h-14 items-center justify-between gap-3 border-t border-brand-navy-dark bg-brand-navy px-4 shadow-lg">
          <Link
            href={tool.href}
            className="text-sm font-bold text-white hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            Estimate your cost →
          </Link>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss calculator shortcut"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-white/80 hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
      </div>

      {/* Spacer of exactly the mobile bar's height, so the fixed bar
          never hides the last lines of page content. */}
      <div aria-hidden="true" className="h-14 lg:hidden" />

      {/* Desktop: card in the article sidebar, sticky below the header. */}
      <div className="sticky top-24 hidden rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:block">
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss calculator shortcut"
          className="float-right flex h-8 w-8 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <p className="text-base font-bold text-slate-900">
          Want your own number?
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          Try our free {tool.label} — no sign-up, just an estimate from
          reference data.
        </p>
        <Link
          href={tool.href}
          className="mt-3 inline-block rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-bold text-white hover:bg-brand-navy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2"
        >
          Estimate your cost →
        </Link>
      </div>
    </>
  );
}
