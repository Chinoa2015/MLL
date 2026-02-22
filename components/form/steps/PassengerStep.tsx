"use client";

import { UseFormReturn } from "react-hook-form";
import type { ClaimFormData } from "@/types/claim";

interface Props {
  form: UseFormReturn<ClaimFormData>;
}

export function PassengerStep({ form }: Props) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-navy">Your Details</h2>
      <p className="text-sm text-gray-500">
        This information will be used in your demand letter and email.
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            {...register("passengerFullName", {
              required: "Full name is required",
            })}
            placeholder="As it appears on your passport"
            className="input-field"
          />
          {errors.passengerFullName && (
            <p className="mt-1 text-sm text-red-600">
              {errors.passengerFullName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email Address
          </label>
          <input
            {...register("passengerEmail", {
              required: "Email is required",
              pattern: {
                value: /\S+@\S+\.\S+/,
                message: "Enter a valid email",
              },
            })}
            type="email"
            placeholder="your@email.com"
            className="input-field"
          />
          {errors.passengerEmail && (
            <p className="mt-1 text-sm text-red-600">
              {errors.passengerEmail.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Passport Number{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <input
            {...register("passportNumber")}
            placeholder="e.g. 12345678"
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Number of Passengers
          </label>
          <input
            {...register("numberOfPassengers", {
              required: "Required",
              valueAsNumber: true,
              min: { value: 1, message: "At least 1 passenger" },
              max: { value: 20, message: "Maximum 20 passengers" },
            })}
            type="number"
            min={1}
            defaultValue={1}
            className="input-field"
          />
          <p className="mt-1 text-xs text-gray-500">
            Including yourself — compensation is multiplied per passenger
          </p>
          {errors.numberOfPassengers && (
            <p className="mt-1 text-sm text-red-600">
              {errors.numberOfPassengers.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Language for Letter & Email
          </label>
          <div className="flex gap-3">
            {(["English", "Hebrew"] as const).map((lang) => (
              <label
                key={lang}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg cursor-pointer hover:border-gold transition-colors"
              >
                <input
                  {...register("language", { required: "Select a language" })}
                  type="radio"
                  value={lang}
                  className="text-gold"
                />
                <span>{lang === "English" ? "🇬🇧 English" : "🇮🇱 Hebrew"}</span>
              </label>
            ))}
          </div>
          {errors.language && (
            <p className="mt-1 text-sm text-red-600">
              {errors.language.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
