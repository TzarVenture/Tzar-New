"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TechMark } from "@/app/components/brand/BrandUI";
import { DARK_GRADIENT } from "@/app/components/brand/theme";
import { HeroChipArt, type HeroChipName } from "@/legacy-src/components/home/tech/slides/HeroChipArt";

/* "What we build", in the style of the home hero slides: title, round stack
   icons, the real project on its device, then what the service covers. */

const IMG = "/optimized/assets/images/development";

interface Service {
  id: string;
  title: string;
  desc: string;
  /** An icon file, or a brand mark with its colour. */
  stack: { name: string; src?: string; color?: string }[];
  shots: { desktop: string; mobile: string } | { phones: [string, string] };
  points: { art: HeroChipName; text: string }[];
  proof: { name: string; note: string; href: string };
  /** Value selected in the enquiry form. */
  service: string;
}

const icon = (name: string, file: string) => ({ name, src: `/tech-icons/${file}.svg` });

const SERVICES: Service[] = [
  {
    id: "nextjs",
    title: "React and Next.js development",
    desc: "Fast custom websites and web apps with logins, dashboards and your own workflows.",
    stack: [icon("Next.js", "nextjs"), icon("React", "react"), icon("TypeScript", "typescript"), icon("Node.js", "nodejs")],
    shots: { desktop: `${IMG}/adshalaa-desktop.webp`, mobile: `${IMG}/adshalaa-mobile.webp` },
    points: [
      { art: "speed", text: "Fast pages, built for search" },
      { art: "routing", text: "Enquiries go straight to your CRM" },
    ],
    proof: { name: "Adshalaa", note: "Course website in Next.js", href: "/portfolio/adshalaa" },
    service: "React / Next.js development",
  },
  {
    id: "app",
    title: "App development",
    desc: "Mobile apps for your customers or your team, on Android and iPhone.",
    stack: [icon("Flutter", "flutter"), icon("React Native", "react"), icon("Android", "android"), { name: "iOS", color: "#0E2015" }],
    shots: {
      phones: ["/optimized/assets/images/app-dev-mobile-1.webp", "/optimized/assets/images/app-dev-mobile-2.webp"],
    },
    points: [
      { art: "crossplatform", text: "One codebase for both platforms" },
      { art: "push", text: "Push notifications" },
    ],
    proof: { name: "Kaammilega", note: "Jobs platform made for phones", href: "https://kaammilega.com/" },
    service: "App development",
  },
  {
    id: "crm",
    title: "CRM",
    desc: "Every lead, call and follow-up in one place, built around how your team sells.",
    stack: [icon("React", "react"), icon("Next.js", "nextjs"), icon("Node.js", "nodejs"), icon("MongoDB", "mongodb")],
    shots: { desktop: `${IMG}/ay-astute-desktop.webp`, mobile: `${IMG}/ay-astute-mobile.webp` },
    points: [
      { art: "pipeline", text: "Sales pipeline and follow-ups" },
      { art: "analytics", text: "Live dashboard and reports" },
    ],
    proof: { name: "AY Astute Group", note: "CRM for a UAE audit and tax firm", href: "/portfolio/ay-astute-group-crm" },
    service: "CRM",
  },
  {
    id: "erp",
    title: "ERP",
    desc: "Sales, invoices, payments and GST on one system instead of separate sheets.",
    stack: [icon("Next.js", "nextjs"), icon("React", "react"), icon("Node.js", "nodejs"), icon("PostgreSQL", "postgresql")],
    shots: { desktop: `${IMG}/tzar-crm-desktop.webp`, mobile: `${IMG}/tzar-crm-mobile.webp` },
    points: [
      { art: "invoice", text: "Invoices, ledger and GST reports" },
      { art: "routing", text: "Separate access for each team" },
    ],
    proof: { name: "Tzar CRM", note: "Sales and accounts for our four brands", href: "/portfolio/tzar-crm" },
    service: "ERP",
  },
  {
    id: "shopify",
    title: "Shopify",
    desc: "Online stores with a custom theme that your team can update without code.",
    stack: [{ name: "Shopify", color: "#5E8E3E" }],
    shots: { desktop: `${IMG}/leorix-desktop.webp`, mobile: `${IMG}/leorix-mobile.webp` },
    points: [
      { art: "invoice", text: "UPI, card and net banking checkout" },
      { art: "seo", text: "Store SEO and Google indexing" },
    ],
    proof: { name: "Leorix", note: "Sneaker store on Shopify", href: "/portfolio/leorix" },
    service: "Shopify store",
  },
  {
    id: "wordpress",
    title: "WordPress",
    desc: "Company sites and WooCommerce shops that are easy to edit yourself.",
    stack: [
      { name: "WordPress", color: "#21759B" },
      { name: "WooCommerce", color: "#7F54B3" },
    ],
    shots: { desktop: `${IMG}/crownleaf-desktop.webp`, mobile: `${IMG}/crownleaf-mobile.webp` },
    points: [
      { art: "pwa", text: "Designed for phones first" },
      { art: "seo", text: "SEO-ready structure and sitemap" },
    ],
    proof: { name: "Crownleaf", note: "Corporate gifting store", href: "/portfolio/crownleaf" },
    service: "WordPress & WooCommerce",
  },
];

