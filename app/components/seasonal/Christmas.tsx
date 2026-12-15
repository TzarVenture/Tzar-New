"use client";

import React, { useEffect, useId, useRef, useState } from "react";

/*
 * Christmas season: snowfall and a Santa hat on the logo.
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
/* Snowfall: three depth layers, soft round flakes, slow gusting wind. */
/* ------------------------------------------------------------------ */

type Flake = {
  x: number; y: number; size: number; speed: number;
  sway: number; phase: number; phaseSpeed: number; alpha: number; layer: number;
  rot: number; spin: number; variant: number;
};

// layer 0 = far (tiny, slow, faint), 1 = mid, 2 = near (big, soft, few)
const LAYERS = [
  { share: 0.55, size: [1, 2.2], speed: [0.25, 0.5], alpha: [0.35, 0.6], blur: 0 },
  { share: 0.35, size: [4, 7], speed: [0.5, 0.9], alpha: [0.7, 0.95], blur: 0 },
  { share: 0.1, size: [9, 14], speed: [0.9, 1.4], alpha: [0.45, 0.7], blur: 1 },
];

const rand = (a: number, b: number) => a + Math.random() * (b - a);

/* Six-armed ice crystal, drawn once into a sprite. Variants differ in branch length. */
function makeCrystal(variant: number, blurred: boolean) {
  const s = 96;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const R = s * 0.42;
  const b1 = [0.42, 0.32, 0.5][variant % 3];
  const b2 = [0.26, 0.2, 0.3][variant % 3];
  g.translate(s / 2, s / 2);
  g.strokeStyle = "rgba(255,255,255,0.95)";
  g.lineCap = "round";
  g.shadowColor = "rgba(210,230,255,0.9)";
  g.shadowBlur = blurred ? 10 : 3;
  if (blurred) g.filter = "blur(2px)";
  for (let i = 0; i < 6; i++) {
    g.save();
    g.rotate((i * Math.PI) / 3);
    g.lineWidth = s * 0.045;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -R);
    g.stroke();
    g.lineWidth = s * 0.032;
    for (const [at, len] of [[0.45, b1], [0.72, b2]] as const) {
      g.beginPath();
      g.moveTo(0, -R * at);
      g.lineTo(-R * len * 0.7, -R * (at + len * 0.7));
      g.moveTo(0, -R * at);
      g.lineTo(R * len * 0.7, -R * (at + len * 0.7));
      g.stroke();
    }
    g.restore();
  }
  // small hexagonal core
  g.lineWidth = s * 0.03;
  g.beginPath();
  for (let i = 0; i <= 6; i++) {
    const a = (i * Math.PI) / 3;
    const r = R * 0.16;
    if (i === 0) g.moveTo(Math.sin(a) * r, -Math.cos(a) * r);
    else g.lineTo(Math.sin(a) * r, -Math.cos(a) * r);
  }
  g.stroke();
  return c;
}

function makeSprite(blurred: boolean) {
  const s = 64;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  if (blurred) {
    grad.addColorStop(0, "rgba(255,255,255,0.9)");
    grad.addColorStop(0.35, "rgba(255,255,255,0.55)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
  } else {
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.45, "rgba(250,252,255,0.9)");
    grad.addColorStop(0.75, "rgba(235,242,255,0.35)");
    grad.addColorStop(1, "rgba(235,242,255,0)");
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, s, s);
  return c;
}

export function Snowfall() {
  const active = useChristmasSeason();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const sharp = makeSprite(false);
    const crystals = [0, 1, 2].map((v) => makeCrystal(v, false));
    const blurredCrystals = [0, 1, 2].map((v) => makeCrystal(v, true));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, last = performance.now(), t = 0;
    let flakes: Flake[] = [];

    const make = (layer: number, anywhere: boolean): Flake => {
      const L = LAYERS[layer];
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10 - Math.random() * 40,
        size: rand(L.size[0], L.size[1]),
        speed: rand(L.speed[0], L.speed[1]),
        sway: rand(0.3, 1.2) * (layer + 1) * 0.4,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: rand(0.6, 1.4),
        alpha: rand(L.alpha[0], L.alpha[1]),
        layer,
        rot: Math.random() * Math.PI * 2,
        spin: rand(-0.012, 0.012),
        variant: Math.floor(Math.random() * 3),
      };
    };

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const total = Math.round(Math.min(160, (w * h) / 11000));
      flakes = [];
      LAYERS.forEach((L, i) => {
        for (let n = 0; n < Math.round(total * L.share); n++) flakes.push(make(i, true));
      });
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 3); // frames at 60fps
      last = now;
      t += dt / 60;
      // slow, layered wind with occasional gusts
      const wind = Math.sin(t * 0.25) * 0.35 + Math.sin(t * 0.07 + 1.3) * 0.25 + Math.max(0, Math.sin(t * 0.11)) ** 6 * 0.9;

      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        const depth = 0.4 + f.layer * 0.45;
        f.phase += 0.02 * f.phaseSpeed * dt;
        f.y += f.speed * dt;
        f.x += (Math.sin(f.phase) * f.sway + wind * depth) * dt;
        if (f.y > h + 12) Object.assign(f, make(f.layer, false));
        if (f.x > w + 12) f.x = -12;
        else if (f.x < -12) f.x = w + 12;

        const d = f.size * 2;
        ctx.globalAlpha = f.alpha;
        if (f.layer === 0) {
          ctx.drawImage(sharp, f.x - f.size, f.y - f.size, d, d);
        } else {
          f.rot += f.spin * dt;
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage((f.layer === 2 ? blurredCrystals : crystals)[f.variant], -f.size, -f.size, d, d);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[60]"
    />
  );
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
