import { contest, site } from "@/content/site";

/** Rulebook — the primary download moment of the site. */
export function Rulebook() {
  return (
    <section aria-labelledby="rulebook-heading" className="section">
      <div className="container-apple">
        <div className="reveal max-w-[46ch]">
          <p className="eyebrow mb-4">Start here</p>
          <h2 id="rulebook-heading" className="title-section mb-5">
            The rulebook is out.
          </h2>
          <p className="body-copy">
            Every dimension, every score, every violation — the complete game in one PDF.
            National contests follow the official {contest.rulebookVersion}.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {/* Rulebook card */}
          <a
            href={site.links.rulebook}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal card card-lift group flex items-center gap-6 p-7 sm:p-8"
          >
            <span className="glass-chip flex h-16 w-16 shrink-0 items-center justify-center rounded-lg text-accent">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M12 3v11m0 0l-4-4m4 4l4-4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-xl font-semibold tracking-[-0.02em] text-ink">
                {contest.rulebookVersion}
              </p>
              <p className="mt-1 text-[15px] text-ink-2">
                28 pages · PDF · official ABU Robocon 2027 rules
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                Download the PDF
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>
          </a>

          {/* Rule questions card */}
          <a
            href={site.links.ruleQuestions}
            target="_blank"
            rel="noopener noreferrer"
            className="reveal card card-lift group flex items-center gap-6 p-7 sm:p-8"
          >
            <span className="glass-chip flex h-16 w-16 shrink-0 items-center justify-center rounded-lg text-accent">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M20 12a8 8 0 10-3.1 6.3L20 19l-.6-3.2A7.93 7.93 0 0020 12z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.6 9.3a2.5 2.5 0 014.87.8c0 1.7-2.4 2.1-2.4 3.4"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="16.4" r="0.9" fill="currentColor" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-xl font-semibold tracking-[-0.02em] text-ink">
                Questions on a rule?
              </p>
              <p className="mt-1 text-[15px] text-ink-2">
                Put them to the international committee — up to three per submission.
              </p>
              <p className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium text-accent">
                Open the rule question form
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 12 12"
                  fill="none"
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
