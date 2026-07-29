"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, X } from "lucide-react";
import { BUSINESS } from "@/lib/data/business";
import { QUICK_QUESTIONS } from "@/lib/data/quickChat";
import { useQuoteModal } from "@/components/quote/quote-modal-context";

type DisplayMessage = { role: "user" | "assistant"; text: string };
type StreamEvent =
  | { type: "text"; text: string }
  | { type: "action"; name: string; input?: { service?: string; sameDay?: boolean } }
  | { type: "done" }
  | { type: "error"; message: string };

const GREETING =
  "Hi, I'm Jojo's Assistant. Ask me about pricing, what we haul, service areas, or same-day availability — or I can start a free quote for you.";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const quote = useQuoteModal();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function applyEvent(event: StreamEvent) {
    if (event.type === "text") {
      setMessages((prev) => {
        const next = [...prev];
        const last = next[next.length - 1];
        if (last && last.role === "assistant") {
          next[next.length - 1] = { ...last, text: last.text + event.text };
        }
        return next;
      });
    } else if (event.type === "action" && event.name === "open_quote_builder") {
      setOpen(false);
      quote.open({ serviceId: event.input?.service, sameDay: event.input?.sameDay });
    } else if (event.type === "error") {
      setError(event.message);
    }
  }

  async function send() {
    const text = input.trim();
    if (!text || sending) return;
    setInput("");
    setError(null);
    setSending(true);

    const history = [...messages, { role: "user" as const, text }];
    setMessages([...history, { role: "assistant", text: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history.map((m) => ({ role: m.role, content: m.text })),
        }),
      });

      if (!res.ok || !res.body) throw new Error(`Request failed (${res.status})`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.trim()) continue;
          applyEvent(JSON.parse(line) as StreamEvent);
        }
      }
      if (buffer.trim()) applyEvent(JSON.parse(buffer) as StreamEvent);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSending(false);
    }
  }

  function askQuick(id: string) {
    const q = QUICK_QUESTIONS.find((item) => item.id === id);
    if (!q || sending) return;
    setError(null);
    setMessages((prev) => [
      ...prev,
      { role: "user", text: q.question },
      { role: "assistant", text: q.answer },
    ]);
  }

  return (
    <>
      {open && (
        <div className="fixed inset-x-4 bottom-36 z-40 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-2xl sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-96 lg:bottom-24">
          <div className="flex items-center justify-between bg-ink px-5 py-4 text-paper">
            <div>
              <p className="font-display text-sm font-bold">Jojo&apos;s Assistant</p>
              <p className="text-xs text-paper/50">Usually replies instantly</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="focus-ring flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/10"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            <div className="flex justify-start">
              <div className="max-w-[85%] rounded-2xl bg-paper-dim px-4 py-2.5 text-sm text-ink/80">
                {GREETING}
              </div>
            </div>
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-2.5 text-sm ${
                    m.role === "user" ? "bg-accent text-ink" : "bg-paper-dim text-ink/80"
                  }`}
                >
                  {m.text || (sending && i === messages.length - 1 ? "…" : "")}
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-ink/10 px-3 py-2.5">
            <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wide text-ink/40">
              Quick questions
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => askQuick(q.id)}
                  className="focus-ring rounded-full border border-ink/15 px-3 py-1.5 text-xs font-semibold text-ink/70 transition-colors hover:border-accent/40 hover:bg-accent-soft/40 hover:text-ink"
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          {error && <p className="border-t border-ink/10 px-4 py-2 text-xs text-error">{error}</p>}

          <div className="border-t border-ink/10 p-3">
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                placeholder="Or type your own question…"
                className="focus-ring max-h-24 flex-1 resize-none rounded-xl border border-ink/15 px-3 py-2.5 text-sm"
              />
              <button
                type="button"
                onClick={send}
                disabled={sending || !input.trim()}
                aria-label="Send message"
                className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-ink disabled:opacity-40"
              >
                <Send className="h-4 w-4" aria-hidden />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-ink/35">
              Or call/text {BUSINESS.phoneDisplay}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Jojo's Assistant chat" : "Open Jojo's Assistant chat"}
        className="focus-ring fixed bottom-20 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-ink text-paper shadow-xl shadow-black/30 transition-transform hover:scale-105 lg:bottom-6 lg:right-6"
      >
        {open ? <X className="h-6 w-6" aria-hidden /> : <MessageCircle className="h-6 w-6" aria-hidden />}
      </button>
    </>
  );
}
