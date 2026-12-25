// Run with node --experimental-strip-types --test tests/appointments.test.mjs
import assert from "node:assert/strict";
import test from "node:test";
import { createLeadDispatcher } from "../src/lib/leads/dispatcher.ts";
import { handleAppointmentRequest } from "../src/pages/api/appointments.ts";

const destinations = {
  TELEGRAM_BOT_TOKEN: "test",
  TELEGRAM_CHAT_ID: "test",
  LEAD_API_URL: "https://crm.invalid/leads",
  LEAD_API_TOKEN: "test",
};

function request(overrides = {}) {
  return new Request("https://clinic.invalid/api/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Тест",
      phone: "099 123 45 67",
      elapsedMs: 1500,
      pagePath: "/services/",
      website: "",
      ...overrides,
    }),
  });
}

test("a Telegram timeout does not prevent CRM delivery", async () => {
  const calls = [];
  const dispatch = createLeadDispatcher(destinations, (url, options) => {
    calls.push({ url, body: JSON.parse(options.body) });
    if (url !== destinations.LEAD_API_URL) throw new DOMException("Timeout", "TimeoutError");
    return Promise.resolve(new Response(null, { status: 201 }));
  });
  const response = await handleAppointmentRequest(request(), dispatch);
  assert.equal(response.status, 200);
  assert.equal(calls.length, 2);
  const crm = calls.find((call) => call.url === destinations.LEAD_API_URL);
  assert.equal(crm.body.phone, "+380991234567");
  assert.equal(crm.body.pagePath, "/services/");
});

test("a CRM failure does not show an error after Telegram delivery", async () => {
  const dispatch = createLeadDispatcher(destinations, async (url) => {
    if (url === destinations.LEAD_API_URL) throw new Error("Offline");
    return new Response(null, { status: 200 });
  });
  const response = await handleAppointmentRequest(request(), dispatch);
  assert.deepEqual(await response.json(), { ok: true });
});

test("do not report success when no channel accepts the request", async () => {
  for (const config of [destinations, {}]) {
    const dispatch = createLeadDispatcher(config, async () => new Response(null, { status: 503 }));
    const response = await handleAppointmentRequest(request(), dispatch);
    assert.equal(response.status, 502);
    assert.deepEqual(await response.json(), { ok: false, error: "UPSTREAM_ERROR" });
  }
});

test("invalid contact details or a filled honeypot never reach either channel", async () => {
  let attempts = 0;
  const dispatch = createLeadDispatcher(destinations, async () => {
    attempts++;
    return new Response(null, { status: 200 });
  });
  for (const invalid of [{ name: "" }, { phone: "0123" }, { website: "spam" }]) {
    const response = await handleAppointmentRequest(request(invalid), dispatch);
    assert.equal(response.status, 400);
  }
  assert.equal(attempts, 0);
});
