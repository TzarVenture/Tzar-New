"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, Briefcase, CheckCircle2, ChevronDown, Loader2, Mail, MapPin, Phone, User, type LucideIcon } from "lucide-react";
import { COMPANY } from "@/data/company";
import { checkLead, DEVELOPMENT_SERVICES, type LeadErrors, type LeadField } from "@/lib/leadFields";

/* Same look as LeadCaptureForm, for the development landing page: no State
   field, bigger tap targets, 16px text (smaller makes iPhones zoom in), and it
   only says "received" when the server has the enquiry. */

const EMPTY = { name: "", phone: "", email: "", pincode: "", city: "", agreeToTerms: true };
const ORDER: LeadField[] = ["name", "phone", "email", "service", "pincode", "agreeToTerms"];
const API = "/api/development-lead";

const INPUT =
  "form-input-lead w-full h-12 pl-11 pr-3 text-base rounded-xl font-medium border focus:ring-2 focus:ring-[#FFAE00]/25 focus:outline-none transition-colors duration-200 aria-invalid:border-[#FF9B8A]";

function readCampaign() {
  const q = new URLSearchParams(window.location.search);
  return {
    utmSource: q.get("utm_source") || (q.has("fbclid") ? "Facebook or Instagram" : ""),
    utmMedium: q.get("utm_medium") || "",
    utmCampaign: q.get("utm_campaign") || "",
  };
}

/** Meta Pixel "Lead", on the live site only so test enquiries never count. */
function trackLead(service: string) {
  if (!/(^|\.)tzar\.co$/.test(window.location.hostname)) {
    console.info("Meta Lead event skipped: not the live site.");
    return;
  }
  // The Pixel loads once the page is idle, so give it a few seconds.
  let tries = 0;
  const send = () => {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    if (fbq) fbq("track", "Lead", { content_name: service, content_category: "Development landing page" });
    else if (tries++ < 10) setTimeout(send, 500);
  };
  send();
}

function FieldError({ id, text }: { id: string; text?: string }) {
  return text ? (
    <p id={id} className="mt-1.5 text-sm leading-snug text-[#FFB4A6]">
      {text}
    </p>
  ) : null;
}

function FieldIcon({ icon: Icon, mint }: { icon: LucideIcon; mint?: boolean }) {
  return <Icon aria-hidden="true" className={`absolute left-4 top-4 w-4 h-4 pointer-events-none ${mint ? "text-[#B6F8DD]" : "text-[#FFAE00]"}`} />;
}

