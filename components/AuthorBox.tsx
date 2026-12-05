import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME } from "@/lib/author";

interface AuthorBoxProps {
  author: string;
  lastReviewed?: string;
}

export default function AuthorBox({ author, lastReviewed }: AuthorBoxProps) {
  return (
    <aside
      aria-label="About the author"
      className="mt-10 flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5"
    >
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className="h-12 w-12 shrink-0"
      >
        <circle cx="32" cy="32" r="32" fill="#2563EB" />
        <g fill="#ffffff">
          <ellipse cx="32" cy="41" rx="10" ry="8" />
          <circle cx="18" cy="29" r="5" />
          <circle cx="28" cy="22" r="5" />
          <circle cx="38" cy="22" r="5" />
          <circle cx="47" cy="29" r="5" />
        </g>
      </svg>
      <div>
        <p className="text-sm font-bold text-slate-900">
          Written by{" "}
          <Link href="/author/bakhtiyar-rozaqi" className="text-teal-700 hover:underline">
            {author}
          </Link>
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">
          {AUTHOR_BIO}
        </p>
        <p className="mt-2 text-sm">
          <Link
            href="/author/bakhtiyar-rozaqi"
            className="font-medium text-teal-700 hover:underline"
          >
            More about {AUTHOR_NAME} →
          </Link>{" "}
          <Link
            href="/about"
            className="font-medium text-teal-700 hover:underline"
          >
            About Paw &amp; Policy →
          </Link>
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
