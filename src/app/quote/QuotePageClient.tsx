"use client";

import { useRouter } from "next/navigation";
import QuoteBuilder from "@/components/quote/QuoteBuilder";

export default function QuotePageClient() {
  const router = useRouter();
  return (
    <div className="container-page py-10">
      <div className="mx-auto max-w-3xl rounded-3xl border border-ink/10 bg-white shadow-sm">
        <QuoteBuilder onClose={() => router.push("/")} />
      </div>
    </div>
  );
}
