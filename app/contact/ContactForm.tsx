"use client";

import { useState, type FormEvent } from "react";
import { getSupabaseClient } from "@/lib/supabase";

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

const TOPIC_LABELS: Record<string, string> = {
  "car-insurance": "Car insurance question",
  "pet-insurance": "Pet insurance question",
  correction: "Correction to an article",
  other: "Something else",
};

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const topic = String(formData.get("topic") ?? "other");
    const message = String(formData.get("message") ?? "").trim();

    const client = getSupabaseClient();
    if (!client) {
      // Supabase is not configured yet. Say so honestly instead of
      // pretending the message was sent.
      setStatus("unconfigured");
      return;
    }

    setStatus("sending");
    // The contact_submissions table has no topic column, so the topic is
    // kept as the first line of the stored message.
    const { error } = await client.from("contact_submissions").insert({
      name,
      email,
      message: `[Topic: ${TOPIC_LABELS[topic] ?? topic}]\n\n${message}`,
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
          sent yet. Please check back soon — the form will be live shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
          <option value="car-insurance">Car insurance question</option>
          <option value="pet-insurance">Pet insurance question</option>
          <option value="correction">Correction to an article</option>
          <option value="other">Something else</option>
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
