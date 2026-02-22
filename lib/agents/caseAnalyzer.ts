import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import type { ClaimFormData, CaseAnalysis } from "@/types/claim";

const SYSTEM_PROMPT = `You are a legal case analyzer specializing in Israeli aviation passenger rights.

${FULL_KNOWLEDGE_BASE}

Your task: Given a passenger's flight details and incident description, produce a structured JSON analysis.

Respond ONLY with a valid JSON object — no markdown, no prose outside the JSON. The JSON must have exactly these fields:
{
  "scenario": one of: "voluntary_cancellation" | "airline_cancellation_with_notice" | "airline_cancellation_no_notice" | "delay_under_5h" | "delay_5_to_8h" | "delay_8h_plus" | "denied_boarding",
  "applicableLaws": array of strings from: ["tibi_law", "eu_261", "israir_policy", "cancellation_shield"],
  "routeDistanceKm": estimated route distance in km as a number,
  "withinEU": boolean — is the DEPARTURE airport in an EU member state?,
  "eligibleForRefund": boolean,
  "eligibleForCompensation": boolean,
  "coolingOffApplies": boolean — does the 14-day cooling-off right under Tibi Law apply?,
  "summary": "2-3 sentence plain-English explanation of the legal situation for this passenger"
}`;

export async function runCaseAnalyzer(
  formData: ClaimFormData
): Promise<CaseAnalysis> {
  const userMessage = `Analyze this passenger's claim:

${JSON.stringify(formData, null, 2)}

Produce the JSON analysis.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";

  // Strip any markdown code fences if the model adds them
  const clean = text.replace(/```(?:json)?/gi, "").trim();
  return JSON.parse(clean) as CaseAnalysis;
}
