"use client";

import type { AgentName, AgentStatus } from "@/types/claim";

const AGENT_DISPLAY: Record<AgentName, { label: string; icon: string }> = {
  caseAnalyzer: { label: "Analyzing Your Case", icon: "⚖️" },
  rightsCalculator: { label: "Calculating Your Rights", icon: "🧮" },
  letterDrafter: { label: "Drafting Demand Letter", icon: "📄" },
  emailDrafter: { label: "Writing Email", icon: "✉️" },
  strategyAgent: { label: "Building Action Plan", icon: "🗺️" },
};

const ORDER: AgentName[] = [
  "caseAnalyzer",
  "rightsCalculator",
  "letterDrafter",
  "emailDrafter",
  "strategyAgent",
];

interface Props {
  agentStatuses: Record<AgentName, AgentStatus>;
  agentLabels: Partial<Record<AgentName, string>>;
}

export function AgentStatusPanel({ agentStatuses, agentLabels }: Props) {
  const doneCount = ORDER.filter((a) => agentStatuses[a] === "done").length;
  const progress = (doneCount / ORDER.length) * 100;

  return (
    <div className="max-w-xl mx-auto text-center">
      <div className="mb-8">
        <div className="inline-block w-16 h-16 mb-4">
          <svg className="animate-spin w-16 h-16 text-gold" fill="none" viewBox="0 0 24 24">
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-navy mb-2">
          Our AI agents are working on your case
        </h2>
        <p className="text-gray-500">This usually takes 30–60 seconds</p>
      </div>

      {/* Overall progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-8">
        <div
          className="bg-gold h-2 rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Agent cards */}
      <div className="space-y-3">
        {ORDER.map((agentName) => {
          const status = agentStatuses[agentName];
          const display = AGENT_DISPLAY[agentName];
          const label = agentLabels[agentName] ?? display.label;

          return (
            <div
              key={agentName}
              className={`flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 ${
                status === "running"
                  ? "border-gold bg-amber-50"
                  : status === "done"
                  ? "border-green-300 bg-green-50"
                  : "border-gray-200 bg-white"
              }`}
            >
              <span className="text-2xl">{display.icon}</span>
              <span
                className={`flex-1 text-left text-sm font-medium ${
                  status === "idle" ? "text-gray-400" : "text-gray-800"
                }`}
              >
                {label}
              </span>
              <StatusIcon status={status} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: AgentStatus }) {
  if (status === "idle") {
    return <div className="w-5 h-5 rounded-full border-2 border-gray-300" />;
  }
  if (status === "running") {
    return (
      <svg
        className="animate-spin w-5 h-5 text-gold"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
    );
  }
  return (
    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
      </svg>
    </div>
  );
}
