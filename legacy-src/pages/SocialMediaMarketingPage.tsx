"use client";

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowDown, Phone, Check, ChevronDown } from 'lucide-react';
import { ConsistentCTA } from '@/app/components/ui/ConsistentCTA';
import { LeadCaptureForm } from '@/legacy-src/components/ui/LeadCaptureForm';
import { COMPANY } from '@/data/company';
import { WaveHero, DarkBackdrop } from '@/app/components/brand/BrandUI';
import { SocialArt, FeedBoard } from '@/legacy-src/components/social-media/SocialArt';
import { LogoMarquee } from '@/legacy-src/components/graphic-design/LogoMarquee';
import { useIsOnScreen } from '@/legacy-src/components/home/tech/useIsOnScreen';
import { SMM_GOALS, SMM_BENEFITS, SMM_PRACTICES, SMM_FAQS } from '@/legacy-src/data/socialMediaPage';

/* ──────────────────────────────────────────────────────────────────────────
   01. CONTENT
────────────────────────────────────────────────────────────────────────── */

const PROMISES = ['Audience growth', 'Content strategy', 'Active engagement'];

// Form values are left exactly as before; they route leads in the CRM.
const SMM_FORM_SERVICES = [
  'Social Media (SMO | SMM)',
  'Performance Marketing (PPC)',
  'Websites Design & Development',
  'Search Engine Optimization (SEO)',
  'Logo & Brand Identity',
  'Product Design & 3D Packaging',
];

/* ──────────────────────────────────────────────────────────────────────────
   02. PAGE
────────────────────────────────────────────────────────────────────────── */
const H2 = 'font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white';
const LEAD = 'text-base sm:text-lg text-[#B6F8DD] max-w-md leading-relaxed';
const CARD = 'gd-card group rounded-xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#FFAE00]';
const CARD_TITLE = 'font-montserrat font-bold text-base sm:text-lg leading-snug text-white group-hover:text-[#FFAE00] transition-colors duration-200';
const CARD_TEXT = 'mt-2 text-sm sm:text-base text-white/70 leading-relaxed';

function SectionHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="border-t border-[#244A2C] pt-12 sm:pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
      <h2 className={`${H2} max-w-xl`}>{title}</h2>
      <p className={LEAD}>{lead}</p>
    </div>
  );
}

