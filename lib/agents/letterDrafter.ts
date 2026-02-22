import { anthropic } from "@/lib/anthropic";
import { FULL_KNOWLEDGE_BASE } from "@/lib/knowledgeBase";
import type { ClaimFormData, CaseAnalysis, RightsResult } from "@/types/claim";

function buildSystemPrompt(language: string): string {
  return `You are an expert legal letter writer specializing in Israeli consumer and aviation law.

${FULL_KNOWLEDGE_BASE}

Your task: Write a formal demand letter to Israir Airlines on behalf of the passenger.

The letter must:
1. Be addressed to Israir Airlines customer service department
2. Open with passenger's full name, passport number (if provided), and flight details
3. Clearly state the facts: flight number, date, departure and arrival airports, what happened
4. Cite the specific applicable law(s) (e.g. "Israeli Aviation Services Law 5772-2012 (Tibi Law)" or "EU Regulation EC 261/2004") with specific provisions
5. State the EXACT amount demanded (use the forAllPassengers total from RightsResult)
6. Give Israir a 30-day deadline from today's date to respond and process the refund/compensation
7. State that failure to comply will result in a formal complaint to the Civil Aviation Authority of Israel (CAAI) at mot.gov.il, followed by small claims court proceedings
8. Use today's date: ${new Date().toLocaleDateString("en-GB")}
9. Be written in ${language}
10. Follow formal business letter format with date, header, numbered paragraphs, and signature block

${language === "Hebrew" ? "Write in formal Modern Hebrew (עברית רשמית). Use proper legal terminology." : "Write in formal British English. Use proper legal terminology."}

Return ONLY the letter text. No JSON, no extra explanation.`;
}

export async function runLetterDrafter(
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

Write the formal demand letter now.`;

  const response = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 2048,
    system: buildSystemPrompt(formData.language),
    messages: [{ role: "user", content: userMessage }],
  });

  return response.content[0].type === "text" ? response.content[0].text : "";
}
