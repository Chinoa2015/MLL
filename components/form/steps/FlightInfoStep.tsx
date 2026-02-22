"use client";

import { UseFormReturn } from "react-hook-form";
import type { ClaimFormData } from "@/types/claim";

interface Props {
  form: UseFormReturn<ClaimFormData>;
}

export function FlightInfoStep({ form }: Props) {
  const {
    register,
    formState: { errors },
  } = form;

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-navy">Flight Information</h2>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Flight Number
          </label>
          <input
            {...register("flightNumber", {
              required: "Flight number is required",
            })}
            placeholder="e.g. 6H 213"
            className="input-field"
          />
          {errors.flightNumber && (
            <p className="mt-1 text-sm text-red-600">
              {errors.flightNumber.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date of Flight
          </label>
          <input
            {...register("departureDate", { required: "Date is required" })}
            type="date"
            className="input-field"
          />
          {errors.departureDate && (
            <p className="mt-1 text-sm text-red-600">
              {errors.departureDate.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Departure Airport (IATA)
          </label>
          <input
            {...register("departureAirport", {
              required: "Departure airport is required",
              minLength: { value: 3, message: "Enter 3-letter code" },
              maxLength: { value: 3, message: "Enter 3-letter code" },
            })}
            placeholder="e.g. TLV"
            className="input-field uppercase"
            maxLength={3}
          />
          <p className="mt-1 text-xs text-gray-500">
            3-letter airport code (TLV = Tel Aviv, CDG = Paris, etc.)
          </p>
          {errors.departureAirport && (
            <p className="mt-1 text-sm text-red-600">
              {errors.departureAirport.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Arrival Airport (IATA)
          </label>
          <input
            {...register("arrivalAirport", {
              required: "Arrival airport is required",
              minLength: { value: 3, message: "Enter 3-letter code" },
              maxLength: { value: 3, message: "Enter 3-letter code" },
            })}
            placeholder="e.g. CDG"
            className="input-field uppercase"
            maxLength={3}
          />
          {errors.arrivalAirport && (
            <p className="mt-1 text-sm text-red-600">
              {errors.arrivalAirport.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Booking Date
          </label>
          <input
            {...register("bookingDate", { required: "Booking date is required" })}
            type="date"
            className="input-field"
          />
          {errors.bookingDate && (
            <p className="mt-1 text-sm text-red-600">
              {errors.bookingDate.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Ticket Price (ILS)
          </label>
          <input
            {...register("ticketPriceILS", {
              required: "Ticket price is required",
              valueAsNumber: true,
              min: { value: 1, message: "Enter a valid amount" },
            })}
            type="number"
            placeholder="e.g. 850"
            className="input-field"
          />
          <p className="mt-1 text-xs text-gray-500">
            Price per ticket in Israeli Shekels (NIS)
          </p>
          {errors.ticketPriceILS && (
            <p className="mt-1 text-sm text-red-600">
              {errors.ticketPriceILS.message}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
