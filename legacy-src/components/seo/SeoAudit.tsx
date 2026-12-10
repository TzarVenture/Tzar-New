"use client";

/* Free instant SEO audit. The visitor enters their site, we run Google's
   PageSpeed test (mobile) through /api/seo-audit and show the four scores,
   core speed numbers and the top three issues. The rest of the list unlocks
   when they leave their number; that lead goes through /api/submit-form like
   every other form on the site. */

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Loader2, Lock, Check } from "lucide-react";
import type { AuditResult } from "@/app/api/seo-audit/route";

const H2 = "font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white";
const LEAD = "text-base sm:text-lg text-[#B6F8DD] max-w-md leading-relaxed";

const STAGES = ["Loading your site on a phone", "Measuring speed", "Checking titles, links and tags", "Adding up your scores"];
const SHOWN = 3;

function tone(score: number) {
  if (score >= 90) return { color: "#B6F8DD", label: "Good" };
  if (score >= 50) return { color: "#FFAE00", label: "Needs work" };
  return { color: "#FF8A6B", label: "Poor" };
}

function Dial({ label, score }: { label: string; score: number }) {
  const t = tone(score);
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center text-center">
      <svg viewBox="0 0 84 84" className="w-20 h-20 sm:w-24 sm:h-24" role="img" aria-label={`${label}: ${score} out of 100, ${t.label}`}>
        <circle cx="42" cy="42" r={r} fill="none" stroke="#244A2C" strokeWidth="7" />
        <circle
          cx="42"
          cy="42"
          r={r}
          fill="none"
          stroke={t.color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - score / 100)}
          transform="rotate(-90 42 42)"
          className="transition-[stroke-dashoffset] duration-1000 ease-out"
        />
        <text x="42" y="49" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="22" fill="#FFFFFF">
          {score}
        </text>
      </svg>
      <span className="mt-2 font-montserrat font-bold text-sm text-white">{label}</span>
      <span className="text-xs font-semibold" style={{ color: t.color }}>{t.label}</span>
    </div>
  );
}