/** The project on its device. Screens are shown whole, never cropped. */
function Device({ shots, name }: { shots: Service["shots"]; name: string }) {
  if ("phones" in shots) {
    return (
      <div className="absolute inset-0 flex items-center justify-center gap-[5%] py-4">
        {shots.phones.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? `${name} on a phone` : ""}
            width={520}
            height={1040}
            className={`h-full w-auto object-contain ${i === 0 ? "-rotate-3" : "rotate-3"}`}
          />
        ))}
      </div>
    );
  }
  return (
    <>
      <Image
        src={shots.desktop}
        alt={`${name} on a computer`}
        width={800}
        height={500}
        className="absolute left-[5%] top-[9%] w-[80%] h-auto rounded-lg border border-[#3A5A40]"
      />
      <Image
        src={shots.mobile}
        alt=""
        width={260}
        height={566}
        className="absolute right-[5%] bottom-[6%] w-[20%] h-auto rounded-[10px] border-[3px] border-[#061309]"
      />
    </>
  );
}

export function ServiceCards({ onEnquire }: { onEnquire: (service: string) => void }) {
  return (
    <section id="what-we-build" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white max-w-xl">
            What we build
          </h2>
          <p className="text-base sm:text-lg text-[#B6F8DD] max-w-md leading-relaxed">Six services, each with a project you can open.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
          {SERVICES.map((s) => {
            const external = s.proof.href.startsWith("http");
            const Arrow = external ? ArrowUpRight : ArrowRight;
            return (
              <article
                key={s.id}
                className="flex flex-col rounded-2xl border border-[#244A2C] bg-[#0C1F12] overflow-hidden hover:border-[#FFAE00] transition-colors duration-300"
              >
                <div className="relative aspect-[16/11]" style={{ background: DARK_GRADIENT }}>
                  <Device shots={s.shots} name={s.proof.name} />
                </div>

                {/* The project shown above */}
                <Link
                  href={s.proof.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center justify-between gap-3 min-h-14 px-5 py-2 border-y border-[#244A2C] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#FFAE00]"
                >
                  <span className="min-w-0 leading-snug">
                    <span className="block text-sm font-bold text-[#FFAE00] group-hover:underline underline-offset-4">{s.proof.name}</span>
                    <span className="block text-[13px] text-white/75">{s.proof.note}</span>
                  </span>
                  <Arrow className="w-4 h-4 text-[#FFAE00] shrink-0" aria-hidden="true" />
                </Link>

                <div className="flex flex-col flex-1 p-5">
                  <h3 className="font-montserrat font-black text-xl leading-tight">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-white/75 leading-relaxed">{s.desc}</p>

                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Built with">
                    {s.stack.map((t) => (
                      <li key={t.name} title={t.name} className="w-9 h-9 rounded-full bg-white flex items-center justify-center">
                        {t.src ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={t.src} alt={t.name} width={20} height={20} loading="lazy" decoding="async" className="w-5 h-5 object-contain" />
                        ) : (
                          <span style={{ color: t.color }}>
                            <TechMark name={t.name} className="w-5 h-5" />
                            <span className="sr-only">{t.name}</span>
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-5 mb-6 space-y-3">
                    {s.points.map((p) => (
                      <li key={p.text} className="flex items-center gap-3">
                        <HeroChipArt name={p.art} />
                        <span className="font-montserrat font-bold text-sm leading-snug">{p.text}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onEnquire(s.service)}
                    className="mt-auto h-12 w-full rounded-xl text-sm font-bold font-montserrat inline-flex items-center justify-center gap-2 tz-btn tz-btn-ghost"
                  >
                    Get a quote <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
