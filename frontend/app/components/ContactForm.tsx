
"use client";

import { useState, useEffect } from "react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [minimumDate, setMinimumDate] = useState("");

  useEffect(() => {
    setMinimumDate(new Date().toISOString().split("T")[0]);
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setSubmitted(false);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const bookingDetails = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      preferredDate: formData.get("preferredDate"),
      message: formData.get("message"),
    };

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingDetails),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit your request.");
      }

      setSubmitted(true);
      form.reset();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="contact"
      className="bg-[#080f1c] px-5 py-20 text-[#f5f0e6] md:px-16"
    >
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
        <div className="flex flex-col justify-center">
          <p className="text-xs tracking-[0.4em] text-[#d8bd83]">
            BEGIN YOUR JOURNEY
          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight md:text-6xl">
            Your Aurelia
            <br />
            story starts here.
          </h2>

          <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
            Experience extraordinary living. Schedule a private viewing and
            discover your future home at Aurelia Residences.
          </p>

          <div className="mt-10 space-y-5">
            <div>
              <p className="text-xs tracking-widest text-[#d8bd83]">
                LOCATION
              </p>
              <p className="mt-2 text-sm text-gray-300">
                Hyderabad, Telangana, India
              </p>
            </div>

            <div>
              <p className="text-xs tracking-widest text-[#d8bd83]">
                EXPERIENCE
              </p>
              <p className="mt-2 text-sm text-gray-300">
                Private Property Viewing
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#d8bd83]/30 bg-[#111c2c] p-6 md:p-10">
          <h3 className="font-serif text-2xl text-[#e8d5ac]">
            Book a Private Viewing
          </h3>

          <p className="mb-8 mt-2 text-sm text-gray-400">
            Share your details and our team will get in touch.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-xs tracking-widest text-[#d8bd83]">
                FULL NAME *
              </label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                minLength={2}
                className="w-full rounded-lg border border-white/10 bg-[#080f1c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8bd83]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs tracking-widest text-[#d8bd83]">
                EMAIL ADDRESS *
              </label>
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
                className="w-full rounded-lg border border-white/10 bg-[#080f1c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8bd83]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs tracking-widest text-[#d8bd83]">
                PHONE NUMBER *
              </label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                required
                minLength={7}
                pattern="[0-9+() -]{7,20}"
                className="w-full rounded-lg border border-white/10 bg-[#080f1c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8bd83]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs tracking-widest text-[#d8bd83]">
                PREFERRED VIEWING DATE *
              </label>
              <input
                type="date"
                name="preferredDate"
                min={minimumDate}
                required
                className="w-full rounded-lg border border-white/10 bg-[#080f1c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8bd83]"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs tracking-widest text-[#d8bd83]">
                MESSAGE
              </label>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us what you're looking for..."
                className="w-full resize-none rounded-lg border border-white/10 bg-[#080f1c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#d8bd83]"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[#d8bd83] px-6 py-4 text-sm font-semibold tracking-wider text-[#101827] transition hover:bg-[#e8d5ac] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "SENDING REQUEST..."
                : "REQUEST A PRIVATE VIEWING →"}
            </button>

            {submitted && (
              <p className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
                Your viewing request has been sent successfully! Our team
                will get in touch with you.
              </p>
            )}

            {error && (
              <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
