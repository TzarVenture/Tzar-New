"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDown, Phone, Check, ChevronDown } from 'lucide-react';
import { ConsistentCTA } from '@/app/components/ui/ConsistentCTA';
import { LeadCaptureForm } from '@/legacy-src/components/ui/LeadCaptureForm';
import { ClientMarquee } from '@/legacy-src/components/home/tech/ClientMarquee';
import { COMPANY } from '@/data/company';
import { WaveHero, DarkBackdrop } from '@/app/components/brand/BrandUI';
import { DesignArt, DesignStepArt, type DesignStepName } from '@/legacy-src/components/graphic-design/DesignArt';
import { DESIGN_CATEGORIES, DESIGN_FAQS } from '@/legacy-src/data/graphicDesignPage';

/* ──────────────────────────────────────────────────────────────────────────
   01. CONTENT
────────────────────────────────────────────────────────────────────────── */

// How we work: a real sequence, so it is numbered
const STEPS: { title: string; desc: string; art: DesignStepName }[] = [
  { title: 'Brief', desc: 'You tell us what it is for, who it speaks to and where it will be used.', art: 'brief' },
  { title: 'Research and moodboard', desc: 'We look at your market and agree a direction for colour, type and style.', art: 'moodboard' },
  { title: 'First concepts', desc: 'You see a few different routes, each one designed properly, not sketched.', art: 'concepts' },
  { title: 'Feedback and changes', desc: 'We refine the one you pick, in the rounds agreed in your quote.', art: 'revise' },
  { title: 'Final files', desc: 'Source files, print-ready PDFs and web formats, named and organised.', art: 'deliver' },
];

