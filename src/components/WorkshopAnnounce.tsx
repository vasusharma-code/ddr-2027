import Image from "next/image";
import { workshop } from "@/content/site";

/**
 * Robotics workshop — the organizer's announcement poster
 * (UI/WhatsApp Image 2026-11-23 at 4.12.36 PM.jpeg) as a pinned print beside
 * the workshop facts and the pre-registration CTA (the poster's QR target),
 * with the poster's footer "follow for updates" link as the secondary action.
 * Mirrors SessionAnnounce (poster left, tilt reversed, wash ground) so the
 * two announcements read as a pair, not a repeat. Copy is verbatim.
 */
export function WorkshopAnnounce() {
  return (
    <section
      id="workshop"
      aria-labelledby="workshop-heading"
      className="paper-wash relative overflow-hidden"
    >
      <div className="container-apple grid items-center gap-[clamp(2.25rem,4.5vw,3.5rem)] py-[clamp(64px,9vh,110px)] lg:grid-cols-[minmax(280px,0.9fr)_minmax(0,1.05fr)]">
        {/* Workshop facts — first in DOM so mobile leads with the CTA */}
        <div className="reveal min-w-0">
          <p className="eyebrow">{workshop.eyebrow}</p>
          <p className="paper-display mt-3 text-[clamp(1.25rem,2.8vw,1.7rem)] italic leading-snug text-paper-navy">
            {workshop.script}
          </p>
          <h2
            id="workshop-heading"
            className="mt-2 text-balance text-[clamp(1.9rem,1.2rem+3.4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-paper-navy"
          >
            {workshop.title}
          </h2>
          <p className="lede mt-5 max-w-[52ch]">{workshop.lede}</p>

          <dl className="mt-7 grid gap-x-8 gap-y-4 rounded-xl border border-separator bg-surface/70 px-5 py-5 sm:grid-cols-3 sm:gap-y-5 sm:px-6">
            {workshop.details.map((detail) => (
              <div key={detail.label}>
                <dt className="text-[0.72rem] font-semibold uppercase tracking-[0.09em] text-ink-2">
                  {detail.label}
                </dt>
                <dd className="num-tabular mt-1 text-[clamp(0.98rem,0.92rem+0.3vw,1.15rem)] font-semibold leading-snug text-ink">
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex flex-wrap items-center gap-3.5">
            <a
              href={workshop.register}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-liquid"
            >
              {workshop.registerLabel}
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M3 9L9 3M9 3H4.5M9 3v4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href={workshop.follow}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-liquid"
            >
              {workshop.followLabel}
              <svg
                width="11"
                height="11"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
                className="shrink-0"
              >
                <path
                  d="M3 9L9 3M9 3H4.5M9 3v4.5"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        {/* The poster — a pinned print, mirrored to the session's */}
        <figure className="reveal mx-auto min-w-0 w-full max-w-[420px] lg:order-first">
          <div className="card card-lift rotate-[1.6deg] rounded-2xl p-2.5">
            <Image
              src={workshop.poster.src}
              alt={workshop.poster.alt}
              width={workshop.poster.width}
              height={workshop.poster.height}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
