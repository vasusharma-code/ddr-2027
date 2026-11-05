import Image from "next/image";
import Link from "next/link";
import { session } from "@/content/site";

/**
 * Student Interaction Session — the organizer's announcement poster
 * (UI/Introduction to DD ROBOCON 2027.png) presented as a pinned print beside
 * the session facts and the registration CTA (the poster's QR target).
 * Copy is verbatim from the poster.
 */
export function SessionAnnounce() {
  return (
    <section
      id="session"
      aria-labelledby="session-heading"
      className="relative overflow-hidden"
    >
      <div className="container-apple grid items-center gap-[clamp(2.25rem,4.5vw,3.5rem)] py-[clamp(64px,9vh,110px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(280px,0.9fr)]">
        {/* Session facts */}
        <div className="reveal min-w-0">
          <p className="eyebrow text-brand-red">{session.eyebrow}</p>
          <p className="paper-display mt-3 text-[clamp(1.25rem,2.8vw,1.7rem)] italic leading-snug text-brand-red">
            {session.script}
          </p>
          <h2
            id="session-heading"
            className="mt-2 text-[clamp(1.9rem,1.2rem+3.4vw,3.1rem)] font-bold leading-[1.08] tracking-[-0.02em] text-paper-navy"
          >
            {session.title}
          </h2>

          <dl className="mt-7 grid gap-x-8 gap-y-4 sm:grid-cols-3 sm:gap-y-5">
            {session.details.map((detail) => (
              <div key={detail.label} className="border-l-2 border-hairline pl-4">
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
              href={session.register}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-liquid"
            >
              {session.registerLabel}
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
            <Link href="/newsletter" className="btn btn-secondary btn-liquid">
              Read the newsletter
            </Link>
          </div>
        </div>

        {/* The poster — a pinned print */}
        <figure className="reveal mx-auto min-w-0 w-full max-w-[420px]">
          <div className="card card-lift rotate-[-1.6deg] rounded-2xl p-2.5">
            <Image
              src={session.poster.src}
              alt={session.poster.alt}
              width={session.poster.width}
              height={session.poster.height}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="h-auto w-full rounded-xl"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
