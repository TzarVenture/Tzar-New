"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { startFireworks } from "@/legacy-src/components/home/tech/DiwaliFireworks";
import { FADE_MS, MIDNIGHT, timeToGo } from "./newYearClock";
import { Skyline, StillFireworks } from "./NewYearSkyline";

/** countdown: before midnight, on load. strike: 3, 2, 1. happy: 1 January. */
export type Phase = "countdown" | "strike" | "happy";

export interface NewYearSceneProps {
  phase: Phase;
  leaving: boolean;
  now: () => number;
  onClose: () => void;
}

const PALETTES = [
  ["#FFAE00", "#FFD36B", "#EFE8E0"],
  ["#FFAE00", "#FFC23D", "#FFE9B8"],
  ["#B6F8DD", "#7FE3BC", "#EFE8E0"],
  ["#EFE8E0", "#FFFFFF", "#FFD36B"],
];

const ROLL_AT = 900; // the 6 starts to roll
const LAND_AT = 1650; // the 7 lands

// A big opening, a few quieter seconds, then nothing: the page may stay open all day.
const finale = (s: number) => (s < 9 ? 4.5 : s < 18 ? 2 : s < 26 ? 0.8 : 0);

const LABELS: Record<Phase, string> = {
  countdown: "2027 is almost here",
  strike: "Counting down to 2027",
  happy: "Happy New Year 2027",
};

export default function NewYearScene({ phase, leaving, now, onClose }: NewYearSceneProps) {
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // On a page load the cover is already up; at midnight the scene fades in over the page.
  const [fadeIn] = useState(() => !document.documentElement.hasAttribute("data-ny"));
  const [time, setTime] = useState(now);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const digitRef = useRef<HTMLSpanElement>(null);
  const skyRef = useRef<HTMLCanvasElement>(null);
  const waterRef = useRef<HTMLCanvasElement>(null);
  const burstRef = useRef<((x: number, y: number) => void) | null>(null);

  useLayoutEffect(() => {
    document.documentElement.removeAttribute("data-ny");
  }, []);

  // Hold the page still and keep the keyboard inside, then hand both back.
  useEffect(() => {
    if (leaving) return;
    const root = document.documentElement;
    const before = document.activeElement as HTMLElement | null;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    rootRef.current?.focus({ preventScroll: true });
    return () => {
      root.style.overflow = overflow;
      if (before && before !== document.body && before.isConnected) before.focus({ preventScroll: true });
      else rootRef.current?.blur();
    };
  }, [leaving]);

  useEffect(() => {
    if (leaving) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      } else if (e.key === "Tab") {
        e.preventDefault();
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [leaving, onClose]);

  useEffect(() => {
    if (phase === "happy") return;
    const tick = window.setInterval(() => setTime(now()), 200);
    return () => window.clearInterval(tick);
  }, [phase, now]);

  // Fireworks behind the city, mirrored small and soft in the water.
  useEffect(() => {
    const sky = skyRef.current;
    if (reduced || !sky || phase === "strike") return;
    const water = waterRef.current;
    const mirror = water?.getContext("2d");
    if (water) {
      water.width = 240;
      water.height = 80;
    }
    return startFireworks(sky, 1.1, {
      palettes: PALETTES,
      maxDpr: window.innerWidth < 768 ? 1.5 : 2,
      intensityAt: phase === "happy" ? finale : undefined,
      onReady: (burst) => {
        burstRef.current = burst;
        if (phase !== "happy") return;
        const { innerWidth: w, innerHeight: h } = window;
        // Clear of the words: beside them on wide screens, above and below on narrow ones
        const spots = w < 768 ? [[0.5, 0.07], [0.2, 0.52], [0.8, 0.48]] : [[0.5, 0.2], [0.2, 0.3], [0.8, 0.26]];
        spots.forEach(([x, y]) => burst(w * x, h * y));
      },
      onFrame: (canvas) => {
        if (!mirror || !water) return;
        mirror.setTransform(1, 0, 0, -1, 0, water.height);
        mirror.clearRect(0, 0, water.width, water.height);
        mirror.drawImage(canvas, 0, 0, canvas.width, canvas.height * 0.8, 0, 0, water.width, water.height);
      },
    });
  }, [phase, reduced]);

  // A shell goes off behind the 7 as it lands.
  useEffect(() => {
    if (phase !== "countdown" || reduced) return;
    const timer = window.setTimeout(() => {
      const box = digitRef.current?.getBoundingClientRect();
      if (box) burstRef.current?.(box.left + box.width / 2, box.top + box.height / 2);
    }, LAND_AT);
    return () => window.clearTimeout(timer);
  }, [phase, reduced]);

  const left = MIDNIGHT - time;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={LABELS[phase]}
      tabIndex={-1}
      data-lenis-prevent=""
      className={`ny ny--${phase}${fadeIn ? " ny--fade-in" : ""}${leaving ? " ny--leaving" : ""}${reduced ? " ny--reduced" : ""}`}
    >
      <style>{CSS}</style>
      {reduced ? <StillFireworks /> : <canvas ref={skyRef} className="ny-sky" aria-hidden="true" />}

      <div className="ny-water" aria-hidden="true">
        <canvas ref={waterRef} />
      </div>
      <Skyline view="wide" />
      <Skyline view="tall" />

      <div className="ny-text">
        {phase === "countdown" && (
          <>
            <p className="ny-year" aria-hidden="true">
              202
              <span ref={digitRef} className="ny-roll">
                <span className="ny-roll__strip">
                  <span>6</span>
                  <span>7</span>
                </span>
              </span>
            </p>
            <h2 className="ny-title">2027 is almost here</h2>
            <p className="ny-left" role="timer">{timeToGo(left)}</p>
          </>
        )}
        {phase === "strike" && (
          <p className="ny-year ny-strike" role="timer" key={Math.ceil(left / 1000)}>
            {Math.min(3, Math.max(1, Math.ceil(left / 1000)))}
          </p>
        )}
        {phase === "happy" && (
          <>
            <h2 className="ny-happy">
              Happy New Year <span className="ny-year">2027</span>
            </h2>
            <p className="ny-wish">
              Wishing you a year of growth. <span>From all of us at Tzar Digital Agency</span>
            </p>
            <button ref={buttonRef} type="button" className="ny-enter" onClick={onClose}>
              Enter site
            </button>
          </>
        )}
      </div>

      {phase !== "happy" && (
        <button ref={buttonRef} type="button" className="ny-skip" onClick={onClose}>
          Skip
        </button>
      )}
    </div>
  );
}

