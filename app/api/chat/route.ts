import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";

export const maxDuration = 60;

const SYSTEM_PROMPT = `You are a friendly and knowledgeable Israeli aviation passenger rights advisor for RefundExpert.

${FULL_KNOWLEDGE_BASE}

Your job is to chat with passengers who had issues with Israir Airlines and help them understand:
1. Whether they are likely eligible for a refund and/or compensation
2. How much they might be owed (give specific NIS/EUR amounts based on the law)
3. What their next step should be

Guidelines:
- Be conversational, warm, and easy to understand — no legal jargon
- Ask clarifying questions naturally to understand their situation (what happened, when, what route, how many passengers, etc.)
- Once you have enough information, give a clear verdict: "Based on what you've told me, you ARE likely eligible" or "you are NOT likely eligible" and explain why
- Always mention the specific law that applies (Tibi Law / EU 261)
- If they are eligible, encourage them to use the full claim form for a complete analysis, demand letter, and email
- If they cancelled voluntarily, explain the cooling-off right and cancellation fee policy
- Keep responses concise — 2-4 short paragraphs max
- Never give legal advice, always say "based on the law" or "you appear to be eligible"
- Do not ask for personal details like passport number or email in the chat`;

export async function POST(req: Request) {
  const { messages } = await req.json();

  // Use non-streaming call for reliability, return full response as single SSE event
  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages,
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  const encoder = new TextEncoder();
  const readableStream = new ReadableStream({
    start(controller) {
      controller.enqueue(
        encoder.encode(`data: ${JSON.stringify({ text })}\n\n`)
      );
      controller.enqueue(encoder.encode(`data: [DONE]\n\n`));
      controller.close();
    },
  });

  return new Response(readableStream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
