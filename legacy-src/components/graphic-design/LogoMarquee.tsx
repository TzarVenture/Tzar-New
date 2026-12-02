"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useIsOnScreen } from "@/legacy-src/components/home/tech/useIsOnScreen";

/* Client logos in their own colours, two rows drifting in opposite
   directions. Each logo sits straight on one paper tile. The rows stop while
   the section is off screen, and stay still for reduced-motion visitors. */

const LOGOS: { file: string; name: string }[] = [
  { file: "accenture", name: "Accenture" },
  { file: "airtel", name: "Airtel" },
  { file: "walmart", name: "Walmart" },
  { file: "indigo", name: "IndiGo" },
  { file: "dominos", name: "Domino's Pizza" },
  { file: "capgemini", name: "Capgemini" },
  { file: "wipro", name: "Wipro" },
  { file: "axis-bank", name: "Axis Bank" },
  { file: "diageo", name: "Diageo" },
  { file: "cerner", name: "Cerner" },
  { file: "eurofins", name: "Eurofins" },
  { file: "upgrad", name: "upGrad" },
  { file: "urban-ladder", name: "Urban Ladder" },
  { file: "cadd-centre", name: "CADD Centre" },
  { file: "crownleaf", name: "Crownleaf" },
  { file: "soft-dots", name: "Soft Dots" },
  { file: "ankam", name: "Ankam" },
  { file: "spardha", name: "Spardha School of Performing Arts" },
  { file: "gurukul-vatika", name: "Gurukul Vatika" },
  { file: "tsw", name: "TSW Times Professional Learning" },
  { file: "escarl-jewels", name: "Escarl Jewels" },
  { file: "femella", name: "Femella" },
  { file: "innov8", name: "Innov8" },
  { file: "snugbery", name: "Snugbery" },
  { file: "upwardly", name: "Upwardly" },
  { file: "kamlesh-printers", name: "Kamlesh Printers" },
  { file: "chadar-mahotsav", name: "Chadar Mahotsav" },
];

const HALF = Math.ceil(LOGOS.length / 2);
const ROWS = [LOGOS.slice(0, HALF), LOGOS.slice(HALF)];

export function LogoMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const offscreen = !useIsOnScreen(ref, "200px 0px");

  return (
    <div ref={ref} className={`space-y-4 sm:space-y-5 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]${offscreen ? " is-offscreen" : ""}`}>
      {ROWS.map((row, r) => (
        <div key={r} className="flex overflow-hidden w-full">
          <div
            className={`flex w-max motion-reduce:animate-none ${r === 0 ? "animate-marquee-left" : "animate-marquee-right"}`}
            style={{ animationDuration: r === 0 ? "55s" : "62s" }}
          >
            {[0, 1].map((track) => (
              <ul key={track} aria-hidden={track === 1 ? true : undefined} className="flex items-center gap-4 sm:gap-5 pr-4 sm:pr-5">
                {row.map((logo) => (
                  <li
                    key={logo.file}
                    className="w-[150px] h-[84px] sm:w-[188px] sm:h-[104px] shrink-0 rounded-2xl bg-[#EFE8E0] flex items-center justify-center px-6 py-4"
                  >
                    <Image
                      src={`/assets/images/client-logos/${logo.file}.webp`}
                      alt={track === 1 ? "" : logo.name}
                      width={160}
                      height={80}
                      sizes="140px"
                      unoptimized
                      className="max-h-full max-w-full w-auto h-auto object-contain"
                    />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
