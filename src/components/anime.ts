"use client";

import { useEffect, useRef } from "react";
import { animate, createScope, onScroll, stagger, utils, type Scope } from "animejs";

/**
 * Runs anime.js setup inside a scope bound to the returned ref.
 * Everything made inside the callback is reverted on unmount.
 */
export function useAnimeScope<T extends HTMLElement>(
  setup: (self: Scope, root: T) => void | (() => void),
  deps: unknown[] = [],
) {
  const ref = useRef<T>(null);
  const setupRef = useRef(setup);

  useEffect(() => {
    setupRef.current = setup;
  });

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    let cleanup: void | (() => void);
    const scope = createScope({ root }).add((self) => {
      cleanup = setupRef.current(self as Scope, root);
    });
    return () => {
      cleanup?.();
      scope.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

export function reducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function finePointer() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(pointer: fine)").matches;
}

/** Deterministic random numbers, so the server and the browser draw the same shapes. */
export function seeded(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Elements marked [data-enter] start invisible (see globals.css) and fade up when
 * their section scrolls into view. Without JS, or with reduced motion, they stay visible.
 */
export function revealSection(root: HTMLElement, { y = 28, each = 70 }: { y?: number; each?: number } = {}) {
  const targets = Array.from(root.querySelectorAll<HTMLElement>('[data-enter]:not([data-enter="manual"])'));
  if (!targets.length) return null;
  if (reducedMotion()) {
    utils.set(targets, { opacity: 1 });
    return null;
  }
  return animate(targets, {
    opacity: [0, 1],
    y: [y, 0],
    duration: 950,
    delay: stagger(each),
    ease: "out(3)",
    autoplay: onScroll({ target: root, enter: "86% top", repeat: false }),
  });
}

/** Calls `fn` when `root` first scrolls into view, or right away with reduced motion. */
export function onFirstView(root: HTMLElement, fn: () => void, threshold = 0.35) {
  const io = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        io.disconnect();
        fn();
      }
    },
    { threshold },
  );
  io.observe(root);
  return () => io.disconnect();
}

/** A set of timeouts that can all be cancelled at once. */
export function timeouts() {
  const ids = new Set<number>();
  return {
    after(ms: number, fn: () => void) {
      const id = window.setTimeout(() => {
        ids.delete(id);
        fn();
      }, ms);
      ids.add(id);
    },
    clear() {
      ids.forEach((id) => window.clearTimeout(id));
      ids.clear();
    },
  };
}
