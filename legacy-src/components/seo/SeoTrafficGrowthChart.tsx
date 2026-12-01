'use client';

/* Example 12-month SEO curve, drawn as plain SVG (no chart library).
   Bars: keywords ranking in the top 10. Line: organic visitors a month.
   The line draws itself once on load; pointing at a month shows its numbers. */

import React, { useEffect, useState } from 'react';

export interface GrowthPoint {
  month: string;
  fullMonth: string;
  visitors: number;
  keywords: number;
  milestone: string;
}

export const SEO_GROWTH_DATA: GrowthPoint[] = [
  { month: 'Jan', fullMonth: 'January', visitors: 200, keywords: 45, milestone: 'Technical audit and indexing setup' },
  { month: 'Feb', fullMonth: 'February', visitors: 1000, keywords: 180, milestone: 'On-page structure and core fixes' },
  { month: 'Mar', fullMonth: 'March', visitors: 1500, keywords: 320, milestone: 'Keyword mapping and content plan' },
  { month: 'Apr', fullMonth: 'April', visitors: 2500, keywords: 580, milestone: 'Link building starts' },
  { month: 'May', fullMonth: 'May', visitors: 3500, keywords: 890, milestone: 'Core Web Vitals and speed work' },
  { month: 'Jun', fullMonth: 'June', visitors: 5000, keywords: 1250, milestone: 'Six-month review and new targets' },
  { month: 'Jul', fullMonth: 'July', visitors: 7000, keywords: 1680, milestone: 'Buyer keywords reach the top five' },
  { month: 'Aug', fullMonth: 'August', visitors: 8000, keywords: 1950, milestone: 'Local pack and map work' },
  { month: 'Sep', fullMonth: 'September', visitors: 9000, keywords: 2400, milestone: 'Featured snippets and schema' },
  { month: 'Oct', fullMonth: 'October', visitors: 11000, keywords: 3100, milestone: 'More pages bringing in leads' },
  { month: 'Nov', fullMonth: 'November', visitors: 15000, keywords: 3900, milestone: 'Content starts compounding' },
  { month: 'Dec', fullMonth: 'December', visitors: 25000, keywords: 4800, milestone: '25,000 visitors a month' },
];

const MAX_V = 27000;
const MAX_K = 5200;

/* Two drawings: wide (640 x 300) and phone (360 x 240), so labels stay a
   readable size instead of shrinking with the chart. */
function geometry(W: number, H: number, L: number) {
  const R = 10;
  const T = 20;
  const B = 30; // month labels
  const PW = W - L - R;
  const PH = H - T - B;
  const STEP = PW / SEO_GROWTH_DATA.length;
  const x = (i: number) => L + STEP * i + STEP / 2;
  const yV = (v: number) => T + PH - (v / MAX_V) * PH;
  const yK = (k: number) => T + PH - (k / MAX_K) * PH;
  const LINE = smoothPath(SEO_GROWTH_DATA.map((p, i) => [x(i), yV(p.visitors)]));
  return { W, H, L, R, T, B, PH, STEP, x, yV, yK, LINE };
}

