"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { searchIndex } from "@/lib/searchIndex";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// GA4 recommended `search` event. Guarded: fires only once gtag has loaded
// (it loads via GoogleAnalytics after interactive); silently no-ops
// otherwise, e.g. when analytics is blocked. Sent on Enter, including
// zero-result searches (a searched term with no match is a content-gap
// signal, not a non-event).
function trackSearch(term: string) {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;
  window.gtag("event", "search", { search_term: term });
}

const MIN_QUERY_LENGTH = 2;
const NO_RESULTS_MESSAGE =
  "No guides found. Try Texas, Golden Retriever, or full coverage";

const CATEGORY_STYLES: Record<string, string> = {
  Auto: "bg-teal-50 text-teal-700",
  Pet: "bg-teal-50 text-teal-700",
  Tool: "bg-amber-50 text-amber-700",
  Guide: "bg-slate-100 text-slate-600",
};

/**
 * idPrefix keeps input/listbox ids unique when a page renders more than
 * one SearchBox (e.g. the homepage search plus the one inside the mobile
 * menu). Default keeps the original ids.
 */
export default function SearchBox({ idPrefix = "site-search" }: { idPrefix?: string } = {}) {
  const LISTBOX_ID = `${idPrefix}-listbox`;
  const INPUT_ID = idPrefix;
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () =>
      query.trim().length >= MIN_QUERY_LENGTH ? searchIndex(query) : [],
    [query]
  );

  const showDropdown = open && query.trim().length >= MIN_QUERY_LENGTH;

  // Close the dropdown when the user clicks or taps outside the search box.
  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setActiveIndex(-1);
      }
    }
    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, [open ]);

  function handleChange(value: string) {
    setQuery(value);
    setActiveIndex(-1);
    setOpen(true);
  }

  function handleClear() {
    setQuery("");
    setActiveIndex(-1);
    setOpen(false);
    inputRef.current?.focus();
  }

  function goToFirstResult() {
    const target = results[activeIndex >= 0 ? activeIndex : 0];
    if (target) {
      setOpen(false);
      router.push(target.href);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      setOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (event.key === "Enter") {
      const term = query.trim();
      if (term.length >= MIN_QUERY_LENGTH) {
        trackSearch(term);
      }
      if (showDropdown && results.length > 0) {
        event.preventDefault();
        goToFirstResult();
      }
      return;
    }
    if (event.key === "ArrowDown" && showDropdown && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % results.length);
      return;
    }
    if (event.key === "ArrowUp" && showDropdown && results.length > 0) {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev <= 0 ? results.length - 1 : prev - 1
      );
    }
  }

  const activeId =
    activeIndex >= 0 ? `${LISTBOX_ID}-option-${activeIndex}` : undefined;

  return (
    <div ref={containerRef} className="relative w-full max-w-md">
      <label htmlFor={INPUT_ID} className="sr-only">
        Search guides
      </label>
      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <circle cx="11" cy="11" r="7" />
            <path
              strokeLinecap="round"
              d="m20 20-3.5-3.5"
            />
          </svg>
        </span>
        <input
          ref={inputRef}
          id={INPUT_ID}
          type="search"
          value={query}
          onChange={(event) => handleChange(event.target.value)}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search guides: try Texas, Golden Retriever, or full coverage"
          autoComplete="off"
          role="combobox"
          aria-expanded={showDropdown}
          aria-controls={LISTBOX_ID}
          aria-activedescendant={activeId}
          className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-700/20"
        />
        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-700/40"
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
        )}
      </div>

      {showDropdown && (
        <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-lg">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-600">
              {NO_RESULTS_MESSAGE}
            </p>
          ) : (
            <ul
              id={LISTBOX_ID}
              role="listbox"
              aria-label="Search results"
              className="max-h-96 overflow-y-auto py-1"
            >
              {results.map((result, index) => (
                <li key={result.href}>
                  <Link
                    href={result.href}
                    role="option"
                    id={`${LISTBOX_ID}-option-${index}`}
                    aria-selected={index === activeIndex}
                    onClick={() => setOpen(false)}
                    onMouseEnter={() => setActiveIndex(index)}
                    className={`block px-4 py-2.5 ${
                      index === activeIndex ? "bg-teal-50" : ""
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${
                          CATEGORY_STYLES[result.category] ??
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {result.category}
                      </span>
                      <span className="text-sm font-semibold text-slate-900">
                        {result.title}
                      </span>
                    </span>
                    <span className="mt-0.5 block pl-0 text-sm leading-snug text-slate-500 line-clamp-2">
                      {result.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
