import { createHmac, timingSafeEqual } from "crypto";

/* Signals that an enquiry may be fake. A signal never deletes a lead: it is
   saved with the reason next to it, so a person can decide. */

// Every server must share the same value, or real visitors would fail the check.
// The last fallback is not secret, so set LEAD_FORM_SECRET on the live site.
const SECRET =
  process.env.LEAD_FORM_SECRET ||
  process.env.MONGODB_URL ||
  process.env.TZAR_INGEST_API_KEY ||
  "tzar-development-form";

const sign = (value: string) => createHmac("sha256", SECRET).update(`lead-form:${value}`).digest("hex");

/** Given to the form when it opens, so the server knows how long it was open. */
export function createFormToken(now = Date.now()): string {
  return `${now}.${sign(String(now))}`;
}

/** Milliseconds since the form was opened, or null if the token is missing, altered or over a day old. */
export function formAge(token: unknown, now = Date.now()): number | null {
  if (typeof token !== "string") return null;
  const [issued, signature] = token.split(".");
  if (!issued || !signature) return null;
  const expected = Buffer.from(sign(issued));
  const given = Buffer.from(signature);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
  const age = now - Number(issued);
  return age >= 0 && age < 24 * 60 * 60 * 1000 ? age : null;
}

/** A one-way code for the visitor's IP address. The address itself is never stored. */
export function visitorCode(req: Request): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || req.headers.get("x-real-ip") || "";
  return ip ? sign(`ip:${ip}`).slice(0, 24) : "";
}

const THROWAWAY_EMAIL =
  /@(?:mailinator|guerrillamail|10minutemail|tempmail|temp-mail|yopmail|trashmail|sharklasers|getnada|maildrop|dispostable|fakeinbox|throwawaymail)\./i;

const MIN_FILL_MS = 4000;

export interface LeadSignals {
  /** Certain enough to keep out of the CRM: people can't see this field. */
  trapFilled: boolean;
  /** Plain-language reasons to check the lead first. */
  reasons: string[];
}

export function readSignals(input: {
  trap: unknown;
  token: unknown;
  name: string;
  phone: string;
  email: string;
  now?: number;
}): LeadSignals {
  const reasons: string[] = [];
  const trapFilled = typeof input.trap === "string" && input.trap.trim() !== "";
  if (trapFilled) reasons.push("filled in a hidden field that people can't see");

  const age = formAge(input.token, input.now);
  if (age === null) reasons.push("the form's opening time could not be confirmed");
  else if (age < MIN_FILL_MS) reasons.push("sent within 4 seconds of opening the page");

  if (/^(\d)\1{9}$/.test(input.phone) || /(\d)\1{6}/.test(input.phone) || input.phone === "9876543210") {
    reasons.push("the phone number looks made up");
  }
  if (THROWAWAY_EMAIL.test(input.email)) reasons.push("throwaway email address");
  if (/(\p{L})\1{3}/iu.test(input.name) || /^(?:test|testing|asdf\w*|qwerty\w*|abc+|xyz)$/i.test(input.name.trim())) {
    reasons.push("the name looks made up");
  }
  return { trapFilled, reasons };
}
