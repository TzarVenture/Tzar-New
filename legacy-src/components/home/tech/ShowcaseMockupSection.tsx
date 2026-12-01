"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useIsOnScreen } from "./useIsOnScreen";

export interface MockupSlide {
  id: number;
  img: string;
  /** Optional looping clip; `img` doubles as its poster and as the still for far-off cards. */
  video?: string;
  title: string;
  tag: string;
}

const SHOWCASE_DIR = "/optimized/assets/images/MobileShowcase/Home";

// 15 screens, each 600×1301 with an iOS status bar baked in so the
// Dynamic Island sits over the status bar, not the site's navbar.
// Also used by the Website Development page's phone marquee.
export const MOCKUP_SLIDES: MockupSlide[] = [
  // Muted 9.6s loop of Titepo's hero video under its real header and nav (~1 MB MP4).
  { id: 1, img: `${SHOWCASE_DIR}/sc-titepo-poster.webp`, video: `${SHOWCASE_DIR}/sc-titepo-motion.mp4`, title: "Titepo", tag: "Kids store" },
  { id: 2, img: `${SHOWCASE_DIR}/sc-kaammilega-light.webp`, title: "Kaammilega", tag: "Jobs platform" },
  { id: 3, img: `${SHOWCASE_DIR}/sc-crownleaf.webp`, title: "Crownleaf", tag: "Corporate gifting" },
  { id: 4, img: `${SHOWCASE_DIR}/sc-cabelo.webp`, title: "Cabelo Chave", tag: "Hair care store" },
  { id: 5, img: `${SHOWCASE_DIR}/sc-veritashr.webp`, title: "Veritas HR", tag: "HR consulting" },
  // Seamless 24s loop of Leorix's hero: floating shoe cycling through its three colourways (~350 KB MP4).
  { id: 6, img: `${SHOWCASE_DIR}/sc-leorix-poster.webp`, video: `${SHOWCASE_DIR}/sc-leorix-motion.mp4`, title: "Leorix", tag: "Footwear launch" },
  { id: 7, img: `${SHOWCASE_DIR}/sc-femella.webp`, title: "Femella", tag: "Fashion store" },
  { id: 8, img: `${SHOWCASE_DIR}/sc-gigrupee.webp`, title: "GigRupee", tag: "Lending and BPO" },
  { id: 9, img: `${SHOWCASE_DIR}/sc-adshalaa.webp`, title: "Adshalaa", tag: "Career academy" },
  { id: 10, img: `${SHOWCASE_DIR}/sc-mahaarajaa.webp`, title: "Mahaarajaa", tag: "Dry fruit store" },
  { id: 11, img: `${SHOWCASE_DIR}/sc-bizmart.webp`, title: "BizMart", tag: "B2B marketplace" },
  { id: 12, img: `${SHOWCASE_DIR}/sc-kaammilega-dark.webp`, title: "Kaammilega", tag: "Dark mode" },
  { id: 13, img: `${SHOWCASE_DIR}/sc-happybrews.webp`, title: "Happy Brews", tag: "Tea store" },
  { id: 14, img: `${SHOWCASE_DIR}/sc-blue7vets.webp`, title: "Blue7 Vets", tag: "Medical equipment" },
  { id: 15, img: `${SHOWCASE_DIR}/sc-happee.webp`, title: "Happee", tag: "Wellness store" },
];

const BASE_COUNT = MOCKUP_SLIDES.length;
// Tripled for seamless infinite looping
const CLONED_SLIDES = [...MOCKUP_SLIDES, ...MOCKUP_SLIDES, ...MOCKUP_SLIDES];

