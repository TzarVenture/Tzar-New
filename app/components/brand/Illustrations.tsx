"use client";

/* Animated card illustrations for the portfolio page.
   Drawn in the brand palette. Animations run while the card is hovered or
   focused (mouse) or while it is on screen (touch), and never when the
   visitor prefers reduced motion. The resting frame is a complete picture. */

import React from "react";

const C = {
  ink: "#0E2015",
  panel: "#12301A",
  line: "#2A4A31",
  green: "#244A2C",
  gold: "#FFAE00",
  mint: "#B6F8DD",
  paper: "#EFE8E0",
};

export type IllustrationName =
  | "crm"
  | "webapp"
  | "store"
  | "wordpress"
  | "creative"
  | "discover"
  | "design"
  | "build"
  | "launch"
  | "serp"
  | "local";

const d = (s: number): React.CSSProperties => ({ animationDelay: `${s}s` });

function Window({ children }: { children: React.ReactNode }) {
  return (
    <>
      <rect x="16" y="14" width="208" height="122" rx="9" fill={C.ink} stroke={C.line} />
      <circle cx="28" cy="25" r="2.6" fill={C.line} />
      <circle cx="37" cy="25" r="2.6" fill={C.line} />
      <circle cx="46" cy="25" r="2.6" fill={C.line} />
      {children}
    </>
  );
}

function Crm() {
  const bars = [26, 40, 33, 52, 45, 66];
  return (
    <Window>
      <rect x="22" y="34" width="40" height="96" rx="5" fill={C.panel} />
      {[42, 54, 66, 78, 90].map((y, i) => (
        <rect key={y} x="29" y={y} width={i === 1 ? 26 : 20} height="5" rx="2.5" fill={i === 1 ? C.gold : C.line} />
      ))}
      {[70, 120, 170].map((x, i) => (
        <g key={x}>
          <rect x={x} y="34" width="46" height="24" rx="5" fill={C.panel} />
          <rect x={x + 7} y="40" width="18" height="3.5" rx="1.75" fill={C.mint} opacity="0.6" />
          <rect x={x + 7} y="47" width={[26, 22, 30][i]} height="6" rx="3" fill={C.paper} />
        </g>
      ))}
      <line x1="70" y1="126" x2="216" y2="126" stroke={C.line} />
      {bars.map((h, i) => (
        <rect
          key={i}
          className="pf-a-grow"
          style={d(i * 0.08)}
          x={76 + i * 23}
          y={126 - h}
          width="13"
          height={h}
          rx="3"
          fill={i >= 4 ? C.gold : C.green}
        />
      ))}
      <path
        className="pf-a-draw"
        pathLength={1}
        d="M82 96 L105 84 L128 90 L151 72 L174 78 L197 56"
        fill="none"
        stroke={C.mint}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="pf-a-ping" cx="197" cy="56" r="4" fill="none" stroke={C.mint} strokeWidth="1.5" />
      <circle cx="197" cy="56" r="3.2" fill={C.mint} />
    </Window>
  );
}

function WebApp() {
  const lines: [number, number, string][] = [
    [26, 30, C.gold],
    [38, 54, C.mint],
    [38, 40, C.paper],
    [50, 46, C.mint],
    [38, 34, C.paper],
    [26, 22, C.gold],
    [26, 48, C.mint],
  ];
  return (
    <Window>
      {lines.map(([x, w, c], i) => (
        <rect
          key={i}
          className="pf-a-type"
          style={d(i * 0.12)}
          x={x}
          y={40 + i * 12}
          width={w}
          height="5"
          rx="2.5"
          fill={c}
          opacity={c === C.paper ? 0.55 : 0.9}
        />
      ))}
      <rect className="pf-a-blink" x="78" y="112" width="2" height="9" fill={C.gold} />
      <line x1="124" y1="34" x2="124" y2="130" stroke={C.line} />
      <circle cx="174" cy="80" r="30" fill="none" stroke={C.panel} strokeWidth="8" />
      <circle
        className="pf-a-ring"
        cx="174"
        cy="80"
        r="30"
        fill="none"
        stroke={C.gold}
        strokeWidth="8"
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset="4"
        transform="rotate(-90 174 80)"
      />
      <text x="174" y="87" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="20" fill={C.paper}>
        98
      </text>
      <rect x="152" y="118" width="44" height="5" rx="2.5" fill={C.mint} opacity="0.5" />
    </Window>
  );
}

