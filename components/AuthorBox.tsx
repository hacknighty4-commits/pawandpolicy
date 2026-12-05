interface AuthorBoxProps {
  author: string;
  lastReviewed?: string;
}

export default function AuthorBox({ author, lastReviewed }: AuthorBoxProps) {
  const initials = author
    .split(" ")
    .map((part) => part.charAt(0))
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <aside
      aria-label="About the author"
      className="mt-10 flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
    >
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-teal-700 text-base font-bold text-white"
      >
        {initials}
      </span>
      <div>
        <p className="text-sm font-bold text-slate-900">Written by {author}</p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          {author} writes beginner-friendly guides about car and pet
          insurance costs in the US, using price ranges and sources from
          public industry data — never a quote, and never a sales pitch.
        </p>
        {lastReviewed && (
          <p className="mt-2 text-xs text-slate-500">
            Last reviewed: {lastReviewed}
          </p>
        )}
      </div>
    </aside>
  );
}
