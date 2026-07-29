import { CheckCircle2 } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";

export default function SuccessScreen({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-col items-center px-6 py-14 text-center sm:py-20">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-good/15">
        <CheckCircle2 className="h-8 w-8 text-good" aria-hidden />
      </span>
      <h2 className="mt-6 font-display text-3xl font-bold text-ink">You&apos;re all set.</h2>
      <p className="mt-3 max-w-sm text-ink/60">
        We&apos;ve received your request. We&apos;ll review your information and get back to you as
        soon as possible.
      </p>

      <p className="mt-8 text-xs font-bold uppercase tracking-wide text-ink/40">
        Need immediate assistance?
      </p>
      <p className="mt-1 text-sm text-ink/60">
        Call/Text{" "}
        <a href={BUSINESS.phoneHref} className="font-semibold text-accent-dark underline">
          {BUSINESS.phoneDisplay}
        </a>
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={BUSINESS.phoneHref} className="focus-ring rounded-full bg-ink px-6 py-3 text-sm font-bold text-paper">
          Call Now
        </a>
        <a href={BUSINESS.smsHref} className="focus-ring rounded-full border-2 border-ink/20 px-6 py-3 text-sm font-bold text-ink">
          Text Us
        </a>
        <button
          type="button"
          onClick={onClose}
          className="focus-ring rounded-full bg-accent px-6 py-3 text-sm font-bold text-ink"
        >
          Return Home
        </button>
      </div>
    </div>
  );
}
