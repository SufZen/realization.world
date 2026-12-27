// Run with `npm test` (Node 22.18+ strips the TypeScript types itself).
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { appendLead, deliverAny, leadRow, leadSubject, leadsSheetConfigured } from "../src/lib/leads-sheet.ts";

const brief = { path: "capital", name: "Test Person", email: "test@example.com", organization: "Example Lda", geography: "Setúbal", brief: "Looking at the project.", context: "None yet", ref: "arena" };
const source = { form: "opportunity", page: "/bring-an-opportunity" };
const env = { LEADS_SHEET_WEBHOOK_URL: "https://sheet.example/exec", LEADS_SHEET_SECRET: "s3cret" };
const answer = (body, status = 200) => async () => new Response(body, { status });

// COLUMNS in realization-sites/tools/leads-sheet.gs.
const columns = ["receivedAt", "site", "form", "ref", "name", "email", "phone", "company", "interest", "message", "page", "privacyConsent", "marketingConsent", "confirmed", "noticeVersion", "submissionId", "referrerShareConsent"];

test("the subject matches the inbox rule that keeps site leads", () => {
  // SITE_FORM_RE in the email agent's review_rules.py.
  const rule = /^\s*(\[(il|es|pt|world)\]\s+\S*(contact|lead|deal)|webinar registration|deal[- ]check)/i;
  for (const path of ["general", "capital", "opportunity", "deal-check"]) assert.match(leadSubject({ path, name: "Test" }), rule);
});

test("a row fills exactly the Sheet's columns", () => {
  const row = leadRow(brief, source, new Date("2026-12-25T10:00:00Z"), "id-1");
  assert.deepEqual(Object.keys(row), columns);
  assert.equal(row.receivedAt, "2026-12-25T10:00:00.000Z");
  assert.equal(row.form, "world-opportunity");
  assert.equal(row.interest, "capital");
  assert.equal(row.message, "Looking at the project.\n\nGeography: Setúbal\n\nRights, evidence or constraints: None yet");
  assert.equal(row.marketingConsent, false);
});

test("text that looks like a formula is stored as text", () => {
  const row = leadRow({ ...brief, name: "=IMPORTXML(1)", organization: "+1", brief: "@x" }, source);
  assert.equal(row.name, "'=IMPORTXML(1)");
  assert.equal(row.company, "'+1");
  assert.ok(row.message.startsWith("'@x"));
});

test("both variables are needed", () => {
  assert.equal(leadsSheetConfigured(env), true);
  assert.equal(leadsSheetConfigured({ ...env, LEADS_SHEET_SECRET: "" }), false);
  assert.equal(leadsSheetConfigured({}), false);
});

test("the row is posted with the secret, and only ok:true counts", async () => {
  let sent;
  await appendLead(brief, source, env, async (url, init) => ((sent = { url, body: JSON.parse(init.body) }), new Response('{"ok":true}')));
  assert.equal(sent.url, env.LEADS_SHEET_WEBHOOK_URL);
  assert.equal(sent.body.secret, "s3cret");
  assert.equal(sent.body.email, "test@example.com");
  await assert.rejects(appendLead(brief, source, env, answer('{"ok":false}')));
  await assert.rejects(appendLead(brief, source, env, answer("<html>sign in</html>")));
  await assert.rejects(appendLead(brief, source, env, answer('{"ok":true}', 500)));
});

test("one delivery is enough; none is a failure", async () => {
  const log = mock.method(console, "error", () => {});
  const ok = async () => {};
  const fail = async () => { throw new Error("down"); };
  assert.equal(await deliverAny("Brief", [["email", ok], ["sheet", fail]]), true);
  assert.equal(await deliverAny("Brief", [["email", fail], ["sheet", ok]]), true);
  assert.equal(await deliverAny("Brief", [["email", fail], ["sheet", fail]]), false);
  assert.equal(await deliverAny("Brief", []), false);
  assert.equal(log.mock.callCount(), 4);
  log.mock.restore();
});