/* Smooth line through the points (Catmull-Rom to Bezier). */
function smoothPath(pts: [number, number][]) {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

const WIDE = geometry(640, 300, 44);
const PHONE = geometry(360, 240, 32);
const fmt = (n: number) => n.toLocaleString('en-IN');

export default function SeoTrafficGrowthChart({ className = '' }: { className?: string }) {
  const [active, setActive] = useState<number | null>(null);
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const { W, H, L, R, T, B, PH, STEP, x, yV, yK, LINE } = narrow ? PHONE : WIDE;
  const point = active === null ? null : SEO_GROWTH_DATA[active];

  return (
    <div className={`w-full select-none ${className}`}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mb-2 px-1 text-[11px]">
        <span className="flex items-center gap-1.5 text-white/70">
          <span className="w-2.5 h-2.5 rounded-[3px] bg-[#2E5A37] border border-[#B6F8DD]/50" /> Keywords in the top 10
        </span>
        <span className="flex items-center gap-1.5 text-[#FFAE00] font-semibold">
          <span className="w-3 h-0.5 rounded-full bg-[#FFAE00]" /> Organic visitors a month
        </span>
        <span className="ml-auto text-white/45">Example 12-month curve</span>
      </div>

      <div className="relative">
        <svg viewBox={`0 0 ${W} ${H}`} className="block w-full h-auto" role="img" aria-label="Example SEO growth: organic visitors rise from 200 to 25,000 a month over twelve months">
          <defs>
            <linearGradient id="sg-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#B6F8DD" />
              <stop offset="100%" stopColor="#FFAE00" />
            </linearGradient>
          </defs>

          {/* Grid and left scale */}
          {[0, 7000, 14000, 21000].map((v) => (
            <g key={v}>
              <line x1={L} x2={W - R} y1={yV(v)} y2={yV(v)} stroke="#244A2C" strokeDasharray={v ? '3 5' : undefined} />
              <text x={L - 8} y={yV(v) + 4} textAnchor="end" fontSize="11" fill="#8FA596">
                {v ? `${v / 1000}k` : '0'}
              </text>
            </g>
          ))}

          {/* Keyword bars */}
          {SEO_GROWTH_DATA.map((p, i) => {
            const last = i === SEO_GROWTH_DATA.length - 1;
            const h = T + PH - yK(p.keywords);
            return (
              <rect
                key={p.month}
                className="sg-bar"
                style={{ animationDelay: `${i * 45}ms` }}
                x={x(i) - STEP * 0.3}
                y={yK(p.keywords)}
                width={STEP * 0.6}
                height={h}
                rx="4"
                fill={last ? '#FFAE00' : '#2E5A37'}
                fillOpacity={last ? 0.85 : active === i ? 1 : 0.75}
                stroke={last ? '#FFAE00' : '#B6F8DD'}
                strokeOpacity={active === i ? 0.9 : 0.25}
              />
            );
          })}

          {/* Visitors line */}
          <path className="sg-line" d={LINE} pathLength={1} fill="none" stroke="url(#sg-line)" strokeWidth="3.5" strokeLinecap="round" />
          {SEO_GROWTH_DATA.map((p, i) => (
            <circle
              key={p.month}
              className="sg-dot"
              style={{ animationDelay: `${0.4 + i * 0.08}s` }}
              cx={x(i)}
              cy={yV(p.visitors)}
              r={active === i ? 6 : i === SEO_GROWTH_DATA.length - 1 ? 5.5 : 3.5}
              fill={i === SEO_GROWTH_DATA.length - 1 || active === i ? '#FFAE00' : '#B6F8DD'}
              stroke="#0E2015"
              strokeWidth="2"
            />
          ))}

          {/* Month labels (every other one on small screens is handled by font scaling) */}
          {SEO_GROWTH_DATA.map((p, i) => (
            <text key={p.month} x={x(i)} y={H - 10} textAnchor="middle" display={narrow && i % 2 ? 'none' : undefined} fontSize="11" fontWeight="600" fill={active === i ? '#FFFFFF' : '#8FA596'}>
              {p.month}
            </text>
          ))}

          {/* Hover columns */}
          {SEO_GROWTH_DATA.map((p, i) => (
            <rect
              key={p.month}
              x={L + STEP * i}
              y={T}
              width={STEP}
              height={PH + B}
              fill="transparent"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onClick={() => setActive(i)}
            />
          ))}
        </svg>

        {point && active !== null && (
          <div
            className="pointer-events-none absolute z-10 w-52 rounded-xl bg-[#0E2015] border border-[#244A2C] p-3 text-left shadow-2xl"
            style={{
              left: `${(x(active) / W) * 100}%`,
              top: `${(yV(point.visitors) / H) * 100}%`,
              transform: `translate(${active > (narrow ? 5 : 7) ? 'calc(-100% - 12px)' : '12px'}, -50%)`,
            }}
          >
            <p className="font-montserrat font-bold text-xs text-[#FFAE00]">{point.fullMonth}</p>
            <p className="mt-1.5 flex justify-between text-xs text-white/70">
              Visitors <span className="font-bold text-white">{fmt(point.visitors)}</span>
            </p>
            <p className="mt-1 flex justify-between text-xs text-white/70">
              Top 10 keywords <span className="font-bold text-[#B6F8DD]">{fmt(point.keywords)}</span>
            </p>
            <p className="mt-2 pt-2 border-t border-[#244A2C] text-[11px] leading-snug text-white/80">{point.milestone}</p>
          </div>
        )}
      </div>
    </div>
  );
}
