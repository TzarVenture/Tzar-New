"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowDown, Phone, Check, ChevronDown } from 'lucide-react';
import SeoTrafficGrowthChart from '@/legacy-src/components/seo/SeoTrafficGrowthChart';
import { SeoAudit } from '@/legacy-src/components/seo/SeoAudit';
import { SEO_FAQS, SEO_CITIES, type SeoCity } from '@/legacy-src/data/seoPage';
import { ConsistentCTA } from '@/app/components/ui/ConsistentCTA';
import { LeadCaptureForm } from '@/legacy-src/components/ui/LeadCaptureForm';
import { OnSiteScope } from '@/legacy-src/components/seo/OnSiteScope';
import { ClientMarquee } from '@/legacy-src/components/home/tech/ClientMarquee';
import { COMPANY } from '@/data/company';
import { WaveHero, DarkBackdrop, WAVE_CURVE } from "@/app/components/brand/BrandUI";
import { CardIllustration, StepArt, type IllustrationName, type StepName } from "@/app/components/brand/Illustrations";

/* ──────────────────────────────────────────────────────────────────────────
   01. CONTENT
────────────────────────────────────────────────────────────────────────── */

// What we do (cards carry an animated illustration)
const SERVICES: { title: string; desc: string; art: IllustrationName }[] = [
  {
    title: 'Technical SEO',
    desc: 'Audits, crawl fixes, sitemaps and page speed, so Google can read every page.',
    art: 'discover',
  },
  {
    title: 'On-page and content',
    desc: 'Keyword research, titles, headings and articles that match what people search.',
    art: 'serp',
  },
  {
    title: 'Local SEO',
    desc: 'Google Business Profile, citations and city pages to show up in map results.',
    art: 'local',
  },
  {
    title: 'E-commerce SEO',
    desc: 'Product and category pages, schema and feeds for large catalogues.',
    art: 'store',
  },
];

// How we work: a real sequence, so it is numbered
const STEPS: { title: string; desc: string; art: StepName }[] = [
  { title: 'Website audit', desc: 'We check crawling, speed, errors and content across every page.', art: 'audit' },
  { title: 'Competitor analysis', desc: 'We look at who ranks above you, and why.', art: 'competitors' },
  { title: 'Keyword research', desc: 'We find the searches your buyers actually make.', art: 'keywords' },
  { title: 'Benchmarking', desc: 'We set targets against the sites you compete with.', art: 'benchmark' },
  { title: 'On-page optimisation', desc: 'Titles, headings, copy and links tuned for each target page.', art: 'onpage' },
  { title: 'Link building', desc: 'Links from relevant, trusted sites in your niche.', art: 'links' },
  { title: 'Content writing', desc: 'Articles and pages written around search intent.', art: 'content' },
  { title: 'Performance reports', desc: 'Rankings, traffic and conversions, reported on a fixed schedule.', art: 'reports' },
];

// Plans: no published prices, so the keyword count leads each card
interface SeoPlan {
  id: string;
  name: string;
  keywords: number;
  fit: string;
  /** Monthly price, e.g. "₹14,999 / month". Shown once prices are confirmed. */
  price?: string;
  features: string[];
}

type PlanTab = 'national' | 'local' | 'ecom';

const PLAN_TABS: { id: PlanTab; label: string; lead: string }[] = [
  { id: 'national', label: 'National', lead: 'For brands that sell across the country.' },
  { id: 'local', label: 'Local', lead: 'For businesses that serve one city or a few.' },
  { id: 'ecom', label: 'E-commerce', lead: 'For online stores with product catalogues.' },
];

