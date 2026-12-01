import { NextResponse } from "next/server";

/* Free SEO audit: runs Google PageSpeed Insights (mobile) on a visitor's site
   and returns the four Lighthouse scores, the core speed numbers and the top
   issues. Set PAGESPEED_API_KEY for a proper quota; without it Google's shared
   quota is small and often refuses requests. */

export const runtime = "nodejs";
export const maxDuration = 120;

const PSI = "https://www.googleapis.com/pagespeedonline/v5/runPagespeed";
const CATEGORIES = ["performance", "seo", "accessibility", "best-practices"] as const;

type Cached = { at: number; body: AuditResult };
const cache = new Map<string, Cached>();
const CACHE_MS = 15 * 60 * 1000;

// Light per-IP limit so one visitor can't burn the daily quota.
const hits = new Map<string, number[]>();
const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;

export interface AuditIssue {
  title: string;
  category: "Speed" | "SEO" | "Accessibility" | "Best practices";
}

export interface AuditResult {
  url: string;
  scores: { performance: number; seo: number; accessibility: number; bestPractices: number };
  metrics: { lcp: string; cls: string; tbt: string; fcp: string };
  issues: AuditIssue[];
  issueCount: number;
}

function normaliseUrl(raw: unknown): string | null {
  if (typeof raw !== "string") return null;
  let s = raw.trim();
  if (!s || s.length > 300) return null;
  if (!/^https?:\/\//i.test(s)) s = `https://${s}`;
  try {
    const u = new URL(s);
    if (!/^https?:$/.test(u.protocol)) return null;
    const host = u.hostname.toLowerCase();
    // Public sites only: PageSpeed can't reach these anyway.
    if (!host.includes(".") || host === "localhost" || /^(\d+\.){3}\d+$/.test(host) || host.endsWith(".local")) return null;
    u.hash = "";
    return u.toString();
  } catch {
    return null;
  }
}

const CATEGORY_LABEL: Record<string, AuditIssue["category"]> = {
  performance: "Speed",
  seo: "SEO",
  accessibility: "Accessibility",
  "best-practices": "Best practices",
};

/* eslint-disable @typescript-eslint/no-explicit-any */
function summarise(url: string, data: any): AuditResult {
  const lh = data.lighthouseResult;
  const cats = lh.categories;
  const audits = lh.audits;
  const score = (k: string) => Math.round((cats[k]?.score ?? 0) * 100);

  // Failing audits, weighted by how much they cost each category.
  const issues: (AuditIssue & { weight: number })[] = [];
  for (const key of CATEGORIES) {
    for (const ref of cats[key]?.auditRefs ?? []) {
      const a = audits[ref.id];
      // Metrics (LCP, CLS...) are shown as numbers already; they are scores, not fixes.
      if (ref.group === "metrics") continue;
      if (!a || a.scoreDisplayMode === "notApplicable" || a.scoreDisplayMode === "informative" || a.scoreDisplayMode === "manual") continue;
      if (a.score === null || a.score >= 0.9) continue;
      if (key === "performance" && !ref.weight && a.details?.type !== "opportunity") continue;
      issues.push({
        title: String(a.title).replace(/`/g, ""),
        category: CATEGORY_LABEL[key],
        weight: (ref.weight || 1) * (1 - a.score) * (key === "seo" ? 1.5 : 1),
      });
    }
  }
  const seen = new Set<string>();
  const ranked = issues
    .sort((a, b) => b.weight - a.weight)
    .filter((i) => (seen.has(i.title) ? false : (seen.add(i.title), true)));

  return {
    url,
    scores: {
      performance: score("performance"),
      seo: score("seo"),
      accessibility: score("accessibility"),
      bestPractices: score("best-practices"),
    },
    metrics: {
      lcp: audits["largest-contentful-paint"]?.displayValue ?? "",
      cls: audits["cumulative-layout-shift"]?.displayValue ?? "",
      tbt: audits["total-blocking-time"]?.displayValue ?? "",
      fcp: audits["first-contentful-paint"]?.displayValue ?? "",
    },
    issues: ranked.slice(0, 12).map(({ title, category }) => ({ title, category })),
    issueCount: ranked.length,
  };
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const url = normaliseUrl(body?.url);
  if (!url) {
    return NextResponse.json({ error: "Enter a full website address, like yourbrand.com." }, { status: 400 });
  }

  const cached = cache.get(url);
  if (cached && Date.now() - cached.at < CACHE_MS) return NextResponse.json(cached.body);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) {
    return NextResponse.json({ error: "You've run a few audits already. Try again in ten minutes, or call us." }, { status: 429 });
  }
  hits.set(ip, [...recent, now]);

  const qs = new URLSearchParams({ url, strategy: "mobile" });
  CATEGORIES.forEach((c) => qs.append("category", c));
  if (process.env.PAGESPEED_API_KEY) qs.set("key", process.env.PAGESPEED_API_KEY);

  try {
    const res = await fetch(`${PSI}?${qs}`, { signal: AbortSignal.timeout(115_000), cache: "no-store" });
    const data = await res.json();
    if (!res.ok || !data.lighthouseResult) {
      const msg: string = data?.error?.message ?? "";
      if (res.status === 429 || /quota/i.test(msg)) {
        if (!process.env.PAGESPEED_API_KEY) {
          console.warn("[seo-audit] PageSpeed quota hit and PAGESPEED_API_KEY is not set. Add a key to .env.local / Vercel.");
        }
        return NextResponse.json({ error: "Google's test is busy right now. Try again in a minute." }, { status: 503 });
      }
      console.warn("[seo-audit] PSI could not test", url, res.status, msg || data?.lighthouseResult?.runtimeError?.code);
      return NextResponse.json(
        { error: "We couldn't load that site. Check the address and that the site is live." },
        { status: 422 }
      );
    }
    const result = summarise(url, data);
    cache.set(url, { at: Date.now(), body: result });
    return NextResponse.json(result);
  } catch (err) {
    const timedOut = err instanceof Error && err.name === "TimeoutError";
    if (!timedOut) console.error("[seo-audit]", url, err);
    return NextResponse.json(
      { error: timedOut ? "That site took too long to load. Try again, or call us for a manual audit." : "Something went wrong running the audit. Try again." },
      { status: 504 }
    );
  }
}
