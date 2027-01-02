import { NextResponse } from "next/server";
import type { Collection, ObjectId } from "mongodb";
import { deliverToCrm } from "@/lib/forwardToCrm";
import { checkLead, indianMobile } from "@/lib/leadFields";
import { createFormToken, readSignals, visitorCode } from "@/lib/leadGuard";

/* Enquiries from the development landing page. They go to the same database,
   CRM and sheet as /api/submit-form, with stricter checks that other forms
   don't get. */

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const PAGE = "/development-services";
const PAGE_NAME = "Development landing page";

const MINUTE = 60 * 1000;
// Indian mobile networks put many people behind one address, so these are generous.
const BUSY_WINDOW_MS = 10 * MINUTE;
const BUSY_FLAG = 8;
const BUSY_BLOCK = 40;
const REPEAT_WINDOW_MS = 24 * 60 * MINUTE;

const text = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

/** The database must never hold up a lead for long: the CRM can take it without. */
function within<T>(work: Promise<T>, ms: number): Promise<T> {
  let timer: NodeJS.Timeout;
  const limit = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("Timed out")), ms);
  });
  return Promise.race([work, limit]).finally(() => clearTimeout(timer));
}

async function contacts(): Promise<Collection> {
  const { default: clientPromise } = await import("@/lib/mongodb");
  return (await clientPromise).db("contact_db").collection("contacts");
}

/** Gives the form its opening time, signed so it can't be changed. */
export async function GET() {
  return NextResponse.json({ token: createFormToken() }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: Request) {
  const raw = await req.text().catch(() => "");
  let data: Record<string, unknown> | null = null;
  try {
    data = raw.length <= 10_000 ? JSON.parse(raw) : null;
  } catch {
    // Handled below.
  }
  if (!data || typeof data !== "object") {
    return NextResponse.json({ success: false, error: "The form could not be read." }, { status: 400 });
  }

  const lead = {
    name: text(data.name, 200),
    phone: text(data.phone, 40),
    email: text(data.email, 200).toLowerCase(),
    service: text(data.service, 100),
    pincode: text(data.pincode, 10),
    agreeToTerms: data.agreeToTerms === true,
  };
  const errors = checkLead(lead);
  if (Object.keys(errors).length) {
    return NextResponse.json({ success: false, errors }, { status: 400 });
  }

  const phone = `+91${indianMobile(lead.phone)}`;
  const city = text(data.city, 80);
  // Not asked for on this page: looked up from the PIN code when there is one.
  const state = text(data.state, 80);
  const campaign = {
    source: text(data.utmSource, 100),
    medium: text(data.utmMedium, 100),
    name: text(data.utmCampaign, 150),
  };
  const visitor = visitorCode(req);
  const { trapFilled, reasons } = readSignals({
    trap: data.trap,
    token: data.token,
    name: lead.name,
    phone: indianMobile(lead.phone),
    email: lead.email,
  });

  // 1. What we already know about this visitor. If the database is down, carry on without it.
  let store: Collection | null = null;
  let repeat = false;
  let alreadySent = false;
  const now = Date.now();
  try {
    store = await within(contacts(), 4000);
    const [fromVisitor, previous] = await within(
      Promise.all([
        visitor
          ? store.countDocuments({ page: PAGE, visitor, createdAt: { $gte: new Date(now - BUSY_WINDOW_MS) } })
          : Promise.resolve(0),
        store
          .find({
            page: PAGE,
            $or: [{ phone }, { email: lead.email }],
            createdAt: { $gte: new Date(now - REPEAT_WINDOW_MS) },
          })
          .limit(20)
          .toArray(),
      ]),
      4000
    );
    if (fromVisitor >= BUSY_BLOCK) {
      return NextResponse.json(
        { success: false, error: "Too many enquiries came from your network just now. Please try later." },
        { status: 429 }
      );
    }
    if (fromVisitor >= BUSY_FLAG) reasons.push("many enquiries from the same network in 10 minutes");
    repeat = previous.length > 0;
    alreadySent = previous.some(
      (p) => p.sentToCrm && p.phone === phone && p.email === lead.email && p.service === lead.service
    );
  } catch (err) {
    console.error("Development lead: database checks skipped:", (err as Error)?.message);
  }

  const check = reasons.length ? `CHECK FIRST: ${reasons.join("; ")}` : "";
  const message = [
    check,
    `From: ${PAGE_NAME} (${PAGE})`,
    `Service: ${lead.service}`,
    city && `City: ${city}`,
    state && `State: ${state}`,
    lead.pincode && `PIN: ${lead.pincode}`,
    campaign.source && `Ad source: ${campaign.source}`,
    campaign.name && `Campaign: ${campaign.name}`,
  ]
    .filter(Boolean)
    .join(" | ");

  // 2. Save, including anything suspicious.
  const doc = {
    name: lead.name,
    email: lead.email,
    phone,
    service: lead.service,
    city,
    state,
    pincode: lead.pincode,
    country: "India",
    message,
    page: PAGE,
    campaign,
    visitor,
    checkReasons: reasons,
    repeat,
    sentToCrm: false,
    createdAt: new Date(now),
  };
  let savedId: ObjectId | null = null;
  if (store) {
    try {
      savedId = (await within(store.insertOne({ ...doc }), 4000)).insertedId;
    } catch (err) {
      console.error("Development lead: could not save:", (err as Error)?.message);
    }
  }

  // 3. Send to the CRM. Only two kinds stay out, and both are already saved:
  //    hidden-field bots, and an identical enquiry the CRM got in the last day.
  const keepOut = savedId !== null && (trapFilled || alreadySent);
  let sentToCrm = false;
  if (!keepOut) {
    const delivery = await deliverToCrm(
      {
        // Accepted by the CRM and used by no other form on this site, so these leads can be filtered by source.
        source: "WEBSITE_WEBDEV",
        name: lead.name,
        email: lead.email,
        phone,
        city,
        country: "India",
        pincode: lead.pincode,
        interestedServices: [lead.service],
        message,
        tzarData: { formType: "WEBDEV" },
        metadata: {
          utmSource: campaign.source,
          utmMedium: campaign.medium,
          utmCampaign: campaign.name,
          landingPageUrl: `https://www.tzar.co${PAGE}`,
        },
      },
      12_000
    );
    sentToCrm = delivery.ok;
  }

  if (!sentToCrm && !savedId) {
    return NextResponse.json(
      { success: false, error: "We couldn't send your enquiry. Please try again." },
      { status: 502 }
    );
  }

  if (store && savedId) {
    // Shown in the admin lead list, so a lead the CRM missed can be added by hand.
    const note = sentToCrm ? "" : trapFilled ? "NOT IN CRM (likely a bot) | " : alreadySent ? "REPEAT | " : "NOT IN CRM (sending failed) | ";
    await within(store.updateOne({ _id: savedId }, { $set: { sentToCrm, message: note + message } }), 3000).catch((err) =>
      console.error("Development lead: could not update:", err?.message)
    );
  }

  // 4. Google Sheet, when one is connected.
  const sheet = process.env.GOOGLE_SHEETS_WEBHOOK;
  if (sheet && !keepOut) {
    await fetch(sheet, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...doc, sentToCrm, fullname: lead.name }),
      signal: AbortSignal.timeout(5000),
    }).catch((err) => console.warn("Google Sheets webhook error:", err?.message));
  }

  // countAsLead: only new, clean enquiries should teach Meta who to show the ad to.
  return NextResponse.json({ success: true, countAsLead: !reasons.length && !repeat });
}
