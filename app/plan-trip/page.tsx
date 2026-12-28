
"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { createClient } from "../../utils/supabase/client";

export default function PlanTripPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const travellers = Number(formData.get("travellers"));

    if (!Number.isInteger(travellers) || travellers < 1) {
      setError("Please enter a valid number of travellers.");
      setLoading(false);
      return;
    }

    const enquiry = {
      full_name: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim() || null,
      destination: String(formData.get("destination") || ""),
      travellers,
      preferred_date: String(formData.get("date") || "") || null,
      duration: String(formData.get("duration") || "") || null,
      budget: String(formData.get("budget") || "") || null,
      notes: String(formData.get("notes") || "").trim() || null,
    };

    try {
      const supabase = createClient();

      const { error: databaseError } = await supabase
        .from("trip_enquiries")
        .insert([enquiry]);

      if (databaseError) {
        throw databaseError;
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      console.error("Trip enquiry error:", err);
      setError(
        "We couldn't submit your request. Please try again in a moment."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#183a30]">
      <header className="border-b border-[#e5e2d8]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-bold">
            yourssherpa<span className="text-[#a17e53]">.</span>
          </Link>
          <Link href="/destinations" className="text-sm hover:text-[#a17e53]">
            Explore destinations
          </Link>
        </nav>
      </header>

      <section className="mx-auto max-w-4xl px-6 py-16 md:py-24">
        <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
          YOUR NEXT ADVENTURE STARTS HERE
        </p>

        <h1 className="font-serif text-5xl leading-tight md:text-7xl">
          Let's plan your journey.
        </h1>

        <p className="mt-6 max-w-2xl leading-8 text-[#777d72]">
          Tell us a little about the trip you're dreaming of. Share your
          details and we'll take it from there.
        </p>

        {submitted ? (
          <div className="mt-12 border border-[#d8d5ca] bg-white p-8">
            <h2 className="font-serif text-3xl">Thank you!</h2>
            <p className="mt-4 leading-7 text-[#777d72]">
              Your trip enquiry has been submitted successfully.
              Our team will be in touch with you soon.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-7 bg-[#183a30] px-7 py-4 text-sm font-semibold text-white hover:bg-[#285848]"
            >
              Submit another request
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-12 grid gap-7 border border-[#e5e2d8] bg-white p-6 md:grid-cols-2 md:p-10"
          >
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold">
                Full name *
              </label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                required
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold">
                Email address *
              </label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Phone number
              </label>
              <input
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Destination *
              </label>
              <select
                name="destination"
                required
                defaultValue=""
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              >
                <option value="" disabled>Select a destination</option>
                <option>Spiti Valley</option>
                <option>Sikkim</option>
                <option>Manali</option>
                <option>Uttarakhand</option>
                <option>Himachal Pradesh</option>
                <option>Other / Not decided</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Number of travellers *
              </label>
              <input
                name="travellers"
                type="number"
                min="1"
                step="1"
                placeholder="e.g. 4"
                required
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Preferred travel date
              </label>
              <input
                name="date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Trip duration
              </label>
              <select
                name="duration"
                defaultValue=""
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              >
                <option value="">Select duration</option>
                <option>2–4 days</option>
                <option>5–7 days</option>
                <option>8–10 days</option>
                <option>11–14 days</option>
                <option>15+ days</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Budget per person
              </label>
              <select
                name="budget"
                defaultValue=""
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              >
                <option value="">Select your budget</option>
                <option>Below ₹10,000</option>
                <option>₹10,000–₹20,000</option>
                <option>₹20,000–₹35,000</option>
                <option>₹35,000–₹50,000</option>
                <option>Above ₹50,000</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold">
                Anything else we should know?
              </label>
              <textarea
                name="notes"
                rows={4}
                placeholder="Tell us about your preferences, plans or special requests..."
                className="w-full border border-[#deded5] bg-[#fdfcf9] px-4 py-4 text-sm outline-none focus:border-[#183a30]"
              />
            </div>

            <div className="md:col-span-2">
              {error && (
                <p className="mb-4 text-sm text-red-600">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#183a30] px-8 py-5 text-sm font-semibold text-white transition hover:bg-[#285848] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Submitting..." : "Submit trip request ↗"}
              </button>

              <p className="mt-4 text-xs leading-6 text-[#8b8b80]">
                By submitting, you agree to be contacted about your trip
                enquiry.
              </p>
            </div>
          </form>
        )}
      </section>

      <footer className="bg-[#142e26] px-6 py-8 text-center text-sm text-white/60">
        Ta' Umar Musafir. Your trusted travel partner.
      </footer>
    </main>
  );
}
