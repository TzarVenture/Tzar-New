"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { FAQS, PRICING_PACKAGES, WebsiteDevelopmentPage } from "@/legacy-src/pages/WebsiteDevelopmentPage";
import { DevelopmentLeadForm } from "./DevelopmentLeadForm";
import { ServiceCards } from "./ServiceCards";
import { EXTRA_PACKAGES, PACKAGE_SERVICE } from "./packages";
import "./development.css";

const PACKAGES = [...PRICING_PACKAGES, ...EXTRA_PACKAGES];

// Apps, CRMs and ERPs are on this page too, so these answers say "website" where they mean it.
const PAGE_FAQS = FAQS.map((f) => {
  if (f.id === 3) return { ...f, answer: f.answer.replace("Every package sets up", "Every website package sets up") };
  if (f.id === 4) return { ...f, answer: `${f.answer} Apps, CRMs and ERPs depend on what you need, so we give you dates with the quote.` };
  return f;
});

const tel = `tel:${COMPANY.phone.replace(/[^0-9+]/g, "")}`;
const whatsapp = `https://wa.me/${COMPANY.whatsapp}`;

function goToForm() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("Contactform")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Phones and tablets: the form, a call or WhatsApp, one tap away. Appears once the form has scrolled past. */
function ActionBar({ hidden }: { hidden: boolean }) {
  return (
    <div
      data-hidden={hidden}
      className="dev-bar lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#244A2C] bg-[#0E2015] px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <div className="max-w-2xl mx-auto flex items-center gap-2.5">
        <button
          type="button"
          onClick={goToForm}
          className="h-12 flex-1 rounded-xl text-[15px] font-bold font-montserrat inline-flex items-center justify-center gap-2 tz-btn tz-btn-primary"
        >
          Get a quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
        <a href={tel} aria-label={`Call ${COMPANY.phone}`} className="w-12 h-12 rounded-xl shrink-0 inline-flex items-center justify-center tz-btn tz-btn-ghost">
          <Phone className="w-5 h-5" aria-hidden="true" />
        </a>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp us"
          className="w-12 h-12 rounded-xl shrink-0 inline-flex items-center justify-center tz-btn tz-btn-ghost"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </div>
  );
}

export function DevelopmentLanding() {
  const [service, setService] = useState("");
  const [pastForm, setPastForm] = useState(false);

  // Tells development.css which page this is and when the form is on screen.
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-dev-landing", "");
    const form = document.getElementById("Contactform");
    const io = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1]; // A fast scroll can queue several; the last one is current.
      setPastForm(!e.isIntersecting && e.boundingClientRect.top < 0);
      root.toggleAttribute("data-dev-form-visible", e.isIntersecting);
    });
    if (form) io.observe(form);
    return () => {
      io.disconnect();
      root.removeAttribute("data-dev-landing");
      root.removeAttribute("data-dev-form-visible");
    };
  }, []);

  const enquireAbout = (name: string) => {
    setService(name);
    goToForm();
  };

  return (
    <>
      <WebsiteDevelopmentPage
        buildSection={<ServiceCards onEnquire={enquireAbout} />}
        heroForm={<DevelopmentLeadForm service={service} onServiceChange={setService} />}
        heroText={{ crumb: "Development", title: "Websites, apps, CRM and ERP.", line: "Built around your business, with 1 year of free support." }}
        packages={PACKAGES}
        pricingLead="One fixed fee with a year of free support. App, CRM and ERP prices are starting prices."
        highlightSupport
        onChoosePackage={(id) => enquireAbout(PACKAGE_SERVICE[id] ?? "")}
        faqs={PAGE_FAQS}
        ctaHref="#Contactform"
      />
      <ActionBar hidden={!pastForm} />
    </>
  );
}