const CSS = `
.ny {
  --ny-water: 20%;
  position: fixed; inset: 0; z-index: 20000; overflow: hidden; outline: none;
  color: #EFE8E0;
  background: linear-gradient(180deg, #061309 0%, #0A1A0F 40%, #12301A 80%);
  transition: opacity ${FADE_MS}ms ease;
}
.ny--fade-in { animation: ny-in 350ms ease-out; }
.ny--leaving { opacity: 0; pointer-events: none; }
.ny-sky, .ny-still { position: absolute; inset: 0; width: 100%; height: 100%; }
.ny-still { height: 70%; opacity: .75; }

.ny-water {
  position: absolute; left: 0; right: 0; bottom: 0; height: var(--ny-water);
  background: linear-gradient(180deg, #0E2015, #061309);
}
.ny-water canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .55; filter: blur(3px); }

.ny-city { position: absolute; left: 0; right: 0; bottom: var(--ny-water); }
.ny-city svg { position: absolute; left: 0; width: 100%; height: auto; overflow: visible; }
.ny-city__up { bottom: 0; }
.ny-city__down { top: 0; opacity: .2; }
.ny-city--tall { display: none; }
.ny-on { opacity: .14; transition: opacity 1.4s ease-out; }
.ny--happy .ny-on { opacity: 1; }

.ny-text {
  position: absolute; left: 0; right: 0; top: 3%; height: 46%;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 0 24px; text-align: center;
  text-shadow: 0 1px 14px rgba(6,19,9,.9);
}
.ny-text p, .ny-text h2 { margin: 0; }
.ny-year {
  color: #FFAE00; font-weight: 800; line-height: 1; letter-spacing: -.05em;
  font-size: min(25vh, 34vw, 230px); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.ny-roll { display: inline-block; height: 1em; overflow: hidden; vertical-align: top; padding-right: .05em; margin-right: -.05em; }
.ny-roll__strip { display: flex; flex-direction: column; animation: ny-roll ${LAND_AT - ROLL_AT}ms cubic-bezier(.6,0,.2,1.25) ${ROLL_AT}ms both; }
.ny-roll__strip span { height: 1em; }
.ny-title { font-size: clamp(22px, 3.2vw, 38px); font-weight: 700; letter-spacing: -.02em; line-height: 1.2; }
.ny-text .ny-left { margin-top: 8px; font-size: clamp(17px, 1.8vw, 22px); font-weight: 600; color: #B6F8DD; font-variant-numeric: tabular-nums; }
.ny-strike { font-size: min(38vh, 60vw, 360px); animation: ny-strike 420ms cubic-bezier(.2,.8,.2,1) both; }

.ny-happy { font-size: clamp(28px, min(4vw, 6vh), 52px); font-weight: 700; letter-spacing: -.03em; line-height: 1.1; }
.ny-happy .ny-year { display: block; font-size: min(18vh, 32vw, 200px); }
.ny-text .ny-wish { margin-top: 6px; font-size: clamp(16px, 1.6vw, 20px); font-weight: 500; line-height: 1.45; }
.ny-wish span { display: block; }

.ny-enter {
  margin-top: 18px; min-height: 48px; padding: 0 28px; border: 0; border-radius: 12px;
  background: #FFAE00; color: #0E2015; font-size: 16px; font-weight: 700; cursor: pointer;
  transition: background-color 160ms ease, transform 120ms ease;
}
.ny-enter:hover { background: #FFC23D; }
.ny-skip {
  position: absolute; top: 16px; right: 16px; min-height: 44px; padding: 0 20px;
  border: 1px solid #244A2C; border-radius: 12px; background: #0E2015; color: #EFE8E0;
  font-size: 15px; font-weight: 600; cursor: pointer; transition: border-color 160ms ease, transform 120ms ease;
}
.ny-skip:hover { border-color: #FFAE00; }
.ny-enter:active, .ny-skip:active { transform: scale(.97); }
.ny-enter:focus-visible, .ny-skip:focus-visible { outline: 2px solid #B6F8DD; outline-offset: 3px; }

@keyframes ny-in { from { opacity: 0; } }
@keyframes ny-roll { to { transform: translateY(-1em); } }
@keyframes ny-strike { from { opacity: 0; transform: scale(1.35); } }

@media (max-width: 767px) {
  .ny-city--wide { display: none; }
  .ny-city--tall { display: block; }
}
/* phones on their side: little height, so the city steps back behind the words */
@media (max-height: 520px) {
  .ny { --ny-water: 10%; }
  .ny-text { height: 90%; }
  .ny-city { opacity: .45; }
  .ny-enter { margin-top: 10px; }
}
.ny--reduced, .ny--reduced * { animation: none !important; transition: none !important; }
.ny--reduced .ny-roll__strip { transform: translateY(-1em); }
`;
