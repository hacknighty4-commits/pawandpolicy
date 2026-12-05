"use client";

import { useEffect, useState } from "react";
import type { FaqItem } from "@/lib/articles";

/**
 * Homepage FAQ accordion.
 *
 * No-JS / first paint: every answer renders OPEN (SSR output shows all
 * answers), so the content is readable without JavaScript.
 * After mount it collapses to a one-open-at-a-time accordion.
 * Native <button> with aria-expanded; keyboard usable (Tab + Enter/Space).
 * Height animates with the grid-rows-[0fr] -> [1fr] trick.
 */
export default function FaqAccordion({
  faqs,
  idPrefix = "home-faq",
}: {
  faqs: FaqItem[];
  /** Prefix for button/panel ids; pass a distinct value when a page
   * renders more than one accordion, so ids stay unique. */
  idPrefix?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="mt-5 space-y-4">
      {faqs.map((faq, i) => {
        const open = !mounted || openIndex === i;
        return (
          <div
            key={faq.question}
            className="rounded-lg border border-slate-200 bg-white"
          >
            <h3>
              <button
                type="button"
                id={`${idPrefix}-button-${i}`}
                aria-expanded={open}
                aria-controls={`${idPrefix}-panel-${i}`}
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-4 text-left font-bold text-slate-900 transition-colors duration-150 hover:text-brand-navy"
              >
                <span>{faq.question}</span>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-xl font-bold leading-none text-brand-navy"
                >
                  {open ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-panel-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-button-${i}`}
              className={`grid transition-all duration-200 ease-in-out ${
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-4 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
