/* Small drawings for the graphic design page: one per thing we design.
   Drawn in the brand palette on a 120 x 90 canvas. Each has at most one
   moving part, which only plays while the card is hovered or focused
   (mouse) or on screen (touch); see .gd-art in brand.css. The resting
   frame is the full picture, and reduced motion keeps it still. */

import React from "react";

export const C = {
  ink: "#0E2015",
  panel: "#12301A",
  line: "#2A4A31",
  green: "#244A2C",
  gold: "#FFAE00",
  mint: "#B6F8DD",
  paper: "#EFE8E0",
};

export const d = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

/* ── Shared pieces ─────────────────────────────────────────────────────── */

/** Text line placeholder */
export const L = ({ x, y, w, c = C.paper, o = 0.75, h = 3, cls, delay }: { x: number; y: number; w: number; c?: string; o?: number; h?: number; cls?: string; delay?: number }) => (
  <rect className={cls} style={delay ? d(delay) : undefined} x={x} y={y} width={w} height={h} rx={h / 2} fill={c} opacity={o} />
);

/** Browser window frame */
const Browser = ({ x = 14, y = 12, w = 92, h = 66, children }: { x?: number; y?: number; w?: number; h?: number; children?: React.ReactNode }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="5" fill={C.ink} stroke={C.line} />
    <circle cx={x + 6} cy={y + 5.5} r="1.6" fill={C.line} />
    <circle cx={x + 11} cy={y + 5.5} r="1.6" fill={C.line} />
    <circle cx={x + 16} cy={y + 5.5} r="1.6" fill={C.line} />
    <rect x={x + 22} y={y + 3.5} width={w - 30} height="4" rx="2" fill={C.panel} />
    {children}
  </>
);

/** The TZAR wordmark, set in Poppins Bold and converted to a path so it
    never depends on the font loading. Centred on x, y; w is its width. */
const TZAR_PATH = "M56.7 -70.2L56.7 -56.5L38.1 -56.5L38.1 0L21 0L21 -56.5L2.4 -56.5L2.4 -70.2ZM83.5 -14L113.7 -14L113.7 0L64.1 0L64.1 -13L94.1 -56.2L64.1 -56.2L64.1 -70.2L113.7 -70.2L113.7 -57.2ZM168.6 -12.4L142.4 -12.4L138.2 0L120.3 0L145.7 -70.2L165.5 -70.2L190.9 0L172.8 0ZM164.2 -25.6L155.5 -51.3L146.9 -25.6ZM234.4 0L219.8 -26.5L215.7 -26.5L215.7 0L198.6 0L198.6 -70.2L227.3 -70.2Q235.6 -70.2 241.45 -67.3Q247.3 -64.4 250.2 -59.35Q253.1 -54.3 253.1 -48.1Q253.1 -41.1 249.15 -35.6Q245.2 -30.1 237.5 -27.8L253.7 0ZM215.7 -38.6L226.3 -38.6Q231 -38.6 233.35 -40.9Q235.7 -43.2 235.7 -47.4Q235.7 -51.4 233.35 -53.7Q231 -56 226.3 -56L215.7 -56Z";
const TZAR_W = 251.3;
const TZAR_H = 70.2;
export const Mark = ({ x, y, w, c = C.gold }: { x: number; y: number; w: number; c?: string }) => {
  const k = w / TZAR_W;
  return <path d={TZAR_PATH} fill={c} transform={`translate(${x - w / 2 - 2.4 * k} ${y + (TZAR_H / 2) * k}) scale(${k})`} />;
};

/** Four-point sparkle */
export const Spark = ({ x, y, s = 1, c = C.gold, cls = "ia-pulse", delay }: { x: number; y: number; s?: number; c?: string; cls?: string; delay?: number }) => (
  <path
    className={cls}
    style={delay ? d(delay) : undefined}
    d={`M${x} ${y - 4 * s} L${x + 1.1 * s} ${y - 1.1 * s} L${x + 4 * s} ${y} L${x + 1.1 * s} ${y + 1.1 * s} L${x} ${y + 4 * s} L${x - 1.1 * s} ${y + 1.1 * s} L${x - 4 * s} ${y} L${x - 1.1 * s} ${y - 1.1 * s} Z`}
    fill={c}
  />
);

/** Mountain and sun picture */
export const Pic = ({ x, y, w, h, bg = C.green }: { x: number; y: number; w: number; h: number; bg?: string }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="2" fill={bg} />
    <circle cx={x + w * 0.72} cy={y + h * 0.32} r={Math.min(w, h) * 0.13} fill={C.gold} />
    <path d={`M${x} ${y + h} L${x + w * 0.35} ${y + h * 0.45} L${x + w * 0.58} ${y + h * 0.75} L${x + w * 0.75} ${y + h * 0.58} L${x + w} ${y + h} Z`} fill={C.mint} opacity="0.85" />
  </>
);

export const Phone = ({ x, y, w = 30, h = 56, children }: { x: number; y: number; w?: number; h?: number; children?: React.ReactNode }) => (
  <>
    <rect x={x} y={y} width={w} height={h} rx="5" fill={C.ink} stroke={C.line} strokeWidth="1.2" />
    <rect x={x + w / 2 - 5} y={y + 2.5} width="10" height="2" rx="1" fill={C.line} />
    {children}
  </>
);

/* ── Arts ──────────────────────────────────────────────────────────────── */

export type DesignArtName =
  | "billboard" | "stationery" | "signage" | "letterhead" | "label" | "businessCard" | "carWrap" | "logo" | "booth"
  | "wordpress" | "icon" | "builder" | "web" | "app" | "store" | "newsletter" | "portfolioSite" | "bannerAd" | "email" | "productPage" | "landing"
  | "flyer" | "brochure" | "poster" | "advert" | "catalogue" | "envelope" | "magazine" | "menu" | "newspaper" | "print" | "sticker" | "resume" | "docTemplate" | "postcard"
  | "graphic" | "slides" | "vector" | "threeD" | "photo" | "podcast" | "infographic" | "mascot"
  | "tshirt" | "packaging" | "tote" | "mug" | "apparel" | "merch"
  | "illustration" | "character" | "cards" | "art" | "cdCover" | "tattoo" | "invitation" | "ebook" | "greeting" | "bookCover";