// Every project ends with these
const INCLUDED = [
  'Original artwork drawn for you, never a template',
  'Editable source files in Illustrator, Photoshop or Figma',
  'Print-ready PDFs with bleed and crop marks',
  'Web formats: SVG, PNG and WebP',
  'Colour codes for print and screen (CMYK, RGB, HEX)',
  'Full rights to use the final artwork',
];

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
  const [tab, setTab] = useState(DESIGN_CATEGORIES[0].id);
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const galleryRef = useRef<HTMLDivElement>(null);

  // Old links such as /graphic-designing#print-design open that tab.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (DESIGN_CATEGORIES.some((c) => c.id === id)) {
      setTab(id);
      document.getElementById('what-we-design')?.scrollIntoView({ block: 'start' });
    }
  }, []);

  // Touch screens: a card's drawing plays while the card is on screen
  // (mouse users get it on hover; see .gd-art in brand.css).
  useEffect(() => {
    const root = galleryRef.current;
    if (!root || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => ((e.target as HTMLElement).dataset.inview = e.isIntersecting ? 'true' : 'false')),
      { threshold: 0.6 }
    );
    root.querySelectorAll('.gd-card').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = DESIGN_CATEGORIES[(i + step + DESIGN_CATEGORIES.length) % DESIGN_CATEGORIES.length];
    setTab(next.id);
    tabRefs.current[next.id]?.focus();
  };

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
                <a href="#what-we-design" className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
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

      {/* ── What we design: one tab per kind of work, every item drawn ── */}
      <section id="what-we-design" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8 sm:mb-10">
            <h2 className={`${H2} max-w-xl`}>What we design</h2>
            <p className={LEAD}>Fifty-nine kinds of work, from a business card to a trade show booth.</p>
          </div>

          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Kind of design" className="inline-flex p-1.5 rounded-2xl bg-[#0C1F12] border border-[#244A2C]">
              {DESIGN_CATEGORIES.map((c, i) => {
                const on = c.id === tab;
                return (
                  <button
                    key={c.id}
                    ref={(el) => { tabRefs.current[c.id] = el; }}
                    type="button"
                    role="tab"
                    id={`tab-${c.id}`}
                    aria-selected={on}
                    aria-controls={`panel-${c.id}`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(c.id)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={`pf-chip h-10 px-4 sm:px-5 whitespace-nowrap rounded-xl font-montserrat font-bold text-sm transition-colors duration-200 cursor-pointer ${
                      on ? 'bg-[#FFAE00] text-[#0E2015]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {c.label}
                    <span className={`ml-2 font-semibold ${on ? 'text-[#0E2015]/60' : 'text-white/40'}`}>{c.items.length}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Every panel stays in the page for search engines; only the open one shows. */}
          <div ref={galleryRef} className="mt-8 sm:mt-10">
            {DESIGN_CATEGORIES.map((c) => (
              <div key={c.id} id={`panel-${c.id}`} role="tabpanel" aria-labelledby={`tab-${c.id}`} hidden={c.id !== tab}>
                <h3 className="sr-only">{c.label}</h3>
                <p className="text-base text-white/80 leading-relaxed max-w-2xl">{c.lead}</p>

                <ul className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
                  {c.items.map((item) => (
                    <li
                      key={item.title}
                      tabIndex={0}
                      className="gd-card group rounded-2xl border border-[#244A2C] bg-[#0C1F12] p-2 sm:p-2.5 hover:border-[#FFAE00] focus-visible:border-[#FFAE00] focus-visible:outline-none transition-colors duration-300"
                    >
                      <DesignArt name={item.art} />
                      <p className="px-1 pt-3 pb-1.5 font-montserrat font-bold text-sm sm:text-[15px] leading-snug text-white">{item.title}</p>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost"
                  >
                    Get a quote <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-sm text-white/60">Need something not listed? Ask us; if it is designed, we design it.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 sm:mb-16">
            <h2 className={`${H2} max-w-xl`}>How we work</h2>
            <p className={LEAD}>Five steps from your brief to files you can print and publish.</p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-y-10 lg:gap-y-0 gap-x-8">
            {STEPS.map((step, i) => {
              const last = i === STEPS.length - 1;
              return (
                <li key={step.title} className="relative flex gap-5 sm:flex-col sm:items-center sm:gap-0 sm:text-center">
                  {!last && (
                    <span aria-hidden="true" className="sm:hidden absolute left-[43px] top-[96px] -bottom-9 border-l-2 border-dashed border-[#2E5A37]" />
                  )}
                  {!last && (
                    <span aria-hidden="true" className="hidden lg:block absolute top-[52px] left-[calc(50%+64px)] right-[calc(-50%+36px)] border-t-2 border-dashed border-[#2E5A37]" />
                  )}
                  <DesignStepArt name={step.art} className="w-[88px] h-[88px] sm:w-[96px] sm:h-[96px] lg:w-[104px] lg:h-[104px] shrink-0" />
                  <div className="pt-1 sm:pt-0 sm:mt-6 sm:flex sm:flex-col sm:items-center">
                    <span className="font-montserrat font-black text-sm text-[#FFAE00]">{String(i + 1).padStart(2, '0')}</span>
                    <h3 className="mt-1.5 font-montserrat font-bold text-lg leading-snug text-white">{step.title}</h3>
                    <p className="mt-2 text-sm text-white/70 leading-relaxed max-w-xs">{step.desc}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── What you get ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4">
            <h2 className={H2}>What you get</h2>
            <p className={`mt-4 ${LEAD}`}>Every project ends with files your printer, developer and team can use straight away.</p>
          </div>
          <ul className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[#244A2C]">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3.5 py-5 border-b border-[#244A2C]">
                <span className="mt-0.5 w-6 h-6 rounded-full bg-[#FFAE00] text-[#0E2015] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" strokeWidth={3.5} />
                </span>
                <span className="text-base text-white/90 leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Clients ── */}
      <div className="pt-6 pb-10 sm:pb-14">
        <ClientMarquee />
        <div className="flex justify-center px-4">
          <Link href="/our-client" className="h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
            See all clients <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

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
