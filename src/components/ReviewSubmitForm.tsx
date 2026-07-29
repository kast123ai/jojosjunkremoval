"use client";

import { useState, type FormEvent } from "react";
import { Star } from "lucide-react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ReviewSubmitForm() {
  const [open, setOpen] = useState(false);
  const [rating, setRating] = useState(5);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    if (formData.get("companyWebsite")) {
      setStatus("success");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          rating,
          comment: formData.get("comment"),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || "Something went wrong. Please try again.");
      }
      setStatus("success");
      form.reset();
      setRating(5);
    } catch (err) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (!open) {
    return (
      <div className="mt-8 flex justify-center">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="focus-ring rounded-full border-2 border-white/20 px-6 py-3 text-sm font-bold text-paper transition-colors hover:border-gold/50 hover:bg-white/5"
        >
          Leave a Review
        </button>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div className="mx-auto mt-8 max-w-md rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
        <p className="font-display text-lg font-bold text-paper">Thanks for the feedback!</p>
        <p className="mt-2 text-sm text-paper/60">
          Your review has been sent for approval and will appear here once reviewed.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 max-w-md rounded-3xl border border-white/10 bg-white/5 p-6"
      noValidate
    >
      <input
        type="text"
        name="companyWebsite"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <p className="font-display text-lg font-bold text-paper">Leave a Review</p>

      <div className="mt-4">
        <label htmlFor="review-name" className="text-xs font-semibold uppercase tracking-wide text-paper/50">
          Your name
        </label>
        <input
          id="review-name"
          name="name"
          required
          maxLength={100}
          className="focus-ring mt-1 w-full rounded-xl border border-white/15 bg-transparent px-3 py-2.5 text-sm text-paper"
        />
      </div>

      <div className="mt-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-paper/50">Rating</p>
        <div className="mt-1 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setRating(n)}
              aria-label={`${n} star${n === 1 ? "" : "s"}`}
              aria-pressed={rating === n}
              className="focus-ring"
            >
              <Star
                className={`h-6 w-6 transition-colors ${n <= rating ? "fill-gold text-gold" : "text-white/20"}`}
                aria-hidden
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="review-comment" className="text-xs font-semibold uppercase tracking-wide text-paper/50">
          Your review
        </label>
        <textarea
          id="review-comment"
          name="comment"
          required
          minLength={10}
          rows={4}
          className="focus-ring mt-1 w-full rounded-xl border border-white/15 bg-transparent px-3 py-2.5 text-sm text-paper"
        />
      </div>

      <div className="mt-5 flex items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="focus-ring rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-ink disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Submit Review"}
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="focus-ring text-sm font-semibold text-paper/60 hover:text-paper"
        >
          Cancel
        </button>
      </div>

      {status === "error" && <p className="mt-3 text-sm font-semibold text-error">{errorMessage}</p>}
    </form>
  );
}
