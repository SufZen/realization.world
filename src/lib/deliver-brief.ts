import { appendLead, deliverAny, leadsSheetConfigured, type LeadSource } from "@/lib/leads-sheet";
import { mailConfigured, sendBrief, type Brief } from "@/lib/mail";

/** Contact messages and briefs go to our inbox and to the "site leads" Sheet. */
export const briefDeliveryConfigured = () => mailConfigured() || leadsSheetConfigured();

/** True when the brief reached at least one of them. */
export function deliverBrief(brief: Brief, source: LeadSource) {
  const deliveries: Array<[string, () => Promise<void>]> = [];
  if (mailConfigured()) deliveries.push(["email", () => sendBrief(brief)]);
  if (leadsSheetConfigured()) deliveries.push(["sheet", () => appendLead(brief, source)]);
  return deliverAny(`Brief (${source.form})`, deliveries);
}
