"use client";

import React, { useId, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { useIsOnScreen } from '@/legacy-src/components/home/tech/useIsOnScreen';

/* Shared FAQ section for the service pages. Same layout everywhere; each page
   passes its own questions, a one-line summary and a topic, which changes the
   small badge on the drawing. Answers open and close by animating the row
   height (grid 0fr → 1fr), so nothing jumps; reduced motion makes it instant. */

export type FaqTopic = 'seo' | 'web' | 'design' | 'social';

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const C = { ink: '#0E2015', panel: '#12301A', line: '#2A4A31', green: '#244A2C', gold: '#FFAE00', mint: '#B6F8DD', paper: '#EFE8E0' };

/** Badge glyph for each page, drawn in a 20 x 20 box */
function TopicGlyph({ topic }: { topic: FaqTopic }) {
  switch (topic) {
    case 'seo':
      return (
        <>
          <circle cx="8.5" cy="8.5" r="5" fill="none" stroke={C.ink} strokeWidth="2.4" />
          <line x1="12.5" y1="12.5" x2="16.5" y2="16.5" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" />
        </>
      );
    case 'web':
      return (
        <>
          <rect x="2.5" y="4" width="15" height="12" rx="2" fill="none" stroke={C.ink} strokeWidth="2" />
          <line x1="2.5" y1="8" x2="17.5" y2="8" stroke={C.ink} strokeWidth="2" />
        </>
      );
    case 'design':
      return <path d="M10 2.5 L16 9 L10 17.5 L4 9 Z M10 9 V17.5" fill="none" stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />;
    case 'social':
      return <path d="M10 16 C2 11 3.5 4 7.5 5 C8.8 5.3 9.6 6.3 10 7.2 C10.4 6.3 11.2 5.3 12.5 5 C16.5 4 18 11 10 16 Z" fill={C.ink} />;
  }
}

/** A question asked and answered: two speech bubbles */
function FaqArt({ topic }: { topic: FaqTopic }) {
  return (
    <svg viewBox="0 0 240 170" className="block w-full h-auto" xmlns="http://www.w3.org/2000/svg">
      {/* Question */}
      <rect x="8" y="10" width="132" height="84" rx="18" fill={C.green} stroke={C.line} />
      <path d="M34 92 L28 118 L58 93 Z" fill={C.green} />
      <text x="74" y="74" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="64" fill={C.gold}>?</text>
      <circle cx="130" cy="18" r="16" fill={C.mint} stroke={C.ink} strokeWidth="3" />
      <g transform="translate(120 8)">
        <TopicGlyph topic={topic} />
      </g>
      {/* Answer */}
      <rect x="100" y="86" width="132" height="66" rx="16" fill={C.paper} />
      <path d="M206 150 L214 166 L190 151 Z" fill={C.paper} />
      <rect className="pf-a-type" x="118" y="104" width="94" height="8" rx="4" fill={C.ink} opacity="0.8" />
      <rect className="pf-a-type" style={{ animationDelay: '0.3s' }} x="118" y="119" width="74" height="7" rx="3.5" fill={C.green} opacity="0.5" />
      <rect className="pf-a-type" style={{ animationDelay: '0.6s' }} x="118" y="133" width="84" height="7" rx="3.5" fill={C.green} opacity="0.5" />
    </svg>
  );
}

export function FaqSection({
  faqs,
  summary,
  topic,
  title = 'Common questions',
}: {
  faqs: FaqItem[];
  summary: string;
  topic: FaqTopic;
  title?: string;
}) {
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);
  const uid = useId();
  const artRef = useRef<HTMLDivElement>(null);
  const artOffscreen = !useIsOnScreen(artRef, '100px 0px');

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-[2.75rem] tracking-tight leading-[1.08] text-white">{title}</h2>
            <p className="mt-4 text-base sm:text-lg text-[#B6F8DD] max-w-sm leading-relaxed">{summary}</p>

            <div ref={artRef} aria-hidden="true" className={`pf-illo mt-8 w-full max-w-[260px]${artOffscreen ? ' is-offscreen' : ''}`}>
              <FaqArt topic={topic} />
            </div>

            <p className="mt-8 text-sm text-white/70">Can&rsquo;t find your answer?</p>
            <a href="#Contactform" className="mt-3 h-11 px-5 rounded-xl text-sm font-bold font-montserrat inline-flex items-center gap-2 tz-btn tz-btn-ghost">
              Ask our team <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ul className="border-t border-[#244A2C]">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              const panelId = `${uid}-a-${faq.id}`;
              const buttonId = `${uid}-q-${faq.id}`;
              return (
                <li key={faq.id} className="relative border-b border-[#244A2C]">
                  {/* Gold rule marks the open question */}
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 bottom-0 w-[3px] rounded-full bg-[#FFAE00] origin-top transition-transform duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'scale-y-100' : 'scale-y-0'}`}
                  />
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="group w-full py-5 sm:py-6 pl-5 sm:pl-6 pr-1 text-left flex items-center justify-between gap-5 cursor-pointer rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFAE00]"
                    >
                      <span className={`font-montserrat font-bold text-base sm:text-lg leading-snug transition-colors duration-200 ${isOpen ? 'text-[#FFAE00]' : 'text-white group-hover:text-[#FFAE00]'}`}>
                        {faq.question}
                      </span>
                      {/* Plus that turns into a minus */}
                      <span
                        aria-hidden="true"
                        className={`relative w-9 h-9 rounded-full border shrink-0 transition-colors duration-300 motion-reduce:transition-none ${isOpen ? 'bg-[#FFAE00] border-[#FFAE00]' : 'border-[#2A4A31] group-hover:border-[#FFAE00]'}`}
                      >
                        <span className={`absolute left-1/2 top-1/2 w-3.5 h-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full ${isOpen ? 'bg-[#0E2015]' : 'bg-white'}`} />
                        <span
                          className={`absolute left-1/2 top-1/2 w-3.5 h-[2px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 motion-reduce:transition-none ${isOpen ? 'rotate-0 bg-[#0E2015]' : 'rotate-90 bg-white'}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    inert={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                  >
                    <div className="overflow-hidden">
                      <p className="pl-5 sm:pl-6 pr-14 pb-6 text-sm sm:text-base text-white/75 leading-relaxed max-w-2xl">{faq.answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
