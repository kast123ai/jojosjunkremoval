"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { findItem } from "@/lib/data/items";
import { QUOTE_SERVICE_OPTIONS } from "@/lib/data/services";
import { estimateFromSelection, totalItemCount, type SelectedItems } from "@/lib/estimate";
import type { QuoteModalOpenOptions } from "./quote-modal-context";
import StepService from "./StepService";
import StepItems from "./StepItems";
import EstimateSidebar from "./EstimateSidebar";
import StepDetails, { type CustomerDetails, type UrgencyValue } from "./StepDetails";
import type { UploadedPhoto } from "./PhotoUploader";
import SuccessScreen from "./SuccessScreen";

type Props = {
  initial?: QuoteModalOpenOptions;
  onClose: () => void;
};

const EMPTY_DETAILS: CustomerDetails = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  address: "",
  preferredDate: "",
  preferredTime: "",
  notes: "",
};

export default function QuoteBuilder({ initial, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(
    initial?.serviceId ? [initial.serviceId] : [],
  );
  const [selectedItems, setSelectedItems] = useState<SelectedItems>({});
  const [itemNotes, setItemNotes] = useState("");
  const [details, setDetails] = useState<CustomerDetails>(EMPTY_DETAILS);
  const [urgency, setUrgency] = useState<UrgencyValue>(initial?.sameDay ? "today" : "flexible");
  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const { hasSelection } = estimateFromSelection(selectedItems);
  const hasItemCategories = useMemo(() => {
    return selectedServiceIds.some((id) => {
      const opt = QUOTE_SERVICE_OPTIONS.find((o) => o.id === id);
      return opt && opt.itemCategories !== "none";
    });
  }, [selectedServiceIds]);

  function toggleService(id: string) {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  }

  function canAdvance(): boolean {
    if (step === 1) return selectedServiceIds.length > 0;
    if (step === 2) return hasItemCategories ? true : itemNotes.trim().length > 0;
    return true;
  }

  function canSubmit(): boolean {
    return Boolean(
      details.firstName.trim() &&
        details.lastName.trim() &&
        details.phone.trim() &&
        details.email.trim() &&
        details.address.trim() &&
        agreedToTerms,
    );
  }

  async function handleSubmit() {
    if (!agreedToTerms) {
      setSubmitError("Please agree to the Customer Agreement before submitting.");
      return;
    }
    if (!canSubmit()) {
      setSubmitError("Please fill in your name, phone, email and address.");
      return;
    }
    setSubmitting(true);
    setSubmitError(null);

    try {
      const serviceNames = selectedServiceIds
        .map((id) => QUOTE_SERVICE_OPTIONS.find((o) => o.id === id)?.name ?? id)
        .join(", ");

      const itemsPayload = Object.entries(selectedItems)
        .filter(([, qty]) => qty > 0)
        .map(([itemId, qty]) => {
          const item = findItem(itemId);
          return { name: item?.name ?? itemId, quantity: qty };
        });

      const { tier } = estimateFromSelection(selectedItems);

      const formData = new FormData();
      formData.set("type", "quote");
      formData.set("firstName", details.firstName);
      formData.set("lastName", details.lastName);
      formData.set("phone", details.phone);
      formData.set("email", details.email);
      formData.set("address", details.address);
      formData.set("service", serviceNames);
      formData.set("items", JSON.stringify(itemsPayload));
      formData.set("itemNotes", itemNotes);
      formData.set("estimatedLoad", tier.name);
      formData.set("estimatedPrice", String(tier.price));
      formData.set("preferredDate", details.preferredDate);
      formData.set("preferredTime", details.preferredTime);
      formData.set("urgency", urgency);
      formData.set("notes", details.notes);
      photos.forEach((p) => formData.append("photos", p.file));

      const res = await fetch("/api/leads", { method: "POST", body: formData });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || "Something went wrong submitting your request.");
      }
      setSubmitted(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again or call/text us directly.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return <SuccessScreen onClose={onClose} />;
  }

  const showSidebar = step >= 2;

  return (
    <div className="p-5 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wide text-ink/40">Step {step} of 4</p>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <motion.div
            className="h-full rounded-full bg-accent"
            initial={false}
            animate={{ width: `${(step / 4) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <div className={showSidebar ? "grid gap-8 lg:grid-cols-[1fr_300px]" : ""}>
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
            {step === 1 && <StepService selected={selectedServiceIds} onToggle={toggleService} />}
            {step === 2 && (
              <StepItems
                selectedServiceIds={selectedServiceIds}
                selectedItems={selectedItems}
                onQtyChange={(itemId, delta) =>
                  setSelectedItems((prev) => ({
                    ...prev,
                    [itemId]: Math.max(0, (prev[itemId] ?? 0) + delta),
                  }))
                }
                notes={itemNotes}
                onNotesChange={setItemNotes}
              />
            )}
            {step === 3 && (
              <div>
                <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Your estimate</h2>
                <p className="mt-2 text-sm text-ink/60">
                  Here&apos;s a starting estimate based on what you&apos;ve selected
                  {hasSelection ? "" : " — add items on the previous step for a tailored estimate"}.
                </p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-wide text-ink/40">
                  Total items selected
                </p>
                <p className="font-display text-2xl font-bold text-ink">
                  {totalItemCount(selectedItems)}
                </p>
                <p className="mt-6 text-sm text-ink/60">
                  Continue to the next step to send photos (recommended) and your contact details.
                </p>
              </div>
            )}
            {step === 4 && (
              <StepDetails
                details={details}
                onDetailsChange={setDetails}
                urgency={urgency}
                onUrgencyChange={setUrgency}
                photos={photos}
                onPhotosChange={setPhotos}
                agreedToTerms={agreedToTerms}
                onAgreedToTermsChange={setAgreedToTerms}
              />
            )}
        </motion.div>

        {showSidebar && (
          <div className="hidden lg:block">
            <EstimateSidebar selectedItems={selectedItems} />
          </div>
        )}
      </div>

      {submitError && (
        <p className="mt-4 rounded-xl bg-error/10 px-4 py-3 text-sm font-semibold text-error">
          {submitError}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-ink/10 pt-6">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(1, s - 1))}
          className={`focus-ring rounded-full px-5 py-2.5 text-sm font-bold text-ink/60 hover:text-ink ${
            step === 1 ? "invisible" : ""
          }`}
        >
          Back
        </button>

        {step < 4 ? (
          <button
            type="button"
            disabled={!canAdvance()}
            onClick={() => setStep((s) => Math.min(4, s + 1))}
            className="focus-ring rounded-full bg-accent px-7 py-3 text-sm font-bold text-ink shadow-lg shadow-accent/30 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue
          </button>
        ) : (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmit}
            className="focus-ring rounded-full bg-accent px-7 py-3 text-sm font-bold text-ink shadow-lg shadow-accent/30 disabled:opacity-60"
          >
            {submitting ? "Submitting…" : "Submit My Request"}
          </button>
        )}
      </div>
    </div>
  );
}
