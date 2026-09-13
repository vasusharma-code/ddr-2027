import { awards, contest, schedule, site } from "@/content/site";

/** Timeline — the ABU Robocon 2027 week in Solo, plus what's at stake. */
export function Timeline() {
  return (
    <section aria-labelledby="timeline-heading" className="section bg-surface-alt">
      <div className="container-apple">
        <div className="reveal max-w-[46ch]">
          <p className="eyebrow mb-4">ABU Robocon 2027 · Official dates</p>
          <h2 id="timeline-heading" className="title-section mb-5">
            One week in Solo.
          </h2>
          <p className="body-copy">
            These are the official {contest.title} international dates — the Asia-Pacific
            week hosted in {contest.host}. India&apos;s national qualifier runs on its own
            DD Robocon 2027 calendar, announced separately.
          </p>
        </div>

        {/* Schedule — explicitly ABU Robocon 2027, the international week */}
        <p className="reveal mt-14 text-[13px] font-medium uppercase tracking-[0.06em] text-ink-2">
          ABU Robocon 2027 — international week · Solo, Indonesia
        </p>
        {/* Reveal per row, not on the tall list wrapper */}
        <ol className="mt-2 max-w-3xl">
          {schedule.map((day) => (
            <li key={day.date} className="reveal">
              <div
                className={`flex items-baseline gap-5 border-b border-hairline py-5 transition-colors duration-200 sm:gap-8 ${
                  day.highlight ? "border-transparent" : ""
                }`}
              >
                <span
                  className={`num-tabular w-24 shrink-0 text-[15px] font-semibold tracking-[-0.01em] sm:w-28 ${
                    day.highlight ? "text-accent" : "text-ink-2"
                  }`}
                >
                  {day.date}
                </span>
                <span
                  className={`text-[15px] leading-relaxed sm:text-base ${
                    day.highlight ? "font-semibold text-ink" : "text-ink-2"
                  }`}
                >
                  {day.event}
                  {day.highlight && (
                    <span className="ml-3 inline-flex items-center rounded-pill bg-accent px-2.5 py-0.5 align-[2px] text-[11px] font-semibold uppercase tracking-[0.05em] text-white">
                      Contest day
                    </span>
                  )}
                </span>
              </div>
            </li>
          ))}
        </ol>

        {/* India note */}
        <div className="reveal mt-8 max-w-3xl">
          <div className="glass-chip card-lift flex flex-wrap items-center justify-between gap-4 rounded-panel p-6">
            <div>
              <p className="text-[15px] font-semibold tracking-[-0.01em] text-ink">
                DD Robocon 2027 — India edition
              </p>
              <p className="mt-1 text-[14px] text-ink-2">{site.indiaEdition.note}</p>
            </div>
            <span className="rounded-pill bg-surface-alt px-3.5 py-1.5 text-[13px] font-medium text-ink-2">
              {site.indiaEdition.status}
            </span>
          </div>
        </div>

        {/* Awards */}
        <div className="reveal mt-16">
          <p className="mb-5 text-[13px] font-medium uppercase tracking-[0.06em] text-ink-2">
            What&apos;s at stake
          </p>
          <ul className="flex flex-wrap gap-2">
            {awards.map((award) => (
              <li
                key={award}
                className="card card-lift px-4 py-2.5 text-[14px] font-medium tracking-[-0.01em] text-ink"
              >
                {award}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
