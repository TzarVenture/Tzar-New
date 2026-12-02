"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDown, Phone, Check, ChevronDown } from 'lucide-react';
import { ConsistentCTA } from '@/app/components/ui/ConsistentCTA';
import { LeadCaptureForm } from '@/legacy-src/components/ui/LeadCaptureForm';
import { COMPANY } from '@/data/company';
import { WaveHero, DarkBackdrop } from '@/app/components/brand/BrandUI';
import { DesignArt, StudioBoard } from '@/legacy-src/components/graphic-design/DesignArt';
import { LogoMarquee } from '@/legacy-src/components/graphic-design/LogoMarquee';
import { useIsOnScreen } from '@/legacy-src/components/home/tech/useIsOnScreen';
import { DESIGN_CATEGORIES, DESIGN_FAQS } from '@/legacy-src/data/graphicDesignPage';

/* ──────────────────────────────────────────────────────────────────────────
   01. CONTENT
────────────────────────────────────────────────────────────────────────── */

// The three things every design comes with (from the original page)
const PROMISES = ['Custom artwork, drawn for you', 'Ready for print and screen', 'Source files included'];

// Form values are left exactly as before; they route leads in the CRM.
const DESIGN_FORM_SERVICES = [
  'Logo & Brand Identity',
  'Websites Design & Development',
  'Product Design & 3D Packaging',
  'Performance Marketing (PPC)',
  'Social Media (SMO | SMM)',
  'Search Engine Optimization (SEO)',
];

/* ──────────────────────────────────────────────────────────────────────────
   02. PAGE
────────────────────────────────────────────────────────────────────────── */
const H2 = 'font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white';
const LEAD = 'text-base sm:text-lg text-[#B6F8DD] max-w-md leading-relaxed';

