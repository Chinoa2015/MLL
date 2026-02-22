"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import type { ClaimFormData } from "@/types/claim";
import { FlightInfoStep } from "./steps/FlightInfoStep";
import { IncidentStep } from "./steps/IncidentStep";
import { PassengerStep } from "./steps/PassengerStep";

const STEPS = [
  { id: 1, label: "Flight Info" },
  { id: 2, label: "Incident" },
  { id: 3, label: "Your Details" },
];

export function ClaimForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<ClaimFormData>({
    defaultValues: {
      numberOfPassengers: 1,
      hasInsurance: false,
      language: "English",
    },
  });

  const { handleSubmit, trigger } = form;

  const fieldsPerStep: Record<number, (keyof ClaimFormData)[]> = {
    1: [
      "flightNumber",
      "departureDate",
      "departureAirport",
      "arrivalAirport",
      "bookingDate",
      "ticketPriceILS",
    ],
    2: ["incidentType"],
    3: ["passengerFullName", "passengerEmail", "numberOfPassengers", "language"],
  };

  async function goNext() {
    const valid = await trigger(fieldsPerStep[currentStep]);
    if (valid) setCurrentStep((s) => Math.min(s + 1, STEPS.length));
  }

  function goBack() {
    setCurrentStep((s) => Math.max(s - 1, 1));
  }

  function onSubmit(data: ClaimFormData) {
    setSubmitting(true);
    // Normalize airport codes to uppercase
    data.departureAirport = data.departureAirport.toUpperCase().trim();
    data.arrivalAirport = data.arrivalAirport.toUpperCase().trim();
    sessionStorage.setItem("claimData", JSON.stringify(data));
    router.push("/claim/results");
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Step progress */}
      <div className="flex items-center justify-between mb-8">
        {STEPS.map((step, index) => (
          <div key={step.id} className="flex items-center">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-colors ${
                currentStep >= step.id
                  ? "bg-gold text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {currentStep > step.id ? "✓" : step.id}
            </div>
            <span
              className={`ml-2 text-sm hidden sm:block ${
                currentStep >= step.id
                  ? "text-navy font-medium"
                  : "text-gray-400"
              }`}
            >
              {step.label}
            </span>
            {index < STEPS.length - 1 && (
              <div
                className={`h-px w-12 sm:w-24 mx-3 transition-colors ${
                  currentStep > step.id ? "bg-gold" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Form card */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <form onSubmit={handleSubmit(onSubmit)}>
          {currentStep === 1 && <FlightInfoStep form={form} />}
          {currentStep === 2 && <IncidentStep form={form} />}
          {currentStep === 3 && <PassengerStep form={form} />}

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={goBack}
                disabled={submitting}
                className="btn-secondary"
              >
                ← Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < STEPS.length ? (
              <button type="button" onClick={goNext} className="btn-primary">
                Next →
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <svg
                      className="animate-spin w-4 h-4"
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
                    Sending…
                  </>
                ) : (
                  "Analyze My Case →"
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
