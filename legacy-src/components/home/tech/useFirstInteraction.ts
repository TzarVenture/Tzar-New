'use client';

import { useEffect, useState } from 'react';

/* True once the visitor has scrolled, moved the mouse, touched or pressed a key.
   Decorative loops (hero art, the moving gold text fill) wait for this, so the
   page is quiet while it first loads; slow phones and Google's PageSpeed test
   no longer redraw them every frame before anyone is looking. Shared by every
   caller through one set of listeners. */

const EVENTS = ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'keydown', 'scroll'] as const;
let interacted = false;
const subscribers = new Set<() => void>();

function onFirst() {
  if (interacted) return;
  interacted = true;
  EVENTS.forEach((e) => window.removeEventListener(e, onFirst, true));
  subscribers.forEach((fn) => fn());
  subscribers.clear();
}

export function useFirstInteraction() {
  const [ready, setReady] = useState(interacted);

  useEffect(() => {
    if (interacted) {
      setReady(true);
      return;
    }
    const done = () => setReady(true);
    if (subscribers.size === 0) {
      EVENTS.forEach((e) => window.addEventListener(e, onFirst, { capture: true, passive: true }));
    }
    subscribers.add(done);
    return () => {
      subscribers.delete(done);
    };
  }, []);

  return ready;
}