function Store() {
  return (
    <>
      {/* Phone */}
      <rect x="34" y="8" width="84" height="134" rx="14" fill={C.ink} stroke={C.line} strokeWidth="1.5" />
      <rect x="62" y="14" width="28" height="5" rx="2.5" fill={C.line} />
      <rect x="42" y="26" width="68" height="56" rx="7" fill={C.paper} />
      <circle cx="76" cy="50" r="15" fill={C.green} />
      <rect x="68" y="44" width="16" height="16" rx="3" fill={C.gold} />
      <rect x="42" y="90" width="44" height="5" rx="2.5" fill={C.paper} opacity="0.8" />
      <rect x="42" y="100" width="26" height="5" rx="2.5" fill={C.mint} opacity="0.7" />
      <g className="pf-a-press" style={{ transformOrigin: "76px 124px" }}>
        <rect x="42" y="114" width="68" height="18" rx="6" fill={C.gold} />
        <rect x="62" y="121" width="28" height="4" rx="2" fill={C.ink} />
      </g>
      {/* Item dropping into the bag */}
      <rect className="pf-a-drop" x="164" y="58" width="22" height="22" rx="4" fill={C.gold} />
      {/* Bag */}
      <path d="M163 60 C163 44 187 44 187 60" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      <path d="M146 66 H204 L198 128 H152 Z" fill={C.green} stroke={C.line} strokeWidth="1.5" strokeLinejoin="round" />
      <rect x="160" y="96" width="30" height="5" rx="2.5" fill={C.mint} opacity="0.6" />
      <g className="pf-a-pop" style={{ transformOrigin: "204px 66px" }}>
        <circle cx="204" cy="66" r="10" fill={C.gold} />
        <text x="204" y="70.5" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="12" fill={C.ink}>
          1
        </text>
      </g>
    </>
  );
}

function WordPress() {
  return (
    <Window>
      {/* Page canvas */}
      <rect x="24" y="34" width="132" height="96" rx="5" fill={C.panel} />
      <rect x="30" y="40" width="120" height="10" rx="3" fill={C.line} />
      <rect x="30" y="56" width="120" height="34" rx="4" fill={C.paper} opacity="0.9" />
      <circle cx="54" cy="73" r="8" fill={C.gold} />
      <path d="M70 90 L92 68 L114 90 Z" fill={C.green} />
      <rect x="30" y="98" width="120" height="26" rx="4" fill="none" stroke={C.mint} strokeDasharray="4 3" opacity="0.6" />
      {/* Block list */}
      <rect x="164" y="34" width="52" height="96" rx="5" fill={C.panel} />
      {[42, 62, 82].map((y, i) => (
        <rect key={y} x="170" y={y} width="40" height="14" rx="3" fill={i === 0 ? C.green : C.line} />
      ))}
      {/* Block being placed, with the cursor */}
      <g className="pf-a-place">
        <rect x="30" y="98" width="120" height="26" rx="4" fill={C.green} />
        <rect x="38" y="105" width="56" height="5" rx="2.5" fill={C.paper} opacity="0.8" />
        <rect x="38" y="114" width="38" height="4" rx="2" fill={C.mint} opacity="0.6" />
        <path d="M138 108 L138 124 L142 120 L146 128 L149 126.5 L145 119 L151 119 Z" fill={C.paper} stroke={C.ink} strokeWidth="1" />
      </g>
    </Window>
  );
}

function Creative() {
  return (
    <>
      <defs>
        <clipPath id="pf-cr-strip">
          <rect x="16" y="112" width="208" height="28" rx="5" />
        </clipPath>
        <clipPath id="pf-cr-frame">
          <rect x="16" y="10" width="208" height="94" rx="9" />
        </clipPath>
      </defs>
      <g clipPath="url(#pf-cr-frame)">
        <rect x="16" y="10" width="208" height="94" fill={C.panel} />
        <circle cx="172" cy="38" r="14" fill={C.gold} />
        <path d="M16 104 L74 52 L118 92 L150 66 L224 104 Z" fill={C.green} />
        <path d="M16 104 L52 80 L96 104 Z" fill={C.line} />
      </g>
      <rect x="16" y="10" width="208" height="94" rx="9" fill="none" stroke={C.line} />
      <circle className="pf-a-ping" cx="120" cy="57" r="17" fill="none" stroke={C.paper} strokeWidth="1.5" />
      <circle cx="120" cy="57" r="16" fill={C.paper} />
      <path d="M115 49 L128 57 L115 65 Z" fill={C.ink} />
      <g clipPath="url(#pf-cr-strip)">
        <g className="pf-a-scroll">
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x={16 + i * 40} y="114" width="34" height="24" rx="3" fill={[C.green, C.gold, C.line, C.mint][i % 4]} opacity={i % 4 === 3 ? 0.55 : 1} />
          ))}
        </g>
      </g>
    </>
  );
}

