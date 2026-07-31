import type { ChangeEvent } from "react";
import Link from "next/link";
import PhotoUploader, { type UploadedPhoto } from "./PhotoUploader";

export type UrgencyValue = "today" | "tomorrow" | "few-days" | "this-week" | "flexible";

export const URGENCY_OPTIONS: { value: UrgencyValue; label: string }[] = [
  { value: "today", label: "Today" },
  { value: "tomorrow", label: "Tomorrow" },
  { value: "few-days", label: "Within a few days" },
  { value: "this-week", label: "This week" },
  { value: "flexible", label: "Flexible" },
];

export type CustomerDetails = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
};

type Props = {
  details: CustomerDetails;
  onDetailsChange: (details: CustomerDetails) => void;
  urgency: UrgencyValue;
  onUrgencyChange: (value: UrgencyValue) => void;
  photos: UploadedPhoto[];
  onPhotosChange: (photos: UploadedPhoto[]) => void;
  agreedToTerms: boolean;
  onAgreedToTermsChange: (agreed: boolean) => void;
};

function field(
  details: CustomerDetails,
  onDetailsChange: (d: CustomerDetails) => void,
  key: keyof CustomerDetails,
) {
  return {
    value: details[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onDetailsChange({ ...details, [key]: e.target.value }),
  };
}

export default function StepDetails({
  details,
  onDetailsChange,
  urgency,
  onUrgencyChange,
  photos,
  onPhotosChange,
  agreedToTerms,
  onAgreedToTermsChange,
}: Props) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Almost done</h2>
      <p className="mt-2 text-sm text-ink/60">
        Just a few details so we can get you an accurate quote and get it on the schedule.
      </p>

      <div className="mt-6 rounded-2xl border border-ink/10 bg-paper-dim/50 p-5">
        <PhotoUploader photos={photos} onChange={onPhotosChange} />
      </div>

      <div className="mt-6">
        <p className="text-xs font-bold uppercase tracking-wide text-ink/40">How soon do you need this gone?</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {URGENCY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => onUrgencyChange(opt.value)}
              aria-pressed={urgency === opt.value}
              className={`focus-ring rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors ${
                urgency === opt.value
                  ? "border-accent bg-accent-soft/50 text-ink"
                  : "border-ink/15 text-ink/60 hover:border-ink/30"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="qd-firstName" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            First name
          </label>
          <input
            id="qd-firstName"
            required
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "firstName")}
          />
        </div>
        <div>
          <label htmlFor="qd-lastName" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Last name
          </label>
          <input
            id="qd-lastName"
            required
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "lastName")}
          />
        </div>
        <div>
          <label htmlFor="qd-phone" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Phone number
          </label>
          <input
            id="qd-phone"
            type="tel"
            required
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "phone")}
          />
        </div>
        <div>
          <label htmlFor="qd-email" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Email address
          </label>
          <input
            id="qd-email"
            type="email"
            required
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "email")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="qd-address" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Pickup address
          </label>
          <input
            id="qd-address"
            required
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "address")}
          />
        </div>
        <div>
          <label htmlFor="qd-date" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Preferred date
          </label>
          <input
            id="qd-date"
            type="date"
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "preferredDate")}
          />
        </div>
        <div>
          <label htmlFor="qd-time" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Preferred time
          </label>
          <input
            id="qd-time"
            type="text"
            placeholder="e.g. Morning, 2–4 PM"
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "preferredTime")}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="qd-notes" className="text-xs font-semibold uppercase tracking-wide text-ink/50">
            Additional notes
          </label>
          <textarea
            id="qd-notes"
            rows={3}
            placeholder="Access details, stairs, anything we should know"
            className="focus-ring mt-1 w-full rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
            {...field(details, onDetailsChange, "notes")}
          />
        </div>
      </div>

      <label className="mt-6 flex items-start gap-3 text-sm text-ink/70">
        <input
          type="checkbox"
          required
          checked={agreedToTerms}
          onChange={(e) => onAgreedToTermsChange(e.target.checked)}
          className="focus-ring mt-0.5 h-4 w-4 shrink-0 rounded border-ink/30 text-accent-dark"
        />
        <span>
          I have read and agree to the{" "}
          <Link
            href="/customer-agreement"
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring font-semibold text-ink underline hover:text-accent-dark"
          >
            Customer Agreement
          </Link>
          .
        </span>
      </label>
    </div>
  );
}
