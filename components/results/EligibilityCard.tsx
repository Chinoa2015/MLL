"use client";

import type { CaseAnalysis } from "@/types/claim";

const LAW_LABELS: Record<string, string> = {
  tibi_law: "Israeli Tibi Law 2012",
  eu_261: "EU Regulation 261/2004",
  israir_policy: "Israir Refund Policy",
  cancellation_shield: "Cancellation Shield",
};

const SCENARIO_LABELS: Record<string, string> = {
  voluntary_cancellation: "Voluntary Cancellation",
  airline_cancellation_with_notice: "Airline Cancellation (14+ days notice)",
  airline_cancellation_no_notice: "Airline Cancellation (<14 days notice)",
  delay_under_5h: "Flight Delay (under 5 hours)",
  delay_5_to_8h: "Flight Delay (5–8 hours)",
  delay_8h_plus: "Flight Delay (8+ hours)",
  denied_boarding: "Denied Boarding",
};

export function EligibilityCard({
  caseAnalysis,
}: {
  caseAnalysis: CaseAnalysis;
}) {
  const eligible =
    caseAnalysis.eligibleForRefund || caseAnalysis.eligibleForCompensation;

  return (
    <div className="card">
      <div className="flex items-start gap-4 mb-4">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl ${
            eligible ? "bg-green-100" : "bg-red-100"
          }`}
        >
          {eligible ? "✅" : "❌"}
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy">Eligibility Assessment</h3>
          <p
            className={`text-sm font-semibold ${
              eligible ? "text-green-600" : "text-red-600"
            }`}
          >
            {eligible
              ? "You appear to be eligible for a refund and/or compensation"
              : "You may not be eligible for compensation in this case"}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Scenario
          </span>
          <p className="text-gray-800 mt-1">
            {SCENARIO_LABELS[caseAnalysis.scenario] ?? caseAnalysis.scenario}
          </p>
        </div>

        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Applicable Laws
          </span>
          <div className="flex flex-wrap gap-2 mt-1">
            {caseAnalysis.applicableLaws.map((law) => (
              <span
                key={law}
                className="px-2 py-1 bg-navy/10 text-navy text-xs rounded-full font-medium"
              >
                {LAW_LABELS[law] ?? law}
              </span>
            ))}
          </div>
        </div>

        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Summary
          </span>
          <p className="text-gray-700 mt-1 text-sm leading-relaxed">
            {caseAnalysis.summary}
          </p>
        </div>

        <div className="flex gap-4 text-sm">
          <span
            className={`flex items-center gap-1 ${
              caseAnalysis.eligibleForRefund
                ? "text-green-600"
                : "text-gray-400"
            }`}
          >
            {caseAnalysis.eligibleForRefund ? "✓" : "✗"} Ticket Refund
          </span>
          <span
            className={`flex items-center gap-1 ${
              caseAnalysis.eligibleForCompensation
                ? "text-green-600"
                : "text-gray-400"
            }`}
          >
            {caseAnalysis.eligibleForCompensation ? "✓" : "✗"} Statutory
            Compensation
          </span>
        </div>
      </div>
    </div>
  );
}
