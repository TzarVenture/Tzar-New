'use client';

import React, { useLayoutEffect, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import './ScrollStack.css';

/*
 * Phones, tablets and any touch screen use native CSS position: sticky for the stack.
 * The JS transform stack (driven by smooth scroll) is kept for mouse/trackpad desktops only:
 * on touch iPads it could fall out of step with the finger and leave the cards off screen.
 */
function isNativeSticky() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 1024 || window.matchMedia('(hover: none) and (pointer: coarse)').matches;
}

interface ScrollStackItemProps {
  children: React.ReactNode;
  itemClassName?: string;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = '' }) => (
  <div className={`scroll-stack-card ${itemClassName}`.trim()}>{children}</div>
);

interface ScrollStackProps {
  children: React.ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: string | number;
  scaleEndPosition?: string | number;
  baseScale?: number;
  scaleDuration?: number;
  rotationAmount?: number;
  blurAmount?: number;
  useWindowScroll?: boolean;
  onStackComplete?: () => void;
}

interface CardMetrics {
  cardTop: number;
  cardHeight: number;
}

interface CachedLayoutMetrics {
  cards: CardMetrics[];
  endElementTop: number;
  containerHeight: number;
  stackPositionPx: number;
  scaleEndPositionPx: number;
  finalItemStackDist: number;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = '',
  itemDistance = 280,
  itemScale = 0.03,
  itemStackDistance = 22,
  stackPosition = '50px',
  scaleEndPosition = '24px',
  baseScale = 0.96,
  rotationAmount = 0,
  blurAmount = 0,
  useWindowScroll = false,
  onStackComplete
}) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const stackCompletedRef = useRef<boolean>(false);
  const animationFrameRef = useRef<number | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const lastTransformsRef = useRef<Map<number, { translateY: number; scale: number; rotation: number }>>(new Map());
  const isUpdatingRef = useRef<boolean>(false);
  const lastWindowWidthRef = useRef<number>(typeof window !== 'undefined' ? window.innerWidth : 1200);

  const cachedMetricsRef = useRef<CachedLayoutMetrics>({
    cards: [],
    endElementTop: 0,
    containerHeight: 800,
    stackPositionPx: 64,
    scaleEndPositionPx: 24,
    finalItemStackDist: 16
  });

  const calculateProgress = useCallback((scrollTop: number, start: number, end: number) => {
    if (scrollTop < start) return 0;
    if (scrollTop > end) return 1;
    if (end === start) return 0;
    return (scrollTop - start) / (end - start);
  }, []);

  const parsePercentage = useCallback((value: string | number, containerHeight: number) => {
    if (typeof value === 'string' && value.includes('%')) {
      return (parseFloat(value) / 100) * containerHeight;
    }
    return parseFloat(value as string);
  }, []);

  const getElementOffset = useCallback(
    (element: HTMLElement) => {
      let top = 0;
      let curr: HTMLElement | null = element;
      const scroller = scrollerRef.current;
      while (curr) {
        if (!useWindowScroll && curr === scroller) break;
        top += curr.offsetTop;
        curr = curr.offsetParent as HTMLElement | null;
      }
      return top;
    },
    [useWindowScroll]
  );

  // Measure all card metrics in one synchronized batch (Zero layout thrashing on scroll)
  const measureMetrics = useCallback(() => {
    const cards = cardsRef.current;
    if (!cards || !cards.length) return;

    const scroller = scrollerRef.current;
    const containerHeight = useWindowScroll
      ? (typeof window !== 'undefined' ? window.innerHeight : 800)
      : (scroller ? scroller.clientHeight : 800);

    const isMobile = isNativeSticky();
    // On mobile, pin cleanly at 84px below the fixed navbar for comfortable top breathing room
    const finalStackPos = isMobile ? '84px' : (typeof stackPosition === 'number' ? `${stackPosition}px` : stackPosition);
    const finalScalePos = isMobile ? '20px' : (typeof scaleEndPosition === 'number' ? `${scaleEndPosition}px` : scaleEndPosition);
    const finalItemStackDist = isMobile ? 8 : (typeof itemStackDistance === 'number' ? itemStackDistance : 22);

    const stackPositionPx = parsePercentage(finalStackPos, containerHeight);
    const scaleEndPositionPx = parsePercentage(finalScalePos, containerHeight);

    const endElement = useWindowScroll
      ? (document.querySelector('.scroll-stack-end') as HTMLElement)
      : (scroller?.querySelector('.scroll-stack-end') as HTMLElement);

    const endElementTop = endElement ? getElementOffset(endElement) : 0;

    const cardMetrics: CardMetrics[] = cards.map(card => ({
      cardTop: getElementOffset(card),
      cardHeight: card.offsetHeight || 500
    }));

    cachedMetricsRef.current = {
      cards: cardMetrics,
      endElementTop,
      containerHeight,
      stackPositionPx,
      scaleEndPositionPx,
      finalItemStackDist
    };
  }, [
    useWindowScroll,
    stackPosition,
    scaleEndPosition,
    itemStackDistance,
    getElementOffset,
    parsePercentage
  ]);

  // Update visual transforms with zero DOM layout reads during scroll
  const updateCardTransforms = useCallback((currentScrollTop?: number) => {
    // On mobile (< 768px), cards use 100% native hardware compositor CSS position: sticky.
    // Completely skipping JS translate3d transforms on mobile eliminates the scroll vibration/jitter!
    if (isNativeSticky()) {
      return;
    }

    const cards = cardsRef.current;
    if (!cards.length || isUpdatingRef.current) return;

    isUpdatingRef.current = true;

    const scrollTop = currentScrollTop !== undefined
      ? currentScrollTop
      : (useWindowScroll ? window.scrollY : (scrollerRef.current?.scrollTop || 0));

    const metrics = cachedMetricsRef.current;
    if (!metrics.cards.length) {
      isUpdatingRef.current = false;
      return;
    }

    const {
      cards: cardMetrics,
      endElementTop,
      containerHeight,
      stackPositionPx,
      scaleEndPositionPx,
      finalItemStackDist
    } = metrics;

    const isMobile = isNativeSticky();
    const windowH = typeof window !== 'undefined' ? window.innerHeight : 800;
    const finalDistance = isMobile
      ? Math.max(440, Math.min(560, Math.round(windowH * 0.65)))
      : itemDistance;

    // Pin end for the entire deck: all cards remain pinned until the last card
    // has had its full dedicated viewing duration, then the deck smoothly glides off together.
    const lastCardIdx = cards.length - 1;
    const lastMetric = cardMetrics[lastCardIdx];
    const lastPinStart = lastMetric
      ? lastMetric.cardTop - stackPositionPx - finalItemStackDist * lastCardIdx
      : endElementTop - stackPositionPx;
    const deckPinEnd = lastPinStart + finalDistance;

    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (!card) continue;

      const metric = cardMetrics[i];
      const cardTop = metric ? metric.cardTop : 0;
      const cardHeight = metric ? metric.cardHeight : 500;

      const triggerStart = cardTop - stackPositionPx - finalItemStackDist * i;
      const pinStart = triggerStart;
      const pinEnd = deckPinEnd;

      // Card remains 100% full scale while in full view.
      // It only gently recedes (by 3%) during the actual overlap phase as card i+1 slides over it.
      let scale = 1;
      const nextMetric = cardMetrics[i + 1];
      if (nextMetric) {
        const nextPinStart = nextMetric.cardTop - stackPositionPx - finalItemStackDist * (i + 1);
        const overlapStart = Math.max(pinStart, nextPinStart - cardHeight);
        if (scrollTop >= overlapStart) {
          const overlapProgress = calculateProgress(scrollTop, overlapStart, nextPinStart);
          scale = 1 - overlapProgress * (isMobile ? 0.03 : 0.035);
        }
      }
      const rotation = 0;

      let translateY = 0;
      if (scrollTop >= pinStart && scrollTop <= pinEnd) {
        translateY = scrollTop - cardTop + stackPositionPx + finalItemStackDist * i;
      } else if (scrollTop > pinEnd) {
        translateY = pinEnd - cardTop + stackPositionPx + finalItemStackDist * i;
      }

      // No coarse rounding or skip thresholds: a pinned card's translateY must
      // cancel the scroll exactly every frame, otherwise it lags and then jumps.
      const newTransform = {
        translateY,
        scale: Math.round(scale * 10000) / 10000,
        rotation
      };

      const lastTransform = lastTransformsRef.current.get(i);
      const hasChanged =
        !lastTransform ||
        lastTransform.translateY !== newTransform.translateY ||
        lastTransform.scale !== newTransform.scale ||
        lastTransform.rotation !== newTransform.rotation;

      if (hasChanged) {
        card.style.transform = `translate3d(0, ${newTransform.translateY}px, 0) scale(${newTransform.scale})`;
        lastTransformsRef.current.set(i, newTransform);
      }

      if (i === cards.length - 1) {
        const isInView = scrollTop >= pinStart && scrollTop <= pinEnd;
        if (isInView && !stackCompletedRef.current) {
          stackCompletedRef.current = true;
          onStackComplete?.();
        } else if (!isInView && stackCompletedRef.current) {
          stackCompletedRef.current = false;
        }
      }
    }

    isUpdatingRef.current = false;
  }, [
    useWindowScroll,
    baseScale,
    itemScale,
    rotationAmount,
    calculateProgress,
    onStackComplete
  ]);

  const touchScrollCleanupRef = useRef<(() => void) | null>(null);

  const setupLenis = useCallback(() => {
    if (typeof window === 'undefined') return;

    // Mobile screens (< 768px) use native browser compositor sticky
    if (isNativeSticky()) return null;

    // Window scroll is owned by the global SmoothScrollProvider Lenis. This layout effect runs
    // before the provider's effect, so creating a Lenis here made two instances fight over the
    // window (slow "rubber ball" bounce). Native scroll events are no good either: they arrive a
    // frame after Lenis moves the page, so pinned cards lag one frame and vibrate.
    // Subscribe to the global Lenis instead: its scroll callback runs in the same rAF, right
    // after it writes the new position, so transforms always match the painted scroll exactly.
    if (useWindowScroll) {
      let unsubscribe: (() => void) | null = null;
      let waitRaf: number | null = null;
      const attach = () => {
        const globalLenis = (window as any).__tzar_lenis as Lenis | null;
        if (!globalLenis) {
          waitRaf = requestAnimationFrame(attach);
          return;
        }
        waitRaf = null;
        unsubscribe = globalLenis.on('scroll', () => {
          updateCardTransforms(globalLenis.animatedScroll);
        });
        updateCardTransforms(globalLenis.animatedScroll);
      };
      attach();
      touchScrollCleanupRef.current = () => {
        if (waitRaf !== null) cancelAnimationFrame(waitRaf);
        unsubscribe?.();
      };
      return null;
    }

    const scroller = scrollerRef.current;
    if (!useWindowScroll && !scroller) return;

    // Desktop / tablet devices (≥ 768px): run Lenis with touchMultiplier: 0 so touch is never hijacked
    // while mouse wheel and precision trackpad scrolling remain buttery smooth.

    // High-performance, natural snappy deceleration for desktop mice & trackpads
    const lenis = new Lenis({
      ...(useWindowScroll ? {} : {
        wrapper: scroller!,
        content: (scroller!.querySelector('.scroll-stack-inner') as HTMLElement) || undefined
      }),
      duration: 0.8, // Snappy response (eliminates heavy dragging feel)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0, // 1:1 natural wheel speed without artificial friction
      touchMultiplier: 0, // Never hijack touch
      syncTouch: false,
      infinite: false
    });

    lenis.on('scroll', () => {
      updateCardTransforms(lenis.actualScroll);
    });

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameRef.current = requestAnimationFrame(raf);
    };
    animationFrameRef.current = requestAnimationFrame(raf);

    lenisRef.current = lenis;
    (window as any).__tzar_lenis = lenis;
    return lenis;
  }, [useWindowScroll, updateCardTransforms]);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller && !useWindowScroll) return;

    const cards = Array.from(
      useWindowScroll
        ? document.querySelectorAll('.scroll-stack-card')
        : scroller!.querySelectorAll('.scroll-stack-card')
    ) as HTMLElement[];

    cardsRef.current = cards;
    const transformsCache = lastTransformsRef.current;

    const isMobile = isNativeSticky();

    if (isMobile) {
      // Phones, tablets, touch screens: zero JS transforms, native CSS position: sticky
      cards.forEach((card, i) => {
        card.style.zIndex = `${20 + i}`;
        card.style.willChange = 'auto';
        card.style.transform = 'none';
        card.style.setProperty('-webkit-transform', 'none');
        card.style.marginBottom = '48px';
        card.classList.add('is-native-sticky');
      });

      const endElement = useWindowScroll
        ? (document.querySelector('.scroll-stack-end') as HTMLElement)
        : (scroller?.querySelector('.scroll-stack-end') as HTMLElement);
      if (endElement) {
        endElement.style.height = '48px';
        endElement.style.display = 'block';
      }
    } else {
      // Mouse/trackpad desktops (≥ 1024px): Lenis-driven 3D transform stack
      cards.forEach((card, i) => {
        card.style.zIndex = `${20 + i}`;
        if (i < cards.length - 1) {
          card.style.marginBottom = `${itemDistance}px`;
        } else {
          card.style.marginBottom = '0px';
        }
        card.style.willChange = 'transform';
        card.classList.remove('is-native-sticky');
        card.style.transformOrigin = 'top center';
        card.style.backfaceVisibility = 'hidden';
        card.style.transform = 'translateZ(0)';
        card.style.setProperty('-webkit-transform', 'translateZ(0)');
      });

      const endElement = useWindowScroll
        ? (document.querySelector('.scroll-stack-end') as HTMLElement)
        : (scroller?.querySelector('.scroll-stack-end') as HTMLElement);
      if (endElement) {
        endElement.style.height = `${itemDistance}px`;
      }

      measureMetrics();
      setupLenis();
      updateCardTransforms();
    }

    // Responsive resize handler with debounced measurement
    let resizeTimer: any = null;
    const handleResize = () => {
      if (resizeTimer) cancelAnimationFrame(resizeTimer);
      resizeTimer = requestAnimationFrame(() => {
        const currentWidth = typeof window !== 'undefined' ? window.innerWidth : 1200;
        // Ignore mobile browser vertical address bar collapse/expansion to prevent layout thrashing
        if (Math.abs(currentWidth - lastWindowWidthRef.current) < 16) {
          return;
        }
        lastWindowWidthRef.current = currentWidth;

        const isMobileNow = isNativeSticky();
        if (isMobileNow) {
          cards.forEach((card, i) => {
            card.style.zIndex = `${20 + i}`;
            card.style.willChange = 'auto';
            card.style.transform = 'none';
            card.style.setProperty('-webkit-transform', 'none');
            card.style.marginBottom = '48px';
            card.classList.add('is-native-sticky');
          });
          const endEl = useWindowScroll
            ? (document.querySelector('.scroll-stack-end') as HTMLElement)
            : (scroller?.querySelector('.scroll-stack-end') as HTMLElement);
          if (endEl) {
            endEl.style.height = '48px';
            endEl.style.display = 'block';
          }
        } else {
          cards.forEach((card, i) => {
            card.style.zIndex = `${20 + i}`;
            card.style.willChange = 'transform';
            card.classList.remove('is-native-sticky');
            card.style.transformOrigin = 'top center';
            card.style.backfaceVisibility = 'hidden';
            if (i < cards.length - 1) {
              card.style.marginBottom = `${itemDistance}px`;
            } else {
              card.style.marginBottom = '0px';
            }
          });
          const endEl = useWindowScroll
            ? (document.querySelector('.scroll-stack-end') as HTMLElement)
            : (scroller?.querySelector('.scroll-stack-end') as HTMLElement);
          if (endEl) {
            endEl.style.height = `${itemDistance}px`;
          }

          measureMetrics();
          updateCardTransforms();
        }
      });
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });

    // Observe changes in card content sizes (Desktop only, avoids mobile address bar resize thrashing)
    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && !isMobile) {
      resizeObserver = new ResizeObserver(() => {
        measureMetrics();
        updateCardTransforms();
      });
      cards.forEach(card => resizeObserver?.observe(card));
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      if (resizeTimer) {
        cancelAnimationFrame(resizeTimer);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
      if (touchScrollCleanupRef.current) {
        touchScrollCleanupRef.current();
        touchScrollCleanupRef.current = null;
      }
      if (lenisRef.current) {
        // Only destroy local instance, preserve global SmoothScrollProvider instance
        if (typeof window !== 'undefined' && (window as any).__tzar_lenis === lenisRef.current) {
          // Keep global Lenis alive across pages
        } else {
          lenisRef.current.destroy();
        }
      }
      stackCompletedRef.current = false;
      cardsRef.current = [];
      transformsCache.clear();
      isUpdatingRef.current = false;
    };
  }, [
    itemDistance,
    useWindowScroll,
    measureMetrics,
    setupLenis,
    updateCardTransforms
  ]);

  return (
    <div
      className={`scroll-stack-scroller ${useWindowScroll ? 'use-window-scroll' : ''} ${className}`.trim()}
      ref={scrollerRef}
    >
      <div className="scroll-stack-inner">
        {children}
        <div className="scroll-stack-end" />
      </div>
    </div>
  );
};

export default ScrollStack;
