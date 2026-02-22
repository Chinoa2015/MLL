"use client";

import type { RightsResult } from "@/types/claim";

export function CompensationCard({
  rightsResult,
}: {
  rightsResult: RightsResult;
}) {
  const total = rightsResult.forAllPassengers.totalRecoverableNIS;

  return (
    <div className="card">
      <div className="flex items-start gap-4 mb-4">
        <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-2xl">
          💰
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy">Estimated Compensation</h3>
          <p className="text-3xl font-bold text-gold mt-1">
            ₪{total.toLocaleString("en-IL")} NIS
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {/* Per passenger breakdown */}
        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            Per Passenger
          </span>
          <div className="mt-2 space-y-1">
            {rightsResult.perPassenger.refundAmount > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Ticket Refund</span>
                <span className="font-medium">
                  ₪{rightsResult.perPassenger.refundAmount.toLocaleString()}
                </span>
              </div>
            )}
            {rightsResult.perPassenger.compensationAmountNIS > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Statutory Compensation (NIS)</span>
                <span className="font-medium">
                  ₪
                  {rightsResult.perPassenger.compensationAmountNIS.toLocaleString()}
                </span>
              </div>
            )}
            {rightsResult.perPassenger.compensationAmountEUR > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Statutory Compensation (EUR)</span>
                <span className="font-medium">
                  €{rightsResult.perPassenger.compensationAmountEUR.toLocaleString()}
                </span>
              </div>
            )}
            {rightsResult.perPassenger.cancellationFeeNIS > 0 && (
              <div className="flex justify-between text-sm text-red-600">
                <span>Cancellation Fee (deducted)</span>
                <span>
                  -₪{rightsResult.perPassenger.cancellationFeeNIS.toLocaleString()}
                </span>
              </div>
            )}
            <div className="flex justify-between text-sm font-semibold border-t pt-1">
              <span>Total per passenger</span>
              <span>
                ₪
                {rightsResult.perPassenger.totalRecoverableNIS.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div>
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
            How We Calculated This
          </span>
          <p className="text-gray-700 mt-1 text-sm leading-relaxed">
            {rightsResult.calculationExplanation}
          </p>
        </div>

        {/* Caveats */}
        {rightsResult.caveats.length > 0 && (
          <div className="bg-amber-50 rounded-lg p-3">
            <span className="text-xs font-semibold text-amber-800 uppercase tracking-wide">
              ⚠️ Important Notes
            </span>
            <ul className="mt-1 space-y-1">
              {rightsResult.caveats.map((caveat, i) => (
                <li key={i} className="text-amber-900 text-xs">
                  • {caveat}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
