"use client";

import { useState } from "react";
import type { ActionStep } from "@/types/claim";

export function ActionPlanCard({ steps }: { steps: ActionStep[] }) {
  const [openStep, setOpenStep] = useState<number | null>(1);

  return (
    <div className="card col-span-1 md:col-span-2">
      <div className="flex items-center gap-3 mb-5">
        <span className="text-2xl">🗺️</span>
        <h3 className="text-lg font-bold text-navy">Your Action Plan</h3>
      </div>

      <div className="space-y-3">
        {steps.map((step) => (
          <div
            key={step.stepNumber}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() =>
                setOpenStep(openStep === step.stepNumber ? null : step.stepNumber)
              }
              className="w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-sm font-bold">
                {step.stepNumber}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{step.title}</p>
                <p className="text-xs text-gold font-medium">{step.deadline}</p>
              </div>
              <svg
                className={`w-5 h-5 text-gray-400 transition-transform ${
                  openStep === step.stepNumber ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {openStep === step.stepNumber && (
              <div className="px-4 pb-4 border-t border-gray-100">
                <p className="text-gray-800 text-sm mt-3 leading-relaxed">
                  {step.action}
                </p>
                <div className="mt-2 flex items-start gap-2">
                  <span className="text-amber-500 text-xs font-semibold">
                    WHY:
                  </span>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {step.whyItMatters}
                  </p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