function Discover() {
  const nodes: [number, number][] = [
    [40, 40],
    [100, 30],
    [160, 52],
    [70, 96],
    [136, 106],
    [204, 92],
  ];
  return (
    <>
      <path d="M40 40 L100 30 L160 52 L204 92 M100 30 L70 96 L136 106 L204 92 M160 52 L136 106" fill="none" stroke={C.line} strokeWidth="1.5" />
      {nodes.map(([x, y], i) => (
        <rect key={i} x={x - 11} y={y - 7} width="22" height="14" rx="4" fill={i === 2 ? C.gold : C.panel} stroke={C.line} />
      ))}
      <g className="pf-a-scan">
        <circle cx="160" cy="52" r="19" fill={C.mint} fillOpacity="0.08" stroke={C.mint} strokeWidth="3" />
        <line x1="174" y1="66" x2="188" y2="80" stroke={C.mint} strokeWidth="5" strokeLinecap="round" />
      </g>
    </>
  );
}

function Design() {
  return (
    <>
      <rect x="16" y="14" width="208" height="122" rx="9" fill={C.ink} stroke={C.line} />
      <rect x="28" y="26" width="56" height="8" rx="4" fill={C.line} />
      <rect x="28" y="40" width="84" height="6" rx="3" fill={C.line} />
      {[C.gold, C.mint, C.green, C.paper].map((c, i) => (
        <circle key={c} cx={34 + i * 16} cy="120" r="6" fill={c} />
      ))}
      <path
        className="pf-a-draw"
        pathLength={1}
        d="M34 98 C70 30 120 130 164 70 S206 50 210 40"
        fill="none"
        stroke={C.gold}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line x1="164" y1="70" x2="190" y2="46" stroke={C.mint} strokeWidth="1" opacity="0.7" />
      <line x1="164" y1="70" x2="138" y2="94" stroke={C.mint} strokeWidth="1" opacity="0.7" />
      <rect x="160" y="66" width="8" height="8" fill={C.ink} stroke={C.mint} strokeWidth="1.5" />
      <circle cx="190" cy="46" r="3" fill={C.mint} />
      <circle cx="138" cy="94" r="3" fill={C.mint} />
      <rect x="30" y="94" width="8" height="8" fill={C.ink} stroke={C.mint} strokeWidth="1.5" />
    </>
  );
}

function Build() {
  const layer = (y: number, fill: string, i: number) => (
    <g key={i} className="pf-a-stack" style={d(0.18 * (2 - i))}>
      <path d={`M120 ${y} L196 ${y + 22} L120 ${y + 44} L44 ${y + 22} Z`} fill={fill} stroke={C.ink} strokeWidth="1.5" strokeLinejoin="round" />
    </g>
  );
  return (
    <>
      <path d="M44 98 L44 106 L120 128 L196 106 L196 98" fill={C.panel} />
      {layer(76, C.green, 0)}
      {layer(52, C.line, 1)}
      {layer(28, C.gold, 2)}
      <rect x="104" y="46" width="32" height="5" rx="2.5" fill={C.ink} opacity="0.5" />
    </>
  );
}

function Launch() {
  return (
    <Window>
      <rect x="62" y="20" width="116" height="10" rx="5" fill={C.panel} />
      <rect x="28" y="40" width="56" height="18" rx="9" fill={C.panel} />
      <circle className="pf-a-ping" cx="40" cy="49" r="5" fill="none" stroke={C.mint} strokeWidth="1.5" />
      <circle cx="40" cy="49" r="4" fill={C.mint} />
      <rect x="50" y="46.5" width="26" height="5" rx="2.5" fill={C.paper} />
      <path d="M28 120 H212" stroke={C.line} />
      <path
        className="pf-a-draw"
        pathLength={1}
        d="M28 104 L58 100 L84 106 L112 92 L140 96 L168 80 L212 74"
        fill="none"
        stroke={C.gold}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="194" cy="49" r="13" fill={C.gold} />
      <path d="M188 49 L192.5 53.5 L200 45" fill="none" stroke={C.ink} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </Window>
  );
}