export const ShowcaseMockupSection: React.FC = () => {
  // Start at the beginning of the middle set
  const [currentIndex, setCurrentIndex] = useState(BASE_COUNT);
  const [enableTransition, setEnableTransition] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  // Rendered client-only on the home page (see DeferredHomeSections), so the
  // real width is available on first render; 1200 remains the fallback.
  const [windowWidth, setWindowWidth] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1200
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);
  const dragDistance = useRef<number>(0);

  // Responsive card dimensions
  const getDimensions = useCallback(() => {
    // Small phones (320–379px): narrower card so the arrows don't touch the frame
    if (windowWidth < 380) {
      return { cardWidth: 190, cardGap: 16, cardHeight: Math.round(190 * (2708 / 1311)) };
    }
    if (windowWidth < 640) {
      return { cardWidth: 215, cardGap: 18, cardHeight: Math.round(215 * (2708 / 1311)) };
    }
    if (windowWidth < 1024) {
      return { cardWidth: 255, cardGap: 24, cardHeight: Math.round(255 * (2708 / 1311)) };
    }
    return { cardWidth: 290, cardGap: 32, cardHeight: Math.round(290 * (2708 / 1311)) };
  }, [windowWidth]);

  const { cardWidth, cardGap, cardHeight } = getDimensions();

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      if (typeof window !== "undefined") {
        setWindowWidth(window.innerWidth);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = useCallback(() => {
    setEnableTransition(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const prevSlide = useCallback(() => {
    setEnableTransition(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // Seamless infinite loop normalization on transition end
  const handleTransitionEnd = () => {
    if (currentIndex >= 2 * BASE_COUNT) {
      // Reached the end of middle set into set 3 -> jump back to set 2 invisibly
      const normalized = (currentIndex % BASE_COUNT) + BASE_COUNT;
      setEnableTransition(false);
      setCurrentIndex(normalized);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
    } else if (currentIndex < BASE_COUNT) {
      // Reached before middle set into set 1 -> jump forward to set 2 invisibly
      const normalized = (currentIndex % BASE_COUNT) + BASE_COUNT;
      setEnableTransition(false);
      setCurrentIndex(normalized);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setEnableTransition(true);
        });
      });
    }
  };

  // Continuous auto-advance every 3.5s, paused when user interacts
  // and while the section is off-screen or the tab is hidden.
  const sectionRef = useRef<HTMLElement>(null);
  const sectionOnScreen = useIsOnScreen(sectionRef);

  useEffect(() => {
    if (isPaused || !sectionOnScreen) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide, sectionOnScreen]);

  // Touch and Mouse drag / swipe handlers
  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    setIsPaused(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    dragStartX.current = clientX;
    dragDistance.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (dragStartX.current === null) return;
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    dragDistance.current = clientX - dragStartX.current;
  };

  const handleTouchEnd = () => {
    if (dragStartX.current !== null) {
      if (dragDistance.current > 40) {
        prevSlide();
      } else if (dragDistance.current < -40) {
        nextSlide();
      }
    }
    dragStartX.current = null;
    dragDistance.current = 0;
    setTimeout(() => setIsPaused(false), 2500);
  };

  // Compute horizontal translate so currentIndex is centered
  const containerW = containerRef.current ? containerRef.current.clientWidth : windowWidth;
  const trackTranslateX = (containerW / 2) - (currentIndex * (cardWidth + cardGap)) - (cardWidth / 2);

  return (
    <section ref={sectionRef} className="pt-12 sm:pt-16 pb-12 sm:pb-16 bg-transparent relative overflow-hidden select-none">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-125 h-125 bg-[#1D4224]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-125 h-125 bg-[#FFAE00]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── SECTION HEADER ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <div className="flex items-center justify-center text-center">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Our work, on mobile
          </h2>
        </div>
      </div>

      {/* ── EDGE-TO-EDGE FULL-BLEED SLIDING STAGE ── */}
      <div
        ref={containerRef}
        className="w-full relative overflow-hidden py-3"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => {
          setIsPaused(false);
          dragStartX.current = null;
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleTouchStart}
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
      >
        {/* Soft edge fade masks on left and right borders matching dark background */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-linear-to-r from-[#061309] via-[#061309]/60 to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-linear-to-l from-[#061309] via-[#061309]/60 to-transparent z-20 pointer-events-none" />

        {/* ── SINGLE PHOTOREALISTIC IPHONE 17 MOCKUP FRAME (Anchored in the exact center) ── */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-3 pointer-events-none z-30 drop-shadow-[0_25px_40px_rgba(0,0,0,0.32)]"
          style={{
            width: cardWidth,
            height: cardHeight,
          }}
        >
          <img
            src="/mockups/iphone17-frame.webp"
            alt="iPhone 17 Frame"
            className="w-full h-full object-contain pointer-events-none select-none"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </div>

        {/* ── NAVIGATION CONTROLS: PLACED AT BOTH ENDS OF THE IMAGES ── */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prevSlide();
          }}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          aria-label="Previous mockup"
          className="group absolute left-3 sm:left-6 md:left-8 lg:left-12 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#FFAE00] hover:bg-[#FFB71A] border border-[#003108]/20 shadow-[0_6px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_24px_rgba(255,174,0,0.4)] flex items-center justify-center transition-all duration-200 active:scale-90 hover:scale-110 cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] text-[#003108]/60 group-hover:text-[#003108] transition-all duration-200 group-hover:-translate-x-0.5" />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            nextSlide();
          }}
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          aria-label="Next mockup"
          className="group absolute right-3 sm:right-6 md:right-8 lg:right-12 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#FFAE00] hover:bg-[#FFB71A] border border-[#003108]/20 shadow-[0_6px_20px_rgba(0,0,0,0.18)] hover:shadow-[0_8px_24px_rgba(255,174,0,0.4)] flex items-center justify-center transition-all duration-200 active:scale-90 hover:scale-110 cursor-pointer"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5] text-[#003108]/60 group-hover:text-[#003108] transition-all duration-200 group-hover:translate-x-0.5" />
        </button>

        {/* ── INFINITE SLIDING TRACK ── */}
        <div
          className="relative flex items-center will-change-transform"
          onTransitionEnd={handleTransitionEnd}
          style={{
            height: cardHeight,
            transform: `translateX(${trackTranslateX}px)`,
            transition: enableTransition
              ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
        >
          {CLONED_SLIDES.map((slide, idx) => {
            const isCenter = idx === currentIndex;
            return (
              <div
                key={`${slide.id}-${idx}`}
                onClick={() => {
                  setEnableTransition(true);
                  setCurrentIndex(idx);
                }}
                className="shrink-0 relative cursor-pointer select-none transition-all duration-500"
                style={{
                  width: cardWidth,
                  height: cardHeight,
                  marginRight: cardGap,
                }}
              >
                {/* Screenshot Card Container */}
                <div
                  className={`relative w-full h-full rounded-[34px] sm:rounded-[40px] lg:rounded-[44px] overflow-hidden transition-all duration-500 ${isCenter
                      ? "scale-100 opacity-100 z-10"
                      : "scale-[0.88] brightness-[0.5] saturate-[0.8] shadow-2xl border border-white/10"
                    }`}
                >
                  {/* Underlay Screen image */}
                  <div
                    className="absolute overflow-hidden bg-[#07130a]"
                    style={{
                      top: isCenter ? "1.62%" : "0%",
                      bottom: isCenter ? "1.62%" : "0%",
                      left: isCenter ? "4.12%" : "0%",
                      right: isCenter ? "4.04%" : "0%",
                      borderRadius: isCenter ? "34px" : "36px",
                    }}
                  >
                    {/* Dark gradient skeleton placeholder - ensures no empty card is ever shown */}
                    <div className="absolute inset-0 bg-linear-to-b from-[#122817] via-[#0b1c10] to-[#040e06] pointer-events-none" />

                    {/* Only cards near the centre play video, so at most a couple of decoders run */}
                    {slide.video && Math.abs(idx - currentIndex) <= 1 ? (
                      <video
                        src={slide.video}
                        poster={slide.img}
                        aria-label={slide.title}
                        className="w-full h-full object-cover object-top relative z-10"
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="auto"
                        draggable={false}
                      />
                    ) : (
                      <img
                        src={slide.img}
                        alt={slide.title}
                        className="w-full h-full object-cover object-top relative z-10"
                        loading={Math.abs(idx - currentIndex) <= 3 ? "eager" : "lazy"}
                        fetchPriority={idx === currentIndex ? "high" : "auto"}
                        decoding={Math.abs(idx - currentIndex) <= 2 ? "sync" : "async"}
                        draggable={false}
                      />
                    )}
                    {/* Glass glare highlight */}
                    <div className="absolute inset-0 bg-linear-to-tr from-transparent via-white/5 to-white/10 pointer-events-none z-20" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── CURRENT SITE CAPTION ── */}
      {(() => {
        const active = MOCKUP_SLIDES[((currentIndex % BASE_COUNT) + BASE_COUNT) % BASE_COUNT];
        return (
          <div className="mt-6 sm:mt-8 text-center px-4 h-14" aria-live="polite">
            <p key={active.id} className="showcase-caption font-montserrat font-bold text-lg sm:text-xl text-white">
              {active.title}
            </p>
            <p key={`${active.id}-tag`} className="showcase-caption text-sm text-[#B6F8DD]/70 mt-1">
              {active.tag}
            </p>
          </div>
        );
      })()}

      {/* ── CTA ── */}
      <div className="relative z-40 mt-4 sm:mt-6 flex justify-center px-4">
        <Link
          href="/portfolio"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFAE00] text-[#061309] font-montserrat font-bold text-sm cursor-pointer tz-btn tz-btn-primary"
        >
          <span>View Our Portfolio</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
};

export const ShowcaseMockupSkeleton: React.FC = () => {
  return (
    <section className="pt-12 sm:pt-16 pb-12 sm:pb-16 bg-transparent relative overflow-hidden select-none">
      {/* Background Soft Ambient Light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-125 h-125 bg-[#1D4224]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-125 h-125 bg-[#FFAE00]/5 rounded-full blur-3xl pointer-events-none" />

      {/* SECTION HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
        <div className="flex items-center justify-center text-center">
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Our work, on mobile
          </h2>
        </div>
      </div>

      {/* PREVIEW CAROUSEL SILHOUETTES */}
      <div className="w-full relative overflow-hidden py-3 flex items-center justify-center gap-4 sm:gap-6 lg:gap-8">
        <div className="hidden sm:block shrink-0 w-53.75 sm:w-63.75 lg:w-72.5 h-111 sm:h-131.5 lg:h-149.75 rounded-[34px] sm:rounded-[40px] lg:rounded-[44px] bg-[#0c1a10]/50 border border-white/5 scale-[0.88] opacity-40 animate-pulse" />
        
        <div className="shrink-0 w-53.75 sm:w-63.75 lg:w-72.5 h-111 sm:h-131.5 lg:h-149.75 rounded-[34px] sm:rounded-[40px] lg:rounded-[44px] bg-[#0d2213]/70 border border-[#B6F8DD]/15 shadow-2xl relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-linear-to-b from-[#142618]/60 via-[#07130a]/80 to-[#030a05] animate-pulse" />
          <img
            src="/mockups/iphone17-frame.webp"
            alt="iPhone 17 Frame"
            className="w-full h-full object-contain pointer-events-none select-none relative z-10"
            loading="eager"
            fetchPriority="high"
          />
        </div>

        <div className="hidden sm:block shrink-0 w-53.75 sm:w-63.75 lg:w-72.5 h-111 sm:h-131.5 lg:h-149.75 rounded-[34px] sm:rounded-[40px] lg:rounded-[44px] bg-[#0c1a10]/50 border border-white/5 scale-[0.88] opacity-40 animate-pulse" />
      </div>
    </section>
  );
};

export default ShowcaseMockupSection;

