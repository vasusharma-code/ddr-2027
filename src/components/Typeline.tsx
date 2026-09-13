"use client";

import { useEffect, useRef, useState } from "react";
import { typeline } from "@/content/site";

type Phase = "typing" | "deleting";

/**
 * Typeline — the hero's typed phrase cycler.
 * SSR and no-JS get the first phrase in full. The loop only arms when
 * motion is allowed, the line is on-screen and the tab is visible, so it
 * never burns cycles in a background tab. Screen readers get one static
 * sentence instead of a keystroke stream.
 */
export function Typeline() {
  const [len, setLen] = useState(typeline[0].length);
  const [phase, setPhase] = useState<Phase>("deleting"); // wipe the SSR text, then cycle
  const [armed, setArmed] = useState(false);
  const hostRef = useRef<HTMLParagraphElement>(null);
  const inViewRef = useRef(true);
  const phraseIdx = useRef(0);

  // Arm on: motion allowed + on-screen + tab visible
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () =>
      setArmed(!mq.matches && inViewRef.current && document.visibilityState === "visible");
    const io = new IntersectionObserver(([entry]) => {
      inViewRef.current = entry.isIntersecting;
      sync();
    });
    if (hostRef.current) io.observe(hostRef.current);
    document.addEventListener("visibilitychange", sync);
    mq.addEventListener("change", sync);
    sync();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      mq.removeEventListener("change", sync);
    };
  }, []);

  // Type → hold → wipe → next phrase. One timeout per step, always cleaned up.
  useEffect(() => {
    if (!armed) return;
    const phrase = typeline[phraseIdx.current];
    let t: number;
    if (phase === "typing") {
      t =
        len < phrase.length
          ? window.setTimeout(() => setLen(len + 1), 34 + Math.random() * 52) // keystroke jitter
          : window.setTimeout(() => setPhase("deleting"), 2200); // hold the full phrase
    } else {
      t =
        len > 0
          ? window.setTimeout(() => setLen(len - 1), 14) // fast wipe
          : window.setTimeout(() => {
              phraseIdx.current = (phraseIdx.current + 1) % typeline.length;
              setPhase("typing");
            }, 380); // beat before the next phrase lands
    }
    return () => window.clearTimeout(t);
  }, [armed, len, phase]);

  const phrase = typeline[phraseIdx.current];
  const shown = armed ? phrase.slice(0, len) : phrase;
  const typing = armed && phase === "typing" && len < phrase.length;

  return (
    <p
      ref={hostRef}
      className="min-h-[1.7em] text-[17px] font-medium tracking-[-0.01em] text-ink sm:text-lg"
    >
      <span className="sr-only">
        Build towers, claim the mandate, enshrine the Mustika — the game of ABU Robocon 2027.
      </span>
      <span aria-hidden="true">
        {shown.split("").map((ch, i) => (
          <span key={i} className="typeline-char">
            {ch === " " ? " " : ch}
          </span>
        ))}
        <span className="typeline-caret" data-solid={typing || undefined} />
      </span>
    </p>
  );
}
