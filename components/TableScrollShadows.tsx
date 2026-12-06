"use client";

import { useEffect } from "react";

/**
 * Makes the `.prose` table edge shadows dynamic: a shadow shows only on
 * the side with hidden columns, and disappears on the side already
 * scrolled to the edge. The previous static inset shadow on both sides
 * looked like a dark wrapper on mobile — at scrollLeft 0 the left
 * shadow showed even though nothing was hidden to the left.
 *
 * Renders nothing; it only observes the tables rendered by ArticleLayout.
 * The shadow values live in app/globals.css under
 * `.prose table[data-scroll="..."]`.
 */
export default function TableScrollShadows() {
  useEffect(() => {
    const tables = Array.from(
      document.querySelectorAll(".prose table"),
    ) as HTMLElement[];
    if (tables.length === 0) return;

    const update = (table: HTMLElement) => {
      const maxScroll = table.scrollWidth - table.clientWidth;
      const canScrollLeft = table.scrollLeft > 1;
      const canScrollRight = table.scrollLeft < maxScroll - 1;
      table.dataset.scroll =
        canScrollLeft && canScrollRight
          ? "both"
          : canScrollLeft
            ? "left"
            : canScrollRight
              ? "right"
              : "none";
    };

    const cleanups: Array<() => void> = [];
    for (const table of tables) {
      update(table);
      const onScroll = () => update(table);
      table.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => table.removeEventListener("scroll", onScroll));
    }
    const onResize = () => tables.forEach(update);
    window.addEventListener("resize", onResize);
    cleanups.push(() => window.removeEventListener("resize", onResize));

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
