import { Gloock } from "next/font/google";
import { FADE_MS } from "./newYearClock";

// Display face for the greeting and the year. "swap" shows Georgia until it arrives, never a blank.
export const display = Gloock({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-ny" });

export const ROLL_AT = 900; // the 6 starts to roll
export const LAND_AT = 1650; // the 7 lands

export const NEW_YEAR_CSS = `
.ny {
  --ny-water: 20%;
  position: fixed; inset: 0; z-index: 20000; overflow: hidden; outline: none;
  color: #EFE8E0;
  background: linear-gradient(180deg, #061309 0%, #0A1A0F 40%, #12301A 80%);
  transition: opacity ${FADE_MS}ms ease;
}
/* The cover is in the page's HTML, so the greeting is there on first paint, before any script loads */
html[data-ny] { overflow: hidden; }
#ny-cover, .ny-cover__view { display: none; }
html[data-ny] #ny-cover { display: block; }
html[data-ny="countdown"] .ny-cover__view.ny--countdown, html[data-ny="happy"] .ny-cover__view.ny--happy { display: block; }
.ny--fade-in { animation: ny-in 350ms ease-out; }
.ny--leaving { opacity: 0; pointer-events: none; }
.ny-sky, .ny-still { position: absolute; inset: 0; width: 100%; height: 100%; }
.ny-still { height: 70%; opacity: .75; }

.ny-water {
  position: absolute; left: 0; right: 0; bottom: 0; height: var(--ny-water);
  background: linear-gradient(180deg, #0E2015, #061309);
}
.ny-water canvas { position: absolute; inset: 0; width: 100%; height: 100%; opacity: .55; filter: blur(3px); }

.ny-city { position: absolute; left: 0; right: 0; bottom: var(--ny-water); animation: ny-in 600ms ease-out; }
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
  color: #FFAE00; line-height: 1; letter-spacing: -.02em;
  font-size: min(20vh, 36vw, 220px); font-variant-numeric: tabular-nums; white-space: nowrap;
}
.ny-roll { display: inline-block; height: 1em; overflow: hidden; vertical-align: top; padding-right: .05em; margin-right: -.05em; }
.ny-roll__strip { display: flex; flex-direction: column; animation: ny-roll ${LAND_AT - ROLL_AT}ms cubic-bezier(.6,0,.2,1.25) ${ROLL_AT}ms both; }
.ny-roll__strip span { height: 1em; }
/* !important: globals.css forces Manrope on every element with !important */
.ny-title, .ny-year, .ny-year * { font-family: var(--font-ny), Georgia, serif !important; font-weight: 400; }
.ny-title { font-size: clamp(30px, min(4.4vw, 6.5vh), 58px); letter-spacing: -.01em; line-height: 1.15; }
.ny-title .ny-year { display: block; }
.ny-text .ny-soon { margin-top: 6px; font-size: clamp(18px, 1.9vw, 24px); font-weight: 600; line-height: 1.3; }
.ny-text .ny-left { margin-top: 4px; font-size: clamp(17px, 1.8vw, 22px); font-weight: 600; color: #B6F8DD; font-variant-numeric: tabular-nums; }
.ny-strike { font-size: min(38vh, 60vw, 360px); animation: ny-strike 420ms cubic-bezier(.2,.8,.2,1) both; }

.ny-text .ny-wish { margin-top: 6px; font-size: clamp(16px, 1.6vw, 20px); font-weight: 500; line-height: 1.45; }
.ny-wish span { display: block; }
.ny-wish strong { font-weight: 800; }

.ny-skip {
  position: absolute; top: 16px; right: 16px; min-height: 44px; padding: 0 20px;
  border: 1px solid #244A2C; border-radius: 12px; background: #0E2015; color: #EFE8E0;
  font-size: 15px; font-weight: 600; cursor: pointer; transition: border-color 160ms ease, transform 120ms ease;
}
.ny-skip:hover { border-color: #FFAE00; }
.ny-skip:active { transform: scale(.97); }
.ny-skip:focus-visible { outline: 2px solid #B6F8DD; outline-offset: 3px; }

@keyframes ny-in { from { opacity: 0; } }
@keyframes ny-roll { to { transform: translateY(-1em); } }
@keyframes ny-strike { from { opacity: 0; transform: scale(1.35); } }

@media (max-width: 767px) {
  .ny-water canvas { filter: none; } /* already soft at this size; live blur is slow on phones */
  .ny-city--wide { display: none; }
  .ny-city--tall { display: block; }
  .ny--countdown .ny-title { font-size: 7.2vw; white-space: nowrap; }
}
/* phones on their side: little height, so the city steps back behind the words */
@media (max-height: 520px) {
  .ny { --ny-water: 10%; }
  .ny-text { height: 90%; }
  .ny-city { opacity: .45; }
}
.ny--reduced, .ny--reduced * { animation: none !important; transition: none !important; }
.ny--reduced .ny-roll__strip { transform: translateY(-1em); }
`;
