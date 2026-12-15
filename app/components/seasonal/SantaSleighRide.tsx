"use client";

import { useEffect, useRef, useState } from "react";
import { WAVE_CURVE } from "@/app/components/brand/BrandUI";
import { useChristmasSeason } from "./Christmas";

/*
 * Santa, his sleigh and two reindeer ride the gold wave line at the bottom of a
 * WaveHero, left to right. Place it as a direct child of <WaveHero>: it fills the
 * wave band (bottom, height var(--wave-h)) and follows WAVE_CURVE in that box.
 * Only runs in the Christmas season, and never with prefers-reduced-motion.
 */

const RIDE_MS = 16000; // one crossing
const REST_MS = 5000; // pause off-screen between crossings
const SAMPLES = 240;

const GOLD = "#FFAE00";
const PAPER = "#EFE8E0";
const RED = "#D7263D";
const DEER = "#C99A6B";

function Reindeer({ x, nose }: { x: number; nose?: boolean }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* legs: gallop in two pairs */}
      <g stroke={DEER} strokeWidth="3" strokeLinecap="round">
        <line className="ssr-leg ssr-leg-a" x1="10" y1="40" x2="6" y2="54" />
        <line className="ssr-leg ssr-leg-b" x1="15" y1="40" x2="16" y2="54" />
        <line className="ssr-leg ssr-leg-b" x1="31" y1="40" x2="30" y2="54" />
        <line className="ssr-leg ssr-leg-a" x1="36" y1="40" x2="42" y2="53" />
      </g>
      {/* body, tail, neck, head */}
      <ellipse cx="23" cy="36" rx="16" ry="7" fill={DEER} />
      <path d="M8,33 q-6,-3 -7,-8 q5,1 9,5 z" fill={PAPER} />
      <path d="M33,33 C37,27 39,22 42,18 L48,21 C45,26 42,31 38,37 Z" fill={DEER} />
      <ellipse cx="49" cy="18" rx="7" ry="4.5" fill={DEER} transform="rotate(12 49 18)" />
      <circle cx="49" cy="16" r="0.9" fill="#061309" />
      {/* antlers */}
      <g stroke={PAPER} strokeWidth="1.6" fill="none" strokeLinecap="round">
        <path d="M44,14 C42,8 40,5 36,3 M41,8 L37,8 M42,5 L41,1" />
        <path d="M47,13 C47,7 49,4 53,2 M48,8 L52,7 M49,5 L52,1" />
      </g>
      {/* harness */}
      <path d="M31,30 L37,38" stroke={GOLD} strokeWidth="2" />
      <circle cx="56" cy="20" r={nose ? 2.4 : 1.4} fill={nose ? RED : "#3A2A1C"} className={nose ? "ssr-nose" : undefined} />
    </g>
  );
}

function SleighArt() {
  return (
    <svg viewBox="0 0 250 64" className="block h-full w-full overflow-visible" aria-hidden="true">
      {/* reins */}
      <path d="M70,26 C110,18 140,30 166,34 L196,32" stroke={PAPER} strokeOpacity="0.75" strokeWidth="1.2" fill="none" />

      {/* sleigh */}
      <g>
        <path d="M4,60 L82,60 C92,60 94,50 86,48" stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M22,50 L22,60 M62,50 L62,60" stroke={GOLD} strokeWidth="3" />
        {/* sack */}
        <circle cx="20" cy="26" r="11" fill="#244A2C" stroke={GOLD} strokeWidth="1.5" />
        <path d="M15,16 q5,-6 10,0" stroke={GOLD} strokeWidth="1.5" fill="none" />
        {/* santa */}
        <ellipse cx="46" cy="28" rx="12" ry="11" fill={RED} />
        <path d="M52,24 L66,27" stroke={RED} strokeWidth="5" strokeLinecap="round" />
        <circle cx="67" cy="27" r="2.6" fill={PAPER} />
        <circle cx="50" cy="12" r="6" fill="#F3CDA8" />
        <path d="M44,14 C44,24 52,26 57,18 C55,16 52,17 50,16 C48,17 46,16 44,14 Z" fill={PAPER} />
        <path d="M43,10 C45,2 55,0 60,7 L57,9 C53,6 48,7 45,11 Z" fill={RED} />
        <rect x="42.5" y="8.5" width="14" height="3.2" rx="1.6" fill={PAPER} transform="rotate(-8 49 10)" />
        <circle cx="60.5" cy="7.5" r="2.4" fill={PAPER} />
        {/* sleigh body over santa's lap */}
        <path d="M8,50 C6,36 14,32 26,34 L60,34 C68,34 72,40 80,40 C86,40 88,46 84,50 Z" fill={GOLD} />
        <path d="M14,42 L74,42" stroke="#061309" strokeOpacity="0.25" strokeWidth="1.2" />
      </g>

      <Reindeer x={128} />
      <Reindeer x={186} nose />
    </svg>
  );
}

