import { preregistration } from "@/content/site";

/**
 * DD Robocon 2027 pre-registration — one compact tile on a quiet band
 * between the hero and the announcements: what is open, until when, and the
 * organizer's form. Server component, zero JS. Entrance is the shared
 * `.reveal` system; the button carries the liquid, press, and focus motion.
 */
export function Preregister() {
  return (
    <section
      id="preregister"
      aria-labelledby="preregister-heading"
      className="relative overflow-hidden bg-surface-alt"
    >
      <div className="container-apple py-[clamp(1.75rem,4vh,2.75rem)]">
        <div className="reveal card flex flex-col gap-x-10 gap-y-6 rounded-panel px-5 py-6 sm:px-8 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <p className="eyebrow">{preregistration.eyebrow}</p>
            <h2
              id="preregister-heading"
              className="mt-2 text-balance text-[clamp(1.375rem,1.1rem+1.2vw,1.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-ink"
            >
              {preregistration.title}
            </h2>
            <p className="num-tabular mt-1.5 text-[1.0625rem] italic leading-normal text-ink">
              <del className="block text-dates-gray decoration-2">
                {preregistration.previousNote}
              </del>
              <span className="block">{preregistration.note}</span>
            </p>
            <p className="mt-2 max-w-[62ch] text-base italic leading-relaxed text-dates-gray">
              {preregistration.extensionNote}
            </p>
          </div>

          <a
            href={preregistration.register}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-liquid w-full shrink-0 sm:w-auto sm:self-start lg:self-center"
          >
            {preregistration.registerLabel}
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
    </section>
  );
}
