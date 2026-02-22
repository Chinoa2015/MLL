import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import type { ClaimFormData, CaseAnalysis, RightsResult } from "@/types/claim";

function buildSystemPrompt(language: string): string {
  return `You are an expert at writing effective, professional complaint emails to airlines.

${FULL_KNOWLEDGE_BASE}

Your task: Write a ready-to-send email that the passenger can copy and send directly to Israir Airlines.

The email must:
1. First line: "Subject: [concise, factual subject line]"
2. Blank line after subject
3. Salutation: "Dear Israir Customer Service Team,"
4. Body — 4 short paragraphs:
   - Paragraph 1: Who you are (name, passport if provided), what flight (number, date, route), what happened
   - Paragraph 2: The legal basis — name the specific law, the tier, the exact amount owed
   - Paragraph 3: The specific request — refund of X NIS and/or compensation of Y NIS — to be processed within 30 days
   - Paragraph 4: One firm closing sentence about escalating to the Civil Aviation Authority of Israel and small claims court if no response
5. Sign-off with the passenger's name
6. Last line: "To: customer.service@israir.co.il"

Write in ${language}. Keep the email under 250 words. Tone: firm, professional, factual — not emotional.

Return ONLY the email text (subject line first, then blank line, then body). No JSON, no extra explanation.`;
}

export async function runEmailDrafter(
  formData: ClaimFormData,
  caseAnalysis: CaseAnalysis,
  rightsResult: RightsResult
): Promise<string> {
  const userMessage = `PASSENGER CLAIM DATA:
${JSON.stringify(formData, null, 2)}

CASE ANALYSIS:
${JSON.stringify(caseAnalysis, null, 2)}

RIGHTS AND AMOUNTS:
${JSON.stringify(rightsResult, null, 2)}

Write the ready-to-send email now.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: buildSystemPrompt(formData.language),
    messages: [{ role: "user", content: userMessage }],
  });

  return response.content[0].type === "text" ? response.content[0].text : "";
}