export function SantaSleighRide() {
  const season = useChristmasSeason();
  const [enabled, setEnabled] = useState(false);
  const bandRef = useRef<HTMLDivElement>(null);
  const riderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!season) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(!mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [season]);

  useEffect(() => {
    if (!enabled) return;
    const band = bandRef.current;
    const rider = riderRef.current;
    if (!band || !rider) return;

    // Sample the wave curve once, in its 1440 x 100 viewBox space.
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", WAVE_CURVE);
    const len = path.getTotalLength();
    const xs: number[] = [];
    const ys: number[] = [];
    for (let i = 0; i <= SAMPLES; i++) {
      const p = path.getPointAtLength((len * i) / SAMPLES);
      xs.push(p.x);
      ys.push(p.y);
    }
    const yAt = (vx: number) => {
      if (vx <= xs[0]) return ys[0];
      if (vx >= xs[SAMPLES]) return ys[SAMPLES];
      let lo = 0;
      let hi = SAMPLES;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (xs[mid] < vx) lo = mid;
        else hi = mid;
      }
      const t = (vx - xs[lo]) / (xs[hi] - xs[lo] || 1);
      return ys[lo] + (ys[hi] - ys[lo]) * t;
    };

    let raf = 0;
    let visible = true;
    let start = performance.now();
    let pausedAt = 0;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const W = band.clientWidth;
      const H = band.clientHeight;
      const w = rider.offsetWidth;
      const h = rider.offsetHeight;
      const t = ((now - start) % (RIDE_MS + REST_MS)) / RIDE_MS;
      if (t > 1) {
        rider.style.opacity = "0";
        return;
      }
      rider.style.opacity = "1";
      // The rider's runner (left third) sits on the line; travel from fully off the left edge to fully off the right.
      const anchor = w * 0.2;
      const px = -w + (W + w * 2) * t + anchor;
      const vx = (px / W) * 1440;
      const py = (yAt(vx) / 100) * H;
      const ahead = (yAt(vx + 40) / 100) * H;
      const angle = (Math.atan2(ahead - py, (40 / 1440) * W) * 180) / Math.PI;
      const bob = Math.sin(now / 260) * 1.5;
      rider.style.transform = `translate3d(${px - anchor}px, ${py - h + 3 + bob}px, 0) rotate(${angle}deg)`;
    };

    const io = new IntersectionObserver(([entry]) => {
      const now = performance.now();
      if (entry.isIntersecting && !visible) {
        visible = true;
        start += now - pausedAt;
        raf = requestAnimationFrame(frame);
      } else if (!entry.isIntersecting && visible) {
        visible = false;
        pausedAt = now;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(band);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={bandRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 motion-reduce:hidden"
      style={{ height: "var(--wave-h)" }}
    >
      <div
        ref={riderRef}
        className="absolute left-0 top-0 w-[132px] sm:w-[180px] lg:w-[230px] aspect-[250/64] opacity-0 will-change-transform"
        style={{ transformOrigin: "20% 100%" }}
      >
        <SleighArt />
      </div>
      <style>{`
        .ssr-leg { transform-box: fill-box; transform-origin: 50% 0; animation: ssr-gallop 0.42s ease-in-out infinite alternate; }
        .ssr-leg-b { animation-delay: -0.21s; }
        @keyframes ssr-gallop { from { transform: rotate(28deg); } to { transform: rotate(-28deg); } }
        .ssr-nose { animation: ssr-glow 1.2s ease-in-out infinite alternate; }
        @keyframes ssr-glow { from { opacity: 0.6; } to { opacity: 1; } }
      `}</style>
    </div>
  );
}
