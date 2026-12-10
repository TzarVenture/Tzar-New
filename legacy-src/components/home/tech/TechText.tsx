"use client";

import React, { useEffect, useRef } from "react";
import "./TechText.css";
import { useIsOnScreen } from "./useIsOnScreen";
import { useFirstInteraction } from "./useFirstInteraction";

interface TechTextProps {
  words?: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  holdTime?: number;
  pauseBeforeNext?: number;
}

const DEFAULT_WORDS = [
  "IDEAS",
  "TECHNOLOGY",
  "CREATIVITY",
  "PERFORMANCE",
  "GROWTH",
];

export const TechText: React.FC<TechTextProps> = ({
  words = DEFAULT_WORDS,
  typingSpeed = 130,
  deletingSpeed = 70,
  holdTime = 2200,
  pauseBeforeNext = 360,
}) => {
  // Pause the typing and the gold fill while the heading is well off screen.
  const ref = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const offscreen = !useIsOnScreen(ref, "200px 0px");
  // The moving gold fill starts on the first interaction; until then it shows a still frame.
  const motionReady = useFirstInteraction();

  // Where the typing has got to; kept across pauses so it resumes in place.
  const progress = useRef({ word: 0, chars: words[0]?.length ?? 0, deleting: false });

  /* The typing writes straight into one text node instead of re-rendering
     React for every letter, and stops while the heading is off screen or the
     tab is hidden. */
  useEffect(() => {
    if (offscreen) return;
    const node = textRef.current;
    if (!node) return;

    let timer = 0;
    let frame = 0;
    let stopped = false;
    const show = () => {
      const p = progress.current;
      node.textContent = (words[p.word] || "").slice(0, p.chars) || " ";
    };
    const step = () => {
      if (stopped) return;
      const p = progress.current;
      const word = words[p.word] || "";
      let wait: number;
      if (!p.deleting) {
        if (p.chars < word.length) {
          p.chars += 1;
          wait = typingSpeed;
        } else {
          p.deleting = true;
          wait = holdTime;
        }
      } else if (p.chars > 0) {
        p.chars -= 1;
        wait = deletingSpeed;
      } else {
        p.deleting = false;
        p.word = (p.word + 1) % words.length;
        wait = pauseBeforeNext;
      }
      show();
      timer = window.setTimeout(tick, wait);
    };
    // Each change is drawn with the next frame, so letters land evenly.
    const tick = () => {
      if (stopped) return;
      if (document.hidden) {
        timer = window.setTimeout(tick, 500);
        return;
      }
      frame = requestAnimationFrame(step);
    };

    show();
    timer = window.setTimeout(tick, typingSpeed);
    // Stop this loop completely, including a frame already queued, so a
    // restart never leaves two loops typing at once.
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [offscreen, words, typingSpeed, deletingSpeed, holdTime, pauseBeforeNext]);

  return (
    <section
      ref={ref}
      className={`tech-text-section relative z-20${offscreen ? " is-offscreen" : ""}${motionReady ? "" : " motion-wait"}`}
      aria-label="Kinetic Technology Headline"
    >
      {/* Soft ambient lighting glow behind the font with zero edge-clipping seams */}
      <div
        className="tech-text-ambient-glow"
        aria-hidden="true"
      />

      <div className="tech-text-viewport">
        <h2 className="tech-text-masked">
          <span ref={textRef}>{words[0] || " "}</span>
          <span className="tech-text-cursor" aria-hidden="true">|</span>
        </h2>
      </div>
    </section>
  );
};

export default TechText;
