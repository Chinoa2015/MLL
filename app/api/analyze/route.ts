import { runCaseAnalyzer } from "@/lib/agents/caseAnalyzer";
import { runRightsCalculator } from "@/lib/agents/rightsCalculator";
import { runLetterDrafter } from "@/lib/agents/letterDrafter";
import { runEmailDrafter } from "@/lib/agents/emailDrafter";
import { runStrategyAgent } from "@/lib/agents/strategyAgent";
import type { ClaimFormData, StreamEvent } from "@/types/claim";

export const maxDuration = 120;

export async function POST(req: Request) {
  const formData: ClaimFormData = await req.json();

  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      function send(event: StreamEvent) {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(event)}\n\n`)
        );
      }

      try {
        // Agent 1: Case Analyzer
        send({
          event: "agent_start",
          agent: "caseAnalyzer",
          label: "Analyzing your case and applicable laws...",
        });
        const caseAnalysis = await runCaseAnalyzer(formData);
        send({
          event: "agent_done",
          agent: "caseAnalyzer",
          result: caseAnalysis,
        });

        // Agent 2: Rights Calculator
        send({
          event: "agent_start",
          agent: "rightsCalculator",
          label: "Calculating the exact amount you are owed...",
        });
        const rightsResult = await runRightsCalculator(formData, caseAnalysis);
        send({
          event: "agent_done",
          agent: "rightsCalculator",
          result: rightsResult,
        });

        // Agents 3 & 4 run in parallel (both depend on agents 1+2 only)
        send({
          event: "agent_start",
          agent: "letterDrafter",
          label: "Drafting your formal demand letter...",
        });
        send({
          event: "agent_start",
          agent: "emailDrafter",
          label: "Writing your ready-to-send email...",
        });

        const [letterResult, emailResult] = await Promise.all([
          runLetterDrafter(formData, caseAnalysis, rightsResult),
          runEmailDrafter(formData, caseAnalysis, rightsResult),
        ]);

        send({ event: "agent_done", agent: "letterDrafter", result: letterResult });
        send({ event: "agent_done", agent: "emailDrafter", result: emailResult });

        // Agent 5: Strategy Agent
        send({
          event: "agent_start",
          agent: "strategyAgent",
          label: "Building your step-by-step action plan...",
        });
        const strategyResult = await runStrategyAgent(
          formData,
          caseAnalysis,
          rightsResult
        );
        send({
          event: "agent_done",
          agent: "strategyAgent",
          result: strategyResult,
        });

        // Final complete event
        send({
          event: "complete",
          allResults: {
            caseAnalysis,
            rightsResult,
            letterResult,
            emailResult,
            strategyResult,
          },
        });
      } catch (err) {
        send({
          event: "error",
          error: err instanceof Error ? err.message : "Unknown error occurred",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