export function DevelopmentLeadForm({ service, onServiceChange }: { service: string; onServiceChange: (service: string) => void }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [failure, setFailure] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [pin, setPin] = useState<"idle" | "looking" | "found" | "unknown">("idle");

  const state = useRef(""); // From the PIN code lookup; not shown.
  const latestPin = useRef("");
  const token = useRef("");
  const trap = useRef<HTMLInputElement>(null);
  const campaign = useRef<ReturnType<typeof readCampaign> | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const sentRef = useRef<HTMLHeadingElement>(null);

  const getToken = () =>
    fetch(API, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        token.current = d.token || "";
      })
      .catch(() => {});

  useEffect(() => {
    campaign.current = readCampaign();
    getToken();
  }, []);

  // A service picked from a card clears its "choose a service" message.
  useEffect(() => {
    if (service) setErrors((e) => ({ ...e, service: undefined }));
  }, [service]);

  useEffect(() => {
    if (status !== "sent") return;
    sentRef.current?.focus({ preventScroll: true });
    sentRef.current?.scrollIntoView({ block: "center" });
  }, [status]);

  const set = (field: keyof typeof EMPTY, value: string | boolean) => {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  };

  // Check a field when leaving it, but don't complain about one that is still empty.
  const check = (field: LeadField) => {
    if (field !== "service" && form[field] === "") return;
    setErrors((e) => ({ ...e, [field]: checkLead({ ...form, service })[field] }));
  };

  const setPincode = async (value: string) => {
    const code = value.replace(/\D/g, "").slice(0, 6);
    set("pincode", code);
    latestPin.current = code;
    state.current = "";
    if (code.length < 6) return setPin("idle");
    setPin("looking");
    try {
      const data = await (await fetch(`https://api.postalpincode.in/pincode/${code}`)).json();
      if (latestPin.current !== code) return;
      const office = data?.[0]?.Status === "Success" ? data[0].PostOffice?.[0] : null;
      if (!office) return setPin("unknown");
      state.current = office.State || "";
      setForm((f) => ({ ...f, city: office.District || f.city }));
      setPin("found");
    } catch {
      if (latestPin.current === code) setPin("idle");
    }
  };

  const showErrors = (found: LeadErrors) => {
    setErrors(found);
    const first = ORDER.find((f) => found[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setFailure("");
    const found = checkLead({ ...form, service });
    if (Object.keys(found).length) return showErrors(found);

    setStatus("sending");
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          service,
          state: state.current,
          trap: trap.current?.value || "",
          token: token.current,
          ...campaign.current,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        setStatus("sent");
        if (data.countAsLead) trackLead(service);
        return;
      }
      if (data.errors) showErrors(data.errors);
      else setFailure(data.error || "We couldn't send your enquiry. Please try again.");
    } catch {
      setFailure("We couldn't send your enquiry. Check your connection and try again.");
    }
    setStatus("idle");
  };

  const again = () => {
    setForm(EMPTY);
    onServiceChange("");
    setPin("idle");
    setStatus("idle");
    state.current = "";
    getToken();
  };

  const described = (field: LeadField) => ({
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `dl-${field}-error` : undefined,
  });

  return (
    <div className="relative w-full rounded-2xl border border-white/12 bg-[#0E2015] text-white text-left shadow-xl p-4 sm:p-6">
      <h2 className="font-montserrat font-black text-xl tracking-tight leading-snug mb-4">Web Project Consultation</h2>

      {status === "sent" ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="w-12 h-12 mx-auto text-[#B6F8DD]" aria-hidden="true" />
          <h3 ref={sentRef} tabIndex={-1} className="mt-4 text-xl font-montserrat font-black outline-none">
            Enquiry received
          </h3>
          <p className="mt-2 text-base text-white/80 max-w-xs mx-auto leading-relaxed">
            Thank you. Our team will contact you on WhatsApp or email within 24 hours.
          </p>
          <button type="button" onClick={again} className="mt-4 h-11 px-4 text-sm font-bold underline underline-offset-4 text-[#FFAE00] cursor-pointer">
            Send another enquiry
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={submit} noValidate className="space-y-3">
          <div>
            <div className="relative">
              <FieldIcon icon={User} />
              <input
                type="text"
                name="name"
                aria-label="Full name"
                aria-required="true"
                autoComplete="name"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => set("name", e.target.value)}
                onBlur={() => check("name")}
                className={INPUT}
                {...described("name")}
              />
            </div>
            <FieldError id="dl-name-error" text={errors.name} />
          </div>

          <div>
            <div className="relative">
              <FieldIcon icon={Phone} mint />
              <input
                type="tel"
                name="phone"
                aria-label="Mobile number"
                aria-required="true"
                autoComplete="tel"
                placeholder="Mobile Number"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
                onBlur={() => check("phone")}
                className={INPUT}
                {...described("phone")}
              />
            </div>
            <FieldError id="dl-phone-error" text={errors.phone} />
          </div>

          <div>
            <div className="relative">
              <FieldIcon icon={Mail} />
              <input
                type="email"
                name="email"
                aria-label="Email address"
                aria-required="true"
                autoComplete="email"
                autoCapitalize="none"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                onBlur={() => check("email")}
                className={INPUT}
                {...described("email")}
              />
            </div>
            <FieldError id="dl-email-error" text={errors.email} />
          </div>

          <div>
            <div className="relative">
              <FieldIcon icon={Briefcase} mint />
              <select
                name="service"
                aria-label="Service"
                aria-required="true"
                value={service}
                onChange={(e) => onServiceChange(e.target.value)}
                className={`${INPUT} appearance-none pr-10 cursor-pointer text-ellipsis`}
                style={service ? undefined : { color: "rgba(255, 255, 255, 0.5)" }}
                {...described("service")}
              >
                <option value="" disabled className="bg-[#0E2015] text-white/60">
                  Select a Service
                </option>
                {DEVELOPMENT_SERVICES.map((s) => (
                  <option key={s} value={s} className="bg-[#0E2015] text-white">
                    {s}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-white/60 pointer-events-none absolute right-4 top-4" aria-hidden="true" />
            </div>
            <FieldError id="dl-service-error" text={errors.service} />
          </div>

          <div>
            <div className="grid grid-cols-2 gap-3">
              <div className="relative">
                <FieldIcon icon={MapPin} />
                <input
                  type="text"
                  name="pincode"
                  inputMode="numeric"
                  aria-label="PIN code, optional"
                  autoComplete="postal-code"
                  placeholder="PIN Code"
                  value={form.pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  onBlur={() => check("pincode")}
                  className={INPUT}
                  {...described("pincode")}
                />
                {pin === "looking" && <Loader2 className="absolute right-3 top-4 w-4 h-4 animate-spin text-[#FFAE00]" aria-hidden="true" />}
              </div>
              <div className="relative">
                <FieldIcon icon={MapPin} mint />
                <input
                  type="text"
                  name="city"
                  aria-label="City, optional"
                  autoComplete="address-level2"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => set("city", e.target.value)}
                  className={INPUT}
                />
              </div>
            </div>
            <FieldError id="dl-pincode-error" text={errors.pincode} />
            {pin === "unknown" && !errors.pincode && (
              <p className="mt-1.5 text-sm text-white/75">We couldn&rsquo;t find that PIN code. You can still send the form.</p>
            )}
          </div>

          {/* Left empty by people, who never see it; bots tend to fill every field. */}
          <div aria-hidden="true" className="absolute w-px h-px overflow-hidden [clip-path:inset(50%)]">
            <label>
              Leave this empty
              <input ref={trap} type="text" name="tz_extra_note" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" />
            </label>
          </div>

          <div>
            <label className="flex items-start gap-3 py-1 text-sm leading-snug text-white/85 cursor-pointer">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={form.agreeToTerms}
                onChange={(e) => set("agreeToTerms", e.target.checked)}
                className="w-6 h-6 shrink-0 accent-[#FFAE00] cursor-pointer"
                {...described("agreeToTerms")}
              />
              <span>
                By Proceeding, I agree to{" "}
                <Link href="/terms-conditions" target="_blank" className="underline font-semibold text-[#FFAE00]">
                  T&amp;C
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy" target="_blank" className="underline font-semibold text-[#FFAE00]">
                  Privacy Policy
                </Link>
                . Yes, I would like to receive updates via WhatsApp.
              </span>
            </label>
            <FieldError id="dl-agreeToTerms-error" text={errors.agreeToTerms} />
          </div>

          <div role="alert">
            {failure && (
              <div className="flex items-start gap-2.5 rounded-xl bg-[#3A1712] p-3 text-sm leading-snug text-[#FFD9D1]">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <p>
                  {failure}{" "}
                  <a href={`tel:${COMPANY.phone.replace(/[^0-9+]/g, "")}`} className="underline font-semibold whitespace-nowrap">
                    Call {COMPANY.phone}
                  </a>{" "}
                  or{" "}
                  <a href={`https://wa.me/${COMPANY.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline font-semibold">
                    WhatsApp us
                  </a>
                  .
                </p>
              </div>
            )}
          </div>

          <button
            type="submit"
            aria-disabled={status === "sending"}
            className="h-13 w-full rounded-full text-base font-bold font-montserrat inline-flex items-center justify-center gap-2.5 tz-btn tz-btn-primary"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> Sending
              </>
            ) : (
              "Send enquiry"
            )}
          </button>
        </form>
      )}
    </div>
  );
}
