// Run with Node 24 (or Node 22.18+) after installing the existing dependencies.
import test from "node:test";
import assert from "node:assert/strict";
import { handleAppointmentRequest } from "../src/pages/api/appointments.ts";
import { createLeadDispatcher } from "../src/lib/leads/dispatcher.ts";

const origin = "https://example.test";
const patient = {
  name: "  Тест  Форми ",
  phone: "050 123 45 67",
  website: "",
  elapsedMs: 900,
};
const product = "care-ao-sept-plus-6";
const fitting = {
  ...patient,
  service: "optics",
  time: "morning",
  products: [product],
};
function request(fields, dispatch, from = origin) {
  return handleAppointmentRequest(
    new Request(origin + "/api/appointments", {
      method: "POST",
      headers: { origin: from, "content-type": "application/json" },
      body: JSON.stringify(fields),
    }),
    dispatch,
    async () => [{ id: product }],
  );
}

test("appointment, local number and service defaults", async () => {
  let lead;
  const response = await request(patient, async (payload) => {
    lead = payload;
  });
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { ok: true });
  assert.equal(lead.phone, "+380501234567");
  assert.equal(lead.name, "Тест Форми");
  assert.equal(lead.service, "initial");
  assert.equal(lead.time, "any");
  assert.ok(!("website" in lead));
});
test("international requests retain direction and preferred time", async () => {
  for (const phone of ["+421901234567", "0036201234567"]) {
    let lead;
    const response = await request(
      { ...patient, phone, service: "pediatric", time: "afternoon" },
      async (p) => {
        lead = p;
      },
    );
    assert.equal(response.status, 200);
    assert.equal(lead.phone, phone.replace(/^00/, "+"));
    assert.equal(lead.service, "pediatric");
    assert.equal(lead.time, "afternoon");
  }
});
test("invalid leads never dispatch", async () => {
  let calls = 0;
  for (const input of [
    { name: "1" },
    { phone: "0501111111" },
    { phone: "+380111" },
    { time: "later" },
    { website: "trap" },
    { elapsedMs: 100 },
    { service: "unknown" },
    { products: [product] },
    { service: "optics" },
    { service: "optics", products: ["no-such-product"] },
    { service: "optics", products: [product, product] },
    { service: "optics", products: [] },
  ]) {
    const response = await request({ ...patient, ...input }, async () => {
      calls++;
    });
    assert.equal(response.status, 400);
  }
  assert.equal(
    (
      await request(
        patient,
        async () => {
          calls++;
        },
        "https://other.test",
      )
    ).status,
    403,
  );
  assert.equal(
    (
      await request({ ...patient, large: "a".repeat(5000) }, async () => {
        calls++;
      })
    ).status,
    413,
  );
  assert.equal(calls, 0);
});
test("optics reaches the selected channel with product codes and time", async () => {
  let text;
  const dispatch = createLeadDispatcher(
    { TELEGRAM_CHAT_ID: "test", TELEGRAM_BOT_TOKEN: "test" },
    async (_url, init) => {
      text = JSON.parse(init.body).text;
      return Response.json({ ok: true });
    },
  );
  assert.equal((await request(fitting, dispatch)).status, 200);
  assert.ok(
    text.includes(product) &&
      text.includes("Ранок") &&
      text.includes("підбір оптики"),
  );
});
test("unconfirmed delivery never gets a positive response", async () => {
  for (const fail of [
    async () => {
      throw Error("Timeout");
    },
    async () => Response.json({ ok: false }),
    async () => new Response(null, { status: 500 }),
  ]) {
    const dispatch = createLeadDispatcher(
      { TELEGRAM_CHAT_ID: "test", TELEGRAM_BOT_TOKEN: "test" },
      fail,
    );
    const response = await request(fitting, dispatch);
    assert.equal(response.status, 502);
    assert.equal((await response.json()).ok, false);
  }
  assert.equal((await request(patient, createLeadDispatcher({}))).status, 502);
});
test("CRM receives a fitting after primary channel timeout", async () => {
  let payload;
  const dispatch = createLeadDispatcher(
    {
      TELEGRAM_CHAT_ID: "test",
      TELEGRAM_BOT_TOKEN: "test",
      LEAD_API_TOKEN: "test",
      LEAD_API_URL: origin,
    },
    async (url, init) => {
      if (url !== origin) throw Error("Timeout");
      payload = JSON.parse(init.body);
      return Response.json({ ok: true });
    },
  );
  assert.equal((await request(fitting, dispatch)).status, 200);
  assert.equal(payload.service, "optics");
  assert.deepEqual(payload.products, [product]);
});

test("explicit JSON rejection from the CRM is not a successful request", async () => {
  const crm = { LEAD_API_TOKEN: "test", LEAD_API_URL: origin };
  for (const result of [{ ok: false }, { success: false }]) {
    const dispatch = createLeadDispatcher(crm, async () =>
      Response.json(result),
    );
    assert.equal((await request(patient, dispatch)).status, 502);
  }
  const accepted = createLeadDispatcher(
    crm,
    async () => new Response(null, { status: 204 }),
  );
  assert.equal((await request(patient, accepted)).status, 200);
});