const PLANS: Record<PlanTab, SeoPlan[]> = {
  national: [
    {
      id: 'growth',
      name: 'Growth',
      keywords: 25,
      fit: 'A strong start for a new site.',
      features: [
        'In-depth site analysis',
        'Competition analysis',
        'Title and meta tag optimisation',
        'Monthly ranking and traffic report',
        'Duplicate content check',
        'Header (H1) tag optimisation',
        'Robots.txt and XML sitemap',
        'Search Console and Analytics setup',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      keywords: 40,
      fit: 'On-page work plus links and content.',
      features: [
        'Site analysis and audit',
        'Competition and keyword analysis',
        'Backlinks and content submissions',
        'Ranking report every two weeks',
        'Title, meta and header tag optimisation',
        'Internal link structure',
        'Desktop page speed',
        'Canonical and URL structure fixes',
        'Search Console and Analytics setup',
      ],
    },
    {
      id: 'high-volume',
      name: 'High Volume',
      keywords: 75,
      fit: 'For larger sites with many pages.',
      features: [
        'Full site audit and analysis',
        'Keyword-to-page mapping',
        'Content writing and link building',
        'Performance report every two weeks',
        'Full on-page optimisation (meta, H1, alt tags)',
        'Schema and HTML sitemap',
        'Robots.txt and XML sitemap review',
        'Custom 404 and mobile optimisation',
      ],
    },
    {
      id: 'max',
      name: 'Max',
      keywords: 100,
      fit: 'Our widest national programme.',
      features: [
        'Keyword research and mapping at scale',
        'Full technical and usability analysis',
        'Outreach and backlinks from trusted sites',
        'Ranking report every two weeks',
        'Header status and cache checks',
        'Press release and directory submissions',
        'Conversion analysis reporting',
      ],
    },
  ],
  local: [
    {
      id: 'basic',
      name: 'Basic',
      keywords: 10,
      fit: '5 primary and 5 secondary keywords, 1 location.',
      features: [
        'Local SEO audit',
        'Google Business Profile setup',
        'Local citations and directory listings',
        'Monthly ranking and conversion report',
        'Title, meta and alt tag optimisation',
      ],
    },
    {
      id: 'growth',
      name: 'Growth',
      keywords: 20,
      fit: '10 primary and 10 secondary keywords, 2 locations.',
      features: [
        'Business Profiles for each location',
        'Citations on 60+ directories',
        'Local schema and map coordinates',
        'Calls and leads report every two weeks',
        'Location-based content and alt tags',
        'Internal links and speed fixes',
      ],
    },
    {
      id: 'booster',
      name: 'Booster',
      keywords: 40,
      fit: '20 primary and 20 secondary keywords, 3+ locations.',
      features: [
        'Map results strategy across cities',
        'City landing page optimisation',
        'Review and reputation plan',
        'Tracking for every location, every two weeks',
        'Wider citation network',
        'Local backlinks and directory outreach',
      ],
    },
  ],
  ecom: [
    {
      id: 'nano',
      name: 'Nano',
      keywords: 30,
      fit: '15 focus keywords.',
      features: [
        'Store SEO audit',
        'Product and collection meta tags',
        'Product schema and rich results',
        'Monthly sales and traffic report',
        'Image alt tags and speed',
      ],
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      keywords: 50,
      fit: '25 focus keywords.',
      features: [
        'Store structure and crawl fixes',
        'Category and filter page optimisation',
        'Rankings for buyer keywords',
        'Revenue and traffic report every two weeks',
        'Duplicate content and canonical tags',
        'E-commerce backlinks and submissions',
      ],
    },
    {
      id: 'blast',
      name: 'Blast',
      keywords: 100,
      fit: '50 focus keywords.',
      features: [
        'SEO plan for large catalogues',
        'Product and review schema',
        'Category content and internal links',
        'Growth and conversion report every two weeks',
        'Merchant Center and product feed audit',
        'Backlinks from trusted e-commerce sites',
      ],
    },
    {
      id: 'mega',
      name: 'Mega',
      keywords: 200,
      fit: '100 focus keywords.',
      features: [
        'SEO across every category',
        'High-volume keyword clusters',
        'Speed and Core Web Vitals',
        'Revenue and sales tracking every two weeks',
        'Digital PR and authority backlinks',
        'Dynamic schema and international SEO',
      ],
    },
  ],
};

/* Colour ladder: each step up a tier gets the next brand colour, ending in gold
   for the largest plan. Header, darker wave layer, header text, secondary text,
   tick colour, edge colour. */
type Tone = { head: string; back: string; ink: string; sub: string; accent: string; edge: string };
const TIER_GREEN: Tone = { head: '#244A2C', back: '#1A3820', ink: '#FFFFFF', sub: '#B6F8DD', accent: '#B6F8DD', edge: '#2E5A37' };
const TIER_MINT: Tone = { head: '#B6F8DD', back: '#8ED9BA', ink: '#0E2015', sub: '#1D4224', accent: '#B6F8DD', edge: '#8ED9BA' };
const TIER_PAPER: Tone = { head: '#EFE8E0', back: '#D6CCC0', ink: '#0E2015', sub: '#4A5A4E', accent: '#EFE8E0', edge: '#D6CCC0' };
const TIER_GOLD: Tone = { head: '#FFAE00', back: '#D99200', ink: '#0E2015', sub: '#3B2A00', accent: '#FFAE00', edge: '#FFAE00' };
const toneFor = (i: number, count: number): Tone =>
  (count === 3 ? [TIER_GREEN, TIER_MINT, TIER_GOLD] : [TIER_GREEN, TIER_MINT, TIER_PAPER, TIER_GOLD])[i];
const PLAN_BODY = '#0C1F12';
const SHOWN = 4;

function Tick({ color }: { color: string }) {
  return (
    <span className="mt-px w-5 h-5 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: color, color: '#0E2015' }}>
      <Check className="w-3 h-3" strokeWidth={3.5} />
    </span>
  );
}


const SEO_FORM_SERVICES = [
  'Search Engine Optimization (SEO)',
  'Websites Design & Development',
  'Performance Marketing (PPC)',
  'Social Media (SMO | SMM)',
  'Product Design & 3D Packaging',
];

/* ──────────────────────────────────────────────────────────────────────────
   02. PAGE
────────────────────────────────────────────────────────────────────────── */
const H2 = 'font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white';
const LEAD = 'text-base sm:text-lg text-[#B6F8DD] max-w-md leading-relaxed';

export const SeoServicePage: React.FC<{ city?: SeoCity }> = ({ city }) => {
  const local = city ? SEO_CITIES[city] : null;
  const faqs = local ? [...local.faqs, ...SEO_FAQS] : SEO_FAQS;
  const [tab, setTab] = useState<PlanTab>(city ? 'local' : 'national');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  // Closed cards line up: the visible lists all take the height of the
  // tallest one (some items wrap to two lines in narrow cards).
  useEffect(() => {
    const panel = document.getElementById('plan-panel');
    if (!panel) return;
    const sync = () => {
      const lists = Array.from(panel.querySelectorAll<HTMLElement>('[data-plan-list]'));
      lists.forEach((l) => (l.style.minHeight = ''));
      const max = Math.max(...lists.map((l) => l.offsetHeight));
      lists.forEach((l) => (l.style.minHeight = `${max}px`));
    };
    sync();
    const ro = new ResizeObserver(sync);
    ro.observe(panel);
    return () => ro.disconnect();
  }, [tab]);

  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  const scrollToForm = () => {
    document.getElementById('Contactform')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const tel = `tel:${COMPANY.phone.replace(/\s+/g, '')}`;
  const plans = PLANS[tab];
  const activeTab = PLAN_TABS.find((t) => t.id === tab)!;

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

            {/* ── Left: heading, actions, traffic chart ── */}
            <div className="lg:col-span-7 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-mono tracking-wider mb-4 sm:mb-5 text-[#FFAE00] uppercase">
                <Link href="/" className="hover:underline opacity-80 hover:opacity-100">Home</Link>
                <span className="opacity-40">/</span>
                <Link href="/services" className="hover:underline opacity-80 hover:opacity-100">Services</Link>
                <span className="opacity-40">/</span>
                {local ? (
                  <>
                    <Link href="/search-engine-optimization-services" className="hover:underline opacity-80 hover:opacity-100">SEO</Link>
                    <span className="opacity-40">/</span>
                    <span className="text-white font-bold">{local.name}</span>
                  </>
                ) : (
                  <span className="text-white font-bold">SEO</span>
                )}
              </nav>

              <h1 className="font-montserrat font-black text-[2rem] sm:text-5xl lg:text-[3rem] text-white tracking-tight leading-[1.05]">
                {local ? local.h1 : 'SEO that brings customers.'}
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#B6F8DD] leading-relaxed max-w-xl">
                {local ? local.sub : 'Technical, local and e-commerce SEO, with clear reports.'}
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a href="#packages-pricing" className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
                  See plans <ArrowDown className="w-4 h-4" />
                </a>
                <a href={tel} aria-label={`Call ${COMPANY.phone}`} className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
                  <Phone className="w-4 h-4" /> <span className="sm:hidden">Call us</span><span className="hidden sm:inline">Call {COMPANY.phone}</span>
                </a>
              </div>

              <div className="mt-6 sm:mt-7 w-full">
                <SeoTrafficGrowthChart />
              </div>
            </div>

            {/* ── Right: audit form ── */}
            <div id="Contactform" className="lg:col-span-5 flex justify-center items-center w-full mt-4 lg:mt-0 scroll-mt-24">
              <div id="lead-form" className="w-full max-w-md scroll-mt-24">
                <LeadCaptureForm
                  title="Claim your free SEO audit"
                  titleColor="#FFAE00"
                  bgColor="#0E2015"
                  textColor="#FFFFFF"
                  buttonBgColor="#1D4224"
                  buttonTextColor="#FFFFFF"
                  defaultService="Search Engine Optimization (SEO)"
                  serviceOptions={SEO_FORM_SERVICES}
                  noBorder={true}
                />
              </div>
            </div>

          </div>
        </div>
      </WaveHero>

      <SeoAudit />

      {/* ── What we do ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
            <h2 className={`${H2} max-w-xl`}>What we do</h2>
            <p className={LEAD}>Everything it takes to rank, from the code to the content.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {SERVICES.map((s) => (
              <article
                key={s.title}
                tabIndex={-1}
                className="group rounded-2xl border border-[#244A2C] bg-[#0C1F12] p-3 hover:border-[#FFAE00] transition-colors duration-300"
              >
                <CardIllustration name={s.art} />
                <div className="px-1.5 pt-4 pb-2">
                  <h3 className="font-montserrat font-black text-lg leading-tight">{s.title}</h3>
                  <p className="mt-2 text-sm text-white/75 leading-relaxed">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── How we work: one path, art drawn large on the page ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-12 sm:mb-16">
            <h2 className={`${H2} max-w-xl`}>How we work</h2>
            <p className={LEAD}>Eight steps, from the first audit to the regular report.</p>
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 lg:gap-y-16 gap-x-8">
            {STEPS.map((step, i) => {
              const last = i === STEPS.length - 1;
              const rowEnd = i % 4 === 3;
              return (
                <li key={step.title} className="relative flex gap-5 sm:flex-col sm:items-center sm:gap-0 sm:text-center">
                  {/* Path to the next step: down on phones, across between centred art on desktop */}
                  {!last && (
                    <span aria-hidden="true" className="sm:hidden absolute left-[43px] top-[96px] -bottom-9 border-l-2 border-dashed border-[#2E5A37]" />
                  )}
                  {!rowEnd && (
                    <span aria-hidden="true" className="hidden lg:block absolute top-[60px] left-[calc(50%+76px)] right-[calc(-50%+44px)] border-t-2 border-dashed border-[#2E5A37]" />
                  )}
                  <StepArt name={step.art} className="w-[88px] h-[88px] sm:w-[104px] sm:h-[104px] lg:w-[120px] lg:h-[120px] shrink-0" />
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

      {/* ── What's included ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-14">
            <h2 className={`${H2} max-w-xl`}>What&apos;s included</h2>
            <p className={LEAD}>Fixes on your site, work around the web, and reports that show what moved.</p>
          </div>
          <OnSiteScope />
        </div>
      </section>

      {/* ── Plans ── */}
      <section id="packages-pricing" className="py-16 sm:py-20 lg:py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div>
              <h2 className={`${H2} max-w-xl`}>SEO plans</h2>
              <p className={`mt-4 ${LEAD}`}>{activeTab.lead} Pricing depends on your market, so ask us for a quote.</p>
            </div>

            <div role="tablist" aria-label="Plan type" className="self-start lg:self-auto inline-flex p-1.5 rounded-2xl bg-[#0C1F12] border border-[#244A2C]">
              {PLAN_TABS.map((t) => {
                const on = t.id === tab;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    id={`tab-${t.id}`}
                    aria-selected={on}
                    aria-controls="plan-panel"
                    onClick={() => setTab(t.id)}
                    className={`h-10 px-3 min-[380px]:px-4 sm:px-5 whitespace-nowrap rounded-xl font-montserrat font-bold text-sm transition-colors duration-200 cursor-pointer ${
                      on ? 'bg-[#FFAE00] text-[#0E2015]' : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Every card shows the same number of items, so closed cards line up;
              items-start lets an opened card grow without stretching the others. */}
          <div
            id="plan-panel"
            role="tabpanel"
            aria-labelledby={`tab-${tab}`}
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 items-start max-w-md md:max-w-none mx-auto ${plans.length === 3 ? 'lg:grid-cols-3' : 'xl:grid-cols-4'}`}
          >
            {plans.map((plan, i) => {
              const key = `${tab}-${plan.id}`;
              const open = !!expanded[key];
              const tone = toneFor(i, plans.length);
              return (
                <article
                  key={key}
                  className="relative flex flex-col rounded-[28px] overflow-hidden border-2"
                  style={{ backgroundColor: PLAN_BODY, borderColor: tone.edge }}
                >
                  {/* Header */}
                  <div className="relative px-7 pt-8 pb-14 sm:pb-16" style={{ backgroundColor: tone.head, color: tone.ink }}>
                    <h3 className="font-montserrat font-black text-xl sm:text-2xl leading-tight">{plan.name}</h3>
                    <p className="mt-1.5 text-sm font-medium min-h-10" style={{ color: tone.sub }}>{plan.fit}</p>
                    <p className="mt-5 flex items-baseline gap-2">
                      <span className="font-montserrat font-black text-5xl tracking-tight leading-none">{plan.keywords}</span>
                      <span className="text-sm font-semibold">keywords</span>
                    </p>
                    {plan.price && <p className="mt-3 font-montserrat font-bold text-lg">{plan.price}</p>}

                    {/* Two-layer wave into the body */}
                    <svg
                      viewBox="0 0 1440 100"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-px w-full h-10 sm:h-12"
                    >
                      <path d={`${WAVE_CURVE} L1440,100 L0,100 Z`} transform="translate(0 -22)" fill={tone.back} />
                      <path d={`${WAVE_CURVE} L1440,100 L0,100 Z`} fill={PLAN_BODY} />
                      <path d={WAVE_CURVE} fill="none" stroke={tone.head === '#FFAE00' ? '#B6F8DD' : '#FFAE00'} strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                    </svg>
                  </div>

                  {/* Body: the button sits at the bottom of every card */}
                  <div className="flex flex-col flex-1 px-7 pt-4 pb-8">
                    <ul data-plan-list className="space-y-3.5 text-sm">
                      {plan.features.slice(0, SHOWN).map((f) => (
                        <li key={f} className="flex items-start gap-3 leading-snug">
                          <Tick color={tone.accent} />
                          <span className="text-white/90">{f}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.features.length > SHOWN && (
                      <>
                        <div
                          id={`more-${key}`}
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                        >
                          <div className="overflow-hidden">
                            <ul className="pt-3.5 space-y-3.5 text-sm">
                              {plan.features.slice(SHOWN).map((f) => (
                                <li key={f} className="flex items-start gap-3 leading-snug">
                                  <Tick color={tone.accent} />
                                  <span className="text-white/90">{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))}
                          aria-expanded={open}
                          aria-controls={`more-${key}`}
                          className="mt-5 self-start inline-flex items-center gap-1.5 text-sm font-semibold underline-offset-4 hover:underline cursor-pointer"
                          style={{ color: tone.accent }}
                        >
                          {open ? 'Show less' : `See all ${plan.features.length} inclusions`}
                          <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                        </button>
                      </>
                    )}

                    <div className="mt-auto pt-8">
                      <button
                        type="button"
                        onClick={scrollToForm}
                        className={`h-12 w-full rounded-full text-sm font-bold font-montserrat inline-flex items-center justify-center gap-2 tz-btn tz-btn-ghost`}
                      >
                        Get pricing <ArrowRight className="w-4 h-4" />
                      </button>
                      <a href={tel} className="mt-3 block text-center text-sm text-white/65 hover:text-white hover:underline underline-offset-4">
                        or call {COMPANY.phone}
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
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
            <p className={`mt-4 ${LEAD}`}>Timing, reports, access and pricing.</p>
          </div>
          <div className="lg:col-span-8 border-t border-[#244A2C]">
            {faqs.map((faq) => {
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
        title="Ready to grow your search traffic?"
        description="Send us your website. We'll audit it for free and come back with a plan."
        primaryText="Get a free audit"
        primaryHref="/contact"
        secondaryText="See our work"
        secondaryHref="/portfolio"
      />
    </div>
  );
};
