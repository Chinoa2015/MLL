"use client";

import { UseFormReturn, useWatch } from "react-hook-form";
import type { ClaimFormData } from "@/types/claim";

interface Props {
  form: UseFormReturn<ClaimFormData>;
}

export function IncidentStep({ form }: Props) {
  const {
    register,
    formState: { errors },
    control,
  } = form;

  const incidentType = useWatch({ control, name: "incidentType" });

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-navy">What Happened?</h2>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Type of Incident
        </label>
        <div className="space-y-3">
          {[
            {
              value: "flight_cancelled_by_airline",
              label: "✈️ Israir cancelled my flight",
            },
            {
              value: "flight_cancelled_by_passenger",
              label: "❌ I cancelled my flight voluntarily",
            },
            {
              value: "flight_delayed",
              label: "⏰ My flight was significantly delayed",
            },
            {
              value: "denied_boarding",
              label: "🚫 I was denied boarding (overbooking)",
            },
          ].map((option) => (
            <label
              key={option.value}
              className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-gold transition-colors"
            >
              <input
                {...register("incidentType", {
                  required: "Please select what happened",
                })}
                type="radio"
                value={option.value}
                className="text-gold"
              />
              <span className="text-gray-800">{option.label}</span>
            </label>
          ))}
        </div>
        {errors.incidentType && (
          <p className="mt-1 text-sm text-red-600">
            {errors.incidentType.message}
          </p>
        )}
      </div>

      {incidentType === "flight_cancelled_by_airline" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            How much notice did Israir give you?
          </label>
          <div className="space-y-3">
            <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-gold transition-colors">
              <input
                {...register("noticeGiven")}
                type="radio"
                value="less_than_14_days"
                className="text-gold"
              />
              <span className="text-gray-800">
                Less than 14 days before departure
              </span>
            </label>
            <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:border-gold transition-colors">
              <input
                {...register("noticeGiven")}
                type="radio"
                value="14_or_more_days"
                className="text-gold"
              />
              <span className="text-gray-800">14 days or more before departure</span>
            </label>
          </div>
        </div>
      )}

      {incidentType === "flight_delayed" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Actual Delay (hours)
          </label>
          <input
            {...register("actualDelayHours", {
              valueAsNumber: true,
              min: { value: 1, message: "Enter at least 1 hour" },
            })}
            type="number"
            placeholder="e.g. 6"
            className="input-field"
          />
          <p className="mt-1 text-xs text-gray-500">
            How many hours late did the flight actually depart?
          </p>
        </div>
      )}

      {incidentType === "flight_cancelled_by_passenger" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reason for Cancellation (optional)
          </label>
          <textarea
            {...register("cancellationReason")}
            placeholder="e.g. medical emergency, family bereavement..."
            rows={3}
            className="input-field resize-none"
          />
          <p className="mt-1 text-xs text-gray-500">
            Special circumstances may strengthen your case
          </p>
        </div>
      )}

      <label className="flex items-center gap-3 cursor-pointer">
        <input
          {...register("hasInsurance")}
          type="checkbox"
          className="w-4 h-4 text-gold rounded"
        />
        <span className="text-gray-700 text-sm">
          I purchased the Israir Cancellation Shield ($35/passenger)
        </span>
      </label>
    </div>
  );
}
