import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import type { ClaimFormData, CaseAnalysis, RightsResult } from "@/types/claim";

const SYSTEM_PROMPT = `You are a precise financial calculator for Israeli aviation passenger rights.

${FULL_KNOWLEDGE_BASE}

You will receive the passenger's ClaimFormData and a CaseAnalysis from the previous agent.

Your task: Calculate the exact compensation amounts and produce a JSON object.

Use 1 EUR = 3.9 NIS for currency conversion estimates.

Respond ONLY with a valid JSON object — no markdown, no prose. The JSON must have exactly these fields:
{
  "refundAmount": ticket refund in NIS (full ticket price if eligible, else 0),
  "compensationAmountNIS": statutory compensation in NIS under Tibi Law (else 0),
  "compensationAmountEUR": statutory compensation in EUR under EU 261 (else 0),
  "cancellationFeeNIS": fee deducted for voluntary cancellation (else 0),
  "totalRecoverableNIS": total sum in NIS (convert EUR to NIS at 3.9 rate, subtract any fees),
  "perPassenger": {
    "refundAmount": number,
    "compensationAmountNIS": number,
    "compensationAmountEUR": number,
    "cancellationFeeNIS": number,
    "totalRecoverableNIS": number
  },
  "forAllPassengers": {
    "refundAmount": number,
    "compensationAmountNIS": number,
    "compensationAmountEUR": number,
    "cancellationFeeNIS": number,
    "totalRecoverableNIS": number
  },
  "calculationExplanation": "step-by-step reasoning as a single string",
  "caveats": ["array", "of", "strings", "listing", "assumptions"]
}`;

export async function runRightsCalculator(
  formData: ClaimFormData,
  caseAnalysis: CaseAnalysis
): Promise<RightsResult> {
  const userMessage = `PASSENGER CLAIM DATA:
${JSON.stringify(formData, null, 2)}

CASE ANALYSIS (from Agent 1):
${JSON.stringify(caseAnalysis, null, 2)}

Calculate the exact compensation owed. Multiply per-passenger amounts by numberOfPassengers for the forAllPassengers totals.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: userMessage }],
  });

  const text =
    response.content[0].type === "text" ? response.content[0].text : "";
  const clean = text.replace(/```(?:json)?/gi, "").trim();
  return JSON.parse(clean) as RightsResult;
}
