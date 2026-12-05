import type { ReactNode } from "react";

interface CalculatorEmbedProps {
  title: string;
  description: string;
  children?: ReactNode;
}

// Wrapper for calculator tools. The actual calculator UI is built by the
// Divisi Development calculator task; this wrapper keeps the layout
// consistent across all tools.
export default function CalculatorEmbed({
  title,
  description,
  children,
}: CalculatorEmbedProps) {
  return (
    <section
      aria-label={title}
      className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <h2 className="text-xl font-bold text-slate-900">{title}</h2>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        {description}
      </p>
      <div className="mt-5">
        {children ?? (
          <p className="text-sm text-slate-500">
            This calculator is coming soon.
          </p>
        )}
      </div>
    </section>
  );
}
