/* Checks for the development landing form. Used by the form (instant messages)
   and by the API (the check that counts). No server-only imports here. */

export const DEVELOPMENT_SERVICES = [
  "React / Next.js development",
  "App development",
  "CRM",
  "ERP",
  "Shopify store",
  "WordPress & WooCommerce",
  "Website redesign",
  "Not sure yet",
] as const;

export type LeadField = "name" | "phone" | "email" | "service" | "pincode" | "agreeToTerms";
export type LeadErrors = Partial<Record<LeadField, string>>;

export interface LeadInput {
  name: string;
  phone: string;
  email: string;
  service: string;
  pincode: string;
  agreeToTerms: boolean;
}

/** "+91 98200 12345", "098200-12345" and "9820012345" all become "9820012345". Empty if it isn't an Indian mobile number. */
export function indianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "").replace(/^(?:0091|091|91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : "";
}

export function checkLead(lead: LeadInput): LeadErrors {
  const errors: LeadErrors = {};

  const name = lead.name.trim();
  const letters = name.match(/\p{L}/gu)?.length ?? 0;
  if (letters < 2) errors.name = "Enter your full name.";
  else if (name.length > 80) errors.name = "Use a shorter name, up to 80 letters.";
  else if (/https?:|www\.|[@<>]/i.test(name)) errors.name = "Enter your name only, without links.";

  if (!indianMobile(lead.phone)) errors.phone = "Enter a 10-digit Indian mobile number.";

  const email = lead.email.trim();
  if (email.length > 120 || !/^[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(email)) {
    errors.email = "Enter an email like name@example.com.";
  }

  if (!(DEVELOPMENT_SERVICES as readonly string[]).includes(lead.service)) errors.service = "Choose a service.";
  if (lead.pincode && !/^[1-9]\d{5}$/.test(lead.pincode)) errors.pincode = "Enter a 6-digit PIN code, or leave it empty.";
  if (!lead.agreeToTerms) errors.agreeToTerms = "Tick the box to agree before sending.";

  return errors;
}
