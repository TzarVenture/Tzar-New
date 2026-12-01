"use client";

/* What's included, as a map of a web page: each fix we make on the site is a
   numbered pin on the part of the page it touches. Pointing at an item in the
   list lights up its pin. Work done off the site and the reports sit below. */

import React, { useState } from "react";

const C = {
  ink: "#0E2015",
  panel: "#12301A",
  line: "#244A2C",
  gold: "#FFAE00",
  mint: "#B6F8DD",
  paper: "#EFE8E0",
};

export const ON_SITE = [
  "Page titles and meta tags",
  "Heading tags",
  "Page content",
  "Image alt tags",
  "Anchor text",
  "Internal linking",
  "Sidebar and footer links",
  "HTML code clean-up",
  "Custom error page",
  "XML sitemap",
  "HTML sitemap",
  "Blog optimisation",
];

const AROUND_THE_WEB = [
  "Search engine submissions",
  "Niche directory listings",
  "Directory submissions",
  "Article submissions",
  "Social bookmarking",
  "Press release distribution",
];

const REPORTS = [
  "Keyword rankings",
  "Traffic sources",
  "Visitor overview",
  "Conversions",
  "Conversion analysis",
  "Off-page SEO",
];

// Pin positions, in the order of ON_SITE.
const PINS: [number, number][] = [
  [236, 27],
  [244, 100],
  [16, 160],
  [430, 88],
  [216, 138],
  [380, 64],
  [16, 314],
  [550, 244],
  [550, 44],
  [550, 134],
  [270, 314],
  [430, 214],
];