export const GraphicDesigningPage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const servicesRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const boardOffscreen = !useIsOnScreen(boardRef, '200px 0px');

  // Touch screens: a card's drawing plays while the card is on screen
  // (mouse users get it on hover; see .gd-art in brand.css).
  useEffect(() => {
    const root = servicesRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.inview = e.isIntersecting ? 'true' : 'false')),
      { threshold: 0.6 }
    );
    root.querySelectorAll('.gd-card').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const scrollToForm = () => {
    document.getElementById('Contactform')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tel = `tel:${COMPANY.phone.replace(/\s+/g, '')}`;

  return (
    <div className="relative isolate text-white min-h-screen selection:bg-[#FFAE00] selection:text-[#0E2015] overflow-x-clip">
      <DarkBackdrop />

      <WaveHero
        className="relative w-full min-h-[90vh] pt-28 sm:pt-32 lg:pt-36 pb-0 bg-[#061309]"
        style={{
          backgroundColor: '#061309',
          backgroundImage: 'radial-gradient(ellipse 85% 70% at 75% 30%, #1B4D25 0%, #0E2914 45%, #061309 80%, #030A05 100%)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none z-0">
          <div
            className="absolute inset-0 opacity-[0.08]"
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.22) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.22) 1px, transparent 1px)
              `,
              backgroundSize: '32px 32px',
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-6 sm:pb-8 lg:pb-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

            {/* ── Left: heading, actions, studio picture ── */}
            <div className="lg:col-span-7 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-mono tracking-wider mb-4 sm:mb-5 text-[#FFAE00] uppercase">
                <Link href="/" className="hover:underline opacity-80 hover:opacity-100">Home</Link>
                <span className="opacity-40">/</span>
                <Link href="/services" className="hover:underline opacity-80 hover:opacity-100">Services</Link>
                <span className="opacity-40">/</span>
                <span className="text-white font-bold">Graphic Design</span>
              </nav>

              <h1 className="font-montserrat font-black text-[2rem] sm:text-5xl lg:text-[3rem] text-white tracking-tight leading-[1.05]">
                Graphic design people remember.
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#B6F8DD] leading-relaxed max-w-xl">
                Logos, print, packaging, web and social graphics, drawn by our in-house designers.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a href="#logo-branding" className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
                  See what we design <ArrowDown className="w-4 h-4" />
                </a>
                <a href={tel} aria-label={`Call ${COMPANY.phone}`} className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
                  <Phone className="w-4 h-4" /> <span className="sm:hidden">Call us</span><span className="hidden sm:inline">Call {COMPANY.phone}</span>
                </a>
              </div>

              {/* Studio picture on a lit disc, so its dark desk and chair stand off the background */}
              <div className="relative mt-6 sm:mt-8 w-full max-w-[560px]">
                <div aria-hidden="true" className="absolute inset-x-0 top-0 bottom-[8.5%] overflow-hidden">
                  <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2 w-[76%] aspect-square rounded-full bg-[#12301A] border border-[#244A2C]" />
                </div>
                <div aria-hidden="true" className="absolute left-[6%] right-[6%] bottom-[8.5%] h-px bg-[#2E5A37]" />
                <Image
                  src="/assets/images/graphic_designing.webp"
                  alt="A Tzar designer working on a brand layout at a studio desk"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(max-width: 640px) 92vw, 560px"
                  className="relative w-full h-auto"
                />
              </div>
            </div>

            {/* ── Right: consultation form ── */}
            <div id="Contactform" className="lg:col-span-5 flex justify-center items-center w-full mt-4 lg:mt-0 scroll-mt-24">
              <div id="lead-form" className="w-full max-w-md scroll-mt-24">
                <LeadCaptureForm
                  title="Claim your free design consultation"
                  titleColor="#FFAE00"
                  bgColor="#0E2015"
                  textColor="#FFFFFF"
                  buttonBgColor="#1D4224"
                  buttonTextColor="#FFFFFF"
                  defaultService="Logo & Brand Identity"
                  serviceOptions={DESIGN_FORM_SERVICES}
                  noBorder={true}
                />
              </div>
            </div>

          </div>
        </div>
      </WaveHero>

      {/* ── Intro: what we do, with a logo being built on the board ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h2 className={`${H2} max-w-xl`}>Ideas, turned into designs that work.</h2>
            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              Good design does more than look nice. It tells people who you are, earns their trust and makes the next step obvious.
            </p>
            <p className="mt-4 text-base text-white/70 leading-relaxed max-w-xl">
              From your logo and brand colours to brochures, packaging, web pages and social posts, we plan every piece around what it has to do, then draw it with care for colour, type and detail.
            </p>

            <ul className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-x-7 gap-y-3">
              {PROMISES.map((p) => (
                <li key={p} className="flex items-center gap-2.5 text-sm sm:text-base font-semibold text-white">
                  <span className="w-5 h-5 rounded-full bg-[#FFAE00] text-[#0E2015] flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" strokeWidth={3.5} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={scrollToForm}
              className="mt-8 h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary"
            >
              Get a free consultation <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div ref={boardRef} className={`lg:col-span-6${boardOffscreen ? ' is-offscreen' : ''}`}>
            <StudioBoard className="w-full max-w-[560px] mx-auto" />
          </div>
        </div>
      </section>

      {/* ── One section per kind of work, every item drawn ── */}
      <div ref={servicesRef}>
        {DESIGN_CATEGORIES.map((c) => (
          <section key={c.id} id={c.id} className="py-8 sm:py-10 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="border-t border-[#244A2C] pt-12 sm:pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10">
                <h2 className={`${H2} max-w-xl`}>{c.label}</h2>
                <p className={LEAD}>{c.lead}</p>
              </div>

              <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8">
                {c.items.map((item) => (
                  <li key={item.title} tabIndex={0} className="gd-card group rounded-2xl focus-visible:outline-none">
                    <DesignArt
                      name={item.art}
                      className="border border-[#244A2C] group-hover:border-[#FFAE00] group-focus-visible:border-[#FFAE00] transition-colors duration-300"
                    />
                    <h3 className="mt-3 px-0.5 font-montserrat font-bold text-sm sm:text-base leading-snug text-white">{item.title}</h3>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={scrollToForm}
                className="mt-10 h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost"
              >
                Enquire about {c.label.toLowerCase()} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        ))}
      </div>

      {/* ── Clients ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border-t border-[#244A2C] pt-12 sm:pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
            <h2 className={`${H2} max-w-xl`}>Brands that trust us</h2>
            <p className={LEAD}>National names and local favourites, across retail, education, finance and events.</p>
          </div>
        </div>
        <LogoMarquee />
        <div className="mt-10 flex justify-center px-4">
          <Link href="/our-client" className="h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
            See all clients <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className={H2}>Common questions</h2>
            <p className={`mt-4 ${LEAD}`}>Cost, timing, files and changes.</p>
          </div>
          <div className="lg:col-span-8 border-t border-[#244A2C]">
            {DESIGN_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border-b border-[#244A2C]">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))}
                    aria-expanded={isOpen}
                    className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 cursor-pointer group"
                  >
                    <span className="font-montserrat font-bold text-base sm:text-lg text-white">{faq.question}</span>
                    <span
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200 ${isOpen ? 'bg-[#FFAE00] text-[#0E2015]' : 'bg-[#12301A] text-white group-hover:bg-[#1D4224]'}`}
                    >
                      <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                    </span>
                  </button>
                  {isOpen && <p className="pb-6 pr-12 text-sm sm:text-base text-white/75 leading-relaxed">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ConsistentCTA
        title="Have something to design?"
        description="Tell us what you need. We'll come back with ideas, a timeline and a fixed quote."
        primaryText="Get a free consultation"
        primaryHref="/contact"
        secondaryText="See our work"
        secondaryHref="/portfolio"
      />
    </div>
  );
};
