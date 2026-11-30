// Visitor identity rules, kept identical to the main OPELSS app
// (app/visitors/forms.py and app/models/visitor.py in opelss_temp).
import crypto from "node:crypto";

export const CATEGORIES = ["UNISA Student", "Educator", "Learner", "Other"];

// Categories where a cellphone number may be left blank (still validated if given).
export const CELLPHONE_OPTIONAL_CATEGORIES = new Set(["UNISA Student", "Learner"]);

const SA_MOBILE_RE = /^(?:0|\+27)[6-8]\d{8}$/;

/** Strip spaces, dashes and brackets so "082 123 4567" is accepted. */
export function normalizeCellphone(value) {
  return String(value ?? "").replace(/[\s\-()]/g, "");
}

export function isValidSaMobile(value) {
  return SA_MOBILE_RE.test(normalizeCellphone(value));
}

/** Today's date in South Africa (SAST), as { y, m, d }. */
export function sastToday(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Africa/Johannesburg",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return { y: get("year"), m: get("month"), d: get("day") };
}

function luhnOk(digits) {
  let total = 0;
  [...digits].reverse().forEach((ch, i) => {
    let n = Number(ch);
    if (i % 2 === 1) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    total += n;
  });
  return total % 10 === 0;
}

/** True if YYMMDD is a real, non-future date in either the 1900s or 2000s. */
function birthDateOk(yymmdd, today) {
  const yy = Number(yymmdd.slice(0, 2));
  const mm = Number(yymmdd.slice(2, 4));
  const dd = Number(yymmdd.slice(4, 6));
  const todayKey = today.y * 10000 + today.m * 100 + today.d;
  for (const century of [2000, 1900]) {
    const year = century + yy;
    const dt = new Date(Date.UTC(year, mm - 1, dd));
    const real =
      dt.getUTCFullYear() === year && dt.getUTCMonth() === mm - 1 && dt.getUTCDate() === dd;
    if (real && year * 10000 + mm * 100 + dd <= todayKey) return true;
  }
  return false;
}

/** Return an error message for an invalid SA ID number, or null if valid. */
export function saIdError(value, today = sastToday()) {
  const id = String(value ?? "").trim();
  if (!/^\d{13}$/.test(id)) return "ID number must be exactly 13 digits.";
  if (!birthDateOk(id.slice(0, 6), today)) {
    return "ID number does not contain a valid birth date (YYMMDD).";
  }
  if (!"01".includes(id[10])) {
    return "ID number citizenship digit (11th digit) must be 0 or 1.";
  }
  if (!luhnOk(id)) return "ID number check digit is incorrect.";
  return null;
}

/**
 * Validate a self-service registration and build the row to insert.
 * Returns { errors } (field -> message) or { data } without lab_id / visit_date.
 */
export function validateVisitor(body, today = sastToday()) {
  const errors = {};
  const text = (v) => (typeof v === "string" ? v.trim() : v == null ? "" : String(v).trim());

  const visitor_name = text(body.visitor_name);
  const category = text(body.category);
  const purpose = text(body.purpose);
  const student_number = text(body.student_number);
  const sace_number = text(body.sace_number);
  const id_number = text(body.id_number);
  const cellphone = normalizeCellphone(text(body.cellphone_number));

  if (!visitor_name) errors.visitor_name = "Visitor name is required.";
  else if (visitor_name.length > 120) errors.visitor_name = "Visitor name is too long.";

  if (!CATEGORIES.includes(category)) errors.category = "Choose a valid category.";

  if (!purpose) errors.purpose = "Purpose is required.";
  else if (purpose.length > 400) errors.purpose = "Purpose is too long.";

  if (category === "UNISA Student") {
    if (!student_number) errors.student_number = "Student number is required for UNISA students.";
    else if (!/^\d{8}$/.test(student_number)) {
      errors.student_number = "Student number must be exactly 8 digits.";
    }
  }

  if (category === "Educator") {
    if (!sace_number) errors.sace_number = "SACE number is required for educators.";
    else if (!/^\d{8}$/.test(sace_number)) errors.sace_number = "SACE number must be exactly 8 digits.";
  } else if (category) {
    if (!id_number) errors.id_number = "ID number is required.";
    else {
      const idErr = saIdError(id_number, today);
      if (idErr) errors.id_number = idErr;
    }
  }

  if (cellphone) {
    if (!SA_MOBILE_RE.test(cellphone)) {
      errors.cellphone_number =
        "Enter a valid SA cellphone number, e.g. 0821234567 or +27821234567.";
    }
  } else if (category && !CELLPHONE_OPTIONAL_CATEGORIES.has(category)) {
    errors.cellphone_number = "Cellphone number is required.";
  }

  if (Object.keys(errors).length) return { errors };

  return {
    data: {
      visitor_name,
      category,
      purpose,
      student_number: category === "UNISA Student" ? student_number : null,
      sace_number: category === "Educator" ? sace_number : null,
      id_number: category === "Educator" ? null : id_number,
      cellphone_number: cellphone || null,
    },
  };
}

/**
 * Encrypt an SA ID number exactly like the main app (Python cryptography Fernet,
 * key = SHA-256("opelss-visitor-id-number:" + SECRET_KEY)), so the main app can
 * decrypt and display it. SECRET_KEY must match the main app's SECRET_KEY.
 */
export function encryptIdNumber(idNumber, secretKey, { now = Date.now(), iv } = {}) {
  if (!secretKey) throw new Error("SECRET_KEY is not set; cannot store ID numbers.");
  const key = crypto
    .createHash("sha256")
    .update(Buffer.concat([Buffer.from("opelss-visitor-id-number:"), Buffer.from(secretKey, "utf8")]))
    .digest();
  const signingKey = key.subarray(0, 16);
  const encryptionKey = key.subarray(16, 32);

  const ivBuf = iv ?? crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-128-cbc", encryptionKey, ivBuf);
  const ciphertext = Buffer.concat([cipher.update(String(idNumber), "utf8"), cipher.final()]);

  const timestamp = Buffer.alloc(8);
  timestamp.writeBigUInt64BE(BigInt(Math.floor(now / 1000)));

  const body = Buffer.concat([Buffer.from([0x80]), timestamp, ivBuf, ciphertext]);
  const hmac = crypto.createHmac("sha256", signingKey).update(body).digest();

  // Fernet tokens are URL-safe base64 *with* padding.
  return Buffer.concat([body, hmac]).toString("base64").replace(/\+/g, "-").replace(/\//g, "_");
}
