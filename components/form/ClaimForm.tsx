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
              <button type="button" onClick={goBack} className="btn-secondary">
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
              <button type="submit" className="btn-primary">
                Analyze My Case →
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
