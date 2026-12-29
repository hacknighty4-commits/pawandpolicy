"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";

type Status =
  | "idle"
  | "sending"
  | "subscribed"
  | "already"
  | "error"
  | "unconfigured";

// One short email a month: a new guide and one money-saving tip. No spam.
// Subscribers are stored in the newsletter_subscribers table in Supabase.
export default function NewsletterForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim().toLowerCase();

    // Honeypot: humans never see or fill this field. If it has a value,
    // pretend the signup worked and store nothing.
    if (String(formData.get("website") ?? "").trim() !== "") {
      setStatus("subscribed");
      return;
    }

    const client = getSupabaseClient();
    if (!client) {
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    const { error } = await client
      .from("newsletter_subscribers")
      .insert({ email });
    if (error) {
      // 23505 is the unique-email violation: this address is already on
      // the list, which is good news, not an error.
      if (error.code === "23505") {
        setStatus("already");
        return;
      }
      setStatus("error");
      return;
    }
    setStatus("subscribed");
  }

  if (status === "subscribed" || status === "already") {
    return (
      <div>
        <p role="status" className="text-sm font-bold text-teal-700">
          {status === "already"
            ? "You are already on the list. See you in the next email."
            : "You are on the list. Your first email arrives with our next guide."}
        </p>
        <p className="mt-2 text-sm">
          <a
            href="/new-driver-insurance-checklist.pdf"
            download
            className="font-bold text-teal-700 hover:underline"
          >
            Download your free New Driver Insurance Checklist (PDF) ↓
          </a>
        </p>
        <p className="mt-2 text-sm">
          <Link
            href="/start-here"
            className="font-medium text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
        </p>
        <p className="mt-1 text-sm">
          <Link
            href="/tools"
            className="font-medium text-teal-700 hover:underline"
          >
            Try a free cost tool →
          </Link>
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      {/* Honeypot for bots: offscreen, unfocusable, never labelled for
          humans. Real visitors leave it empty. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="h-px w-px"
        />
      </div>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex gap-2">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full min-w-0 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="shrink-0 rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
        >
          {status === "sending" ? "Joining…" : "Subscribe"}
        </button>
      </div>
      {status === "error" && (
        <p role="alert" className="mt-2 text-sm font-bold text-red-700">
          Something went wrong. Please try again in a moment.
        </p>
      )}
      {status === "unconfigured" && (
        <p role="status" className="mt-2 text-sm leading-relaxed text-slate-600">
          Newsletter signup is still being connected. Please check back
          soon.
        </p>
      )}
    </form>
  );
}