/* Search results: our listing (gold) climbs from third to first. */
function Serp() {
  const other = (y: number, w: number) => (
    <g className="pf-a-sink">
      <rect x="28" y={y} width="184" height="20" rx="5" fill={C.panel} />
      <rect x="36" y={y + 5} width={w} height="4" rx="2" fill={C.mint} opacity="0.6" />
      <rect x="36" y={y + 12} width={w + 40} height="3.5" rx="1.75" fill={C.paper} opacity="0.35" />
    </g>
  );
  return (
    <Window>
      <rect x="28" y="34" width="184" height="16" rx="8" fill={C.panel} stroke={C.line} />
      <circle cx="40" cy="42" r="4" fill="none" stroke={C.mint} strokeWidth="1.6" />
      <line x1="43" y1="45" x2="46" y2="48" stroke={C.mint} strokeWidth="1.6" strokeLinecap="round" />
      <rect className="pf-a-type" x="54" y="40" width="70" height="4" rx="2" fill={C.paper} opacity="0.8" />
      {other(84, 62)}
      {other(110, 50)}
      <g className="pf-a-rise">
        <rect x="28" y="58" width="184" height="20" rx="5" fill={C.green} stroke={C.gold} />
        <rect x="36" y="63" width="70" height="4" rx="2" fill={C.gold} />
        <rect x="36" y="70" width="112" height="3.5" rx="1.75" fill={C.paper} opacity="0.7" />
        <circle cx="200" cy="68" r="5" fill={C.gold} />
        <path d="M197.6 68 L199.4 69.8 L202.6 66.4" fill="none" stroke={C.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </Window>
  );
}

/* Local search: a pin hops on the map beside a short list of nearby results. */
function Local() {
  return (
    <>
      <defs>
        <clipPath id="pf-lc-map">
          <rect x="16" y="14" width="124" height="122" rx="9" />
        </clipPath>
      </defs>
      <g clipPath="url(#pf-lc-map)">
        <rect x="16" y="14" width="124" height="122" fill={C.panel} />
        <path d="M16 58 C50 50 80 74 140 62 M58 14 C62 60 50 96 66 136 M16 108 C60 100 96 116 140 104" fill="none" stroke={C.line} strokeWidth="6" />
        <rect x="88" y="22" width="34" height="26" rx="4" fill={C.green} />
        <rect x="24" y="74" width="26" height="22" rx="4" fill={C.green} />
      </g>
      <rect x="16" y="14" width="124" height="122" rx="9" fill="none" stroke={C.line} />
      <ellipse cx="78" cy="96" rx="9" ry="3" fill={C.ink} opacity="0.6" />
      <circle className="pf-a-ping" cx="78" cy="96" r="6" fill="none" stroke={C.gold} strokeWidth="1.5" />
      <g className="pf-a-hop">
        <path d="M78 96 C70 84 64 78 64 70 a14 14 0 0 1 28 0 c0 8 -6 14 -14 26 Z" fill={C.gold} />
        <circle cx="78" cy="70" r="5" fill={C.ink} />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="150" y={22 + i * 38} width="74" height="30" rx="6" fill={i === 0 ? C.green : C.panel} stroke={i === 0 ? C.gold : C.line} />
          <rect x="158" y={29 + i * 38} width={i === 0 ? 40 : 34} height="4" rx="2" fill={i === 0 ? C.paper : C.mint} opacity={i === 0 ? 0.9 : 0.5} />
          {[0, 1, 2, 3, 4].map((s) => (
            <circle key={s} cx={160 + s * 8} cy={41 + i * 38} r="2.4" fill={i === 0 || s < 3 ? C.gold : C.line} />
          ))}
        </g>
      ))}
    </>
  );
}

const MAP: Record<IllustrationName, () => React.JSX.Element> = {
  crm: Crm,
  webapp: WebApp,
  store: Store,
  wordpress: WordPress,
  creative: Creative,
  discover: Discover,
  design: Design,
  build: Build,
  launch: Launch,
  serp: Serp,
  local: Local,
};

export function CardIllustration({ name, className = "" }: { name: IllustrationName; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Art = MAP[name];
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-inview={inView ? "true" : "false"}
      className={`pf-illo relative overflow-hidden rounded-xl bg-[#0A1C10] border border-[#1E3D25] ${className}`}
    >
      <svg viewBox="0 0 240 150" className="block w-full h-auto" xmlns="http://www.w3.org/2000/svg">
        <Art />
      </svg>
    </div>
  );
}

/* System architecture beside the platforms heading: web and mobile apps
   call one API, which routes to CRM, billing and dialer services that share
   a database. Requests travel the routes as small packets (one slow loop);
   reduced-motion visitors get the still diagram. */
const ROUTES = [
  "M104 45 C130 45 130 75 156 75 L236 75 C262 75 262 32 288 32 L372 32 C392 32 392 75 412 75",
  "M104 105 C130 105 130 75 156 75 L412 75",
  "M104 45 C130 45 130 75 156 75 L236 75 C262 75 262 118 288 118 L372 118 C392 118 392 75 412 75",
];

