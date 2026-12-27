import { randomUUID } from "node:crypto";
import type { Brief } from "@/lib/mail";

/**
 * The "site leads" Google Sheet, shared with realization.co.il, .pt and .es. The Apps Script
 * behind it (tools/leads-sheet.gs in the realization-sites repo) names the columns used here.
 * Deal checks and webinar registrations keep their own Sheets.
 */

type Env = Record<string, string | undefined>;

export type LeadSource = { form: "contact" | "opportunity" | "mcp-brief"; page: string };

/** Which wording of the privacy notice the visitor agreed to. Bump when it changes. */
export const NOTICE_VERSION = "world-2026-12-25";

/**
 * The inbox keeps a message as a site lead when its subject starts with the site in brackets
 * and the word "lead". The rest is the older shape shared with the Live Lab.
 */
export function leadSubject(brief: Pick<Brief, "path" | "name">) {
  return `[world] lead: Realization opportunity brief — ${brief.path} — ${brief.name}`;
}

export function leadsSheetConfigured(env: Env = process.env) {
  return Boolean(env.LEADS_SHEET_WEBHOOK_URL && env.LEADS_SHEET_SECRET);
}

/** A cell that starts with = + - @ (or a tab or carriage return) would run as a formula. */
const asText = (value: string) => (/^[=+\-@\t\r]/.test(value) ? `'${value}` : value);

/** One row, by column name. The forms reach this point only with the privacy box ticked. */
export function leadRow(brief: Brief, source: LeadSource, now = new Date(), id: string = randomUUID()) {
  const message = [
    brief.brief,
    brief.geography && `Geography: ${brief.geography}`,
    brief.context && `Rights, evidence or constraints: ${brief.context}`,
  ].filter(Boolean).join("\n\n");
  const text = {
    ref: brief.ref,
    name: brief.name,
    email: brief.email,
    phone: "",
    company: brief.organization,
    interest: brief.path,
    message,
  };
  return {
    receivedAt: now.toISOString(),
    site: "world",
    form: `world-${source.form}`,
    ...Object.fromEntries(Object.entries(text).map(([key, value]) => [key, asText(value)])),
    page: source.page,
    privacyConsent: true,
    marketingConsent: false,
    confirmed: false,
    noticeVersion: NOTICE_VERSION,
    submissionId: id,
    referrerShareConsent: false,
  };
}

/** Appends the lead. The script answers 200 even when it refuses a row, so only {"ok": true} counts. */
export async function appendLead(brief: Brief, source: LeadSource, env: Env = process.env, doFetch: typeof fetch = fetch) {
  const url = env.LEADS_SHEET_WEBHOOK_URL;
  const secret = env.LEADS_SHEET_SECRET;
  if (!url || !secret) throw new Error("Leads sheet is not configured");
  const response = await doFetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...leadRow(brief, source), secret }),
    signal: AbortSignal.timeout(8000),
  });
  const reply = (await response.json().catch(() => null)) as { ok?: unknown } | null;
  if (!response.ok || reply?.ok !== true) throw new Error(`Leads sheet rejected the row (${response.status})`);
}

/**
 * Runs every delivery side by side and says whether at least one arrived: either the email
 * or the row is enough for us to answer, so the visitor sees an error only when all fail.
 */
export async function deliverAny(what: string, deliveries: Array<[string, () => Promise<void>]>) {
  const results = await Promise.allSettled(deliveries.map(([, deliver]) => deliver()));
  results.forEach((result, index) => {
    if (result.status === "rejected") console.error(`${what} failed to reach the ${deliveries[index][0]}`, result.reason instanceof Error ? result.reason.message : "unknown error");
  });
  return results.some((result) => result.status === "fulfilled");
}
