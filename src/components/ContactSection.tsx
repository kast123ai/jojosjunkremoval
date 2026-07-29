"use client";

import { useState, type FormEvent } from "react";
import { Mail, Phone } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";
import QuoteCtaButton from "./QuoteCtaButton";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (formData.get("companyWebsite")) {
      // Honeypot field — bots fill every input, real users never see it.
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({
          firstName: formData.get("firstName"),
          lastName: formData.get("lastName"),
          phone: formData.get("phone"),
          email: formData.get("email"),
          notes: formData.get("message"),
        }),
        headers: { "Content-Type": "application/json" },
      });
      if (!res.ok) throw new Error("Something went wrong. Please try again or call/text us directly.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="bg-paper py-20 md:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-accent-dark">Contact</p>
          <h2 className="mt-2 font-hero text-4xl tracking-wide sm:text-5xl">
            Ready to get rid of that junk?
          </h2>
          <p className="mt-3 max-w-md text-ink/70">
            Tell us what needs to go. We&apos;ll take care of the heavy lifting.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <a href={BUSINESS.phoneHref} className="focus-ring flex items-center gap-2 text-sm font-semibold text-ink">
              <Phone className="h-4 w-4 text-accent-dark" aria-hidden /> Call / Text {BUSINESS.phoneDisplay}
            </a>
            <a href={BUSINESS.emailHref} className="focus-ring flex items-center gap-2 text-sm font-semibold text-ink">
              <Mail className="h-4 w-4 text-accent-dark" aria-hidden /> {BUSINESS.email}
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BUSINESS.phoneHref}
              className="focus-ring rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper"
            >
              Call Now
            </a>
            <a
              href={BUSINESS.smsHref}
              className="focus-ring rounded-full border-2 border-ink/20 px-6 py-3 text-sm font-bold text-ink"
            >
              Text Us
            </a>
            <QuoteCtaButton>Get a Free Quote</QuoteCtaButton>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-ink/10 bg-white p-6 sm:p-8" noValidate>
          <input
            type="text"
            name="companyWebsite"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-firstName" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                First name
              </label>
              <input
                id="contact-firstName"
                name="firstName"
                required
                className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="contact-lastName" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                Last name
              </label>
              <input
                id="contact-lastName"
                name="lastName"
                required
                className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-phone" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Phone number
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              required
              className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="contact-email" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              Email address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            />
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
              What needs to go?
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              required
              className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={status === "submitting"}
            className="focus-ring mt-6 w-full rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-ink shadow-lg shadow-accent/30 disabled:opacity-60"
          >
            {status === "submitting" ? "Sending…" : "Send Message"}
          </button>

          <div aria-live="polite">
            {status === "success" && (
              <p className="mt-4 text-sm font-semibold text-good">
                Thanks — we&apos;ve got your message and will be in touch shortly.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 text-sm font-semibold text-error">{errorMessage}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
