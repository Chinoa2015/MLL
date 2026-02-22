import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import type {
  ClaimFormData,
  CaseAnalysis,
  RightsResult,
  ActionStep,
} from "@/types/claim";

function buildSystemPrompt(language: string): string {
  return `You are a passenger rights strategist with deep expertise in Israeli aviation consumer law.

${FULL_KNOWLEDGE_BASE}

Your task: Produce a numbered, step-by-step action plan that guides the passenger from today until they receive their money.

The plan must include:
1. Immediate actions (within 24 hours): e.g., send the email, gather documents
2. Documentation to collect: boarding pass, booking confirmation, credit card statement, delay/cancellation certificate from airline
3. How to send the formal demand letter (email + registered post with return receipt)
4. What to do if Israir does not respond within 30 days
5. How to file a complaint with the Civil Aviation Authority of Israel (CAAI) at mot.gov.il
6. How to file a small claims court case in Israel (up to NIS 33,800, filing fee ~NIS 200) if CAAI does not resolve it
7. Tips for success: keep all communication in writing, CC yourself, take screenshots of everything

For each step include: stepNumber, title, action (concrete instruction), deadline (e.g. "Within 24 hours", "Day 30"), whyItMatters.

Write in ${language}.

Respond ONLY with a valid JSON array — no markdown, no prose outside the JSON:
[
  { "stepNumber": 1, "title": "...", "action": "...", "deadline": "...", "whyItMatters": "..." },
  ...
]`;
}

export async function runStrategyAgent(
  formData: ClaimFormData,
  caseAnalysis: CaseAnalysis,
  rightsResult: RightsResult
): Promise<ActionStep[]> {
  const userMessage = `PASSENGER CLAIM DATA:
${JSON.stringify(formData, null, 2)}

CASE ANALYSIS:
${JSON.stringify(caseAnalysis, null, 2)}

RIGHTS AND AMOUNTS:
${JSON.stringify(rightsResult, null, 2)}

Produce the complete action plan JSON array.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: buildSystemPrompt(formData.language),
    messages: [{ role: "user", content: userMessage }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const clean = text.replace(/```(?:json)?/gi, "").trim();
  return JSON.parse(clean) as ActionStep[];
}
