"use client";

import React, { useEffect, useId, useState } from "react";

/*
 * Christmas season: a Santa hat on the logo.
 * Shown from 1 December to the end of 1 January (visitor's local time),
 * then switches itself off. Add ?xmas=1 to any URL to preview it out of season.
 */
function inChristmasSeason(now: Date) {
  const m = now.getMonth(); // 0 = Jan, 11 = Dec
  const d = now.getDate();
  return m === 11 || (m === 0 && d === 1);
}

export function useChristmasSeason() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const forced = new URLSearchParams(window.location.search).get("xmas") === "1";
    setActive(forced || inChristmasSeason(new Date()));
  }, []);
  return active;
}

/* ------------------------------------------------------------------ */
/* Santa hat, worn on the "T" of the logo. Wrap the logo <img> in it.  */
/* Out of season it renders the logo alone.                            */
/* ------------------------------------------------------------------ */

function HatSvg() {
  const id = useId().replace(/:/g, "");
  const red = `hr${id}`, fold = `hf${id}`, fur = `hu${id}`, fuzz = `hz${id}`, sheen = `hs${id}`;
  return (
    <svg aria-hidden="true" viewBox="0 0 120 100" className="tz-santa-hat">
      <defs>
        <linearGradient id={red} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F0413F" />
          <stop offset="0.45" stopColor="#C8161D" />
          <stop offset="1" stopColor="#7E0A12" />
        </linearGradient>
        <linearGradient id={fold} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6A0810" />
          <stop offset="1" stopColor="#A3101A" />
        </linearGradient>
        <radialGradient id={sheen} cx="0.35" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#FF8A80" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FF8A80" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={fur} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.6" stopColor="#F1F3F6" />
          <stop offset="1" stopColor="#C9D0DA" />
        </linearGradient>
        <filter id={fuzz} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>

      {/* velvet body flopping over to the right */}
      <path d="M14 80 C 16 52, 30 24, 56 14 C 76 7, 95 14, 101 32 C 92 25, 81 25, 75 33 C 80 48, 91 64, 102 80 Z" fill={`url(#${red})`} />
      <path d="M14 80 C 16 52, 30 24, 56 14 C 76 7, 95 14, 101 32 C 92 25, 81 25, 75 33 C 80 48, 91 64, 102 80 Z" fill={`url(#${sheen})`} />
      {/* inner fold */}
      <path d="M75 33 C 80 48, 91 64, 102 80 L 86 80 C 79 64, 74 49, 75 33 Z" fill={`url(#${fold})`} opacity="0.9" />
      {/* soft crease */}
      <path d="M34 70 C 40 52, 50 36, 66 26" stroke="#7E0A12" strokeOpacity="0.35" strokeWidth="2.5" fill="none" strokeLinecap="round" />

      {/* fur brim and pom-pom */}
      <g filter={`url(#${fuzz})`}>
        <rect x="6" y="72" width="104" height="22" rx="11" fill={`url(#${fur})`} />
        <circle cx="101" cy="34" r="12" fill={`url(#${fur})`} />
      </g>
      {/* contact shadow under the brim */}
      <path d="M12 92 Q 58 99 106 92" stroke="#000" strokeOpacity="0.18" strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function SantaHat({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const active = useChristmasSeason();
  return (
    <span className={`relative inline-flex leading-none ${className}`}>
      {children}
      {active && <HatSvg />}
    </span>
  );
}
