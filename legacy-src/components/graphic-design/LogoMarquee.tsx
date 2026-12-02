"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { useIsOnScreen } from "@/legacy-src/components/home/tech/useIsOnScreen";

/* Client logos in one paper colour, straight on the page, two rows drifting
   in opposite directions. The rows stop while the section is off screen, and
   stay still for reduced-motion visitors. */

// small: solid wordmarks that read heavier than the rest at the same size
const LOGOS: { file: string; name: string; small?: boolean }[] = [
  { file: "accenture", name: "Accenture" },
  { file: "airtel", name: "Airtel" },
  { file: "veritas-hr", name: "Veritas HR Consultants" },
  { file: "walmart", name: "Walmart" },
  { file: "indigo", name: "IndiGo" },
  { file: "dominos", name: "Domino's Pizza" },
  { file: "capgemini", name: "Capgemini" },
  { file: "wipro", name: "Wipro" },
  { file: "axis-bank", name: "Axis Bank" },
  { file: "diageo", name: "Diageo", small: true },
  { file: "cerner", name: "Cerner" },
  { file: "eurofins", name: "Eurofins" },
  { file: "upgrad", name: "upGrad" },
  { file: "urban-ladder", name: "Urban Ladder" },
  { file: "cadd-centre", name: "CADD Centre" },
  { file: "crownleaf", name: "Crownleaf" },
  { file: "leorix", name: "Leorix", small: true },
  { file: "soft-dots", name: "Soft Dots" },
  { file: "ankam", name: "Ankam" },
  { file: "tsw", name: "TSW Times Professional Learning" },
  { file: "escarl-jewels", name: "Escarl Jewels" },
  { file: "femella", name: "Femella" },
  { file: "innov8", name: "Innov8" },
  { file: "snugbery", name: "Snugbery" },
  { file: "upwardly", name: "Upwardly" },
  { file: "kamlesh-printers", name: "Kamlesh Printers" },
];

const HALF = Math.ceil(LOGOS.length / 2);
const ROWS = [LOGOS.slice(0, HALF), LOGOS.slice(HALF)];

export function LogoMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const offscreen = !useIsOnScreen(ref, "200px 0px");

  return (
    <div ref={ref} className={`space-y-8 sm:space-y-10 [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]${offscreen ? " is-offscreen" : ""}`}>
      {ROWS.map((row, r) => (
        <div key={r} className="flex overflow-hidden w-full">
          <div
            className={`flex w-max motion-reduce:animate-none ${r === 0 ? "animate-marquee-left" : "animate-marquee-right"}`}
            style={{ animationDuration: r === 0 ? "55s" : "62s" }}
          >
            {[0, 1].map((track) => (
              <ul key={track} aria-hidden={track === 1 ? true : undefined} className="flex items-center gap-12 sm:gap-16 pr-12 sm:pr-16">
                {row.map((logo) => (
                  <li
                    key={logo.file}
                    className="h-12 sm:h-14 shrink-0 flex items-center"
                  >
                    <Image
                      src={`/assets/images/client-logos/${logo.file}.webp`}
                      alt={track === 1 ? "" : logo.name}
                      width={160}
                      height={80}
                      sizes="140px"
                      unoptimized
                      className={`h-auto w-auto object-contain opacity-90 ${logo.small ? "max-h-5 sm:max-h-6" : "max-h-full max-w-[150px] sm:max-w-[180px]"}`}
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
