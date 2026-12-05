// Ad placeholder slots for Google AdSense.
//
// These boxes reserve the layout space for ads (header leaderboard,
// in-article, sidebar) so the page layout does not jump when real ads are
// added later. They contain NO AdSense code, NO ad script, and NO publisher
// ID. Real AdSense code is added only after the site is approved.

export type AdSlot = "header" | "in-article" | "sidebar";

const SLOT_LABELS: Record<AdSlot, string> = {
  header: "Leaderboard",
  "in-article": "In-article",
  sidebar: "Sidebar",
};

const SLOT_SIZES: Record<AdSlot, string> = {
  header: "min-h-[90px]",
  "in-article": "min-h-[250px]",
  sidebar: "min-h-[250px]",
};

interface AdPlaceholderProps {
  slot: AdSlot;
  className?: string;
}

export default function AdPlaceholder({
  slot,
  className = "",
}: AdPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      data-ad-slot={slot}
      className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-center ${SLOT_SIZES[slot]} ${className}`}
    >
      <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
        Advertisement
      </span>
      <span className="mt-1 text-xs text-slate-400">
        {SLOT_LABELS[slot]} ad slot — reserved for Google AdSense
      </span>
    </div>
  );
}
