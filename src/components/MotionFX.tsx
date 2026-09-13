"use client";

import { useEffect } from "react";

/**
 * MotionFX — the site's entire client-side motion engine (~1KB).
 *
 * 1. IntersectionObserver fallback for `.reveal` scroll reveals in browsers
 *    without CSS scroll-driven animations (see globals.css).
 * 2. Pointer tracking for `.btn-liquid` — feeds `--mx`/`--my` custom props so
 *    the liquid highlight follows the cursor. One passive listener for all
 *    buttons; runs only on fine pointers.
 *
 * Everything else (springs, press states, hover, reduced-motion) is pure CSS.
 */
export function MotionFX() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // --- Scroll reveal fallback ---
    let observer: IntersectionObserver | undefined;
    const reveals = document.querySelectorAll<HTMLElement>(".reveal");
    if (!reduced && reveals.length > 0 && !CSS.supports("animation-timeline: view()")) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.2, rootMargin: "0px 0px -15% 0px" }
      );
      reveals.forEach((el) => observer?.observe(el));
    } else if (reveals.length > 0) {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    // --- Liquid pointer tracking ---
    let detachPointer: (() => void) | undefined;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (finePointer && !reduced) {
      const onMove = (e: PointerEvent) => {
        const target = (e.target as HTMLElement | null)?.closest<HTMLElement>(".btn-liquid");
        if (!target) return;
        const rect = target.getBoundingClientRect();
        target.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        target.style.setProperty("--my", `${e.clientY - rect.top}px`);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      detachPointer = () => window.removeEventListener("pointermove", onMove);
    }

    return () => {
      observer?.disconnect();
      detachPointer?.();
    };
  }, []);

  return null;
}
