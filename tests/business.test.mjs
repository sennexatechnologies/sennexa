import test from "node:test";
import assert from "node:assert/strict";
import { business, commission, emailLink, whatsappLink } from "../src/business.ts";
import {
  calculate,
  carryUrl,
  defaults,
  normalize,
  readAssumptions,
  scenarioText,
} from "../src/revenue.ts";

test("calculator reproduces the default and custom projections", () => {
  assert.deepEqual(calculate(defaults), {
    currentEnquiries: 20,
    projected: 40,
    additional: 20,
    monthly: 200000,
    annual: 2400000,
  });
  assert.deepEqual(calculate({ visitors: 2000, current: 1.5, improved: 3.5, value: 5000 }), {
    currentEnquiries: 30,
    projected: 70,
    additional: 40,
    monthly: 200000,
    annual: 2400000,
  });
});

test("calculator rejects negative and non-finite figures, and never models regression", () => {
  assert.deepEqual(normalize({ visitors: -7, current: 120, improved: 40, value: Infinity }), {
    visitors: 0,
    current: 100,
    improved: 100,
    value: 0,
  });
  assert.equal(calculate({ ...defaults, improved: 0 }).annual, 0);
});

test("contact hand-off carries all assumptions and outputs without personal data", () => {
  const assumptions = { ...defaults, visitors: 250, current: 1.5 };
  const url = new URL(carryUrl(assumptions), business.origin);
  const restored = readAssumptions(url.searchParams);
  assert.deepEqual(restored, assumptions);
  assert.match(scenarioText(restored), /KSh 750,000 annually/);
  assert.equal(readAssumptions(new URLSearchParams("visitors=oops")), null);
});

test("contact actions encode the brief without claiming delivery", () => {
  const message = "A & B / Nairobi\n#2?";
  const mail = new URL(emailLink("New enquiry", message));
  assert.equal(mail.pathname, business.email);
  assert.equal(mail.searchParams.get("subject"), "New enquiry");
  assert.equal(mail.searchParams.get("body"), message);
  const whatsapp = new URL(whatsappLink(message));
  assert.equal(whatsapp.hostname, "wa.me");
  assert.equal(whatsapp.pathname, `/${business.whatsapp.slice(1)}`);
  assert.equal(whatsapp.searchParams.get("text"), message);
  assert.equal(whatsappLink(message, ""), null);
  assert.equal(whatsappLink(message, "not a number"), null);
});

test("the referral rate is fixed at 10%", () => {
  assert.equal(business.referralRate, 0.1);
  assert.equal(commission, "10%");
});
