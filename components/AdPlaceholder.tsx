// Ad slots for Google AdSense.
//
// Renders nothing until the site is approved. Visible placeholder boxes
// ("Advertisement / ad slot, reserved for Google AdSense") made the site
// look unfinished in the December 2026 AdSense review, so the component
// returns null and keeps only its API for call sites. Real ad units are
// added here after approval.

export type AdSlot = "header" | "in-article" | "sidebar";

interface AdPlaceholderProps {
  slot: AdSlot;
  className?: string;
}

export default function AdPlaceholder(_props: AdPlaceholderProps) {
  return null;
}
