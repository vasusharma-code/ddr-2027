import type { CSSProperties } from "react";
import { contest, site } from "@/content/site";
import { Typeline } from "./Typeline";

/**
 * Hero — server-rendered, zero JS. One-shot CSS mask reveal on load,
 * ambient liquid orbs + the blueprint grid carried from DD Robocon identity.
 */
export function Hero() {
  return (
    <section
      id="top"
      aria-label="DD Robocon 2027"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-[calc(var(--nav-h)+48px)] pb-20"
    >
      {/* Blueprint grid — engineering-drawing signature */}
      <div className="blueprint absolute inset-0" aria-hidden="true" />

      {/* Ambient liquid orbs */}
      <div className="absolute inset-0" aria-hidden="true">
        <div
          className="orb left-[-10%] top-[-12%] h-[46vw] w-[46vw] max-h-[560px] max-w-[560px]"
          style={{ background: "radial-gradient(circle at 35% 35%, rgba(0,113,227,0.16), transparent 65%)" }}
        />
        <div
          className="orb right-[-14%] top-[18%] h-[40vw] w-[40vw] max-h-[480px] max-w-[480px]"
          style={{
            background: "radial-gradient(circle at 60% 40%, rgba(210,130,30,0.12), transparent 65%)",
            animationDelay: "-8s",
            animationDuration: "28s",
          }}
        />
        <div
          className="orb bottom-[-16%] left-[28%] h-[42vw] w-[42vw] max-h-[520px] max-w-[520px]"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(88,86,214,0.08), transparent 65%)",
            animationDelay: "-16s",
            animationDuration: "32s",
          }}
        />
      </div>

      <div className="container-apple relative">
        {/* Eyebrow chip */}
        <p className="fade-in mb-7" style={{ "--line-delay": "0ms" } as CSSProperties}>
          <span className="glass-chip inline-flex items-center gap-2 rounded-pill px-4 py-2 text-[13px] font-medium tracking-[-0.01em] text-ink-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            ABU Robocon 2027 · Solo, Indonesia
          </span>
        </p>

        {/* Display headline — mask reveal per line */}
        <h1 className="display-hero mb-8">
          <span className="mask-line" style={{ "--line-delay": "80ms" } as CSSProperties}>
            <span>India&apos;s arena.</span>
          </span>
          <span className="mask-line" style={{ "--line-delay": "180ms" } as CSSProperties}>
            <span>
              The world&apos;s <span className="text-accent">stage.</span>
            </span>
          </span>
        </h1>

        {/* Typed phrase cycler — the verbs of the game, landing key by key */}
        <div className="fade-in mb-7" style={{ "--line-delay": "280ms" } as CSSProperties}>
          <Typeline />
        </div>

        <p className="fade-in lede max-w-[42ch]" style={{ "--line-delay": "380ms" } as CSSProperties}>
          India&apos;s national robotics championship. One team earns the right to
          represent the country at{" "}
          <strong className="font-semibold text-ink">
            &ldquo;{contest.theme}&rdquo;
          </strong>{" "}
          — {contest.title}, {contest.contestDayShort}.
        </p>

        {/* CTAs */}
        <div
          className="fade-in mt-10 flex flex-wrap items-center gap-3"
          style={{ "--line-delay": "420ms" } as CSSProperties}
        >
          <a
            href={site.links.rulebook}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-liquid"
          >
            Read the Rulebook
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
          <a
            href={site.links.trailer}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary btn-liquid"
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
              <path d="M6.6 5.6l4 2.4-4 2.4V5.6z" fill="currentColor" />
            </svg>
            Watch the trailer
          </a>
        </div>

        {/* Fact chips */}
        <dl
          className="fade-in mt-14 flex flex-wrap gap-2.5"
          style={{ "--line-delay": "520ms" } as CSSProperties}
          aria-label="Contest facts"
        >
          {[
            { term: "Contest day", value: contest.contestDayShort },
            { term: "Venue", value: "Edutorium UMS, Solo" },
            { term: "Game", value: contest.theme },
            { term: "Rulebook", value: "v1.1 · out now" },
          ].map((fact) => (
            <div
              key={fact.term}
              className="glass-chip card-lift flex min-h-11 items-center gap-2.5 rounded-pill px-4 py-2"
            >
              <dt className="text-[13px] text-ink-2">{fact.term}</dt>
              <dd className="num-tabular text-[13px] font-semibold tracking-[-0.01em] text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>

        <p
          className="fade-in mt-6 text-[13px] text-ink-2"
          style={{ "--line-delay": "600ms" } as CSSProperties}
        >
          India edition dates &amp; registration — {site.indiaEdition.status.toLowerCase()}.
        </p>
      </div>
    </section>
  );
}
