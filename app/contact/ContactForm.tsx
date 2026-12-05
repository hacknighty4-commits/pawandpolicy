"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // The contact form backend (Supabase) is not connected yet. The form
    // collects the message locally and tells the visitor honestly instead
    // of pretending the message was sent.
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
      <button
        type="submit"
        className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
      >
        Send message
      </button>
    </form>
  );
}
