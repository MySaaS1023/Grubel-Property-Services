import test from "node:test";
import assert from "node:assert/strict";
import { validateCleaningRequest, cleaningStatusAllowed } from "../lib/cleaning.ts";
const now = new Date("2026-12-22T19:00:00Z");
const valid = { fullName: "Example Host", email: "host@example.com", phone: "555 555 0100", address: "123 Example Street, Phoenix AZ 85001", propertyType: "House", bedrooms: "2", bathrooms: "1.5", date: "2026-12-24", checkout: "10:00", checkin: "15:00", addOns: ["Laundry"], notes: "" };
test("valid request", () => assert.equal(validateCleaningRequest(valid, now).success, true));
test("reject missing property and host email", () => {
  assert.equal(validateCleaningRequest({...valid, address: ""}, now).success, false);
  assert.equal(validateCleaningRequest({...valid, email: "bad"}, now).success, false);
});
test("reject past or impossible dates", () => {
  assert.equal(validateCleaningRequest({...valid, date: "2026-12-21"}, now).success, false);
  assert.equal(validateCleaningRequest({...valid, date: "2027-02-30"}, now).success, false);
});
test("reject invalid time window or add-on", () => {
  assert.equal(validateCleaningRequest({...valid, checkin: "09:00"}, now).success, false);
  assert.equal(validateCleaningRequest({...valid, addOns: ["Unknown"]}, now).success, false);
});
test("accept studio with unspecified guest times", () => assert.equal(validateCleaningRequest({...valid, bedrooms: "0", checkout: "", checkin: ""}, now).success, true));
test("allow sequential transitions, reject legacy or terminal changes", () => {
  assert.equal(cleaningStatusAllowed("New Request","Scheduled"), true);
  assert.equal(cleaningStatusAllowed("Scheduled","In Progress"), true);
  assert.equal(cleaningStatusAllowed("In Progress","Completed"), true);
  assert.equal(cleaningStatusAllowed("New Request","Completed"), false);
  assert.equal(cleaningStatusAllowed("Cancelled","Scheduled"), false);
  assert.equal(cleaningStatusAllowed("Vendor Pricing","Scheduled"), false);
});
