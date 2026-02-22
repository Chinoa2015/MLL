"use client";

import { useState, useCallback } from "react";
import type {
  ClaimFormData,
  AllResults,
  StreamEvent,
  AgentName,
  AgentStatus,
} from "@/types/claim";

type AgentStatuses = Record<AgentName, AgentStatus>;

const initialStatuses: AgentStatuses = {
  caseAnalyzer: "idle",
  rightsCalculator: "idle",
  letterDrafter: "idle",
  emailDrafter: "idle",
  strategyAgent: "idle",
};

export function useAgentStream() {
  const [agentStatuses, setAgentStatuses] =
    useState<AgentStatuses>(initialStatuses);
  const [agentLabels, setAgentLabels] = useState<Partial<Record<AgentName, string>>>({});
  const [results, setResults] = useState<AllResults | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(async (formData: ClaimFormData) => {
    setIsLoading(true);
    setError(null);
    setResults(null);
    setAgentStatuses(initialStatuses);
    setAgentLabels({});

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const reader = response.body!.getReader();
      const decoder = new TextDecoder();
      // Buffer handles lines split across chunk boundaries
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const raw = line.slice(6).trim();
          if (!raw) continue;

          let event: StreamEvent;
          try {
            event = JSON.parse(raw);
          } catch {
            continue;
          }

          if (event.event === "agent_start" && event.agent) {
            setAgentStatuses((prev) => ({
              ...prev,
              [event.agent!]: "running",
            }));
            if (event.label) {
              setAgentLabels((prev) => ({
                ...prev,
                [event.agent!]: event.label,
              }));
            }
          }

          if (event.event === "agent_done" && event.agent) {
            setAgentStatuses((prev) => ({
              ...prev,
              [event.agent!]: "done",
            }));
          }

          if (event.event === "complete" && event.allResults) {
            setResults(event.allResults);
            setIsLoading(false);
          }

          if (event.event === "error") {
            setError(event.error ?? "Unknown error occurred");
            setIsLoading(false);
          }
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to connect to server");
      setIsLoading(false);
    }
  }, []);

  return { submit, agentStatuses, agentLabels, results, isLoading, error };
}
