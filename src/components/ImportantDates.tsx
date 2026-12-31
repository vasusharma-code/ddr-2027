import Image from "next/image";
import { home, importantDates } from "@/content/site";

/**
 * Important Dates — rebuilt to the organizer's design PDF (page 4): the
 * DD Robocon logo lockup, the red “Important Dates” heading, and the six
 * India-edition milestones as a centered 3×2 grid on the grid-paper ground,
 * mirroring the 2026 site's milestone structure with the 2027 calendar.
 * `showLogo` drops the lockup on the standalone page, where the navbar
 * already carries the identity.
 */
export function ImportantDates({ showLogo = true }: { showLogo?: boolean }) {
  return (
    <section
      id="dates"
      aria-labelledby="important-dates-heading"
      className="grid-paper relative overflow-hidden"
    >
      <div className="mx-auto w-full max-w-[1000px] px-[var(--gutter)] pb-[clamp(64px,9vh,100px)] pt-[clamp(56px,8vh,88px)]">
        {/* Logo lockup — as in the PDF, centered above the heading */}
        {showLogo && (
          <div className="reveal mx-auto w-full max-w-[min(86vw,34.5rem)]">
            <Image
              src={home.logo.src}
              alt={home.logo.alt}
              width={home.logo.width}
              height={home.logo.height}
              sizes="(min-width: 768px) 552px, 86vw"
              className="mx-auto h-auto w-full"
            />
          </div>
        )}

        <h2
          id="important-dates-heading"
          className={`reveal text-center text-[clamp(2rem,1.3rem+2.8vw,2.85rem)] font-bold tracking-[-0.02em] text-brand-red ${showLogo ? "mt-5" : ""}`}
        >
          Important Dates
        </h2>

        {/* Six milestones — 3×2 centered grid */}
        <ul className="mx-auto mt-[clamp(2.75rem,4.2vw,3.75rem)] grid max-w-[880px] grid-cols-1 gap-x-12 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-20 lg:gap-y-[4rem]">
          {importantDates.map((item) => (
            <li key={item.description} className="reveal text-center">
              {"updated" in item && item.updated && (
                <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-brand-red">
                  Updated
                </p>
              )}
              {"previousDay" in item && item.previousDay && (
                <p className="mb-1 text-[clamp(0.95rem,0.9rem+0.25vw,1.125rem)] font-semibold text-dates-gray line-through decoration-2">
                  <del>
                    {item.previousDay}
                    {"previousOrdinal" in item && item.previousOrdinal && (
                      <sup className="text-[0.62em] font-bold leading-none">{item.previousOrdinal}</sup>
                    )}
                    {"previousDate" in item && item.previousDate}
                  </del>
                </p>
              )}
              <p className="text-[clamp(1.125rem,1rem+0.4vw,1.5rem)] font-bold leading-[1.2] text-ink">
                {item.day}
                {item.ordinal && (
                  <sup className="text-[0.62em] font-bold leading-none">{item.ordinal}</sup>
                )}
                {item.date}
              </p>
              <p className="mx-auto mt-3 max-w-[17ch] text-[clamp(0.95rem,0.9rem+0.25vw,1.25rem)] font-bold leading-[1.35] text-dates-gray">
                {item.description}
              </p>
              {"extensionNote" in item && item.extensionNote && (
                <p className="mx-auto mt-2 max-w-[36ch] text-base italic leading-relaxed text-dates-gray">
                  {item.extensionNote}
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
