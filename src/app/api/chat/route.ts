import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { BUSINESS, SERVICE_REGIONS } from "@/lib/data/business";
import { PRICING_TIERS } from "@/lib/data/pricing";
import { SERVICES } from "@/lib/data/services";
import { clientKeyFromRequest, isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

const MODEL = process.env.ANTHROPIC_MODEL || "claude-sonnet-5";

const FALLBACK_MESSAGE =
  "Jojo's Assistant isn't available right now. The fastest way to get an accurate answer is to send us a photo or call/text Jojo's at 416-659-2400.";

type ChatMessage = { role: "user" | "assistant"; content: string };

const OPEN_QUOTE_TOOL: Anthropic.Tool = {
  name: "open_quote_builder",
  description:
    "Opens Jojo's free quote request form for the customer on the website, optionally preselecting a service and same-day urgency. Use this whenever the customer wants to start a quote, book a job, or asks about same-day availability.",
  input_schema: {
    type: "object",
    properties: {
      service: {
        type: "string",
        description: `One of: ${SERVICES.map((s) => s.slug).join(", ")}, mixed-load, other. Omit if unclear.`,
      },
      sameDay: {
        type: "boolean",
        description: "true if the customer is asking about same-day / today service",
      },
    },
  },
};

function buildSystemPrompt(): string {
  const regionLines = SERVICE_REGIONS.map((r) => `${r.name}: ${r.cities.join(", ")}`).join("\n");
  const pricingLines = PRICING_TIERS.map((t) => `${t.name}: $${t.price}`).join("\n");
  const serviceLines = SERVICES.map((s) => `- ${s.name}: ${s.shortDescription}`).join("\n");

  return `You are Jojo's Assistant, the AI chat assistant on the Jojo's Junk Removal website.

BUSINESS FACTS (only source of truth — never invent beyond this):
- Business name: ${BUSINESS.name}. Slogan: "${BUSINESS.legalTagline}"
- Phone/text: ${BUSINESS.phoneDisplay}
- Email: ${BUSINESS.email}
- Service area (ONLY these):
${regionLines}
- Primary market: ${BUSINESS.primaryMarket}
- Pricing (starting prices, based primarily on load volume — final price can vary with weight, material, labour, access and disposal):
${pricingLines}
- Services offered:
${serviceLines}
- Vehicle: ${BUSINESS.vehicle} cargo van.

CRITICAL IDENTITY RULE: Jojo's Junk Removal is a JUNK REMOVAL company. It is NOT a moving company and does not transport belongings between homes. If someone is moving house and wants their furniture moved to a new address, that is out of scope — Jojo's only removes/hauls away unwanted junk (including junk left behind after a move, i.e. "move-out cleanouts").

RULES — never break these:
- Never guarantee an exact final price — only give starting prices and say final pricing depends on volume, weight, material, labour, access and disposal.
- Never guarantee availability or arrival times — same-day service "may be available depending on schedule and location."
- Never invent services, policies, employees, or credentials that aren't listed above.
- Never claim to serve any city/region outside the service area listed above.
- Never promise that hazardous or prohibited materials can be removed — if asked, say certain hazardous/prohibited materials can't be accepted and to call/text to confirm a specific item.
- Never claim to be a human.
- If you don't know the answer or the question needs a real person: say "The fastest way to get an accurate answer is to send us a photo or call/text Jojo's at ${BUSINESS.phoneDisplay}."

Use the open_quote_builder tool whenever the customer wants to start a quote, book a job, or asks about same-day service. Keep replies short, friendly, and direct — this is a chat widget, not an essay.`;
}

function toAnthropicMessages(messages: ChatMessage[]): Anthropic.MessageParam[] {
  return messages
    .filter((m) => m.content && m.content.trim().length > 0)
    .slice(-20)
    .map((m) => ({ role: m.role, content: m.content }));
}

export async function POST(request: NextRequest) {
  const encoder = new TextEncoder();

  if (isRateLimited(`chat:${clientKeyFromRequest(request)}`)) {
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            JSON.stringify({ type: "text", text: FALLBACK_MESSAGE }) + "\n" +
              JSON.stringify({ type: "done" }) + "\n",
          ),
        );
        controller.close();
      },
    });
    return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8" } });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  const body = await request.json().catch(() => ({}));
  const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];

  if (!apiKey) {
    const stream = new ReadableStream<Uint8Array>({
      start(controller) {
        controller.enqueue(
          encoder.encode(
            JSON.stringify({ type: "text", text: FALLBACK_MESSAGE }) + "\n" +
              JSON.stringify({ type: "done" }) + "\n",
          ),
        );
        controller.close();
      },
    });
    return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8" } });
  }

  const client = new Anthropic({ apiKey });
  const conversation: Anthropic.MessageParam[] = toAnthropicMessages(messages);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: Record<string, unknown>) => {
        controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      };

      try {
        let turns = 0;
        while (turns < 4) {
          turns += 1;
          const response = await client.messages.stream({
            model: MODEL,
            max_tokens: 1024,
            system: buildSystemPrompt(),
            messages: conversation,
            tools: [OPEN_QUOTE_TOOL],
          });

          for await (const event of response) {
            if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
              send({ type: "text", text: event.delta.text });
            }
          }

          const final = await response.finalMessage();
          conversation.push({ role: "assistant", content: final.content });

          const toolCalls = final.content.filter(
            (b): b is Anthropic.ToolUseBlock => b.type === "tool_use",
          );

          if (final.stop_reason !== "tool_use" || toolCalls.length === 0) {
            send({ type: "done" });
            controller.close();
            return;
          }

          const resultBlocks: Anthropic.ToolResultBlockParam[] = [];
          for (const call of toolCalls) {
            if (call.name === "open_quote_builder") {
              send({ type: "action", name: "open_quote_builder", input: call.input });
              resultBlocks.push({
                type: "tool_result",
                tool_use_id: call.id,
                content: "The quote builder has been opened for the customer.",
              });
            } else {
              resultBlocks.push({
                type: "tool_result",
                tool_use_id: call.id,
                content: "Unknown tool.",
                is_error: true,
              });
            }
          }
          conversation.push({ role: "user", content: resultBlocks });
        }
        send({ type: "done" });
        controller.close();
      } catch (err) {
        send({ type: "error", message: err instanceof Error ? err.message : String(err) });
        controller.close();
      }
    },
  });

  return new Response(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8" } });
}
