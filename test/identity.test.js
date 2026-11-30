import { test } from "node:test";
import assert from "node:assert/strict";
import {
  encryptIdNumber,
  isValidSaMobile,
  normalizeCellphone,
  saIdError,
  validateVisitor,
} from "../src/utilitis/identity.js";

const TODAY = { y: 2026, m: 11, d: 30 };
const base = { visitor_name: "Test Visitor", purpose: "Valid test" };

test("SA ID validation matches the main app", () => {
  assert.equal(saIdError("9001015009086", TODAY), null);
  assert.equal(saIdError("0503150123084", TODAY), null);
  assert.match(saIdError("9001015009087", TODAY), /check digit/);
  assert.match(saIdError("9013015009085", TODAY), /birth date/);
  assert.match(saIdError("123", TODAY), /13 digits/);
  assert.match(saIdError("9001015009286", TODAY), /citizenship/);
});

test("cellphone normalisation and validation", () => {
  assert.equal(normalizeCellphone("083 555-1234"), "0835551234");
  assert.ok(isValidSaMobile("0721234567"));
  assert.ok(isValidSaMobile("+27821234567"));
  assert.ok(!isValidSaMobile("0121234567"));
  assert.ok(!isValidSaMobile("12345"));
});

test("valid visitor for every category", () => {
  const cases = [
    { category: "UNISA Student", student_number: "12345678", id_number: "0503150123084", cellphone_number: "0721234567" },
    { category: "UNISA Student", student_number: "12345678", id_number: "0503150123084" },
    { category: "Educator", sace_number: "87654321", cellphone_number: "+27821234567" },
    { category: "Learner", id_number: "8811224567182" },
    { category: "Other", id_number: "7507045800080", cellphone_number: "083 555 1234" },
  ];
  for (const c of cases) {
    const { errors, data } = validateVisitor({ ...base, ...c }, TODAY);
    assert.equal(errors, undefined, `${c.category}: ${JSON.stringify(errors)}`);
    assert.equal(data.category, c.category);
  }
});

test("fields that do not apply to a category are dropped", () => {
  const { data } = validateVisitor(
    { ...base, category: "Educator", sace_number: "87654321", cellphone_number: "0821234567", id_number: "9001015009086", student_number: "12345678" },
    TODAY,
  );
  assert.equal(data.id_number, null);
  assert.equal(data.student_number, null);
  assert.equal(data.sace_number, "87654321");

  const other = validateVisitor({ ...base, category: "Other", id_number: "7507045800080", cellphone_number: "083 555 1234", sace_number: "87654321" }, TODAY).data;
  assert.equal(other.sace_number, null);
  assert.equal(other.cellphone_number, "0835551234");
});

test("invalid values are rejected with clear messages", () => {
  const err = (body) => validateVisitor({ ...base, ...body }, TODAY).errors ?? {};
  assert.match(err({ category: "Other", id_number: "9001015009087", cellphone_number: "0721234567" }).id_number, /check digit/);
  assert.match(err({ category: "Other", id_number: "7507045800080", cellphone_number: "0121234567" }).cellphone_number, /valid SA cellphone/);
  assert.match(err({ category: "Educator", sace_number: "1234567", cellphone_number: "0821234567" }).sace_number, /8 digits/);
  assert.match(err({ category: "Educator", cellphone_number: "0821234567" }).sace_number, /required/);
  assert.match(err({ category: "Other", id_number: "7507045800080" }).cellphone_number, /required/);
  assert.match(err({ category: "Educator", sace_number: "87654321" }).cellphone_number, /required/);
  assert.match(err({ category: "Learner" }).id_number, /required/);
  assert.match(err({ category: "UNISA Student", id_number: "0503150123084" }).student_number, /required/);
  assert.match(err({ category: "Learner", id_number: "8811224567182", cellphone_number: "0123" }).cellphone_number, /valid SA cellphone/);
  assert.match(err({ category: "Visitor", id_number: "8811224567182" }).category, /valid category/);
  assert.match(err({ category: "Learner", id_number: "8811224567182", visitor_name: " " }).visitor_name, /required/);
});

test("ID encryption is byte-for-byte compatible with the main app (Python Fernet)", () => {
  // Reference token produced by Python's cryptography.Fernet with the same key
  // derivation as opelss_temp/app/models/visitor.py, fixed time and IV.
  const expected =
    "gAAAAABpK_mAAAECAwQFBgcICQoLDA0ODxJ0FmNVCmKD9kNnAvMdA_Juil7O67-uNjfQnGJaRKqnWQ1Z7-VNQm7kCbfTDQRLXA==";
  const token = encryptIdNumber("9001015009086", "test-secret-key", {
    now: 1764489600 * 1000,
    iv: Buffer.from([...Array(16).keys()]),
  });
  assert.equal(token, expected);
});

test("encryption refuses to run without VISITOR_ID_KEY", () => {
  assert.throws(() => encryptIdNumber("9001015009086", undefined), /VISITOR_ID_KEY/);
});
