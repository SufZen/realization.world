// Run with `npm test`.
import assert from "node:assert/strict";
import { mock, test } from "node:test";
import { acknowledge, businessLine, firstName } from "../src/lib/ack.ts";

const env = { ACK_WEBHOOK_URL: "https://engine/x", ACK_WEBHOOK_SECRET: "s3" };
const lead = { name: "Dana Levi", email: "dana@example.com", ref: "arena-barreiro", brief: "secret details" };

test("first name: the first word, only when it plainly is a name", () => {
  assert.equal(firstName("  João  Silva"), "João");
  assert.equal(firstName("דנה כהן"), "דנה");
  for (const bad of ["", "A Smith", "Dr. Levi", "Dr Levi", "Professor Silva", "Engº Rui", "Drª Ana", "Engenheira Ana", "Señora Paz", "www.spam.com now", "WIN$ big", "a".repeat(21), "Buy\u200bnow"]) assert.equal(firstName(bad), "", bad);
});

test("line follows the case page the visitor came from", () => {
  assert.equal(businessLine("opportunity", "arena-barreiro"), "arena"); assert.equal(businessLine("opportunity", "Arena-Barreiro"), "arena");
  assert.equal(businessLine("opportunity", "realizeos"), "realizeos");
  assert.equal(businessLine("opportunity", "ai-adoption-architecture-firm"), "realizeos");
  assert.equal(businessLine("opportunity", ""), "realization");
  assert.equal(businessLine("contact", "arena-barreiro"), "realization");
  assert.equal(businessLine("deal-check", "realizeos"), "realization");
});

test("the engine gets five fields and the secret, never the message", async () => {
  let init;
  assert.equal(await acknowledge(lead, "opportunity", env, async (_url, value) => ((init = value), new Response("{}"))), true);
  assert.deepEqual(JSON.parse(init.body), { email: "dana@example.com", lang: "en", source: "world-opportunity", first_name: "Dana", line: "arena" });
  assert.equal(init.headers["X-Engine-Secret"], "s3");
});

test("off without both variables, and a dead engine is only logged", async () => {
  assert.equal(await acknowledge(lead, "contact", { ACK_WEBHOOK_URL: "https://engine/x" }, async () => assert.fail("must not call")), false);
  const log = mock.method(console, "error", () => {});
  assert.equal(await acknowledge(lead, "contact", env, async () => new Response("", { status: 500 })), false);
  assert.ok(!JSON.stringify(log.mock.calls[0].arguments).includes("dana"));
  log.mock.restore();
});
