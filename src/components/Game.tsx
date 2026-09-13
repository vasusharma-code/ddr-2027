import { contest, game } from "@/content/site";

/** Game — the 2027 game concept as an Apple-keynote bento grid. */
export function Game() {
  return (
    <section aria-labelledby="game-heading" className="section">
      <div className="container-apple">
        <div className="reveal max-w-[46ch]">
          <p className="eyebrow mb-4">The game</p>
          <h2 id="game-heading" className="title-section mb-5">
            {contest.theme}
          </h2>
          <p className="body-copy">{game.concept}</p>
          <p className="mt-4 text-[15px] font-medium tracking-[-0.01em] text-ink">
            {game.match}
          </p>
        </div>

        {/* Bento grid — reveal per card, never on the tall wrapper (a wrapper
            taller than the viewport stalls the scroll-driven animation and
            leaves early cards at partial opacity) */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Concept — spans full width on desktop */}
          <div className="reveal card card-lift relative overflow-hidden bg-ink p-8 text-white md:col-span-2 lg:col-span-3">
            <div
              className="orb right-[-6%] top-[-40%] h-[340px] w-[340px]"
              style={{
                background:
                  "radial-gradient(circle at 40% 60%, rgba(0,113,227,0.35), transparent 65%)",
              }}
              aria-hidden="true"
            />
            <div className="relative max-w-[52ch]">
              <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-white/50">
                The objective
              </p>
              <p className="mt-3 text-pretty text-2xl font-semibold leading-snug tracking-[-0.02em] sm:text-3xl">
                Build the temple towers. Claim the{" "}
                <span className="text-[#6db2ff]">Sanctuary Mandate</span>. Enshrine the{" "}
                <span className="text-[#ffbf5e]">Mustika</span>.
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-white/60">
                {game.mandate.detail} The full three minutes are always played — every block
                counts until the buzzer.
              </p>
            </div>
          </div>

          {/* Robots */}
          {game.robots.map((robot) => (
            <div key={robot.name} className="reveal card card-lift p-7">
              <span className="glass-chip inline-flex h-10 w-10 items-center justify-center rounded-md text-accent">
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="4.5" y="7.5" width="11" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M10 7.5V4.5M8.3 15.5v2M11.7 15.5v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="8" cy="11.5" r="1.1" fill="currentColor" />
                  <circle cx="12" cy="11.5" r="1.1" fill="currentColor" />
                </svg>
              </span>
              <h3 className="mt-4 text-lg font-semibold tracking-[-0.017em] text-ink">
                {robot.name}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{robot.detail}</p>
            </div>
          ))}

          {/* Mandate card */}
          <div className="reveal card card-lift bg-accent-soft p-7">
            <span className="text-[13px] font-medium uppercase tracking-[0.08em] text-accent">
              Unlock
            </span>
            <h3 className="mt-3 text-lg font-semibold tracking-[-0.017em] text-ink">
              {game.mandate.name}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink-2">
              A Complete Tower is 2 Earth Blocks + 1 Sky Block, team color up. Towers in the
              Shared Area count double duty.
            </p>
          </div>

          {/* Objects with points — spans full width */}
          {game.objects.map((object) => (
            <div
              key={object.name}
              className="reveal card card-lift flex items-start justify-between gap-4 p-7"
            >
              <div className="max-w-[34ch]">
                <h3 className="text-lg font-semibold tracking-[-0.017em] text-ink">
                  {object.name}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{object.detail}</p>
              </div>
              <div className="shrink-0 text-right">
                <p className="num-tabular text-3xl font-semibold tracking-[-0.02em] text-accent">
                  {object.points}
                </p>
                <p className="text-[12px] text-ink-2">points</p>
              </div>
            </div>
          ))}

          {/* Constraints */}
          <div className="reveal card p-7 md:col-span-2 lg:col-span-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.08em] text-ink-2">
              Robot constraints
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {game.constraints.map((rule) => (
                <li
                  key={rule}
                  className="rounded-pill bg-surface-alt px-3.5 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-ink"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
