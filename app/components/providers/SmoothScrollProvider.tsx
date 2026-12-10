"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Only initialize in browser
    if (typeof window === "undefined") return;

    // Mobile touch devices: native momentum scroll is superior & battery-friendly
    const isMobile = window.innerWidth < 768;

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: isMobile ? 0 : 1.0,
      syncTouch: false,
      infinite: false,
    });

    lenisRef.current = lenis;
    (window as any).__tzar_lenis = lenis;

    // The frame loop only runs while there is scrolling to do. It sleeps after a
    // second without input (so an idle page does no work every frame) and wakes
    // on any wheel, touch, key or scroll, or when code calls lenis.scrollTo.
    const WAKE_EVENTS = ["wheel", "touchstart", "pointerdown", "keydown", "scroll"] as const;
    let rafId = 0;
    let lastInput = performance.now();
    function raf(time: number) {
      lenis.raf(time);
      if (lenis.isScrolling || performance.now() - lastInput < 1000) {
        rafId = requestAnimationFrame(raf);
      } else {
        rafId = 0;
      }
    }
    function wake() {
      lastInput = performance.now();
      if (rafId) return;
      // Lenis measures each frame from its last tick; reset it so the first
      // frame after a sleep starts fresh instead of jumping ahead.
      (lenis as unknown as { time: number }).time = 0;
      rafId = requestAnimationFrame(raf);
    }
    WAKE_EVENTS.forEach((e) => window.addEventListener(e, wake, { passive: true, capture: true }));
    const scrollTo = lenis.scrollTo.bind(lenis);
    lenis.scrollTo = ((...args: Parameters<Lenis["scrollTo"]>) => {
      wake();
      return scrollTo(...args);
    }) as Lenis["scrollTo"];
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      WAKE_EVENTS.forEach((e) => window.removeEventListener(e, wake, { capture: true }));
      lenis.destroy();
      lenisRef.current = null;
      if (typeof window !== "undefined" && (window as any).__tzar_lenis === lenis) {
        (window as any).__tzar_lenis = null;
      }
    };
  }, []);

  // On route change go to the top, or to the section named in the link's
  // #hash (e.g. /search-engine-optimization-services#free-audit). The section
  // may render a moment after the route, so look for it over a few frames.
  useEffect(() => {
    const top = () => {
      if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);
    };
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) {
      top();
      return;
    }
    let tries = 0;
    let frame = 0;
    const seek = () => {
      const el = document.getElementById(id);
      if (el) {
        if (lenisRef.current) lenisRef.current.scrollTo(el, { immediate: true, offset: -80 });
        else el.scrollIntoView();
      } else if (tries++ < 60) {
        frame = requestAnimationFrame(seek);
      } else {
        top();
      }
    };
    seek();
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return <>{children}</>;
}
