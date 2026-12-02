/* Drawings for the social media marketing page, in the same hand as the
   graphic design arts: brand palette, 120 x 90 canvas, at most one moving
   part, which plays only on hover/focus (mouse) or while on screen (touch);
   see .gd-art in brand.css. The resting frame is the whole picture. */

import React from "react";
import { C, L, Mark, Spark, Pic, Phone, d } from "@/legacy-src/components/graphic-design/DesignArt";

/* ── Shared pieces ─────────────────────────────────────────────────────── */

const HEART = "M0 4.5 C-7 0 -6 -6.5 -2.5 -5.5 C-1.2 -5.2 -0.4 -4.3 0 -3.4 C0.4 -4.3 1.2 -5.2 2.5 -5.5 C6 -6.5 7 0 0 4.5 Z";

/** Heart centred on x, y. The animation class sits on the outer group so it
    never overrides the placement transform. */
const Heart = ({ x, y, s = 1, c = C.gold, cls, delay }: { x: number; y: number; s?: number; c?: string; cls?: string; delay?: number }) => (
  <g className={cls} style={delay ? d(delay) : undefined}>
    <path d={HEART} fill={c} transform={`translate(${x} ${y}) scale(${s})`} />
  </g>
);

/** Person in a circle */
const Avatar = ({ x, y, r, bg = C.green, c = C.mint }: { x: number; y: number; r: number; bg?: string; c?: string }) => (
  <>
    <circle cx={x} cy={y} r={r} fill={bg} />
    <circle cx={x} cy={y - r * 0.22} r={r * 0.34} fill={c} />
    <path d={`M${x - r * 0.6} ${y + r * 0.7} Q${x} ${y - r * 0.05} ${x + r * 0.6} ${y + r * 0.7} Z`} fill={c} />
  </>
);

