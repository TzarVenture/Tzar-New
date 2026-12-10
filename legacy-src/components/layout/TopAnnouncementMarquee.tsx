"use client";

import React from "react";
import Link from "next/link";

interface TopAnnouncementMarqueeProps {
  isSolid: boolean;
}

interface Message {
  text: string;
  highlight?: boolean;
  href?: string;
}

// The strip on every page. Mumbai and Dubai are picked out in brand gold;
// the audit item links to the free SEO audit on the SEO page.
const MESSAGES: Message[] = [
  { text: "Trusted by 1500+ Businesses Across India" },
  { text: "Serving now in Mumbai and Dubai", highlight: true },
  { text: "Free SEO audit: check your website now", href: "/search-engine-optimization-services#free-audit" },
];
// Repeated so the strip stays full on wide screens
const ANNOUNCEMENTS = [...MESSAGES, ...MESSAGES];

function Track({ copy }: { copy: number }) {
  // The second copy only fills the loop: hidden from screen readers and tabbing
  const hidden = copy === 1;
  return (
    <div className="flex items-center shrink-0" aria-hidden={hidden || undefined}>
      {ANNOUNCEMENTS.map((m, idx) => (
        <div
          key={`${copy}-${idx}`}
          className="flex items-center px-4 sm:px-8 text-[11.5px] sm:text-[13px] font-medium tracking-wide shrink-0"
        >
          {m.href ? (
            <Link
              href={m.href}
              tabIndex={hidden || idx >= MESSAGES.length ? -1 : undefined}
              className="font-bold text-white underline decoration-[#FFAE00] decoration-2 underline-offset-4 hover:text-[#FFAE00] transition-colors"
            >
              {m.text}
            </Link>
          ) : (
            <span className={m.highlight ? "text-[#FFAE00] font-bold" : undefined}>{m.text}</span>
          )}
          <span aria-hidden="true" className="ml-4 sm:ml-8 text-[#FFAE00] text-[10px] sm:text-xs select-none">◆</span>
        </div>
      ))}
    </div>
  );
}

export const TopAnnouncementMarquee: React.FC<TopAnnouncementMarqueeProps> = ({ isSolid }) => {
  return (
    <div
      className={`w-full max-w-full min-w-0 overflow-hidden transition-colors duration-300 select-none z-50 flex items-center h-[32px] sm:h-[36px] ${isSolid
        ? "bg-[#003108] border-b border-[#1D4224]/30 text-white/95"
        : "bg-[#003108]/60 backdrop-blur-md border-b border-white/10 text-white/90"
        }`}
    >
      <div className="relative w-full max-w-full min-w-0 overflow-hidden flex items-center group">
        {/* Soft edge fade masks on extreme borders */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-6 sm:w-16 z-10 pointer-events-none transition-colors duration-300 bg-gradient-to-r ${isSolid ? "from-[#003108] to-transparent" : "from-[#003108]/60 to-transparent"
            }`}
        />
        <div
          className={`absolute right-0 top-0 bottom-0 w-6 sm:w-16 z-10 pointer-events-none transition-colors duration-300 bg-gradient-to-l ${isSolid ? "from-[#003108] to-transparent" : "from-[#003108]/60 to-transparent"
            }`}
        />

        {/* Two identical sets for a gapless 0% -> -50% loop; pauses on hover so the link can be clicked */}
        <div
          style={{ animationDuration: "58s" }}
          className="flex w-max animate-topbar-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] whitespace-nowrap will-change-transform"
        >
          <Track copy={0} />
          <Track copy={1} />
        </div>
      </div>
    </div>
  );
};

export default TopAnnouncementMarquee;
