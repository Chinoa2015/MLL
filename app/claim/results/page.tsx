"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAgentStream } from "@/hooks/useAgentStream";
import { AgentStatusPanel } from "@/components/loading/AgentStatusPanel";
import { ResultsDashboard } from "@/components/results/ResultsDashboard";
import type { ClaimFormData } from "@/types/claim";

export default function ResultsPage() {
  const router = useRouter();
  const { submit, agentStatuses, agentLabels, results, isLoading, error } =
    useAgentStream();

  useEffect(() => {
    const raw = sessionStorage.getItem("claimData");
    if (!raw) {
      router.replace("/claim");
      return;
    }
    const formData: ClaimFormData = JSON.parse(raw);
    submit(formData);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {isLoading && (
        <AgentStatusPanel
          agentStatuses={agentStatuses}
          agentLabels={agentLabels}
        />
      )}

      {error && (
        <div className="max-w-xl mx-auto text-center">
          <div className="text-5xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-navy mb-2">
            Something went wrong
          </h2>
          <p className="text-gray-500 mb-8">{error}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button onClick={() => router.back()} className="btn-primary">
              ← Edit My Details
            </button>
            <Link href="/claim" className="btn-secondary text-center">
              Start a New Claim
            </Link>
          </div>
        </div>
      )}

      {!isLoading && !error && results && (
        <>
          <ResultsDashboard results={results} />
          <div className="mt-10 text-center">
            <Link
              href="/claim"
              onClick={() => sessionStorage.removeItem("claimData")}
              className="btn-secondary text-sm"
            >
              ← Start a New Claim
            </Link>
          </div>
        </>
      )}
    </div>
  );
}