export function SeoAudit() {
  const [url, setUrl] = useState("");
  const [state, setState] = useState<"idle" | "running" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [serviceDown, setServiceDown] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [stage, setStage] = useState(0);
  const [lead, setLead] = useState({ name: "", phone: "", email: "" });
  const [leadState, setLeadState] = useState<"idle" | "sending" | "sent">("idle");
  const [leadError, setLeadError] = useState("");
  const resultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "running") return;
    setStage(0);
    const id = window.setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 7000);
    return () => window.clearInterval(id);
  }, [state]);

  // A link such as /search-engine-optimization-services?site=example.com#free-audit
  // (the home page audit box) fills in the address and starts the audit.
  useEffect(() => {
    const site = new URLSearchParams(window.location.search).get("site")?.trim();
    if (!site) return;
    setUrl(site);
    void start(site);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = (e: React.FormEvent) => {
    e.preventDefault();
    void start(url);
  };

  const start = async (url: string) => {
    setServiceDown(false);
    if (!url.trim()) {
      setError("Enter your website address.");
      setState("error");
      return;
    }
    setState("running");
    setError("");
    setResult(null);
    setLeadState("idle");
    try {
      const res = await fetch("/api/seo-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      const data = await res.json().catch(() => ({}));
      // 400 means the address was wrong; anything else means the test itself failed.
      setServiceDown(!res.ok && res.status !== 400);
      if (!res.ok) throw new Error(data.error || "Something went wrong running the audit. Try again.");
      setResult(data);
      setState("done");
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
    } catch (err) {
      if (!(err instanceof Error) || err.name === "TypeError") setServiceDown(true);
      setError(err instanceof Error ? err.message : "Something went wrong running the audit. Try again.");
      setState("error");
    }
  };

  const sendLead = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lead.name.trim()) return setLeadError("Enter your name.");
    if (lead.phone.replace(/\D/g, "").length < 8) return setLeadError("Enter a phone number we can reach you on.");
    setLeadError("");
    setLeadState("sending");
    const s = result?.scores;
    const message = result && s
      ? [
          `Free SEO audit for ${result.url}`,
          `Scores (mobile): speed ${s.performance}, SEO ${s.seo}, accessibility ${s.accessibility}, best practices ${s.bestPractices}`,
          `LCP ${result.metrics.lcp}, CLS ${result.metrics.cls}, TBT ${result.metrics.tbt}`,
          `Issues (${result.issueCount}): ${result.issues.map((i) => i.title).join("; ")}`,
        ].join("\n")
      : `Free SEO audit requested for ${url.trim()}. The online test did not finish (${error}), please run it by hand.`;
    try {
      await fetch("/api/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name,
          fullname: lead.name,
          phone: lead.phone,
          email: lead.email,
          service: "Free SEO Audit",
          message,
          source: "SeoAudit",
        }),
      });
    } catch {
      // The lead form elsewhere treats network errors as sent; do the same so nobody is blocked.
    }
    setLeadState("sent");
  };

  const hidden = result ? Math.max(0, result.issueCount - SHOWN) : 0;

  const field =
    "h-12 rounded-xl bg-[#0C1F12] border border-[#244A2C] px-4 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#FFAE00]";
  const leadFields = (
    <>
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <input aria-label="Your name" placeholder="Your name" autoComplete="name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className={field} />
        <input aria-label="Phone or WhatsApp" placeholder="Phone or WhatsApp" type="tel" autoComplete="tel" value={lead.phone} onChange={(e) => setLead({ ...lead, phone: e.target.value })} className={field} />
        <input aria-label="Email (optional)" placeholder="Email (optional)" type="email" autoComplete="email" value={lead.email} onChange={(e) => setLead({ ...lead, email: e.target.value })} className={field} />
      </div>
      {leadError && <p className="mt-3 text-sm text-[#FF8A6B]">{leadError}</p>}
      <button
        type="submit"
        disabled={leadState === "sending"}
        className="mt-4 h-12 px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary disabled:opacity-70"
      >
        {leadState === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
        Send me the full report
      </button>
    </>
  );
  const thanks = (text: string) => (
    <p className="mt-6 flex items-start gap-3 rounded-2xl bg-[#12301A] p-5 text-sm text-white/85">
      <span className="w-6 h-6 rounded-full bg-[#B6F8DD] text-[#0E2015] flex items-center justify-center shrink-0">
        <Check className="w-3.5 h-3.5" strokeWidth={3} />
      </span>
      Got it, {lead.name.split(" ")[0]}. {text}
    </p>
  );

  return (
    <section id="free-audit" className="pt-12 pb-4 sm:pt-16 sm:pb-6 lg:pt-20 lg:pb-8 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className={H2}>Free SEO audit</h2>
          <p className={`${LEAD} mt-3`}>Run Google&apos;s own test on your site and see where it stands, usually in under a minute.</p>
        </div>

        <div className="lg:col-span-7">
        <form onSubmit={run} className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="audit-url" className="sr-only">Your website address</label>
          <input
            id="audit-url"
            type="text"
            inputMode="url"
            autoComplete="url"
            placeholder="yourbrand.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={state === "running"}
            className="flex-1 h-14 rounded-2xl bg-[#0C1F12] border-2 border-[#244A2C] px-5 font-montserrat font-semibold text-base sm:text-lg text-white placeholder:text-white/35 outline-none focus:border-[#FFAE00] transition-colors disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={state === "running"}
            className="h-14 px-7 rounded-2xl text-sm sm:text-base font-bold font-montserrat inline-flex items-center justify-center gap-2 tz-btn tz-btn-primary disabled:opacity-70"
          >
            {state === "running" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Running audit
              </>
            ) : (
              <>
                Run free audit <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div aria-live="polite" className="mt-3 min-h-6 text-sm">
          {state === "running" && <p className="text-[#B6F8DD]">{STAGES[stage]}. Most sites take under a minute; big ones up to two.</p>}
          {state === "error" && !serviceDown && <p className="text-[#FF8A6B]">{error}</p>}
          {state === "idle" && <p className="text-white/50">Free. No sign-up to see your scores.</p>}
        </div>

        {/* The test itself failed (Google busy, timeout, site would not load):
            take their number so the team runs it by hand. */}
        {state === "error" && serviceDown && leadState !== "sent" && (
          <form onSubmit={sendLead} className="mt-2 rounded-3xl bg-[#12301A] p-5 sm:p-6" noValidate>
            <p className="font-montserrat font-black text-lg text-white">We couldn&apos;t finish the test just now.</p>
            <p className="mt-1 text-sm text-white/70">{error} Or leave your number and our SEO team will run it and send you the report.</p>
            {leadFields}
          </form>
        )}
        {state === "error" && serviceDown && leadState === "sent" && thanks(`Our SEO team will run the audit on ${url} and call you with the report.`)}
        </div>
        </div>

        {result && (
          <div ref={resultsRef} className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Scores and speed */}
            <div className="lg:col-span-5">
              <p className="text-sm text-white/65 break-all">
                Mobile results for <span className="text-white font-semibold">{result.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
              </p>
              <div className="mt-6 grid grid-cols-4 gap-2">
                <Dial label="Speed" score={result.scores.performance} />
                <Dial label="SEO" score={result.scores.seo} />
                <Dial label="Access" score={result.scores.accessibility} />
                <Dial label="Quality" score={result.scores.bestPractices} />
              </div>
              <dl className="mt-8 grid grid-cols-2 border-t border-[#244A2C]">
                {[
                  ["Largest content shown", result.metrics.lcp],
                  ["First content shown", result.metrics.fcp],
                  ["Time the page is blocked", result.metrics.tbt],
                  ["Layout shift", result.metrics.cls],
                ].map(([k, v], i) => (
                  <div key={k} className={`py-4 border-b border-[#244A2C] ${i % 2 ? "pl-5 border-l" : "pr-5"}`}>
                    <dt className="text-xs text-white/60">{k}</dt>
                    <dd className="mt-1 font-montserrat font-black text-xl text-white">{v || "n/a"}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Issues and unlock */}
            <div className="lg:col-span-7">
              <h3 className="font-montserrat font-black text-xl text-white">
                {result.issueCount ? `${result.issueCount} things to fix` : "No major issues found"}
              </h3>
              <ol className="mt-4 border-t border-[#244A2C]">
                {result.issues.slice(0, leadState === "sent" ? result.issues.length : SHOWN).map((issue, i) => (
                  <li key={issue.title} className="flex items-start gap-4 py-4 border-b border-[#244A2C]">
                    <span className="w-7 h-7 rounded-full bg-[#FFAE00] text-[#0E2015] flex items-center justify-center shrink-0 font-montserrat font-extrabold text-xs">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-sm sm:text-base text-white leading-snug">{issue.title}</p>
                      <p className="mt-1 text-xs text-[#B6F8DD]/80">{issue.category}</p>
                    </div>
                  </li>
                ))}
              </ol>

              {hidden > 0 && leadState !== "sent" && (
                <form onSubmit={sendLead} className="mt-6 rounded-3xl bg-[#12301A] p-5 sm:p-7" noValidate>
                  <p className="flex items-center gap-2 font-montserrat font-black text-lg text-white">
                    <Lock className="w-4 h-4 text-[#FFAE00]" /> {hidden} more {hidden === 1 ? "issue" : "issues"} and how to fix them
                  </p>
                  <p className="mt-1.5 text-sm text-white/70">Leave your number and our SEO team will send you the full report with a fix list.</p>
                  {leadFields}
                </form>
              )}

              {leadState === "sent" && thanks("Here's the full list above. Our SEO team will call you with the report and a plan to fix it.")}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