export const SocialMediaMarketingPage: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);
  const cardsRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const boardOffscreen = !useIsOnScreen(boardRef, '200px 0px');

  // Touch screens: a drawing plays while it is on screen
  // (mouse users get it on hover; see .gd-art in brand.css).
  useEffect(() => {
    const root = cardsRef.current;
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

            {/* ── Left: heading, actions, picture ── */}
            <div className="lg:col-span-7 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs sm:text-sm font-mono tracking-wider mb-4 sm:mb-5 text-[#FFAE00] uppercase">
                <Link href="/" className="hover:underline opacity-80 hover:opacity-100">Home</Link>
                <span className="opacity-40">/</span>
                <Link href="/services" className="hover:underline opacity-80 hover:opacity-100">Services</Link>
                <span className="opacity-40">/</span>
                <span className="text-white font-bold">Social Media Marketing</span>
              </nav>

              <h1 className="font-montserrat font-black text-[2rem] sm:text-5xl lg:text-[3rem] text-white tracking-tight leading-[1.05]">
                Social media that grows your brand.
              </h1>
              <p className="mt-3 text-base sm:text-lg text-[#B6F8DD] leading-relaxed max-w-xl">
                Posts, reels, community and paid ads on Instagram, Facebook, LinkedIn and YouTube, run by our in-house team.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a href="#goals" className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-primary">
                  See what we do <ArrowDown className="w-4 h-4" />
                </a>
                <a href={tel} aria-label={`Call ${COMPANY.phone}`} className="h-11 sm:h-12 px-5 sm:px-6 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
                  <Phone className="w-4 h-4" /> <span className="sm:hidden">Call us</span><span className="hidden sm:inline">Call {COMPANY.phone}</span>
                </a>
              </div>

              <div className="mt-6 sm:mt-8 w-full max-w-[560px]">
                <Image
                  src="/assets/images/social_media_marketing.webp"
                  alt="A phone surrounded by social media posts, likes and comments"
                  width={1536}
                  height={1024}
                  priority
                  sizes="(max-width: 640px) 92vw, 560px"
                  className="w-full h-auto [mask-image:linear-gradient(to_bottom,#000_72%,transparent_96%)]"
                />
              </div>
            </div>

            {/* ── Right: strategy form ── */}
            <div id="Contactform" className="lg:col-span-5 flex justify-center items-center w-full mt-4 lg:mt-0 scroll-mt-24">
              <div id="lead-form" className="w-full max-w-md scroll-mt-24">
                <LeadCaptureForm
                  title="Claim your free social media strategy"
                  titleColor="#FFAE00"
                  bgColor="#0E2015"
                  textColor="#FFFFFF"
                  buttonBgColor="#1D4224"
                  buttonTextColor="#FFFFFF"
                  defaultService="Social Media (SMO | SMM)"
                  serviceOptions={SMM_FORM_SERVICES}
                  noBorder={true}
                />
              </div>
            </div>

          </div>
        </div>
      </WaveHero>

      {/* ── Intro ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <h2 className={`${H2} max-w-xl`}>Connect with your audience and turn followers into customers.</h2>
            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl">
              We build a social media plan around your business goals and the people you want to reach.
            </p>
            <p className="mt-4 text-base text-white/70 leading-relaxed max-w-xl">
              From reel scripts to LinkedIn carousels, our team plans, creates and runs campaigns across Instagram, LinkedIn, Facebook and YouTube, so your brand voice is heard by the right people.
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
              Get a free strategy <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div ref={boardRef} className={`lg:col-span-6${boardOffscreen ? ' is-offscreen' : ''}`}>
            <FeedBoard className="w-full max-w-[560px] mx-auto" />
          </div>
        </div>
      </section>

      <div ref={cardsRef}>
        {/* ── Goals ── */}
        <section id="goals" className="py-8 sm:py-10 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHead
              title="What we work towards"
              lead="A content and collaboration plan built to grow your following and bring in customers."
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 sm:gap-y-14">
              {SMM_GOALS.map((g) => (
                <li key={g.title} tabIndex={0} className={CARD}>
                  <SocialArt name={g.art} className="max-w-[300px] transition-transform duration-300 group-hover:-translate-y-1" />
                  <h3 className={`mt-6 ${CARD_TITLE}`}>{g.title}</h3>
                  <p className={`${CARD_TEXT} max-w-sm`}>{g.text}</p>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-12 h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost"
            >
              Plan my social media <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* ── Benefits ── */}
        <section className="py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHead
              title="What it does for your business"
              lead="Social media works for you long after a post goes out."
            />
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {SMM_BENEFITS.map((b) => (
                <li key={b.title} tabIndex={0} className={CARD}>
                  <SocialArt name={b.art} className="max-w-[260px] transition-transform duration-300 group-hover:-translate-y-1" />
                  <h3 className={`mt-6 ${CARD_TITLE}`}>{b.title}</h3>
                  <p className={CARD_TEXT}>{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── How we manage it ── */}
        <section className="py-8 sm:py-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHead
              title="How we manage your social media"
              lead="The habits behind every account we run."
            />
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 sm:gap-y-12">
              {SMM_PRACTICES.map((p) => (
                <li key={p.title} tabIndex={0} className={`${CARD} flex items-start gap-5 sm:gap-7`}>
                  <SocialArt name={p.art} className="w-28 sm:w-40 shrink-0 transition-transform duration-300 group-hover:-translate-y-1" />
                  <div className="min-w-0">
                    <h3 className={CARD_TITLE}>{p.title}</h3>
                    <p className={CARD_TEXT}>{p.text}</p>
                  </div>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={scrollToForm}
              className="mt-12 h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost"
            >
              Talk to our social media team <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>
      </div>

      {/* ── Clients ── */}
      <section className="py-16 sm:py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead title="Brands that trust us" lead="National names and local favourites, across retail, education, finance and events." />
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
            <p className={`mt-4 ${LEAD}`}>Platforms, cost, content and results.</p>
          </div>
          <div className="lg:col-span-8 border-t border-[#244A2C]">
            {SMM_FAQS.map((faq) => {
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
        title="Ready to grow on social media?"
        description="Tell us about your brand and goals. We'll come back with a plan, a content calendar and a fixed monthly quote."
        primaryText="Get a free strategy"
        primaryHref="/contact"
        secondaryText="See our work"
        secondaryHref="/portfolio"
      />
    </div>
  );
};
