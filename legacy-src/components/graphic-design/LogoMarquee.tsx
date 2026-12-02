"use client";

import React, { useRef } from "react";
import { useIsOnScreen } from "@/legacy-src/components/home/tech/useIsOnScreen";

/* Client logos in their own colours, each on a slim white tile that hugs it.
   The logo files have pure white backgrounds, so there is no box inside the
   tile and their edges stay as smooth as the originals. Two rows drift in
   opposite directions; they stop while the section is off screen, and stay
   still for reduced-motion visitors. */

// [file, name, natural width, natural height]
const LOGOS: [string, string, number, number][] = [
  ["accenture", "Accenture", 400, 113],
  ["airtel", "Airtel", 400, 137],
  ["veritas-hr", "Veritas HR Consultants", 400, 103],
  ["walmart", "Walmart", 400, 139],
  ["indigo", "IndiGo", 400, 97],
  ["dominos", "Domino's Pizza", 160, 160],
  ["capgemini", "Capgemini", 400, 131],
  ["wipro", "Wipro", 161, 160],
  ["axis-bank", "Axis Bank", 400, 126],
  ["diageo", "Diageo", 400, 94],
  ["cerner", "Cerner", 398, 160],
  ["eurofins", "Eurofins", 400, 94],
  ["upgrad", "upGrad", 400, 120],
  ["urban-ladder", "Urban Ladder", 298, 160],
  ["cadd-centre", "CADD Centre", 400, 153],
  ["crownleaf", "Crownleaf", 179, 160],
  ["leorix", "Leorix", 400, 72],
  ["soft-dots", "Soft Dots", 301, 160],
  ["ankam", "Ankam", 168, 160],
  ["spardha", "Spardha School of Performing Arts", 161, 160],
  ["gurukul-vatika", "Gurukul Vatika", 135, 160],
  ["tsw", "TSW Times Professional Learning", 257, 160],
  ["escarl-jewels", "Escarl Jewels", 164, 160],
  ["femella", "Femella", 400, 133],
  ["innov8", "Innov8", 400, 134],
  ["snugbery", "Snugbery", 400, 112],
  ["upwardly", "Upwardly", 400, 68],
  ["chadar-mahotsav", "Chadar Mahotsav", 139, 160],
  ["kamlesh-printers", "Kamlesh Printers", 161, 160],
];

/* Display size: badge-shaped logos get a taller box than wordmarks so every
   logo reads at about the same weight. */
function fit(w: number, h: number) {
  const square = w / h < 1.4;
  // Very wide, solid wordmarks (Leorix, Upwardly) read heavy at full width
  const maxW = square ? 52 : w / h > 4.5 ? 104 : 128;
  const maxH = square ? 46 : 34;
  const k = Math.min(maxW / w, maxH / h);
  return { width: Math.round(w * k), height: Math.round(h * k) };
}

const HALF = Math.ceil(LOGOS.length / 2);
const ROWS = [LOGOS.slice(0, HALF), LOGOS.slice(HALF)];

export function LogoMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const offscreen = !useIsOnScreen(ref, "200px 0px");

  return (
    <div ref={ref} className={`space-y-3 sm:space-y-4 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]${offscreen ? " is-offscreen" : ""}`}>
      {ROWS.map((row, r) => (
        <div key={r} className="flex overflow-hidden w-full">
          <div
            className={`flex w-max motion-reduce:animate-none ${r === 0 ? "animate-marquee-left" : "animate-marquee-right"}`}
            style={{ animationDuration: r === 0 ? "55s" : "62s" }}
          >
            {[0, 1].map((track) => (
              <ul key={track} aria-hidden={track === 1 ? true : undefined} className="flex items-center gap-3 sm:gap-4 pr-3 sm:pr-4">
                {row.map(([file, name, w, h]) => {
                  const size = fit(w, h);
                  return (
                    <li key={file} className="h-16 shrink-0 flex items-center rounded-xl bg-white px-5">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/assets/images/client-logos/${file}.webp`}
                        alt={track === 1 ? "" : name}
                        width={size.width}
                        height={size.height}
                        loading="lazy"
                        decoding="async"
                        style={{ width: size.width, height: size.height }}
                        className="block max-w-none"
                      />
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
