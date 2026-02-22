"use client";

import type { AllResults } from "@/types/claim";
import { EligibilityCard } from "./EligibilityCard";
import { CompensationCard } from "./CompensationCard";
import { DemandLetterCard } from "./DemandLetterCard";
import { EmailCard } from "./EmailCard";
import { ActionPlanCard } from "./ActionPlanCard";

export function ResultsDashboard({ results }: { results: AllResults }) {
  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-navy">Your Refund Analysis</h1>
        <p className="text-gray-500 mt-2">
          Based on Israeli aviation law and Israir&apos;s refund policy
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <EligibilityCard caseAnalysis={results.caseAnalysis} />
        <CompensationCard rightsResult={results.rightsResult} />
        <DemandLetterCard letterText={results.letterResult} />
        <EmailCard emailText={results.emailResult} />
        <ActionPlanCard steps={results.strategyResult} />
      </div>

      <p className="text-center text-xs text-gray-400 mt-8">
        This analysis is for informational purposes only and does not constitute
        legal advice. Compensation estimates are based on publicly available law
        and may vary based on your specific circumstances.
      </p>
    </div>
  );
}
