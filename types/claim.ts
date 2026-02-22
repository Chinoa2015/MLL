export interface ClaimFormData {
  // Step 1: Flight Info
  flightNumber: string;
  departureDate: string;
  departureAirport: string;
  arrivalAirport: string;
  bookingDate: string;
  ticketPriceILS: number;

  // Step 2: Incident
  incidentType:
    | "flight_cancelled_by_airline"
    | "flight_cancelled_by_passenger"
    | "flight_delayed"
    | "denied_boarding";
  noticeGiven?: "less_than_14_days" | "14_or_more_days";
  actualDelayHours?: number;
  hasInsurance: boolean;
  cancellationReason?: string;

  // Step 3: Passenger
  passengerFullName: string;
  passengerEmail: string;
  passportNumber?: string;
  numberOfPassengers: number;
  language: "Hebrew" | "English";
}

export interface CaseAnalysis {
  scenario: string;
  applicableLaws: string[];
  routeDistanceKm: number;
  withinEU: boolean;
  eligibleForRefund: boolean;
  eligibleForCompensation: boolean;
  coolingOffApplies: boolean;
  summary: string;
}

export interface CompensationBreakdown {
  refundAmount: number;
  compensationAmountNIS: number;
  compensationAmountEUR: number;
  cancellationFeeNIS: number;
  totalRecoverableNIS: number;
}

export interface RightsResult {
  refundAmount: number;
  compensationAmountNIS: number;
  compensationAmountEUR: number;
  cancellationFeeNIS: number;
  totalRecoverableNIS: number;
  perPassenger: CompensationBreakdown;
  forAllPassengers: CompensationBreakdown;
  calculationExplanation: string;
  caveats: string[];
}

export interface ActionStep {
  stepNumber: number;
  title: string;
  action: string;
  deadline: string;
  whyItMatters: string;
}

export interface AllResults {
  caseAnalysis: CaseAnalysis;
  rightsResult: RightsResult;
  letterResult: string;
  emailResult: string;
  strategyResult: ActionStep[];
}

export type AgentName =
  | "caseAnalyzer"
  | "rightsCalculator"
  | "letterDrafter"
  | "emailDrafter"
  | "strategyAgent";

export type AgentStatus = "idle" | "running" | "done";

export interface StreamEvent {
  event: "agent_start" | "agent_done" | "complete" | "error";
  agent?: AgentName;
  label?: string;
  result?: unknown;
  allResults?: AllResults;
  error?: string;
}