const ART: Record<DesignArtName, () => React.ReactElement> = {
  /* Logo and branding */
  billboard: () => (
    <>
      <rect x="40" y="58" width="4" height="26" fill={C.line} />
      <rect x="76" y="58" width="4" height="26" fill={C.line} />
      <rect x="14" y="12" width="92" height="48" rx="3" fill={C.green} stroke={C.line} />
      <rect x="14" y="56" width="92" height="4" fill={C.panel} />
      <Mark x={31} y={34} w={28} />
      <L cls="pf-a-type" x={48} y={26} w={44} h={5} c={C.paper} o={0.95} />
      <L cls="pf-a-type" delay={0.2} x={48} y={35} w={30} c={C.mint} o={0.8} />
      <rect x="48" y="43" width="20" height="7" rx="3.5" fill={C.gold} />
    </>
  ),
  stationery: () => (
    <>
      <rect x="18" y="14" width="44" height="60" rx="2" fill={C.paper} transform="rotate(-6 40 44)" />
      <g transform="rotate(-6 40 44)">
        <Mark x={28} y={22} w={13} c={C.green} />
        <L x={22} y={32} w={30} c={C.green} o={0.5} h={2} />
        <L x={22} y={37} w={34} c={C.green} o={0.5} h={2} />
        <L x={22} y={42} w={26} c={C.green} o={0.5} h={2} />
      </g>
      <rect x="56" y="44" width="46" height="30" rx="2" fill={C.green} stroke={C.line} />
      <path d="M56 46 L79 62 L102 46" fill="none" stroke={C.mint} strokeWidth="1.5" opacity="0.7" />
      <rect x="62" y="20" width="34" height="20" rx="2" fill={C.ink} stroke={C.line} />
      <Mark x={70} y={30} w={11} />
      <L x={77} y={27} w={14} c={C.paper} h={2} />
      <L x={77} y={32} w={10} c={C.mint} h={2} />
      <g className="sa-write">
        <path d="M100 10 L106 16 L88 36 L82 38 L84 32 Z" fill={C.gold} />
        <path d="M84 32 L82 38 L88 36 Z" fill={C.ink} />
      </g>
    </>
  ),
  signage: () => (
    <>
      <rect x="20" y="10" width="5" height="72" rx="1.5" fill={C.line} />
      <rect x="20" y="14" width="66" height="4" rx="2" fill={C.line} />
      <g className="ia-swing">
        <line x1="40" y1="18" x2="40" y2="28" stroke={C.mint} strokeWidth="1.5" />
        <line x1="74" y1="18" x2="74" y2="28" stroke={C.mint} strokeWidth="1.5" />
        <rect x="30" y="28" width="54" height="34" rx="4" fill={C.gold} />
        <rect x="34" y="32" width="46" height="26" rx="2.5" fill="none" stroke={C.ink} strokeWidth="1.2" />
        <Mark x={57} y={45} w={34} c={C.ink} />
      </g>
    </>
  ),
  letterhead: () => (
    <>
      <rect x="32" y="6" width="56" height="78" rx="2" fill={C.paper} />
      <rect x="32" y="6" width="56" height="3" fill={C.gold} />
      <Mark x={44} y={17.5} w={17} c={C.green} />
      <L x={60} y={15} w={22} c={C.green} o={0.9} h={3} />
      <L x={60} y={20} w={14} c={C.green} o={0.5} h={2} />
      {[30, 36, 42, 48, 54].map((y, i) => (
        <L key={y} cls="pf-a-type" delay={i * 0.15} x={38} y={y} w={[44, 40, 44, 36, 28][i]} c={C.green} o={0.45} h={2} />
      ))}
      <rect x="32" y="76" width="56" height="8" fill={C.green} />
      <L x={38} y={79} w={30} c={C.mint} o={0.7} h={2} />
    </>
  ),
  label: () => (
    <>
      <rect x="50" y="8" width="20" height="8" rx="2" fill={C.gold} />
      <rect x="52" y="16" width="16" height="6" fill={C.line} />
      <path d="M44 26 C44 20 52 22 52 22 H68 C68 22 76 20 76 26 V80 C76 84 74 86 70 86 H50 C46 86 44 84 44 80 Z" fill={C.green} stroke={C.line} />
      <rect x="40" y="40" width="40" height="32" rx="3" fill={C.paper} />
      <Mark x={60} y={53} w={28} c={C.ink} />
      <L x={51} y={62} w={18} c={C.green} o={0.6} h={2.5} />
      <g className="sa-pop">
        <circle cx="80" cy="40" r="9" fill={C.gold} />
        <path d="M76 40 L79 43 L84.5 37" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  businessCard: () => (
    <>
      <rect x="18" y="20" width="60" height="36" rx="3" fill={C.paper} transform="rotate(-8 48 38)" />
      <g transform="rotate(-8 48 38)">
        <L x={24} y={42} w={26} c={C.ink} o={0.85} h={3} />
        <L x={24} y={47} w={18} c={C.green} o={0.6} h={2} />
      </g>
      <rect x="42" y="34" width="60" height="36" rx="3" fill={C.green} stroke={C.line} />
      <Mark x={56} y={52} w={22} />
      <L x={71} y={46} w={24} c={C.paper} o={0.95} h={3.5} />
      <L x={71} y={53} w={16} c={C.mint} o={0.8} h={2.5} />
      <Spark x={98} y={26} s={1.3} />
    </>
  ),
  carWrap: () => (
    <>
      <path d="M12 64 V36 C12 32 15 30 18 30 H74 L88 42 H102 C106 42 108 45 108 49 V64 Z" fill={C.paper} />
      <path d="M76 33 L86 43 H76 Z" fill={C.ink} opacity="0.7" />
      <path d="M12 52 C40 52 52 40 74 40 V52 C60 52 50 64 30 64 H12 Z" fill={C.gold} />
      <path d="M12 58 C40 58 54 46 74 46" fill="none" stroke={C.green} strokeWidth="3" />
      <Mark x={36} y={38} w={18} c={C.green} />
      <rect x="10" y="62" width="100" height="5" rx="2" fill={C.line} />
      {[30, 90].map((x) => (
        <g key={x}>
          <circle cx={x} cy="68" r="9" fill={C.ink} stroke={C.line} strokeWidth="2" />
          <g className="ia-spin">
            <circle cx={x} cy="68" r="4" fill={C.line} />
            <rect x={x - 0.75} y="60" width="1.5" height="16" fill={C.mint} opacity="0.6" />
          </g>
        </g>
      ))}
    </>
  ),
  logo: () => (
    <>
      <circle cx="60" cy="45" r="30" fill="none" stroke={C.line} strokeDasharray="2 3" />
      <circle cx="48" cy="45" r="18" fill="none" stroke={C.line} strokeDasharray="2 3" />
      <circle cx="72" cy="45" r="18" fill="none" stroke={C.line} strokeDasharray="2 3" />
      <line x1="20" y1="45" x2="100" y2="45" stroke={C.line} strokeDasharray="2 3" />
      <path className="pf-a-draw" pathLength={1} d="M60 18 A27 27 0 1 1 59.9 18" fill="none" stroke={C.gold} strokeWidth="2.5" />
      <Mark x={60} y={45} w={40} c={C.paper} />
      <rect x="35" y="36" width="50" height="18" fill="none" stroke="#2EA0F0" strokeWidth="0.8" />
      {[[35, 36], [85, 36], [35, 54], [85, 54]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x - 2} y={y - 2} width="4" height="4" fill={C.paper} stroke={C.ink} strokeWidth="0.8" />
      ))}
    </>
  ),
  booth: () => (
    <>
      <rect x="14" y="14" width="92" height="50" rx="3" fill={C.green} stroke={C.line} />
      <Spark x={22} y={22} s={1.1} />
      <Spark x={98} y={22} s={0.8} c={C.mint} delay={0.5} />
      <Mark x={60} y={30} w={30} />
      <L x={40} y={44} w={40} c={C.paper} o={0.9} h={4} />
      <rect x="36" y="56" width="48" height="26" rx="2" fill={C.paper} />
      <rect x="36" y="56" width="48" height="5" fill={C.gold} />
      <rect x="92" y="40" width="12" height="42" rx="1.5" fill={C.gold} />
      <L x={95} y={46} w={6} c={C.ink} o={0.7} h={2} />
      <rect x="10" y="82" width="100" height="3" rx="1.5" fill={C.line} />
    </>
  ),

  /* Web design */
  wordpress: () => (
    <Browser>
      <rect x="20" y="24" width="56" height="22" rx="2" fill={C.green} />
      <circle cx="64" cy="31" r="3.5" fill={C.gold} />
      <path d="M20 46 L36 34 L48 46 Z" fill={C.mint} opacity="0.8" />
      <L cls="pf-a-type" x={20} y={51} w={40} c={C.paper} o={0.95} h={3.5} />
      <L cls="pf-a-type" delay={0.2} x={20} y={58} w={52} c={C.paper} o={0.45} h={2} />
      <L cls="pf-a-type" delay={0.35} x={20} y={63} w={46} c={C.paper} o={0.45} h={2} />
      <L cls="pf-a-type" delay={0.5} x={20} y={68} w={30} c={C.paper} o={0.45} h={2} />
      <rect x="82" y="24" width="18" height="48" rx="2" fill={C.panel} />
      <L x={85} y={28} w={12} c={C.gold} o={0.9} h={2.5} />
      {[34, 39, 44, 49].map((y) => <L key={y} x={85} y={y} w={10} c={C.mint} o={0.5} h={2} />)}
    </Browser>
  ),
  icon: () => (
    <>
      <rect x="22" y="10" width="76" height="70" rx="6" fill={C.ink} stroke={C.line} />
      {[0, 1, 2, 3].map((i) => {
        const x = 30 + (i % 2) * 32;
        const y = 17 + Math.floor(i / 2) * 32;
        return <rect key={i} x={x} y={y} width="26" height="26" rx="7" fill={i === 1 ? C.gold : C.green} className={i === 1 ? "sa-pop" : undefined} />;
      })}
      <path d="M37 30 L43 24 L49 30 V37 H37 Z" fill={C.paper} />
      <path d="M69 35 L75 26 L81 35" fill="none" stroke={C.ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="43" cy="62" r="6" fill="none" stroke={C.mint} strokeWidth="2.5" />
      <path d="M69 62 H81 M75 56 V68" stroke={C.paper} strokeWidth="2.5" strokeLinecap="round" />
    </>
  ),
  builder: () => (
    <Browser>
      <rect x="18" y="22" width="16" height="52" rx="2" fill={C.panel} />
      {[26, 34, 42, 50].map((y, i) => <rect key={y} x="21" y={y} width="10" height="6" rx="1.5" fill={i === 0 ? C.gold : C.line} />)}
      <rect x="38" y="22" width="64" height="20" rx="2" fill={C.green} />
      <L x={44} y={28} w={30} c={C.paper} o={0.9} h={3.5} />
      <L x={44} y={34} w={20} c={C.mint} o={0.7} h={2} />
      <rect x="38" y="46" width="30" height="26" rx="2" fill="none" stroke={C.mint} strokeDasharray="3 2" opacity="0.6" />
      <rect x="72" y="46" width="30" height="26" rx="2" fill={C.panel} />
      <g className="sa-scan">
        <rect x="42" y="50" width="22" height="12" rx="2" fill={C.gold} />
        <path d="M58 58 L58 70 L61 67 L64 73 L66.5 72 L63.5 66 L68 66 Z" fill={C.paper} stroke={C.ink} strokeWidth="0.8" />
      </g>
    </Browser>
  ),
  web: () => (
    <Browser>
      <rect x="18" y="20" width="84" height="4" rx="1" fill={C.panel} />
      <Mark x={24} y={22} w={8} />
      <L cls="pf-a-type" x={22} y={31} w={46} c={C.paper} o={0.95} h={5} />
      <L cls="pf-a-type" delay={0.2} x={22} y={40} w={34} c={C.mint} o={0.7} h={2.5} />
      <rect x="22" y="46" width="18" height="6" rx="3" fill={C.gold} />
      <Pic x={74} y={29} w={26} h={24} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={22 + i * 27} y="58" width="23" height="14" rx="2" fill={C.panel} />
      ))}
    </Browser>
  ),
  app: () => (
    <>
      <g transform="rotate(-8 44 46)">
        <Phone x={28} y={16}>
          <rect x="31" y="22" width="24" height="16" rx="2" fill={C.green} />
          <L x={32} y={42} w={18} c={C.paper} o={0.8} h={2.5} />
          <L x={32} y={47} w={12} c={C.mint} o={0.6} h={2} />
          <rect x="31" y="54" width="24" height="10" rx="2" fill={C.panel} />
        </Phone>
      </g>
      <Phone x={60} y={18}>
        <circle cx="75" cy="34" r="8" fill={C.green} />
        <circle cx="75" cy="31" r="3" fill={C.mint} />
        <path d="M69 39 a6 5 0 0 1 12 0 Z" fill={C.mint} />
        <L x={66} y={47} w={18} c={C.paper} o={0.85} h={2.5} />
        <L x={68} y={52} w={14} c={C.mint} o={0.5} h={2} />
        <rect className="sa-pop" x="64" y="60" width="22" height="8" rx="4" fill={C.gold} />
      </Phone>
    </>
  ),
  store: () => (
    <Browser>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={20 + i * 28} y="24" width="24" height="24" rx="2" fill={C.panel} />
          <rect x={26 + i * 28} y="29" width="12" height="14" rx="2" fill={[C.mint, C.gold, C.paper][i]} opacity="0.9" />
          <L x={20 + i * 28} y={52} w={18} c={C.paper} o={0.7} h={2.5} />
          <L x={20 + i * 28} y={57} w={10} c={C.gold} o={0.9} h={2.5} />
        </g>
      ))}
      <rect x="20" y="64" width="80" height="8" rx="2" fill={C.green} />
      <path d="M86 14 H90 L93 24 H102 L104 17 H92" fill="none" stroke={C.mint} strokeWidth="1.4" strokeLinejoin="round" />
      <g className="sa-pop">
        <circle cx="104" cy="13" r="5" fill={C.gold} />
        <text x="104" y="15.5" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="7" fill={C.ink}>2</text>
      </g>
    </Browser>
  ),
  newsletter: () => (
    <>
      <rect x="20" y="30" width="34" height="24" rx="2" fill={C.green} stroke={C.line} transform="rotate(-10 37 42)" />
      <path d="M22 33 L37 44 L52 33" fill="none" stroke={C.mint} strokeWidth="1.2" transform="rotate(-10 37 42)" />
      <rect x="46" y="6" width="50" height="78" rx="3" fill={C.paper} />
      <rect x="46" y="6" width="50" height="9" rx="3" fill={C.green} />
      <Mark x={56} y={10.5} w={10} />
      <Pic x={51} y={19} w={40} h={20} />
      <L cls="pf-a-type" x={51} y={44} w={32} c={C.ink} o={0.85} h={3} />
      <L cls="pf-a-type" delay={0.2} x={51} y={50} w={38} c={C.green} o={0.45} h={2} />
      <L cls="pf-a-type" delay={0.35} x={51} y={55} w={34} c={C.green} o={0.45} h={2} />
      <rect x="51" y="62" width="18" height="6" rx="3" fill={C.gold} />
      <rect x="51" y="73" width="18" height="7" rx="1.5" fill={C.green} opacity="0.5" />
      <rect x="73" y="73" width="18" height="7" rx="1.5" fill={C.green} opacity="0.5" />
    </>
  ),
  portfolioSite: () => (
    <Browser>
      <L x={20} y={21} w={24} c={C.paper} o={0.9} h={3} />
      <Pic x={20} y={28} w={36} h={44} />
      <rect x="60" y="28" width="40" height="20" rx="2" fill={C.gold} />
      <circle cx="80" cy="38" r="6" fill={C.ink} />
      <rect x="60" y="52" width="18" height="20" rx="2" fill={C.mint} opacity="0.85" />
      <rect x="82" y="52" width="18" height="20" rx="2" fill={C.panel} />
      <path className="ia-shine" d="M20 72 L40 28 H48 L28 72 Z" fill={C.paper} opacity="0.4" />
    </Browser>
  ),
  bannerAd: () => (
    <>
      <rect x="10" y="10" width="100" height="16" rx="2" fill={C.green} stroke={C.line} />
      <Mark x={18.5} y={18} w={13} />
      <L x={26} y={16} w={40} c={C.paper} o={0.9} h={3.5} />
      <rect x="88" y="14" width="18" height="8" rx="4" fill={C.gold} />
      <rect x="10" y="32" width="22" height="52" rx="2" fill={C.panel} stroke={C.line} />
      <L x={14} y={38} w={14} c={C.paper} o={0.85} h={3} />
      <rect x="14" y="46" width="14" height="22" rx="1.5" fill={C.mint} opacity="0.8" />
      <rect x="14" y="74" width="14" height="5" rx="2.5" fill={C.gold} />
      <rect x="40" y="32" width="52" height="52" rx="2" fill={C.paper} />
      <Pic x={44} y={36} w={44} h={26} />
      <L x={44} y={66} w={30} c={C.ink} o={0.85} h={3.5} />
      <rect className="sa-pop" x="44" y="74" width="22" height="7" rx="3.5" fill={C.gold} />
    </>
  ),
  email: () => (
    <>
      <rect className="ia-bounce" x="34" y="14" width="52" height="44" rx="2" fill={C.paper} />
      <rect x="22" y="36" width="76" height="46" rx="3" fill={C.green} stroke={C.line} />
      <path d="M22 38 L60 62 L98 38" fill="none" stroke={C.ink} strokeWidth="2" />
      <path d="M22 82 L50 58 M98 82 L70 58" stroke={C.line} strokeWidth="1.5" />
      <circle cx="92" cy="34" r="8" fill={C.gold} />
      <text x="92" y="38" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="11" fill={C.ink}>@</text>
    </>
  ),
  productPage: () => (
    <Browser>
      <rect x="20" y="22" width="38" height="50" rx="2" fill={C.panel} />
      <path d="M30 34 C30 28 48 28 48 34 L46 62 H32 Z" fill={C.mint} opacity="0.9" />
      <rect x="33" y="38" width="12" height="8" rx="1" fill={C.gold} />
      <L x={64} y={24} w={32} c={C.paper} o={0.95} h={4} />
      {[0, 1, 2, 3, 4].map((i) => <Spark key={i} x={66 + i * 6} y={34} s={0.6} c={i < 4 ? C.gold : C.line} cls="" />)}
      <L x={64} y={41} w={18} c={C.gold} o={1} h={4} />
      <L x={64} y={50} w={34} c={C.paper} o={0.4} h={2} />
      <L x={64} y={55} w={28} c={C.paper} o={0.4} h={2} />
      <rect className="sa-pop" x="64" y="62" width="34" height="9" rx="4.5" fill={C.gold} />
    </Browser>
  ),
  landing: () => (
    <>
      <rect x="34" y="4" width="52" height="82" rx="4" fill={C.ink} stroke={C.line} />
      <rect x="38" y="9" width="44" height="26" rx="2" fill={C.green} />
      <L x={42} y={14} w={30} c={C.paper} o={0.95} h={4} />
      <L x={42} y={21} w={22} c={C.mint} o={0.7} h={2} />
      <rect x="42" y="26" width="16" height="5" rx="2.5" fill={C.gold} />
      {[0, 1, 2].map((i) => <rect key={i} x={38 + i * 15} y="39" width="13" height="12" rx="2" fill={C.panel} />)}
      <rect x="38" y="55" width="44" height="24" rx="2" fill={C.paper} />
      <L x={42} y={59} w={36} c={C.green} o={0.35} h={4} />
      <L x={42} y={65} w={36} c={C.green} o={0.35} h={4} />
      <rect x="42" y="71" width="36" height="5" rx="2.5" fill={C.gold} />
      <g className="ia-bounce">
        <circle cx="98" cy="58" r="7" fill={C.gold} />
        <path d="M95 56 L98 60 L101 56" fill="none" stroke={C.ink} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),

  /* Print */
  flyer: () => (
    <>
      <rect x="22" y="12" width="44" height="64" rx="2" fill={C.green} stroke={C.line} transform="rotate(-10 44 44)" />
      <rect x="50" y="8" width="48" height="70" rx="2" fill={C.paper} />
      <rect x="50" y="8" width="48" height="34" fill={C.gold} />
      <circle cx="74" cy="25" r="11" fill={C.ink} />
      <circle cx="74" cy="25" r="5" fill={C.mint} />
      <Mark x={72} y={49.5} w={30} c={C.ink} />
      <L cls="pf-a-type" delay={0.2} x={55} y={56} w={28} c={C.green} o={0.6} h={2.5} />
      <L x={55} y={62} w={32} c={C.green} o={0.45} h={2} />
      <rect x="55" y="68" width="16" height="5" rx="2.5" fill={C.green} />
    </>
  ),
  brochure: () => (
    <>
      <path d="M18 16 L46 10 V78 L18 84 Z" fill={C.green} />
      <path d="M46 10 L74 16 V84 L46 78 Z" fill={C.paper} />
      <path d="M74 16 L102 10 V78 L74 84 Z" fill={C.green} />
      <Pic x={50} y={22} w={20} h={18} />
      <L x={50} y={46} w={20} c={C.ink} o={0.8} h={3} />
      <L x={50} y={52} w={16} c={C.green} o={0.5} h={2} />
      <L x={50} y={57} w={18} c={C.green} o={0.5} h={2} />
      <Mark x={88} y={34} w={20} />
      <L x={80} y={46} w={16} c={C.paper} o={0.85} h={3} />
      <L x={22} y={30} w={18} c={C.mint} o={0.6} h={2} />
      <L x={22} y={36} w={14} c={C.mint} o={0.6} h={2} />
      <path className="ia-shine" d="M74 16 L102 10 V78 L74 84 Z" fill={C.paper} opacity="0.25" />
    </>
  ),
  poster: () => (
    <>
      <g className="ia-swing">
        <rect x="34" y="8" width="52" height="76" rx="1.5" fill={C.ink} stroke={C.line} />
        <circle cx="60" cy="36" r="16" fill={C.gold} />
        <rect x="34" y="40" width="52" height="14" fill={C.green} />
        <Mark x={60} y={63} w={40} c={C.paper} />
        <L x={40} y={70} w={26} c={C.mint} o={0.7} h={3} />
        <L x={40} y={76} w={18} c={C.mint} o={0.5} h={2} />
      </g>
      <circle cx="60" cy="9" r="3" fill={C.gold} stroke={C.ink} />
    </>
  ),
  advert: () => (
    <>
      <rect x="12" y="12" width="96" height="68" rx="2" fill={C.paper} />
      <line x1="60" y1="12" x2="60" y2="80" stroke={C.green} strokeOpacity="0.25" />
      {[20, 26, 32, 38, 44, 50, 56, 62, 68].map((y) => <L key={y} x={18} y={y} w={36} c={C.green} o={0.3} h={2} />)}
      <rect x="64" y="16" width="40" height="60" rx="2" fill={C.green} />
      <g className="sa-pop">
        <circle cx="84" cy="38" r="13" fill={C.gold} />
        <text x="84" y="42" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="10" fill={C.ink}>50%</text>
      </g>
      <L x={70} y={58} w={28} c={C.paper} o={0.9} h={3.5} />
      <L x={74} y={65} w={20} c={C.mint} o={0.6} h={2} />
    </>
  ),
  catalogue: () => (
    <>
      <rect x="14" y="14" width="92" height="64" rx="3" fill={C.green} />
      <rect x="18" y="16" width="41" height="60" fill={C.paper} />
      <rect x="61" y="16" width="41" height="60" fill={C.paper} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x={22 + (i % 2) * 18} y={20 + Math.floor(i / 2) * 27} width="15" height="15" rx="1.5" fill={[C.mint, C.gold, C.green, C.mint][i]} opacity="0.85" />
          <L x={22 + (i % 2) * 18} y={38 + Math.floor(i / 2) * 27} w={12} c={C.ink} o={0.6} h={2} />
        </g>
      ))}
      <path className="ia-flip" d="M61 16 H100 V76 H61 Z" fill={C.paper} stroke={C.green} strokeOpacity="0.2" />
      <L x={66} y={24} w={26} c={C.ink} o={0.8} h={3} />
      <rect x="66" y="32" width="30" height="22" rx="1.5" fill={C.gold} opacity="0.85" />
      <L x={66} y={60} w={24} c={C.green} o={0.5} h={2} />
    </>
  ),
  envelope: () => (
    <>
      <rect x="12" y="22" width="96" height="50" rx="3" fill={C.paper} />
      <path d="M12 24 L60 52 L108 24" fill="none" stroke={C.green} strokeOpacity="0.35" strokeWidth="1.5" />
      <Mark x={25} y={32} w={15} c={C.green} />
      <rect x="40" y="52" width="44" height="14" rx="2" fill={C.green} opacity="0.15" stroke={C.green} strokeOpacity="0.4" />
      <L x={44} y={56} w={28} c={C.green} o={0.6} h={2} />
      <L x={44} y={61} w={20} c={C.green} o={0.6} h={2} />
      <g className="sa-pop">
        <rect x="90" y="28" width="12" height="15" rx="1" fill={C.gold} stroke={C.ink} strokeDasharray="1.5 1" />
        <circle cx="96" cy="35.5" r="3" fill={C.ink} />
      </g>
    </>
  ),
  magazine: () => (
    <>
      <rect x="38" y="10" width="48" height="72" rx="2" fill={C.green} stroke={C.line} transform="rotate(6 62 46)" />
      <rect x="32" y="8" width="50" height="74" rx="2" fill={C.gold} />
      <Mark x={57} y={16} w={38} c={C.ink} />
      <circle cx="57" cy="52" r="15" fill={C.ink} />
      <circle cx="57" cy="46" r="6" fill={C.mint} />
      <path d="M47 62 a10 9 0 0 1 20 0 Z" fill={C.mint} />
      <L x={36} y={26} w={16} c={C.ink} o={0.7} h={2.5} />
      <L x={36} y={31} w={12} c={C.ink} o={0.5} h={2} />
      <L x={60} y={72} w={18} c={C.ink} o={0.8} h={3} />
      <path className="ia-shine" d="M32 82 L60 8 H70 L42 82 Z" fill={C.paper} opacity="0.35" />
    </>
  ),
  menu: () => (
    <>
      <rect x="34" y="6" width="52" height="78" rx="2" fill={C.paper} />
      <rect x="34" y="6" width="52" height="16" rx="2" fill={C.green} />
      <L x={46} y={12} w={28} c={C.gold} o={1} h={4} />
      {[28, 38, 48, 58, 68].map((y, i) => (
        <g key={y}>
          <L cls="pf-a-type" delay={i * 0.12} x={40} y={y} w={[24, 20, 26, 18, 22][i]} c={C.ink} o={0.75} h={2.5} />
          <path d={`M${40 + [24, 20, 26, 18, 22][i] + 2} ${y + 2} H74`} stroke={C.green} strokeOpacity="0.35" strokeDasharray="1 2" />
          <L x={75} y={y} w={6} c={C.gold} o={1} h={2.5} />
          <L x={40} y={y + 4} w={16} c={C.green} o={0.35} h={1.5} />
        </g>
      ))}
      <path d="M96 30 V60 M93 30 V40 C93 43 99 43 99 40 V30" fill="none" stroke={C.mint} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 30 C28 30 28 44 24 46 V60" fill="none" stroke={C.mint} strokeWidth="1.6" strokeLinecap="round" />
    </>
  ),
  newspaper: () => (
    <>
      <rect x="14" y="8" width="92" height="76" rx="1.5" fill={C.paper} />
      <L x={30} y={12} w={60} c={C.ink} o={0.9} h={6} />
      <line x1="18" y1="22" x2="102" y2="22" stroke={C.ink} strokeOpacity="0.5" />
      {[0, 1].map((col) => [26, 31, 36, 41, 46, 51, 56, 61, 66, 71, 76].map((y) => <L key={`${col}${y}`} x={18 + col * 22} y={y} w={18} c={C.green} o={0.25} h={2} />))}
      <rect className="ia-glow" x="60" y="24" width="44" height="58" rx="1" fill={C.gold} />
      <rect x="62" y="26" width="40" height="54" rx="1" fill={C.green} stroke={C.gold} strokeWidth="1.5" />
      <Mark x={82} y={42} w={28} />
      <L x={68} y={56} w={28} c={C.paper} o={0.9} h={3.5} />
      <L x={72} y={63} w={20} c={C.mint} o={0.6} h={2} />
      <rect x="72" y="69" width="20" height="6" rx="3" fill={C.gold} />
    </>
  ),
  print: () => (
    <>
      <rect x="30" y="8" width="60" height="22" rx="2" fill={C.paper} />
      <rect x="20" y="26" width="80" height="34" rx="5" fill={C.green} stroke={C.line} />
      <rect x="30" y="48" width="60" height="5" rx="2" fill={C.ink} />
      <rect x="32" y="52" width="56" height="30" rx="1.5" fill={C.paper} />
      <Pic x={36} y={56} w={22} h={18} />
      <L x={62} y={58} w={22} c={C.ink} o={0.7} h={2.5} />
      <L x={62} y={64} w={16} c={C.green} o={0.5} h={2} />
      {["#2EC5F0", "#E84393", C.gold, C.ink].map((c, i) => (
        <circle key={i} className="ia-pulse" style={d(i * 0.2)} cx={74 + i * 6} cy="36" r="2.4" fill={c} stroke={i === 3 ? C.mint : "none"} strokeWidth="0.8" />
      ))}
    </>
  ),
  sticker: () => (
    <>
      <circle cx="60" cy="45" r="32" fill={C.paper} />
      <circle cx="60" cy="45" r="27" fill={C.gold} />
      <path d="M60 28 L64.5 39.5 L77 40 L67 47.5 L71 60 L60 52.5 L49 60 L53 47.5 L43 40 L55.5 39.5 Z" fill={C.ink} className="sa-pop" />
      <path d="M82 66 C90 60 92 52 92 45 L78 67 Z" fill={C.mint} />
      <path d="M78 67 L92 45 C86 46 80 52 78 67 Z" fill="#D6CCC0" />
    </>
  ),
  resume: () => (
    <>
      <rect x="32" y="6" width="56" height="78" rx="2" fill={C.paper} />
      <rect x="32" y="6" width="18" height="78" rx="2" fill={C.green} />
      <circle cx="41" cy="18" r="6" fill={C.mint} />
      {[30, 36, 42, 54, 60].map((y) => <L key={y} x={36} y={y} w={10} c={C.mint} o={0.6} h={2} />)}
      <L x={54} y={12} w={28} c={C.ink} o={0.9} h={4} />
      <L x={54} y={19} w={18} c={C.gold} o={1} h={2.5} />
      {[[28, 26], [44, 18], [60, 22]].map(([y, w], i) => (
        <g key={y}>
          <L x={54} y={y} w={14} c={C.ink} o={0.6} h={2} />
          <L cls="pf-a-type" delay={i * 0.2} x={54} y={y + 5} w={w} c={C.green} o={0.45} h={2} />
          <L cls="pf-a-type" delay={i * 0.2 + 0.1} x={54} y={y + 9} w={w - 6} c={C.green} o={0.45} h={2} />
        </g>
      ))}
    </>
  ),
  docTemplate: () => (
    <>
      <rect x="16" y="8" width="88" height="76" rx="4" fill={C.ink} stroke={C.line} />
      <rect x="16" y="8" width="88" height="12" rx="4" fill={C.green} />
      {[22, 30, 38, 46].map((x, i) => <rect key={x} x={x} y="12" width="5" height="4" rx="1" fill={i === 0 ? C.gold : C.mint} opacity={i === 0 ? 1 : 0.6} />)}
      <rect x="32" y="24" width="56" height="60" fill={C.paper} />
      <L x={38} y={30} w={30} c={C.ink} o={0.9} h={4} />
      <L x={38} y={38} w={20} c={C.gold} o={1} h={2.5} />
      {[44, 49, 54, 62, 67].map((y, i) => <L key={y} x={38} y={y} w={[44, 40, 32, 44, 26][i]} c={C.green} o={0.4} h={2} />)}
      <rect className="pf-a-blink" x="65" y="66" width="1.2" height="5" fill={C.ink} />
    </>
  ),
  postcard: () => (
    <>
      <g transform="rotate(-7 42 40)">
        <rect x="12" y="16" width="56" height="38" rx="2" fill={C.paper} />
        <Pic x={15} y={19} w={50} h={32} />
      </g>
      <rect x="44" y="34" width="64" height="44" rx="2" fill={C.paper} />
      <line x1="76" y1="40" x2="76" y2="72" stroke={C.green} strokeOpacity="0.3" />
      <L x={49} y={42} w={22} c={C.green} o={0.6} h={2} />
      <L x={49} y={47} w={18} c={C.green} o={0.6} h={2} />
      <L x={49} y={52} w={20} c={C.green} o={0.6} h={2} />
      {[58, 64, 70].map((y) => <line key={y} x1="80" y1={y} x2="103" y2={y} stroke={C.green} strokeOpacity="0.4" />)}
      <g className="ia-pulse">
        <rect x="92" y="38" width="12" height="14" rx="1" fill={C.gold} stroke={C.ink} strokeDasharray="1.5 1" />
      </g>
    </>
  ),

  /* Graphic design */
  graphic: () => (
    <>
      <rect x="16" y="10" width="88" height="70" rx="3" fill={C.paper} />
      <circle cx="44" cy="36" r="14" fill={C.green} />
      <path d="M58 64 L72 38 L86 64 Z" fill={C.mint} />
      <g className="sa-pop">
        <rect x="56" y="22" width="20" height="20" rx="2" fill={C.gold} />
        <rect x="54" y="20" width="24" height="24" fill="none" stroke="#2EA0F0" strokeWidth="1" />
        {[[54, 20], [78, 20], [54, 44], [78, 44]].map(([x, y]) => <rect key={`${x}${y}`} x={x - 1.8} y={y - 1.8} width="3.6" height="3.6" fill={C.paper} stroke="#2EA0F0" strokeWidth="0.8" />)}
      </g>
      <L x={24} y={66} w={26} c={C.ink} o={0.8} h={4} />
    </>
  ),
  slides: () => (
    <>
      {[16, 32, 48].map((y, i) => <rect key={y} x="10" y={y} width="20" height="12" rx="1.5" fill={i === 1 ? C.gold : C.panel} stroke={C.line} />)}
      <rect x="36" y="12" width="74" height="52" rx="3" fill={C.paper} />
      <L x={42} y={18} w={34} c={C.ink} o={0.9} h={4} />
      <line x1="44" y1="56" x2="104" y2="56" stroke={C.green} strokeOpacity="0.4" />
      {[14, 22, 18, 30].map((h, i) => (
        <rect key={i} className="pf-a-grow" style={d(i * 0.1)} x={48 + i * 14} y={56 - h} width="9" height={h} rx="1.5" fill={i === 3 ? C.gold : C.green} />
      ))}
      <rect x="70" y="64" width="4" height="12" fill={C.line} />
      <rect x="58" y="76" width="28" height="3" rx="1.5" fill={C.line} />
    </>
  ),
  vector: () => (
    <>
      <path className="pf-a-draw" pathLength={1} d="M18 66 C30 18 56 18 60 45 C64 72 90 72 102 24" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <line x1="60" y1="45" x2="54" y2="24" stroke={C.mint} strokeWidth="1" />
      <line x1="60" y1="45" x2="66" y2="66" stroke={C.mint} strokeWidth="1" />
      <circle cx="54" cy="24" r="2.5" fill={C.mint} />
      <circle cx="66" cy="66" r="2.5" fill={C.mint} />
      {[[18, 66], [60, 45], [102, 24]].map(([x, y]) => <rect key={x} x={x - 3} y={y - 3} width="6" height="6" fill={C.ink} stroke={C.paper} strokeWidth="1.2" />)}
      <path d="M88 52 L98 62 L94 78 L82 70 Z" fill={C.paper} />
      <path d="M88 52 L90 70" stroke={C.ink} strokeWidth="1" />
      <circle cx="89.5" cy="66" r="1.8" fill={C.ink} />
    </>
  ),
  threeD: () => (
    <>
      <ellipse className="ia-shadow" cx="60" cy="80" rx="22" ry="4" fill={C.panel} />
      <g className="ia-bounce">
        <path d="M60 14 L84 27 L60 40 L36 27 Z" fill={C.mint} />
        <path d="M36 27 L60 40 V68 L36 55 Z" fill={C.green} />
        <path d="M84 27 L60 40 V68 L84 55 Z" fill={C.gold} />
        <path d="M60 40 V68" stroke={C.ink} strokeOpacity="0.3" />
      </g>
    </>
  ),
  photo: () => (
    <>
      <rect x="10" y="12" width="66" height="66" rx="3" fill={C.ink} stroke={C.line} />
      <Pic x={14} y={16} w={58} h={58} bg={C.panel} />
      <rect x="80" y="12" width="30" height="66" rx="3" fill={C.ink} stroke={C.line} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect className={i === 1 ? "ia-glow" : undefined} x="82" y={16 + i * 15} width="26" height="12" rx="1.5" fill={i === 1 ? C.gold : C.panel} opacity={i === 1 ? undefined : 1} />
          <rect x="84" y={18 + i * 15} width="8" height="8" rx="1" fill={[C.mint, C.gold, C.green, C.paper][i]} />
          <L x={94} y={21 + i * 15} w={11} c={C.paper} o={0.6} h={2} />
        </g>
      ))}
    </>
  ),
  podcast: () => (
    <>
      <rect x="20" y="10" width="70" height="70" rx="4" fill={C.green} />
      <circle cx="55" cy="38" r="20" fill={C.ink} />
      <rect x="49" y="24" width="12" height="22" rx="6" fill={C.gold} />
      <path d="M45 38 a10 10 0 0 0 20 0 M55 48 V54" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" />
      <L x={28} y={64} w={40} c={C.paper} o={0.95} h={4} />
      <L x={28} y={71} w={24} c={C.mint} o={0.7} h={2.5} />
      {[10, 18, 8, 22, 12].map((h, i) => (
        <rect key={i} className="pf-a-grow" style={d(i * 0.12)} x={96 + i * 4} y={45 - h / 2} width="2.5" height={h} rx="1.25" fill={i % 2 ? C.gold : C.mint} />
      ))}
    </>
  ),
  infographic: () => (
    <>
      <rect x="10" y="8" width="100" height="74" rx="3" fill={C.paper} />
      <L x={16} y={13} w={44} c={C.ink} o={0.9} h={4} />
      <circle cx="34" cy="46" r="14" fill="none" stroke={C.green} strokeOpacity="0.25" strokeWidth="7" />
      <circle className="pf-a-ring" cx="34" cy="46" r="14" fill="none" stroke={C.gold} strokeWidth="7" pathLength={100} strokeDasharray="100" strokeDashoffset="35" transform="rotate(-90 34 46)" />
      <text x="34" y="49.5" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="9" fill={C.ink}>65%</text>
      {[[28, C.green], [20, C.gold], [36, C.mint]].map(([w, c], i) => (
        <g key={i}>
          <circle cx="60" cy={32 + i * 13} r="3.5" fill={c as string} />
          <rect x="68" y={30 + i * 13} width={w as number} height="5" rx="2.5" fill={c as string} />
        </g>
      ))}
      <L x={16} y={68} w={88} c={C.green} o={0.2} h={2} />
      <L x={16} y={73} w={60} c={C.green} o={0.2} h={2} />
    </>
  ),
  mascot: () => (
    <>
      <ellipse className="ia-shadow" cx="60" cy="82" rx="18" ry="3" fill={C.panel} />
      <g className="ia-bounce">
        <path d="M40 34 C40 16 80 16 80 34 V62 C80 74 70 78 60 78 C50 78 40 74 40 62 Z" fill={C.gold} />
        <path d="M42 24 L40 12 L50 20 M78 24 L80 12 L70 20" fill={C.gold} stroke={C.gold} strokeLinejoin="round" />
        <circle cx="51" cy="40" r="7" fill={C.paper} />
        <circle cx="69" cy="40" r="7" fill={C.paper} />
        <circle cx="52" cy="41" r="3.2" fill={C.ink} />
        <circle cx="68" cy="41" r="3.2" fill={C.ink} />
        <path d="M56 50 L60 55 L64 50 Z" fill={C.ink} />
        <path d="M48 60 C54 68 66 68 72 60 V70 C66 74 54 74 48 70 Z" fill={C.paper} opacity="0.9" />
        <path d="M40 48 C32 50 30 58 34 62 M80 48 C88 50 90 58 86 62" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  ),

  /* Product and merchandise */
  tshirt: () => (
    <>
      <path d="M44 12 C48 18 72 18 76 12 L100 22 L94 40 L84 36 V82 H36 V36 L26 40 L20 22 Z" fill={C.green} stroke={C.line} strokeLinejoin="round" />
      <path d="M48 12.5 C52 20 68 20 72 12.5" fill="none" stroke={C.ink} strokeWidth="2" />
      <g className="sa-pop">
        <Mark x={60} y={44} w={30} />
      </g>
      <L x={48} y={60} w={24} c={C.mint} o={0.8} h={3} />
    </>
  ),
  packaging: () => (
    <>
      <path d="M60 12 L92 24 L60 36 L28 24 Z" fill={C.mint} />
      <path d="M28 24 L60 36 V80 L28 68 Z" fill={C.green} />
      <path d="M92 24 L60 36 V80 L92 68 Z" fill={C.gold} />
      <path d="M44 18 L76 30 V40 L72 38.5" fill="none" stroke={C.ink} strokeOpacity="0.35" strokeWidth="5" />
      <path d="M34 42 L54 49.5 V60 L34 52.5 Z" fill={C.paper} opacity="0.9" />
      <g transform="translate(44 51) skewY(20.6) translate(-44 -51)">
        <Mark x={44} y={47.5} w={15} c={C.ink} />
      </g>
      <circle cx="76" cy="52" r="6" fill={C.ink} opacity="0.85" />
      <Spark x={100} y={14} s={1.2} />
      <Spark x={18} y={20} s={0.8} c={C.mint} delay={0.6} />
    </>
  ),
  tote: () => (
    <>
      <g className="ia-swing">
        <path d="M46 34 C46 10 74 10 74 34" fill="none" stroke={C.paper} strokeWidth="3" />
        <path d="M34 30 H86 L90 84 H30 Z" fill={C.paper} />
        <Mark x={60} y={52} w={30} c={C.ink} />
        <L x={48} y={68} w={24} c={C.green} o={0.8} h={3} />
      </g>
    </>
  ),
  mug: () => (
    <>
      <path className="ia-steam" d="M50 24 C46 18 54 14 50 8" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" />
      <path className="ia-steam" style={d(0.5)} d="M62 24 C58 18 66 14 62 8" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" />
      <path d="M78 38 C92 38 92 62 78 62" fill="none" stroke={C.green} strokeWidth="6" />
      <path d="M34 30 H80 V70 C80 78 74 82 68 82 H46 C40 82 34 78 34 70 Z" fill={C.green} stroke={C.line} />
      <Mark x={57} y={50} w={28} />
      <L x={47} y={64} w={20} c={C.mint} o={0.8} h={3} />
      <ellipse cx="57" cy="30" rx="23" ry="3" fill={C.ink} />
    </>
  ),
  apparel: () => (
    <>
      <path d="M22 30 C22 18 34 12 44 12 C54 12 66 18 66 30 L72 36 L66 46 V84 H22 V46 L16 36 Z" fill={C.panel} stroke={C.line} strokeLinejoin="round" />
      <path d="M34 14 C34 26 54 26 54 14" fill={C.ink} />
      <rect x="30" y="58" width="28" height="12" rx="2" fill={C.green} />
      <Mark x={44} y={42} w={20} />
      <path d="M72 50 C72 38 106 38 106 50 Z" fill={C.gold} />
      <path d="M100 50 C108 50 112 52 112 54 H72 V50 Z" fill={C.gold} />
      <path d="M89 40 V50" stroke={C.ink} strokeOpacity="0.4" />
      <circle cx="89" cy="40" r="1.6" fill={C.ink} />
      <Spark x={100} y={26} s={1.2} />
    </>
  ),
  merch: () => (
    <>
      <rect x="14" y="54" width="54" height="8" rx="4" fill={C.gold} transform="rotate(-20 41 58)" />
      <rect x="14" y="54" width="10" height="8" rx="3" fill={C.ink} transform="rotate(-20 41 58)" />
      <rect x="22" y="16" width="34" height="26" rx="3" fill={C.paper} />
      <Mark x={39} y={29} w={24} c={C.ink} />
      <rect x="66" y="56" width="40" height="22" rx="3" fill={C.green} stroke={C.line} />
      <L x={72} y={62} w={20} c={C.paper} o={0.8} h={3} />
      <L x={72} y={68} w={14} c={C.mint} o={0.6} h={2} />
      <g className="sa-pop">
        <circle cx="86" cy="30" r="15" fill={C.gold} />
        <circle cx="86" cy="30" r="11" fill="none" stroke={C.ink} strokeWidth="1.2" />
        <path d="M80 30 L84.5 34.5 L92.5 25.5" fill="none" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),

  /* Art and illustration */
  illustration: () => (
    <>
      <path d="M36 84 L48 20 M84 84 L72 20 M60 84 V64" stroke={C.line} strokeWidth="3" strokeLinecap="round" />
      <rect x="30" y="10" width="60" height="50" rx="2" fill={C.paper} />
      <circle cx="74" cy="24" r="6" fill={C.gold} />
      <path d="M30 60 C40 40 52 42 58 50 C64 40 80 36 90 50 V60 Z" fill={C.green} />
      <path d="M30 60 C44 52 60 56 90 58 V60 H30 Z" fill={C.mint} opacity="0.8" />
      <g className="sa-write">
        <path d="M96 22 L100 26 L84 44 L80 45 L81 41 Z" fill={C.gold} />
        <path d="M81 41 L80 45 L84 44 Z" fill={C.green} />
      </g>
    </>
  ),
  character: () => (
    <>
      <rect x="10" y="10" width="100" height="70" rx="3" fill={C.paper} />
      {[0, 1].map((i) => (
        <g key={i} className={i === 0 ? "ia-bounce" : undefined}>
          <circle cx={38 + i * 44} cy="28" r="10" fill={C.gold} />
          <rect x={30 + i * 44} y="40" width="16" height="22" rx="6" fill={C.green} />
          <rect x={31 + i * 44} y="62" width="5" height="12" rx="2" fill={C.ink} />
          <rect x={40 + i * 44} y="62" width="5" height="12" rx="2" fill={C.ink} />
          {i === 0 ? (
            <>
              <circle cx="34.5" cy="27" r="1.6" fill={C.ink} />
              <circle cx="41.5" cy="27" r="1.6" fill={C.ink} />
              <path d="M34 32 C36 34.5 40 34.5 42 32" fill="none" stroke={C.ink} strokeWidth="1.3" strokeLinecap="round" />
            </>
          ) : (
            <circle cx="88" cy="27" r="1.6" fill={C.ink} />
          )}
        </g>
      ))}
      <line x1="60" y1="16" x2="60" y2="74" stroke={C.green} strokeOpacity="0.25" strokeDasharray="2 2" />
    </>
  ),
  cards: () => (
    <>
      <rect x="30" y="18" width="38" height="56" rx="4" fill={C.green} stroke={C.line} transform="rotate(-14 49 46)" />
      <rect x="40" y="16" width="38" height="56" rx="4" fill={C.mint} transform="rotate(-4 59 44)" />
      <g className="sa-pop">
        <rect x="52" y="16" width="38" height="56" rx="4" fill={C.paper} transform="rotate(8 71 44)" />
        <g transform="rotate(8 71 44)">
          <rect x="56" y="20" width="30" height="48" rx="2.5" fill="none" stroke={C.gold} strokeWidth="1.5" />
          <path d="M71 34 C66 28 60 34 66 40 L71 45 L76 40 C82 34 76 28 71 34 Z" fill={C.gold} />
          <L x={63} y={52} w={16} c={C.green} o={0.7} h={2.5} />
        </g>
      </g>
    </>
  ),
  art: () => (
    <>
      <path d="M60 14 C86 14 104 30 100 48 C98 56 88 54 84 60 C80 66 88 76 74 78 C44 82 18 66 18 46 C18 28 36 14 60 14 Z" fill={C.paper} />
      <circle cx="74" cy="64" r="6" fill={C.ink} />
      {[[38, 32, C.gold], [56, 26, C.green], [76, 30, "#E84393"], [34, 52, "#2EC5F0"], [86, 44, C.mint]].map(([x, y, c], i) => (
        <circle key={i} className="ia-pulse" style={d(i * 0.15)} cx={x as number} cy={y as number} r="6" fill={c as string} />
      ))}
      <path d="M100 76 L64 46" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <path d="M64 46 L58 40 C56 38 60 36 61 39 Z" fill={C.ink} stroke={C.ink} strokeWidth="2" strokeLinejoin="round" />
    </>
  ),
  cdCover: () => (
    <>
      <g className="ia-spin">
        <circle cx="72" cy="45" r="30" fill={C.panel} stroke={C.line} />
        <circle cx="72" cy="45" r="22" fill="none" stroke={C.line} strokeWidth="0.8" />
        <circle cx="72" cy="45" r="10" fill={C.gold} />
        <rect x="70" y="35" width="4" height="4" rx="1" fill={C.ink} />
        <circle cx="72" cy="45" r="2.5" fill={C.ink} />
      </g>
      <rect x="14" y="15" width="60" height="60" rx="2" fill={C.green} stroke={C.line} />
      <circle cx="44" cy="40" r="14" fill={C.gold} />
      <path d="M14 75 L34 52 L48 64 L58 56 L74 75 Z" fill={C.mint} opacity="0.9" />
      <L x={20} y={20} w={28} c={C.paper} o={0.95} h={4} />
    </>
  ),
  tattoo: () => (
    <>
      <path d="M16 30 C40 22 80 22 108 26 V64 C80 70 40 70 16 62 Z" fill="#C9A27E" />
      <path d="M16 30 C40 22 80 22 108 26" fill="none" stroke="#B58C68" strokeWidth="2" />
      <path
        className="pf-a-draw"
        pathLength={1}
        d="M44 46 C44 36 56 34 58 42 C60 34 72 36 70 46 C68 54 58 58 57 58 C56 58 46 54 44 46 Z M57 58 C54 64 48 64 42 62 M57 58 C62 64 70 64 76 60"
        fill="none"
        stroke={C.ink}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M86 40 L90 44 L86 48 L82 44 Z M94 50 L96 52 L94 54 L92 52 Z" fill={C.ink} />
    </>
  ),
  invitation: () => (
    <>
      <rect x="18" y="38" width="64" height="44" rx="2" fill={C.green} stroke={C.line} />
      <path d="M18 40 L50 62 L82 40" fill="none" stroke={C.mint} strokeOpacity="0.6" strokeWidth="1.5" />
      <rect x="44" y="8" width="56" height="70" rx="2" fill={C.paper} />
      <rect x="48" y="12" width="48" height="62" rx="1.5" fill="none" stroke={C.gold} strokeWidth="1.2" />
      <L x={58} y={22} w={28} c={C.ink} o={0.85} h={3.5} />
      <L x={62} y={30} w={20} c={C.green} o={0.5} h={2} />
      <path className="ia-pulse" d="M72 50 C68 44 60 48 64 54 L72 62 L80 54 C84 48 76 44 72 50 Z" fill={C.gold} />
      <L x={60} y={66} w={24} c={C.green} o={0.5} h={2} />
    </>
  ),
  ebook: () => (
    <>
      <rect x="30" y="6" width="60" height="80" rx="7" fill={C.ink} stroke={C.line} strokeWidth="1.5" />
      <rect x="35" y="12" width="50" height="66" rx="2" fill={C.green} />
      <circle cx="60" cy="36" r="13" fill={C.gold} className="sa-pop" />
      <path d="M53 36 L60 28 L67 36 L60 44 Z" fill={C.ink} />
      <Mark x={60} y={58} w={32} c={C.paper} />
      <L x={48} y={64} w={24} c={C.mint} o={0.7} h={2.5} />
      <rect x="55" y="81" width="10" height="2" rx="1" fill={C.line} />
    </>
  ),
  greeting: () => (
    <>
      <path d="M26 80 L42 20 L62 30 L60 84 Z" fill={C.green} stroke={C.line} />
      <path d="M60 84 L62 30 L96 20 L94 78 Z" fill={C.paper} />
      <L x={68} y={40} w={20} c={C.ink} o={0.8} h={3.5} />
      <L x={68} y={47} w={16} c={C.green} o={0.5} h={2} />
      <L x={68} y={52} w={18} c={C.green} o={0.5} h={2} />
      <g className="ia-bounce">
        <path d="M44 66 C42 60 40 56 40 52" fill="none" stroke={C.mint} strokeWidth="1.2" />
        <ellipse cx="40" cy="44" rx="7" ry="9" fill={C.gold} />
        <path d="M38.5 53 H41.5 L40 55.5 Z" fill={C.gold} />
      </g>
    </>
  ),
  bookCover: () => (
    <>
      <rect x="36" y="8" width="54" height="76" rx="2" fill={C.green} />
      <rect x="30" y="8" width="10" height="76" rx="2" fill={C.panel} />
      <rect x="44" y="14" width="40" height="64" rx="1.5" fill="none" stroke={C.gold} strokeWidth="1" />
      <Mark x={64} y={24} w={28} />
      <L x={54} y={30} w={20} c={C.mint} o={0.7} h={2.5} />
      <circle cx="64" cy="50" r="10" fill="none" stroke={C.gold} strokeWidth="1.5" />
      <Spark x={64} y={50} s={1.4} cls="" />
      <L x={54} y={68} w={20} c={C.paper} o={0.8} h={2.5} />
      <rect x="90" y="10" width="4" height="72" rx="1" fill={C.paper} opacity="0.85" />
      <path className="ia-shine" d="M36 84 L60 8 H70 L46 84 Z" fill={C.paper} opacity="0.25" />
    </>
  ),
};