/** Five-point star */
const Star = ({ x, y, r, c = C.gold }: { x: number; y: number; r: number; c?: string }) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`;
  });
  return <polygon points={pts.join(" ")} fill={c} />;
};

/** Speech bubble with a tail at the bottom left */
const Bubble = ({ x, y, w, h, c = C.paper }: { x: number; y: number; w: number; h: number; c?: string }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx={Math.min(6, h / 2)} fill={c} />
    <path d={`M${x + 6} ${y + h - 1} L${x + 5} ${y + h + 5} L${x + 12} ${y + h - 1} Z`} fill={c} />
  </>
);

/* ── Arts ──────────────────────────────────────────────────────────────── */

export type SocialArtName =
  | "growth" | "engagement" | "traffic" | "retarget" | "collab" | "video"
  | "awareness" | "loyalty" | "feedback" | "leads"
  | "brandImage" | "contentPromo" | "curated" | "competitors" | "facebook" | "youtube";

const ART: Record<SocialArtName, () => React.ReactElement> = {
  /* Goals */
  growth: () => (
    <>
      <Phone x={14} y={14} w={38} h={64}>
        <Avatar x={33} y={30} r={8} />
        <L x={22} y={42} w={22} c={C.paper} o={0.9} />
        <L x={20} y={49} w={8} c={C.gold} o={1} />
        <L x={29} y={49} w={8} c={C.mint} />
        <L x={38} y={49} w={8} c={C.mint} />
        {[0, 1, 2].map((col) => [0, 1].map((row) => (
          <rect key={`${col}${row}`} x={19 + col * 10} y={56 + row * 9} width="8.5" height="7.5" rx="1" fill={row === 0 && col === 1 ? C.gold : C.green} />
        )))}
      </Phone>
      <line x1="60" y1="78" x2="108" y2="78" stroke={C.line} strokeWidth="1.5" />
      <rect x="62" y="64" width="8" height="14" rx="1.5" fill={C.green} />
      <rect x="73" y="56" width="8" height="22" rx="1.5" fill={C.green} />
      <rect x="84" y="46" width="8" height="32" rx="1.5" fill={C.mint} opacity="0.7" />
      <rect className="pf-a-grow" x="95" y="30" width="8" height="48" rx="1.5" fill={C.gold} />
      <path d="M64 54 L77 46 L88 36 L99 22" fill="none" stroke={C.paper} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M93 21 L100 20.5 L99.5 27.5" fill="none" stroke={C.paper} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="68" cy="22" r="6" fill={C.gold} />
      <path d="M68 19 V25 M65 22 H71" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  engagement: () => (
    <>
      <rect x="20" y="8" width="56" height="76" rx="5" fill={C.ink} stroke={C.line} />
      <circle cx="28" cy="16" r="4" fill={C.green} />
      <Mark x={28} y={16} w={6} c={C.gold} />
      <L x={35} y={14.5} w={22} c={C.paper} o={0.85} />
      <Pic x={24} y={24} w={48} h={36} />
      <Heart x={30} y={68} s={0.75} cls="sa-pop" />
      <circle cx="41" cy="67.8" r="3.4" fill="none" stroke={C.mint} strokeWidth="1.4" />
      <path d="M48 70.5 L55 66.5 L48 64.5 Z" fill="none" stroke={C.mint} strokeWidth="1.3" strokeLinejoin="round" />
      <L x={24} y={76} w={30} c={C.paper} o={0.5} />
      <Bubble x={80} y={44} w={30} h={14} />
      <L x={84} y={48.5} w={20} c={C.green} o={0.7} h={2} />
      <L x={84} y={53} w={14} c={C.green} o={0.7} h={2} />
      <Heart x={92} y={30} s={0.8} cls="ia-steam" />
      <Heart x={103} y={20} s={0.6} c={C.mint} cls="ia-steam" delay={0.7} />
      <Heart x={86} y={16} s={0.5} c={C.paper} cls="ia-steam" delay={1.3} />
      <Bubble x={82} y={66} w={24} h={11} c={C.green} />
      <L x={86} y={70} w={14} c={C.mint} o={0.8} h={2} />
    </>
  ),
  traffic: () => (
    <>
      <Phone x={10} y={16} w={32} h={60}>
        <Pic x={14} y={24} w={24} h={22} />
        <L x={14} y={50} w={20} c={C.paper} o={0.8} h={2.5} />
        <L x={14} y={55} w={14} c={C.mint} o={0.7} h={2.5} />
        <rect x="14" y="62" width="24" height="7" rx="3.5" fill={C.gold} />
      </Phone>
      <path className="pf-a-draw" pathLength={1} d="M40 66 Q52 78 60 58" fill="none" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
      <rect x="58" y="12" width="54" height="62" rx="5" fill={C.ink} stroke={C.line} />
      <circle cx="64" cy="17.5" r="1.6" fill={C.line} />
      <circle cx="69" cy="17.5" r="1.6" fill={C.line} />
      <rect x="74" y="15.5" width="34" height="4" rx="2" fill={C.panel} />
      <Mark x={70} y={28} w={14} />
      <L x={64} y={36} w={40} c={C.paper} o={0.95} h={4} />
      <L x={64} y={44} w={30} c={C.mint} o={0.7} />
      <rect x="64" y="52" width="20" height="7" rx="3.5" fill={C.gold} />
      <rect x="88" y="52" width="18" height="16" rx="2" fill={C.green} />
      <g className="pf-a-hop">
        <path d="M80 56 L80 70 L83.5 66.5 L86.5 72.5 L89 71.3 L86 65.5 L91 65.5 Z" fill={C.paper} stroke={C.ink} strokeWidth="1" strokeLinejoin="round" />
      </g>
    </>
  ),
  retarget: () => (
    <>
      <circle cx="62" cy="48" r="30" fill={C.green} />
      <circle cx="62" cy="48" r="21" fill={C.ink} />
      <circle cx="62" cy="48" r="12" fill={C.green} />
      <circle cx="62" cy="48" r="5" fill={C.gold} />
      {/* Arrow stuck in the bullseye: tip hidden in the centre, flights outside */}
      <g className="sa-link-a">
        <g transform="translate(62 48) rotate(-45)">
          <line x1="2" y1="0" x2="42" y2="0" stroke={C.paper} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M33 0 L41 -6.5 L47 -6.5 L40 0 L47 6.5 L41 6.5 Z" fill={C.gold} />
        </g>
      </g>
      {/* A past customer (the bag) is brought back to the target */}
      <path d="M22 68 Q8 48 26 32" fill="none" stroke={C.mint} strokeWidth="1.6" strokeDasharray="3 3" strokeLinecap="round" />
      <path d="M20 31 L27 31 L26 38" fill="none" stroke={C.mint} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="14" y="70" width="18" height="15" rx="2.5" fill={C.paper} />
      <path d="M18.5 71 V68 A4.5 4.5 0 0 1 27.5 68 V71" fill="none" stroke={C.paper} strokeWidth="1.6" />
      <Mark x={23} y={78} w={12} c={C.green} />
    </>
  ),
  collab: () => (
    <>
      <rect x="10" y="26" width="38" height="38" rx="9" fill={C.ink} stroke={C.line} />
      <Mark x={29} y={45} w={28} />
      <Avatar x={92} y={45} r={19} />
      <g className="sa-link-a">
        <rect x="47" y="40.5" width="18" height="9" rx="4.5" fill="none" stroke={C.gold} strokeWidth="2.5" />
      </g>
      <g className="sa-link-b">
        <rect x="58" y="40.5" width="18" height="9" rx="4.5" fill="none" stroke={C.gold} strokeWidth="2.5" />
      </g>
      <Spark x={60} y={22} s={1.3} />
      <Spark x={110} y={20} s={0.9} c={C.mint} delay={0.6} />
      <rect x="40" y="70" width="44" height="11" rx="5.5" fill={C.gold} />
      <path d="M48 75.5 H54 M51 72.5 V78.5" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" />
      <L x={58} y={74} w={20} c={C.ink} o={0.85} />
    </>
  ),
  video: () => (
    <>
      <Phone x={40} y={8} w={40} h={76}>
        <Pic x={44} y={14} w={32} h={56} />
        <circle cx="60" cy="40" r="8.5" fill={C.ink} opacity="0.75" />
        <path d="M57.5 35.5 L65 40 L57.5 44.5 Z" fill={C.gold} />
        <rect x="46" y="17" width="17" height="7" rx="2" fill={C.gold} />
        <circle className="pf-a-blink" cx="49.3" cy="20.5" r="1.5" fill={C.ink} />
        <text x="51.6" y="22.2" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="4.6" fill={C.ink}>LIVE</text>
        <L x={44} y={74} w={22} c={C.paper} o={0.8} h={2.5} />
      </Phone>
      <Bubble x={10} y={26} w={26} h={11} />
      <L x={14} y={30} w={16} c={C.green} o={0.7} h={2} />
      <Bubble x={14} y={46} w={22} h={11} c={C.green} />
      <L x={18} y={50} w={12} c={C.mint} o={0.8} h={2} />
      <Heart x={92} y={60} s={0.9} cls="ia-steam" />
      <Heart x={100} y={46} s={0.7} c={C.mint} cls="ia-steam" delay={0.7} />
      <Heart x={90} y={32} s={0.6} c={C.paper} cls="ia-steam" delay={1.3} />
    </>
  ),

  /* Benefits */
  awareness: () => (
    <>
      <path d="M24 38 L54 24 L54 66 L24 52 Z" fill={C.gold} />
      <rect x="52" y="20" width="7" height="50" rx="3.5" fill={C.paper} />
      <rect x="16" y="36" width="10" height="18" rx="3" fill={C.mint} />
      <path d="M30 53 L34 68 L41 68 L38 56 Z" fill={C.green} />
      <path d="M66 34 Q72 45 66 56" fill="none" stroke={C.mint} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M72 28 Q82 45 72 62" fill="none" stroke={C.mint} strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <g className="pf-a-hop">
        <Pic x={88} y={10} w={20} h={18} />
      </g>
      <g className="pf-a-hop" style={d(0.3)}>
        <rect x="92" y="36" width="20" height="18" rx="2" fill={C.ink} stroke={C.line} />
        <Mark x={102} y={45} w={14} />
      </g>
      <g className="pf-a-hop" style={d(0.6)}>
        <rect x="86" y="62" width="20" height="18" rx="2" fill={C.green} />
        <path d={HEART} fill={C.gold} transform="translate(96 71) scale(0.7)" />
      </g>
    </>
  ),
  loyalty: () => (
    <>
      {[[22, 26], [98, 26], [22, 66], [98, 66]].map(([x, y]) => (
        <line key={`l${x}${y}`} x1={x} y1={y} x2={60} y2={46} stroke={C.mint} strokeOpacity="0.4" strokeDasharray="2.5 3" />
      ))}
      <Heart x={60} y={46} s={3.4} cls="sa-pop" />
      <path d="M53 45 L58 50 L68 39" fill="none" stroke={C.ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <Avatar x={22} y={26} r={9} />
      <Avatar x={98} y={26} r={9} />
      <Avatar x={22} y={66} r={9} bg={C.panel} />
      <Avatar x={98} y={66} r={9} bg={C.panel} />
      <Spark x={60} y={12} s={1.1} c={C.mint} />
    </>
  ),
  feedback: () => (
    <>
      <rect x="14" y="10" width="92" height="36" rx="5" fill={C.ink} stroke={C.line} />
      <Avatar x={27} y={28} r={7} />
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} x={42 + i * 8.5} y={21} r={3.6} c={i < 4 ? C.gold : C.line} />
      ))}
      <L x={38} y={30} w={56} c={C.paper} o={0.85} />
      <L x={38} y={37} w={40} c={C.mint} o={0.6} />
      <Bubble x={40} y={54} w={68} h={24} />
      <L cls="pf-a-type" x={46} y={60} w={50} c={C.green} o={0.75} />
      <L cls="pf-a-type" delay={0.3} x={46} y={67} w={36} c={C.green} o={0.75} />
      <Avatar x={22} y={70} r={8} bg={C.panel} />
    </>
  ),
  leads: () => (
    <>
      <Avatar x={30} y={12} r={6} />
      <Avatar x={50} y={10} r={6} bg={C.panel} />
      <Avatar x={70} y={12} r={6} />
      <path d="M14 24 L86 24 L62 52 L62 72 L38 80 L38 52 Z" fill={C.green} stroke={C.line} />
      <path d="M14 24 L86 24 L80 31 L20 31 Z" fill={C.mint} opacity="0.35" />
      <circle className="ia-bounce" cx="50" cy="44" r="3" fill={C.gold} />
      <path d="M64 66 Q72 66 74 62" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      <g className="sa-pop">
        <rect x="72" y="52" width="40" height="26" rx="4" fill={C.paper} />
        <Avatar x={82} y={65} r={6} />
        <L x={91} y={60} w={16} c={C.green} o={0.85} h={2.5} />
        <L x={91} y={66} w={12} c={C.green} o={0.5} h={2.5} />
        <circle cx="106" cy="73" r="3.2" fill={C.gold} />
      </g>
    </>
  ),

  /* Strategy */
  brandImage: () => (
    <>
      <rect x="6" y="24" width="34" height="34" rx="3" fill={C.green} />
      <Mark x={23} y={41} w={24} />
      <g className="sa-pop">
        <rect x="44" y="8" width="30" height="54" rx="5" fill={C.ink} stroke={C.line} />
        <Mark x={59} y={20} w={18} />
        <Pic x={48} y={28} w={22} h={18} />
        <L x={48} y={51} w={18} c={C.paper} o={0.7} h={2.5} />
      </g>
      <rect x="78" y="28" width="36" height="24" rx="3" fill={C.paper} />
      <Mark x={96} y={37} w={20} c={C.green} />
      <L x={84} y={45} w={24} c={C.green} o={0.45} h={2} />
      {[C.ink, C.green, C.gold, C.mint, C.paper].map((c, i) => (
        <circle key={c} cx={36 + i * 12} cy="76" r="4.5" fill={c} stroke={C.line} />
      ))}
    </>
  ),
  contentPromo: () => (
    <>
      <rect x="8" y="10" width="46" height="70" rx="3" fill={C.paper} />
      <Pic x={12} y={14} w={38} h={20} />
      <L x={12} y={39} w={34} c={C.green} o={0.9} h={3.5} />
      {[46, 51, 56, 61, 66, 71].map((y, i) => (
        <L key={y} x={12} y={y} w={i % 2 ? 30 : 38} c={C.green} o={0.4} h={2} />
      ))}
      <path className="pf-a-draw" pathLength={1} d="M56 40 Q68 20 84 18" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      <path className="pf-a-draw" style={d(0.2)} pathLength={1} d="M56 45 L84 45" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      <path className="pf-a-draw" style={d(0.4)} pathLength={1} d="M56 50 Q68 70 84 72" fill="none" stroke={C.gold} strokeWidth="1.6" strokeLinecap="round" />
      {[8, 35, 62].map((y, i) => (
        <g key={y}>
          <rect x="86" y={y} width="26" height="20" rx="3" fill={i === 1 ? C.green : C.ink} stroke={C.line} />
          <rect x="89" y={y + 3} width="20" height="9" rx="1.5" fill={i === 1 ? C.panel : C.green} />
          <L x={89} y={y + 14.5} w={14} c={C.paper} o={0.7} h={2} />
        </g>
      ))}
    </>
  ),
  curated: () => (
    <>
      <rect x="44" y="8" width="66" height="44" rx="4" fill={C.green} />
      <L x={50} y={14} w={40} c={C.mint} o={0.6} />
      <rect x="10" y="26" width="68" height="54" rx="4" fill={C.ink} stroke={C.line} />
      <rect x="14" y="30" width="60" height="6" rx="3" fill={C.panel} />
      <L x={18} y={31.5} w={30} c={C.mint} o={0.6} />
      <Pic x={14} y={40} w={26} h={34} />
      <L x={44} y={42} w={28} c={C.paper} o={0.9} h={3.5} />
      <L x={44} y={50} w={24} c={C.paper} o={0.45} h={2} />
      <L x={44} y={55} w={28} c={C.paper} o={0.45} h={2} />
      <L x={44} y={60} w={20} c={C.paper} o={0.45} h={2} />
      <g className="sa-pop">
        <circle cx="94" cy="66" r="14" fill={C.gold} />
        <g transform="rotate(-45 94 66)">
          <rect x="83.5" y="62.5" width="12" height="7" rx="3.5" fill="none" stroke={C.ink} strokeWidth="2" />
          <rect x="92.5" y="62.5" width="12" height="7" rx="3.5" fill="none" stroke={C.ink} strokeWidth="2" />
        </g>
      </g>
    </>
  ),
  competitors: () => (
    <>
      <rect x="10" y="12" width="100" height="66" rx="5" fill={C.ink} stroke={C.line} />
      <line x1="16" y1="70" x2="104" y2="70" stroke={C.line} />
      <rect x="20" y="50" width="8" height="20" rx="1.5" fill={C.mint} opacity="0.4" />
      <rect x="31" y="44" width="8" height="26" rx="1.5" fill={C.mint} opacity="0.4" />
      <rect x="42" y="48" width="8" height="22" rx="1.5" fill={C.mint} opacity="0.4" />
      <rect x="64" y="46" width="8" height="24" rx="1.5" fill={C.green} />
      <rect x="75" y="38" width="8" height="32" rx="1.5" fill={C.green} />
      <rect className="pf-a-grow" x="86" y="24" width="8" height="46" rx="1.5" fill={C.gold} />
      <Mark x={90} y={18} w={12} c={C.paper} />
      <g className="sa-scan">
        <circle cx="42" cy="34" r="11" fill={C.paper} fillOpacity="0.12" stroke={C.paper} strokeWidth="3" />
        <line x1="50" y1="42" x2="58" y2="50" stroke={C.paper} strokeWidth="4" strokeLinecap="round" />
      </g>
    </>
  ),
  facebook: () => (
    <>
      <rect x="12" y="8" width="96" height="76" rx="5" fill={C.ink} stroke={C.line} />
      <Pic x={12} y={8} w={96} h={24} />
      <circle cx="30" cy="34" r="11" fill={C.paper} stroke={C.ink} strokeWidth="2.5" />
      <Mark x={30} y={34} w={15} c={C.green} />
      <L x={45} y={36} w={30} c={C.paper} o={0.9} h={3.5} />
      <L x={45} y={43} w={20} c={C.mint} o={0.6} />
      <rect x="88" y="36" width="14" height="14" rx="4" fill={C.gold} />
      <path d="M97.5 39.5 H95.6 Q93.6 39.5 93.6 41.6 V50 M91.6 44 H97" fill="none" stroke={C.ink} strokeWidth="2.1" strokeLinecap="round" />
      <rect x="18" y="54" width="84" height="24" rx="3" fill={C.panel} />
      <L x={23} y={59} w={46} c={C.paper} o={0.7} h={2.5} />
      <L x={23} y={65} w={34} c={C.paper} o={0.45} h={2.5} />
      <g className="sa-pop">
        <rect x="78" y="66" width="19" height="8" rx="4" fill={C.gold} />
        <path d={HEART} fill={C.ink} transform="translate(87.5 70) scale(0.42)" />
      </g>
    </>
  ),
  youtube: () => (
    <>
      <rect x="8" y="10" width="72" height="46" rx="4" fill={C.green} />
      <path d="M8 46 L30 28 L46 40 L58 32 L80 46 L80 52 Q80 56 76 56 L12 56 Q8 56 8 52 Z" fill={C.mint} opacity="0.3" />
      <rect x="33" y="23" width="22" height="15" rx="4.5" fill={C.gold} />
      <path d="M41 26.5 L48 30.5 L41 34.5 Z" fill={C.ink} />
      <rect x="12" y="50" width="64" height="2.5" rx="1.25" fill={C.panel} />
      <rect className="pf-a-type" x="12" y="50" width="38" height="2.5" rx="1.25" fill={C.gold} />
      <circle cx="13" cy="67" r="5" fill={C.ink} stroke={C.line} />
      <Mark x={13} y={67} w={7} />
      <L x={22} y={63} w={44} c={C.paper} o={0.9} h={3.5} />
      <L x={22} y={70} w={28} c={C.mint} o={0.6} h={2.5} />
      <rect x="54" y="74" width="26" height="8" rx="4" fill={C.paper} />
      <L x={59} y={77} w={16} c={C.ink} o={0.8} h={2} />
      {[10, 34, 58].map((y) => (
        <g key={y}>
          <Pic x={86} y={y} w={26} h={15} />
          <L x={86} y={y + 18} w={20} c={C.paper} o={0.55} h={2} />
        </g>
      ))}
    </>
  ),
};

export function SocialArt({ name, className = "" }: { name: SocialArtName; className?: string }) {
  const Art = ART[name];
  return (
    <div aria-hidden="true" className={`gd-art pf-illo relative ${className}`}>
      <svg viewBox="0 0 120 90" className="block w-full h-auto overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <Art />
      </svg>
    </div>
  );
}

/* ── Feed board (intro section) ────────────────────────────────────────────
   A brand post on a phone, with the reactions it brings in around it: new
   followers, likes, a comment and a growing chart. It moves only while the
   board is on screen. */

export function FeedBoard({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pf-illo ${className}`}>
      <svg viewBox="0 0 480 360" className="block w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        {/* Phone */}
        <rect x="160" y="14" width="160" height="332" rx="24" fill={C.ink} stroke={C.line} strokeWidth="2" />
        <rect x="222" y="24" width="36" height="7" rx="3.5" fill={C.line} />
        <circle cx="184" cy="52" r="12" fill={C.green} />
        <Mark x={184} y={52} w={16} />
        <rect x="202" y="44" width="62" height="7" rx="3.5" fill={C.paper} opacity="0.9" />
        <rect x="202" y="56" width="38" height="5" rx="2.5" fill={C.mint} opacity="0.6" />
        {/* The post */}
        <rect x="172" y="74" width="136" height="136" rx="6" fill={C.green} />
        <circle cx="270" cy="112" r="26" fill={C.gold} />
        <path d="M172 210 L172 180 L214 140 L246 172 L270 154 L308 190 L308 204 Q308 210 302 210 Z" fill={C.mint} opacity="0.85" />
        <Mark x={210} y={100} w={60} c={C.paper} />
        <Heart x={186} y={228} s={1.5} cls="sa-pop" />
        <circle cx="212" cy="227.5" r="7" fill="none" stroke={C.mint} strokeWidth="2.4" />
        <path d="M228 233 L242 225 L228 221 Z" fill="none" stroke={C.mint} strokeWidth="2.2" strokeLinejoin="round" />
        <rect x="174" y="248" width="96" height="6" rx="3" fill={C.paper} opacity="0.85" />
        <rect x="174" y="262" width="120" height="5" rx="2.5" fill={C.paper} opacity="0.45" />
        <rect x="174" y="274" width="84" height="5" rx="2.5" fill={C.paper} opacity="0.45" />
        <rect x="172" y="294" width="136" height="40" rx="6" fill={C.panel} />

        {/* New followers */}
        <g className="pf-a-hop">
          <rect x="14" y="54" width="132" height="50" rx="14" fill={C.paper} />
          <Avatar x={40} y={79} r={13} />
          <Avatar x={58} y={79} r={13} bg={C.panel} />
          <Avatar x={76} y={79} r={13} />
          <rect x="96" y="70" width="38" height="7" rx="3.5" fill={C.gold} />
          <rect x="96" y="82" width="28" height="5" rx="2.5" fill={C.green} opacity="0.5" />
        </g>

        {/* A comment */}
        <Bubble x={10} y={200} w={140} h={52} />
        <Avatar x={34} y={226} r={12} />
        <rect className="pf-a-type" x="54" y="214" width="80" height="6" rx="3" fill={C.green} opacity="0.75" />
        <rect className="pf-a-type" style={d(0.3)} x="54" y="228" width="58" height="6" rx="3" fill={C.green} opacity="0.5" />

        {/* Likes */}
        <g className="pf-a-hop" style={d(0.4)}>
          <rect x="334" y="56" width="132" height="50" rx="14" fill={C.gold} />
          <path d={HEART} fill={C.ink} transform="translate(362 81) scale(2)" />
          <rect x="384" y="70" width="64" height="8" rx="4" fill={C.ink} opacity="0.85" />
          <rect x="384" y="84" width="40" height="6" rx="3" fill={C.ink} opacity="0.45" />
        </g>

        {/* Growth */}
        <rect x="334" y="170" width="132" height="128" rx="14" fill={C.green} stroke={C.line} />
        <rect x="350" y="186" width="56" height="7" rx="3.5" fill={C.paper} opacity="0.85" />
        <line x1="350" y1="282" x2="450" y2="282" stroke={C.line} strokeWidth="2" />
        <rect x="354" y="254" width="16" height="28" rx="3" fill={C.ink} />
        <rect x="376" y="240" width="16" height="42" rx="3" fill={C.ink} />
        <rect x="398" y="226" width="16" height="56" rx="3" fill={C.mint} opacity="0.7" />
        <rect className="pf-a-grow" x="420" y="206" width="16" height="76" rx="3" fill={C.gold} />

        <Spark x={452} y={26} s={2.4} />
        <Spark x={30} y={318} s={1.8} c={C.mint} delay={0.6} />
      </svg>
    </div>
  );
}
