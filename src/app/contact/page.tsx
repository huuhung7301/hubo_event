"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import type { FormEvent } from "react";

function ContactForm() {
  const searchParams = useSearchParams();
  const inspiration = searchParams.get("item") ?? "";
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setMessage("");

    try {
      const getString = (fieldName: string) => {
        const value = formData.get(fieldName);
        return typeof value === "string" ? value : "";
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: getString("name"),
          email: getString("email"),
          phone: getString("phone"),
          eventType: getString("eventType"),
          eventDate: getString("eventDate"),
          guests: getString("guests"),
          suburb: getString("suburb"),
          budget: getString("budget"),
          message: getString("message"),
        }),
      });

      const result = (await response.json()) as { success?: boolean; error?: string };

      if (!response.ok || !result.success) {
        throw new Error(result.error ?? "We could not send your enquiry.");
      }

      form.reset();
      setStatus("success");
      setMessage("Thank you! We have received your enquiry and sent a confirmation email.");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "We could not send your enquiry.");
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f5f2] px-4 py-10 sm:px-6 md:py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/#gallery"
          className="inline-flex rounded-full border border-gray-300 bg-white px-5 py-2 text-sm font-semibold text-gray-900 transition hover:border-gray-900"
        >
          ← Back to gallery
        </Link>

        <div className="mt-6 overflow-hidden rounded-[2rem] bg-white shadow-xl">
          <div className="bg-gray-900 px-6 py-8 text-white sm:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#d5bda3]">
              Event enquiry
            </p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Plan a similar event</h1>
            {inspiration && (
              <p className="mt-3 text-sm text-gray-300">
                Inspired by: <span className="font-semibold text-white">{inspiration}</span>
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 p-6 sm:grid-cols-2 sm:p-10">
            <label className="text-sm font-semibold text-gray-700">
              Name *
              <input name="name" required className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Email *
              <input name="email" type="email" required className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Phone
              <input name="phone" type="tel" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Event type
              <input name="eventType" placeholder="Wedding, birthday, corporate..." className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Event date
              <input name="eventDate" type="date" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700">
              Guest count
              <input name="guests" type="number" min="1" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
              Venue suburb
              <input name="suburb" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
              Budget
              <input name="budget" type="number" min="0" className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            <label className="text-sm font-semibold text-gray-700 sm:col-span-2">
              Tell us about your event
              <textarea name="message" rows={5} className="mt-2 w-full resize-y rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-gray-900" />
            </label>

            {message && (
              <p className={`sm:col-span-2 rounded-xl px-4 py-3 text-sm ${status === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="sm:col-span-2 rounded-full bg-gray-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b59d83] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "submitting" ? "Sending..." : "Send enquiry"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactForm />
    </Suspense>
  );
}
