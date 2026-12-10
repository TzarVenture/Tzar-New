"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

/* Home page entry to the free SEO audit: one compact row. Type a site and
   the SEO page opens with the audit already running for it. Without
   JavaScript the form still submits to the SEO page with ?site=. */

const AUDIT_PAGE = "/search-engine-optimization-services";

export function HomeSeoAudit() {
  const router = useRouter();
  const [site, setSite] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = site.trim();
    router.push(value ? `${AUDIT_PAGE}?site=${encodeURIComponent(value)}#free-audit` : `${AUDIT_PAGE}#free-audit`);
  };

  return (
    <section aria-labelledby="home-seo-audit" className="relative py-6 sm:py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#244A2C] bg-[#0C1F12]/85 px-4 py-5 sm:px-6 lg:px-7 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
          <div className="lg:flex-1 min-w-0">
            <h2 id="home-seo-audit" className="font-montserrat font-black text-lg sm:text-xl tracking-tight text-white">
              Free SEO audit for your website
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-white/70 leading-relaxed">
              Google speed, SEO and mobile scores in under a minute. No sign-up.{" "}
              <Link href={AUDIT_PAGE} className="font-semibold text-[#B6F8DD] underline underline-offset-4 hover:text-[#FFAE00]">
                Our SEO services
              </Link>
            </p>
          </div>

          <form action={AUDIT_PAGE} method="get" onSubmit={submit} className="flex flex-col sm:flex-row gap-2.5 lg:w-[520px] shrink-0">
            <label htmlFor="home-audit-site" className="sr-only">Your website address</label>
            <input
              id="home-audit-site"
              name="site"
              type="text"
              inputMode="url"
              autoComplete="url"
              placeholder="yourbrand.com"
              value={site}
              onChange={(e) => setSite(e.target.value)}
              className="w-full sm:flex-1 min-w-0 h-12 shrink-0 rounded-xl bg-[#061309] border-2 border-[#244A2C] px-4 font-montserrat font-semibold text-sm sm:text-base text-white placeholder:text-white/35 outline-none focus:border-[#FFAE00] transition-colors"
            />
            <button
              type="submit"
              className="h-12 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center justify-center gap-2 whitespace-nowrap tz-btn tz-btn-primary"
            >
              Run free SEO audit <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