export function DesignArt({ name, className = "" }: { name: DesignArtName; className?: string }) {
  const Art = ART[name];
  return (
    <div aria-hidden="true" className={`gd-art pf-illo relative ${className}`}>
      <svg viewBox="0 0 120 90" className="block w-full h-auto overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <Art />
      </svg>
    </div>
  );
}

/* ── Studio board (intro section) ──────────────────────────────────────────
   A logo being built on an artboard, with the palette and type it uses.
   The guide circle draws itself and the pen moves while the board is on
   screen; at rest it is the finished picture. */

export function StudioBoard({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pf-illo ${className}`}>
      <svg viewBox="0 0 480 360" className="block w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        {/* Artboard */}
        <rect x="20" y="24" width="300" height="250" rx="12" fill={C.paper} />
        {[80, 140, 200, 260].map((x) => <line key={x} x1={x} y1="24" x2={x} y2="274" stroke={C.green} strokeOpacity="0.08" />)}
        {[84, 144, 204].map((y) => <line key={y} x1="20" y1={y} x2="320" y2={y} stroke={C.green} strokeOpacity="0.08" />)}
        <circle cx="170" cy="134" r="86" fill="none" stroke={C.green} strokeOpacity="0.25" strokeDasharray="4 5" />
        <line x1="50" y1="134" x2="290" y2="134" stroke={C.green} strokeOpacity="0.25" strokeDasharray="4 5" />
        <line x1="170" y1="36" x2="170" y2="232" stroke={C.green} strokeOpacity="0.25" strokeDasharray="4 5" />
        <path className="pf-a-draw" pathLength={1} d="M170 64 A70 70 0 1 1 169.9 64" fill="none" stroke={C.gold} strokeWidth="10" strokeLinecap="round" />
        <Mark x={170} y={134} w={124} c={C.ink} />
        <rect x="98" y="108" width="144" height="52" fill="none" stroke="#2EA0F0" strokeWidth="1.6" />
        {[[98, 108], [242, 108], [98, 160], [242, 160]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" fill={C.paper} stroke="#2EA0F0" strokeWidth="1.6" />
        ))}
        <rect x="44" y="246" width="96" height="10" rx="5" fill={C.ink} opacity="0.85" />
        <rect x="150" y="246" width="52" height="10" rx="5" fill={C.green} opacity="0.45" />

        {/* Pen tool */}
        <g transform="translate(24 36)">
        <g className="sa-write">
          <path d="M226 186 L250 168 L276 206 L258 226 Z" fill={C.ink} />
          <path d="M250 168 L258 226" stroke={C.mint} strokeWidth="2" />
          <circle cx="255" cy="204" r="4" fill={C.mint} />
          <path d="M226 186 L218 176 L242 158 L250 168 Z" fill={C.gold} />
        </g>
        </g>

        {/* Palette panel */}
        <rect x="290" y="52" width="170" height="122" rx="12" fill={C.ink} stroke={C.line} />
        {[C.ink, C.green, C.gold, C.mint, C.paper].map((c, i) => (
          <g key={c}>
            <circle cx={318 + i * 29} cy="86" r="12" fill={c} stroke={C.line} strokeWidth="1.5" />
            <rect x={309 + i * 29} y="108" width="18" height="4" rx="2" fill={C.paper} opacity="0.35" />
          </g>
        ))}
        <rect x="306" y="134" width="138" height="24" rx="6" fill={C.panel} />
        <rect x="306" y="134" width="88" height="24" rx="6" fill={C.gold} />

        {/* Type panel */}
        <rect x="250" y="196" width="210" height="140" rx="12" fill={C.green} stroke={C.line} />
        <text x="272" y="282" fontFamily="Montserrat, sans-serif" fontWeight="900" fontSize="74" fill={C.paper}>Aa</text>
        <rect x="378" y="226" width="62" height="8" rx="4" fill={C.gold} />
        <rect x="378" y="244" width="48" height="6" rx="3" fill={C.mint} opacity="0.7" />
        <rect x="378" y="258" width="56" height="6" rx="3" fill={C.mint} opacity="0.7" />
        <rect x="272" y="304" width="168" height="6" rx="3" fill={C.paper} opacity="0.3" />
        <Spark x={444} y={30} s={2.4} />
        <Spark x={36} y={312} s={1.6} c={C.mint} delay={0.6} />
      </svg>
    </div>
  );
}