function Box({ x, y, w, h, label, tone = "panel" }: { x: number; y: number; w: number; h: number; label: string; tone?: "panel" | "api" }) {
  const api = tone === "api";
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={api ? C.ink : C.panel} stroke={api ? C.gold : C.line} strokeWidth={api ? 1.5 : 1} />
      <text
        x={x + w / 2}
        y={y + h / 2 + 4}
        textAnchor="middle"
        fontFamily="Montserrat, sans-serif"
        fontWeight="700"
        fontSize={api ? 14 : 11.5}
        fill={api ? C.gold : C.paper}
      >
        {label}
      </text>
    </g>
  );
}

export function SystemFlow({ className = "" }: { className?: string }) {
  const [still, setStill] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <svg viewBox="0 0 480 150" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      {ROUTES.map((d) => (
        <path key={d} d={d} fill="none" stroke={C.line} strokeWidth="1.5" strokeDasharray="3 4" />
      ))}

      {/* Packets travel under the boxes, so they look processed at each stop */}
      {!still &&
        ROUTES.map((d, i) => (
          <circle key={`p${i}`} r="4" fill={i === 1 ? C.mint : C.gold} opacity="0">
            <animateMotion dur="3.6s" begin={`${i * 1.2}s`} repeatCount="indefinite" path={d} />
            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.9;1" dur="3.6s" begin={`${i * 1.2}s`} repeatCount="indefinite" />
          </circle>
        ))}

      <Box x={16} y={30} w={88} h={30} label="Web app" />
      <Box x={16} y={90} w={88} h={30} label="Mobile app" />
      <Box x={156} y={45} w={80} h={60} label="API" tone="api" />
      <Box x={288} y={18} w={84} h={28} label="CRM" />
      <Box x={288} y={61} w={84} h={28} label="Billing" />
      <Box x={288} y={104} w={84} h={28} label="Dialer" />

      {/* Database */}
      <path d="M412 56 V94 C412 104 464 104 464 94 V56" fill={C.panel} stroke={C.line} />
      <ellipse cx="438" cy="56" rx="26" ry="8" fill={C.green} stroke={C.line} />
      <path d="M412 69 C412 78 464 78 464 69 M412 82 C412 91 464 91 464 82" fill="none" stroke={C.line} />
      <text x="438" y="122" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="700" fontSize="11" fill={C.mint}>
        Database
      </text>
    </svg>
  );
}

/* Small industry marks for the website development page. Same rules as the
   card illustrations: still at rest, animated on hover (mouse) or while on
   screen (touch), never with reduced motion. */
export type IndustryName =
  | "beauty"
  | "fashion"
  | "home"
  | "food"
  | "electronics"
  | "health"
  | "jewellery"
  | "kids"
  | "books"
  | "conversion"
  | "payback"
  | "repeat"
  | "support";

