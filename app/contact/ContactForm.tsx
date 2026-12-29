"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

// Topic values are stored verbatim in the contact_submissions.topic
// column. Never merge the topic into the message.
const TOPICS = [
  "Auto Insurance",
  "Pet Insurance",
  "Calculator Issue",
  "Other",
] as const;

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "Other");
    const message = String(formData.get("message") ?? "").trim();

    // Honeypot: humans never see or fill this field. If it has a value,
    // pretend the message was sent and store nothing.
    if (String(formData.get("website") ?? "").trim() !== "") {
      setStatus("sent");
      return;
    }

    const client = getSupabaseClient();
    if (!client) {
      // Supabase is not configured yet. Say so honestly instead of
      // pretending the message was sent.
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    // Topic and message are stored in separate columns. The message
    // column contains only the message — no topic prefix or merge.
    const { error } = await client.from("contact_submissions").insert({
      name,
      email,
      topic,
      message,
    });
    if (error) {
      setStatus("error");
      return;
    }
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm leading-relaxed text-teal-900"
      >
        <p className="font-bold">Thanks for reaching out.</p>
        <p className="mt-1">
          Your message was sent. We read everything and reply to questions
          and corrections as soon as we can.
        </p>
        <div className="mt-4 space-y-1 text-sm font-bold">
          <Link
            href="/start-here"
            className="block text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
          <Link
            href="/tools"
            className="block text-teal-700 hover:underline"
          >
            Try a free cost tool →
          </Link>
        </div>
      </div>
    );
  }

  if (status === "unconfigured") {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm leading-relaxed text-teal-900"
      >
        <p className="font-bold">Thanks for reaching out.</p>
        <p className="mt-1">
          Our contact form is still being connected, so your message was not
          sent yet. Please check back soon. The form will be live shortly.
        </p>
        <div className="mt-4 space-y-1 text-sm font-bold">
          <Link
            href="/start-here"
            className="block text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
          <Link
            href="/tools"
            className="block text-teal-700 hover:underline"
          >
            Try a free cost tool →
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-bold text-slate-900"
        >
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={120}
          autoComplete="name"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
        />
      </div>
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-bold text-slate-900"
        >
          Your email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
        />
      </div>
      <div>
        <label
          htmlFor="topic"
          className="block text-sm font-bold text-slate-900"
        >
          Topic
        </label>
        <select
          id="topic"
          name="topic"
          className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
        >
          {TOPICS.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-bold text-slate-900"
        >
          Your message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          maxLength={5000}
          className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
        />
      </div>
      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-red-700">
          Something went wrong and your message was not sent. Please try
          again in a moment.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