function PageMap({ active }: { active: number | null }) {
  const line = (x: number, y: number, w: number, o = 0.5, fill = C.paper) => (
    <rect x={x} y={y} width={w} height="5" rx="2.5" fill={fill} opacity={o} />
  );
  return (
    <svg viewBox="0 0 566 352" className="block w-full h-auto" role="img" aria-label="A web page with the twelve on-site fixes pinned to the parts they change">
      <defs>
        <clipPath id="os-img">
          <rect x="262" y="88" width="160" height="104" rx="8" />
        </clipPath>
      </defs>

      {/* Browser */}
      <rect x="10" y="10" width="430" height="330" rx="14" fill={C.ink} stroke={C.line} strokeWidth="1.5" />
      <line x1="10" y1="44" x2="440" y2="44" stroke={C.line} />
      {[30, 44, 58].map((x) => (
        <circle key={x} cx={x} cy="27" r="4" fill={C.line} />
      ))}
      <rect x="78" y="17" width="150" height="20" rx="6" fill={C.panel} />
      {line(90, 24.5, 104, 0.75)}

      {/* Nav */}
      <rect x="30" y="58" width="48" height="13" rx="4" fill={C.mint} opacity="0.85" />
      {[262, 298, 334].map((x) => <React.Fragment key={x}>{line(x, 62, 26, 0.5)}</React.Fragment>)}

      {/* Headline and copy, with one gold link */}
      <rect x="30" y="90" width="200" height="14" rx="4" fill={C.paper} />
      <rect x="30" y="110" width="150" height="14" rx="4" fill={C.paper} />
      {line(30, 140, 120)}
      <rect x="152" y="140" width="52" height="5" rx="2.5" fill={C.gold} />
      <rect x="152" y="148" width="52" height="1.5" fill={C.gold} />
      {line(30, 156, 190)}
      {line(30, 168, 200)}
      {line(30, 180, 120)}

      {/* Image with its alt label */}
      <g clipPath="url(#os-img)">
        <rect x="262" y="88" width="160" height="104" fill={C.panel} />
        <circle cx="392" cy="112" r="11" fill={C.gold} />
        <path d="M262 192 L318 132 L356 170 L384 146 L422 192 Z" fill={C.line} />
      </g>
      <rect x="272" y="166" width="34" height="16" rx="4" fill={C.ink} />
      <text x="289" y="178" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="10" fill={C.mint}>alt</text>

      {/* Blog cards */}
      {[30, 160, 290].map((x) => (
        <g key={x}>
          <rect x={x} y="210" width="120" height="70" rx="8" fill={C.panel} />
          <rect x={x} y="210" width="120" height="28" rx="8" fill={C.line} />
          <rect x={x} y="230" width="120" height="8" fill={C.line} />
          {line(x + 10, 248, 80, 0.7)}
          {line(x + 10, 260, 56, 0.4)}
        </g>
      ))}

      {/* Footer */}
      <line x1="10" y1="296" x2="440" y2="296" stroke={C.line} />
      {[30, 86, 142].map((x) => <React.Fragment key={x}>{line(x, 312, 44, 0.4)}</React.Fragment>)}
      <rect x="206" y="312" width="52" height="5" rx="2.5" fill={C.mint} opacity="0.8" />

      {/* Error page */}
      <rect x="458" y="44" width="92" height="70" rx="10" fill={C.panel} stroke={C.line} />
      <text x="504" y="84" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="24" fill={C.paper}>404</text>
      {line(482, 96, 44, 0.5, C.mint)}

      {/* XML sitemap */}
      <rect x="458" y="134" width="92" height="90" rx="10" fill={C.panel} stroke={C.line} />
      <path d="M504 160 V172 M474 172 H534 M474 172 V184 M504 172 V184 M534 172 V184" fill="none" stroke={C.line} strokeWidth="2" />
      <rect x="490" y="148" width="28" height="12" rx="3" fill={C.gold} />
      {[462, 492, 522].map((x) => (
        <rect key={x} x={x} y="184" width="24" height="11" rx="3" fill={C.mint} opacity="0.7" />
      ))}
      {line(476, 206, 56, 0.4)}

      {/* Code */}
      <rect x="458" y="244" width="92" height="96" rx="10" fill={C.panel} stroke={C.line} />
      <text x="472" y="270" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="14" fill={C.gold}>&lt;/&gt;</text>
      {line(472, 284, 56, 0.6, C.mint)}
      {line(482, 296, 44, 0.45)}
      {line(482, 308, 52, 0.45)}
      {line(472, 320, 36, 0.6, C.mint)}

      {/* Pins */}
      {PINS.map(([x, y], i) => {
        const on = active === i;
        const dim = active !== null && !on;
        return (
          <g key={i} opacity={dim ? 0.3 : 1} style={{ transition: "opacity 200ms" }}>
            {on && <circle cx={x} cy={y} r="16" fill="none" stroke={C.mint} strokeWidth="2" />}
            <circle cx={x} cy={y} r="11" fill={C.gold} stroke={C.ink} strokeWidth="2" />
            <text x={x} y={y + 4} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="11" fill={C.ink}>
              {i + 1}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function Group({ title, note, items }: { title: string; note: string; items: string[] }) {
  return (
    <div>
      <h3 className="font-montserrat font-black text-xl text-white">{title}</h3>
      <p className="mt-1.5 text-sm text-white/65">{note}</p>
      <ul className="mt-5 flex flex-wrap gap-2.5">
        {items.map((item) => (
          <li key={item} className="rounded-full border border-[#244A2C] bg-[#0C1F12] px-4 py-2 text-sm text-white/85">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OnSiteScope() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7">
          <PageMap active={active} />
        </div>
        <div className="lg:col-span-5">
          <h3 className="font-montserrat font-black text-xl text-white">On your site</h3>
          <p className="mt-1.5 text-sm text-white/65">Twelve fixes, pinned to the part of the page they change.</p>
          <ol className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-[#244A2C]" onMouseLeave={() => setActive(null)}>
            {ON_SITE.map((item, i) => (
              <li
                key={item}
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onBlur={() => setActive(null)}
                className={`flex items-center gap-3 py-3 border-b border-[#244A2C] text-sm sm:text-[15px] cursor-default outline-none transition-colors duration-200 focus-visible:text-[#FFAE00] ${active === i ? "text-white" : "text-white/80"}`}
              >
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 font-montserrat font-extrabold text-[11px] transition-colors duration-200 ${active === i ? "bg-[#B6F8DD] text-[#0E2015]" : "bg-[#FFAE00] text-[#0E2015]"}`}
                >
                  {i + 1}
                </span>
                {item}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
        <Group title="Around the web" note="Listings and mentions that point back to you." items={AROUND_THE_WEB} />
        <Group title="In your reports" note="What we track, so you can see what moved." items={REPORTS} />
      </div>
    </>
  );
}
