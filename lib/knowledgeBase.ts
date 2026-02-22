export const ISRAIR_POLICY = `
ISRAIR AIRLINE REFUND POLICY:
- Voluntary cancellation: cancellation fee is the LOWER of 5% of ticket price or ILS 100 per ticket.
- 14-day cooling-off right: if booked at least 7 working days before departure, the passenger may cancel within 14 days of booking with only the above fee.
- Refunds for airline-cancelled flights: full refund of ticket price must be processed within 21 days of the written refund request.
- Alternative flight: if Israir cancels and offers an alternative flight, the passenger may refuse and get a full refund.
- Optional Cancellation Shield: $35 per passenger add-on allows cancellation up to 3 days before departure for a full refund.
- Refund timeline: Israir must process refunds within 21 days of receiving a formal written request.
`;

export const TIBI_LAW = `
ISRAELI AVIATION SERVICES LAW (TIBI LAW, 5772-2012):
Applies to ALL flights departing from OR arriving in Israel, regardless of the airline's country of registration.

FLIGHT CANCELLATIONS (when airline cancels with less than 14 days notice):
- Routes up to 2,000 km: NIS 1,490 compensation per passenger
- Routes 2,001–4,500 km: NIS 2,390 compensation per passenger
- Routes over 4,500 km: NIS 3,580 compensation per passenger
- In addition: full ticket refund or alternative flight at passenger's choice

FLIGHT CANCELLATIONS (when airline cancels with 14 or more days notice):
- No statutory compensation owed, but full refund or alternative flight is still required

FLIGHT DELAYS:
- 2+ hour delay: airline must provide meals, refreshments, and accommodation if overnight
- 5+ hour delay: passenger may choose a full refund instead of continuing the journey
- 8+ hour delay: treated as a cancellation; same compensation amounts apply as above

DENIED BOARDING (overbooking):
- Full compensation as per cancellation tiers above, plus immediate care (meals, hotel)
- Passenger must receive written statement from the airline confirming denied boarding

EXCEPTIONS (airline not liable):
- Extraordinary circumstances: severe weather, air traffic control strikes, security threats
- Airline must prove the extraordinary circumstance and that it took all reasonable measures
`;

export const EU_REGULATION = `
EU REGULATION EC 261/2004:
Applies when the flight DEPARTS from an airport in an EU member state (e.g. Paris, Rome, Frankfurt, Athens).
Does NOT apply to flights departing from Israel — use Tibi Law instead for those.

COMPENSATION AMOUNTS:
- Routes up to 1,500 km with 3+ hour arrival delay or cancellation: €250 per passenger
- Routes 1,500–3,500 km with 3+ hour arrival delay or cancellation: €400 per passenger
- Routes over 3,500 km with 4+ hour arrival delay or cancellation: €600 per passenger

CANCELLATION RULES:
- If cancellation notice given less than 14 days before departure: full compensation above applies
- If cancellation notice given 14+ days before: no compensation, but refund or re-routing

RIGHT TO CARE (for delays 2+ hours):
- Meals and refreshments proportionate to waiting time
- Hotel accommodation if delay is overnight
- Transport between airport and hotel
- Two free telephone calls, emails, or faxes

RIGHT TO REFUND (for delays 5+ hours):
- Passenger may choose full refund + return flight to origin if multi-leg journey was affected
`;

export const ISRAIR_CONTACT = `
ISRAIR CUSTOMER SERVICE CONTACT:
- Email: customer.service@israir.co.il
- Phone: +972 3 795 5777 (Israel) / 1-700-700186 (local Israel)
- Website: www.israir.co.il
- Complaint response deadline: 30 days from receiving written complaint

ESCALATION OPTIONS (if Israir does not respond within 30 days):
1. Civil Aviation Authority of Israel (CAAI): www.mot.gov.il - file a formal complaint
2. Israeli Consumer Protection Authority: www.gov.il/en/departments/consumer_protection
3. Small Claims Court (Israel): handles claims up to NIS 33,800; filing fee approximately NIS 200
4. EU National Enforcement Body: if flight departed from EU, contact the relevant country's enforcement body
`;

export const FULL_KNOWLEDGE_BASE = [
  ISRAIR_POLICY,
  TIBI_LAW,
  EU_REGULATION,
  ISRAIR_CONTACT,
].join("\n\n---\n\n");
