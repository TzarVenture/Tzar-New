export interface CrmPayload {
  source?: string;
  fullName?: string;
  fullname?: string;
  name?: string;
  email?: string;
  phone?: string;
  city?: string;
  country?: string;
  interestedServices?: string[] | string;
  services?: string;
  requirementsMessage?: string;
  message?: string;
  requirmentmsg?: string;
  tzarData?: Record<string, unknown>;
  /** Only sent when given. */
  pincode?: string;
  /** Campaign details, stored by the CRM next to the lead. Only sent when given. */
  metadata?: {
    utmSource?: string;
    utmMedium?: string;
    utmCampaign?: string;
    landingPageUrl?: string;
  };
}

export async function forwardToCrm(payload: CrmPayload) {
  return (await deliverToCrm(payload)).result;
}

/** Same as forwardToCrm, but also says whether the CRM accepted the lead. */
export async function deliverToCrm(
  payload: CrmPayload,
  timeoutMs?: number
): Promise<{ ok: boolean; result: any }> {
  try {
    const crmUrl =
      process.env.CENTRAL_CRM_INGEST_URL ||
      process.env.TZAR_CRM_URL ||
      "https://tzar-crm.vercel.app/api/v1/ingest";
    const apiKey =
      process.env.TZAR_INGEST_API_KEY || "tzar_live_ingest_key_demo";

    const fullName =
      payload.fullName || payload.fullname || payload.name || "Anonymous";
    const email = payload.email || "";
    const phone = payload.phone || "";
    const city = payload.city || "";
    const country = payload.country || "India";

    let interestedServices: string[] = [];
    if (Array.isArray(payload.interestedServices)) {
      interestedServices = payload.interestedServices.filter(Boolean);
    } else if (payload.interestedServices || payload.services) {
      interestedServices = [
        String(payload.interestedServices || payload.services),
      ].filter(Boolean);
    }

    const requirementsMessage =
      payload.requirementsMessage ||
      payload.message ||
      payload.requirmentmsg ||
      "";

    const bodyData = {
      business: "tzar",
      source: payload.source || "WEBSITE_CONTACT",
      fullName,
      email,
      phone,
      city,
      country,
      interestedServices,
      requirementsMessage,
      tzarData: payload.tzarData || {},
      ...(payload.pincode ? { pincode: payload.pincode } : {}),
      ...(payload.metadata ? { metadata: payload.metadata } : {}),
    };

    console.log(
      `Forwarding lead [${payload.source || "WEBSITE_CONTACT"}] to Central CRM...`
    );

    const response = await fetch(crmUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-tzar-api-key": apiKey,
      },
      body: JSON.stringify(bodyData),
      ...(timeoutMs ? { signal: AbortSignal.timeout(timeoutMs) } : {}),
    });

    if (!response.ok) {
      console.warn(
        `Central CRM Ingestion returned non-ok status: ${response.status} ${response.statusText}`
      );
    } else {
      console.log("Central CRM Ingestion Successful.");
    }

    const result = await response.json().catch(() => ({}));
    return { ok: response.ok, result };
  } catch (crmErr: any) {
    console.error("Central CRM Ingestion Error:", crmErr?.message || crmErr);
    return { ok: false, result: null };
  }
}
