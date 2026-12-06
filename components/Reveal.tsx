"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Fade-in wrapper for sections entering the viewport.
 * Opacity + translateY 8px over 200ms via IntersectionObserver.
 * Respects prefers-reduced-motion: renders visible immediately.
 * Never used on the hero or on article body text.
 *
 * Threshold is 0 (any visible pixel reveals): a section taller than the
 * viewport can never reach a fractional threshold — e.g. "Latest guides"
 * is ~10,000px tall on mobile, so threshold 0.1 would need 1,000px visible
 * at once in an ~844px viewport and the section stayed opacity-0 forever.
 */
export default function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${className} transition-all duration-200 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
      }`}
    >
      {children}
    </div>
  );
}
