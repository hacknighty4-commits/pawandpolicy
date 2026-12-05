// Horizontal bar chart rendered as a responsive, accessible SVG.
// Used inside article MDX to visualise cost comparisons with the real
// numbers from the article's own table — never invented figures.

interface CostBar {
  label: string;
  value: number;
  color?: string;
}

interface CostChartProps {
  /** Bar data as a JSON string, e.g. '[{"label":"A","value":10}]'.
   * MDX expression props (bars={[...]}) are dropped by next-mdx-remote/rsc
   * in this project (verified 2026-12-05: only string props arrive), so the
   * data must travel as a string and be parsed here. */
  data: string;
  /** Optional pre-parsed bars (used by direct JSX callers, not MDX). */
  bars?: CostBar[];
  source: string;
  title?: string;
}

const DEFAULT_COLORS = ["#1E3A5F", "#F59E0B", "#94A3B8", "#1E3A5F"];
// Raised from 4 to 6 on 2026-12-05: articles with 5-6 bars (e.g. Best for
// New Drivers: 6 bars incl. State Farm $169) were silently truncated,
// so the live chart disagreed with its own table. 6 is the most bars any
// current article has; keep the cap in sync if an article ever needs more.
const MAX_BARS = 6;
const VIEW_WIDTH = 480;
const BAR_MAX_WIDTH = 440;
const ROW_HEIGHT = 64;
const BAR_HEIGHT = 26;
const TOP_PAD = 16;

function formatUsd(value: number): string {
  return `$${value.toLocaleString("en-US")}`;
}

// A bar counts as "light" when white text on it would fail WCAG AA (4.5:1).
// Covers the MDX palette: #94A3B8 (2.56:1), #F59E0B (2.15:1), #CBD5E1 (1.48:1), #FBBF24.
function isLightColor(hex: string): boolean {
  const c = hex.replace("#", "");
  const f = (i: number) => {
    const v = parseInt(c.substr(i, 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  const lum = 0.2126 * f(0) + 0.7152 * f(2) + 0.0722 * f(4);
  return 1.05 / (lum + 0.05) < 4.5;
}

export default function CostChart({
  data,
  bars: barsProp,
  source,
  title,
}: CostChartProps) {
  let bars: CostBar[] = barsProp ?? [];
  if (!barsProp && typeof data === "string") {
    try {
      const parsed: unknown = JSON.parse(data);
      if (Array.isArray(parsed)) {
        bars = parsed.filter(
          (b): b is CostBar =>
            !!b &&
            typeof b === "object" &&
            typeof (b as CostBar).label === "string" &&
            typeof (b as CostBar).value === "number",
        );
      }
    } catch {
      bars = [];
    }
  }
  const shown = bars.slice(0, MAX_BARS);
  const maxValue = Math.max(...shown.map((bar) => bar.value), 1);
  const height = TOP_PAD + shown.length * ROW_HEIGHT;
  const ariaLabel = `Bar chart: ${shown
    .map((bar) => `${bar.label}: ${formatUsd(bar.value)}`)
    .join("; ")}. Source: ${source}`;

  return (
    <figure id="cost-chart" className="mx-auto my-8 max-w-2xl">
      {title && (
        <p className="mb-3 text-base font-bold text-slate-900">{title}</p>
      )}
      <svg
        viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
        width="100%"
        height="auto"
        role="img"
        aria-label={ariaLabel}
        className="h-auto w-full"
      >
        {shown.map((bar, index) => {
          const color = bar.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length];
          const rowTop = TOP_PAD + index * ROW_HEIGHT;
          const barWidth = Math.max(
            4,
            Math.round((bar.value / maxValue) * BAR_MAX_WIDTH),
          );
          const valueText = formatUsd(bar.value);
          // Value goes right of the bar; if the bar is (near) full width,
          // put it inside the bar in white so it never overflows.
          const fitsOutside = barWidth + 12 + valueText.length * 10 <= VIEW_WIDTH;
          return (
            <g key={`${bar.label}-${index}`}>
              <text
                x={0}
                y={rowTop + 16}
                fontSize={16}
                fontWeight={600}
                fill="#0f172a"
              >
                {bar.label}
              </text>
              <rect
                x={0}
                y={rowTop + 24}
                width={barWidth}
                height={BAR_HEIGHT}
                rx={6}
                fill={color}
              />
              <text
                x={fitsOutside ? barWidth + 10 : barWidth - 10}
                y={rowTop + 24 + 18}
                fontSize={16}
                fontWeight={700}
                fill={fitsOutside || isLightColor(color) ? "#0f172a" : "#ffffff"}
                textAnchor={fitsOutside ? "start" : "end"}
              >
                {valueText}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">
        Source: {source}
      </figcaption>
    </figure>
  );
}