const INDUSTRY_ART: Record<IndustryName, () => React.ReactElement> = {
  beauty: () => (
    <>
      <rect x="15" y="24" width="12" height="18" rx="2" fill={C.green} />
      <rect x="16.5" y="18" width="9" height="7" rx="1" fill={C.paper} />
      <path d="M17 18 V11 L25 7 V18 Z" fill={C.gold} />
      <path className="ia-pulse" d="M35 9 L36.6 13.4 L41 15 L36.6 16.6 L35 21 L33.4 16.6 L29 15 L33.4 13.4 Z" fill={C.mint} />
    </>
  ),
  fashion: () => (
    <g className="ia-swing">
      <path d="M24 6 a3 3 0 1 1 3 3 v3" fill="none" stroke={C.paper} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 22 L24 12 L40 22" fill="none" stroke={C.paper} strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 20 L19 17 C20 20 28 20 29 17 L34 20 L37 27 L33 28.5 V42 H15 V28.5 L11 27 Z" fill={C.gold} />
    </g>
  ),
  home: () => (
    <>
      <path className="ia-glow" d="M30 17 L22 34 H42 L34 17 Z" fill={C.gold} opacity="0.35" />
      <path d="M27 8 H37 L40 17 H24 Z" fill={C.gold} />
      <rect x="31" y="17" width="2" height="23" fill={C.paper} />
      <rect x="26" y="40" width="12" height="2.5" rx="1.25" fill={C.paper} />
      <rect x="5" y="26" width="18" height="10" rx="3" fill={C.green} />
      <rect x="8" y="21" width="12" height="8" rx="2" fill={C.mint} />
      <rect x="7" y="36" width="2" height="5" fill={C.paper} />
      <rect x="19" y="36" width="2" height="5" fill={C.paper} />
    </>
  ),
  food: () => (
    <>
      {[16, 22, 28].map((x, i) => (
        <path key={x} className="ia-steam" style={d(i * 0.4)} d={`M${x} 16 c-2 -3 2 -5 0 -8`} fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" />
      ))}
      <path d="M10 20 H34 V32 a8 8 0 0 1 -8 8 H18 a8 8 0 0 1 -8 -8 Z" fill={C.gold} />
      <path d="M34 23 h3 a4 4 0 0 1 0 8 h-3" fill="none" stroke={C.gold} strokeWidth="2.5" />
      <rect x="8" y="41" width="28" height="2.5" rx="1.25" fill={C.paper} />
    </>
  ),
  electronics: () => (
    <>
      <rect x="14" y="5" width="20" height="38" rx="4" fill={C.green} />
      <rect x="17" y="10" width="14" height="26" rx="1.5" fill={C.ink} />
      <rect x="21" y="39" width="6" height="1.6" rx="0.8" fill={C.paper} />
      <rect x="20" y="17" width="8" height="14" rx="1.5" fill="none" stroke={C.paper} strokeWidth="1.5" />
      <rect x="22.5" y="15.5" width="3" height="1.5" fill={C.paper} />
      <rect className="ia-fill" x="21.5" y="18.5" width="5" height="11" rx="0.8" fill={C.gold} />
    </>
  ),
  health: () => (
    <>
      <path d="M24 41 C10 31 5 24 5 17 a9 9 0 0 1 19 -4 a9 9 0 0 1 19 4 c0 7 -5 14 -19 24 Z" fill={C.green} />
      <path
        className="pf-a-draw"
        pathLength={1}
        d="M8 24 H17 L20 18 L24 30 L28 21 L30 24 H40"
        fill="none"
        stroke={C.gold}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  jewellery: () => (
    <>
      <path d="M14 10 H34 L42 19 L24 41 L6 19 Z" fill={C.mint} />
      <path d="M6 19 H42 M14 10 L19 19 L24 10 L29 19 L34 10 M19 19 L24 41 L29 19" fill="none" stroke={C.ink} strokeWidth="1.2" strokeLinejoin="round" />
      <path className="ia-shine" d="M14 10 L19 19 L12 19 Z" fill={C.paper} />
      <path className="ia-pulse" style={d(0.6)} d="M40 4 L41 7 L44 8 L41 9 L40 12 L39 9 L36 8 L39 7 Z" fill={C.gold} />
    </>
  ),
  kids: () => (
    <>
      <ellipse className="ia-shadow" cx="24" cy="43" rx="9" ry="2" fill={C.green} />
      <g className="ia-bounce">
        <circle cx="24" cy="25" r="12" fill={C.gold} />
        <path d="M12 25 a12 12 0 0 0 24 0" fill={C.mint} />
        <path d="M24 13 V37 M14 18 C20 22 28 22 34 18" fill="none" stroke={C.ink} strokeWidth="1.5" />
      </g>
    </>
  ),
  books: () => (
    <>
      <path d="M4 12 C10 10 18 10 24 14 V40 C18 36 10 36 4 38 Z" fill={C.green} />
      <path d="M44 12 C38 10 30 10 24 14 V40 C30 36 38 36 44 38 Z" fill={C.green} />
      <path className="ia-flip" d="M24 14 C29 11 35 11 40 13 V36 C35 34 29 35 24 38 Z" fill={C.paper} />
      <path d="M28 19 h8 M28 24 h8 M28 29 h6" stroke={C.green} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M8 17 h12 M8 22 h12 M8 27 h9" stroke={C.mint} strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </>
  ),
  conversion: () => (
    <>
      {[[8, 26, 0], [19, 18, 0.15], [30, 10, 0.3]].map(([x, y, t]) => (
        <rect key={x} className="ia-fill" style={d(t)} x={x} y={y} width="8" height={42 - y} rx="2" fill={x === 30 ? C.gold : C.green} />
      ))}
      <path d="M6 20 L18 12 L26 15 L40 5" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 5 H40 V11" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  payback: () => (
    <>
      <circle cx="24" cy="24" r="17" fill="none" stroke={C.green} strokeWidth="5" />
      <circle className="pf-a-draw" pathLength={1} cx="24" cy="24" r="17" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" transform="rotate(-90 24 24)" />
      <text x="24" y="30" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="16" fill={C.paper}>₹</text>
    </>
  ),
  repeat: () => (
    <g className="ia-spin">
      <path d="M38 20 A15 15 0 0 0 11 15" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" />
      <path d="M10 8 V15 H17" fill="none" stroke={C.gold} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 28 A15 15 0 0 0 37 33" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      <path d="M38 40 V33 H31" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  ),
  support: () => (
    <>
      <rect x="6" y="10" width="36" height="32" rx="5" fill={C.green} />
      <rect x="6" y="10" width="36" height="9" rx="4" fill={C.gold} />
      <rect x="14" y="6" width="3" height="8" rx="1.5" fill={C.paper} />
      <rect x="31" y="6" width="3" height="8" rx="1.5" fill={C.paper} />
      <path className="ia-pulse" d="M16 30 L22 35 L33 24" fill="none" stroke={C.mint} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

/* SEO process marks (SEO services page), one per step. Same rules as above. */
export type StepName = "audit" | "competitors" | "keywords" | "benchmark" | "onpage" | "links" | "content" | "reports";

const person = (x: number, top: number, delay: number, tone: string) => (
  <g className="ia-bounce" style={d(delay)}>
    <circle cx={x} cy={top - 7} r="2.6" fill={tone} />
    <path d={`M${x - 4} ${top} a4 4 0 0 1 8 0 Z`} fill={tone} />
  </g>
);

const STEP_ART: Record<StepName, () => React.ReactElement> = {
  audit: () => (
    <>
      <rect x="5" y="8" width="38" height="30" rx="4" fill={C.ink} stroke={C.line} />
      <rect x="5" y="8" width="38" height="6" rx="3" fill={C.green} />
      <circle cx="9.5" cy="11" r="1.2" fill={C.paper} />
      <circle cx="13.5" cy="11" r="1.2" fill={C.paper} />
      <rect className="pf-a-type" x="9" y="18" width="16" height="2.5" rx="1.25" fill={C.paper} opacity="0.75" />
      <rect className="pf-a-type" style={d(0.2)} x="9" y="23" width="12" height="2.5" rx="1.25" fill={C.mint} />
      <rect className="pf-a-type" style={d(0.4)} x="9" y="28" width="14" height="2.5" rx="1.25" fill={C.paper} opacity="0.75" />
      {[[29, 6], [33, 10], [37, 8]].map(([x, h], i) => (
        <rect key={x} className="ia-fill" style={d(i * 0.15)} x={x} y={34 - h} width="3" height={h} rx="1" fill={i === 1 ? C.gold : C.green} />
      ))}
      <g className="sa-pop">
        <circle cx="38" cy="38" r="7" fill={C.gold} />
        <path d="M34.8 38 L37 40.2 L41.2 35.8" fill="none" stroke={C.ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  ),
  competitors: () => (
    <>
      <circle cx="15" cy="15" r="9" fill={C.green} />
      <path d="M15 15 V6 A9 9 0 0 1 24 15 Z" fill={C.gold} />
      <rect x="28" y="8" width="14" height="2.5" rx="1.25" fill={C.mint} />
      <rect x="28" y="13" width="10" height="2.5" rx="1.25" fill={C.paper} opacity="0.75" />
      <rect x="28" y="18" width="13" height="2.5" rx="1.25" fill={C.paper} opacity="0.5" />
      {[[6, 8], [12, 13], [18, 10]].map(([x, h], i) => (
        <rect key={x} className="ia-fill" style={d(i * 0.15)} x={x} y={42 - h} width="4" height={h} rx="1" fill={i === 1 ? C.mint : C.green} />
      ))}
      <g className="sa-scan">
        <circle cx="33" cy="32" r="7" fill={C.ink} stroke={C.gold} strokeWidth="2.5" />
        <rect x="30" y="31" width="2" height="4" rx="0.5" fill={C.mint} />
        <rect x="33.5" y="29" width="2" height="6" rx="0.5" fill={C.gold} />
        <line x1="38.5" y1="37.5" x2="43.5" y2="42.5" stroke={C.gold} strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </>
  ),
  keywords: () => (
    <>
      <rect x="4" y="8" width="40" height="11" rx="5.5" fill={C.ink} stroke={C.line} />
      <circle cx="10" cy="13.5" r="2.6" fill="none" stroke={C.mint} strokeWidth="1.5" />
      <line x1="12" y1="15.5" x2="14" y2="17.5" stroke={C.mint} strokeWidth="1.5" strokeLinecap="round" />
      <rect className="pf-a-type" x="17" y="12.3" width="17" height="2.5" rx="1.25" fill={C.paper} />
      <rect className="pf-a-blink" x="36.5" y="10.5" width="1.5" height="6" fill={C.gold} />
      <rect x="4" y="25" width="18" height="7" rx="3.5" fill={C.green} />
      <rect className="sa-pop" x="25" y="25" width="19" height="7" rx="3.5" fill={C.gold} />
      <rect x="4" y="35" width="24" height="7" rx="3.5" fill={C.green} />
      <rect x="31" y="35" width="13" height="7" rx="3.5" fill={C.mint} opacity="0.75" />
    </>
  ),
  benchmark: () => (
    <>
      <path className="ia-pulse" d="M24 2 L25.2 5.3 L28.5 6.5 L25.2 7.7 L24 11 L22.8 7.7 L19.5 6.5 L22.8 5.3 Z" fill={C.gold} />
      {person(11.5, 28, 0.2, C.mint)}
      {person(24, 20, 0, C.paper)}
      {person(36.5, 32, 0.4, C.mint)}
      <rect x="6" y="28" width="11" height="14" rx="1.5" fill={C.green} />
      <rect x="18.5" y="20" width="11" height="22" rx="1.5" fill={C.gold} />
      <rect x="31" y="32" width="11" height="10" rx="1.5" fill={C.green} />
      <rect x="22.5" y="25" width="3" height="6" rx="1" fill={C.ink} opacity="0.5" />
    </>
  ),
  onpage: () => (
    <>
      <rect x="4" y="5" width="22" height="11" rx="5.5" fill={C.gold} />
      <text x="15" y="13.2" textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight="800" fontSize="7.5" fill={C.ink}>SEO</text>
      {[6, 9, 13, 17, 22].map((h, i) => (
        <rect key={i} className="ia-fill" style={d(i * 0.1)} x={8 + i * 7} y={43 - h} width="4" height={h} rx="1" fill={i === 4 ? C.gold : C.green} />
      ))}
      <path className="pf-a-draw" pathLength={1} d="M8 34 L16 30 L23 26 L30 21 L40 13" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M35 13 H40 V18" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  links: () => (
    <>
      <g className="sa-link-a">
        <rect x="9.5" y="23.5" width="20" height="10" rx="5" fill="none" stroke={C.gold} strokeWidth="3.5" transform="rotate(-45 19.5 28.5)" />
      </g>
      <g className="sa-link-b">
        <rect x="18.5" y="14.5" width="20" height="10" rx="5" fill="none" stroke={C.mint} strokeWidth="3.5" transform="rotate(-45 28.5 19.5)" />
      </g>
      <path className="ia-pulse" style={d(0.5)} d="M41 37 L42 40 L45 41 L42 42 L41 45 L40 42 L37 41 L40 40 Z" fill={C.paper} />
    </>
  ),
  content: () => (
    <>
      <rect x="6" y="6" width="28" height="36" rx="3" fill={C.paper} />
      <rect x="6" y="6" width="5" height="36" rx="2" fill={C.green} />
      {[[13, 15], [19, 12], [25, 15], [31, 9]].map(([y, w], i) => (
        <rect key={y} className="pf-a-type" style={d(i * 0.2)} x="14" y={y} width={w} height="2" rx="1" fill={i === 3 ? C.gold : C.green} />
      ))}
      <g className="sa-write">
        <path d="M38 8 L44 14 L31 33 L25 35 L27 29 Z" fill={C.gold} />
        <path d="M27 29 L25 35 L31 33 Z" fill={C.ink} />
        <path d="M38 8 L44 14 L42 16 L36 10 Z" fill={C.mint} />
      </g>
    </>
  ),
  reports: () => (
    <>
      <circle cx="15" cy="15" r="8" fill="none" stroke={C.green} strokeWidth="5" />
      <circle className="pf-a-draw" pathLength={1} cx="15" cy="15" r="8" fill="none" stroke={C.gold} strokeWidth="5" transform="rotate(-90 15 15)" />
      <rect x="5" y="32" width="14" height="2.5" rx="1.25" fill={C.paper} opacity="0.75" />
      <rect x="5" y="37" width="10" height="2.5" rx="1.25" fill={C.mint} opacity="0.75" />
      {[[28, 10, C.green], [34, 16, C.mint], [40, 24, C.gold]].map(([x, h, c], i) => (
        <rect key={i} className="ia-fill" style={d(i * 0.15)} x={x as number} y={42 - (h as number)} width="4" height={h as number} rx="1" fill={c as string} />
      ))}
      <path d="M27 14 L40 4" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" />
      <path d="M35 4 H40 V9" fill="none" stroke={C.mint} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function StepArt({ name, className = "" }: { name: StepName; className?: string }) {
  const Art = STEP_ART[name];
  return (
    <div aria-hidden="true" className={`pf-illo ${className}`}>
      <svg viewBox="0 0 48 48" className="block w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <Art />
      </svg>
    </div>
  );
}

export function IndustryArt({ name, className = "" }: { name: IndustryName; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Art = INDUSTRY_ART[name];
  return (
    <div ref={ref} aria-hidden="true" data-inview={inView ? "true" : "false"} className={`pf-illo ${className}`}>
      <svg viewBox="0 0 48 48" className="block w-full h-full overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <Art />
      </svg>
    </div>
  );
}
