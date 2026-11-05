import Image from "next/image";
import { newsletter } from "@/content/newsletter";

/**
 * Closing — newsletter page 4: the DD-ROBOCON 2026 result bracket, the
 * organizers' desk on its lavender panel, the video links in the print blue,
 * contacts beside the sponsor row, and the compiler's credit line.
 */
export function Closing() {
  const { results, desk, videos, contacts, sponsors, credit } = newsletter;
  return (
    <div className="px-[clamp(20px,4.5vw,44px)] pb-[clamp(30px,5vw,50px)] pt-[clamp(26px,4vw,40px)]">
      <figure className="reveal min-w-0">
        <Image
          src={results.src}
          alt={results.alt}
          width={results.width}
          height={results.height}
          sizes="(min-width: 1130px) 1050px, 94vw"
          className="w-full rounded-xl shadow-sm"
        />
      </figure>

      {/* From the Desk of Organizers */}
      <h2 className="reveal paper-display mt-[clamp(1.9rem,4vw,2.9rem)] text-center text-[clamp(1.15rem,2.6vw,1.5rem)] italic text-paper-navy">
        {desk.heading}
      </h2>
      <div className="reveal mt-4 rounded-2xl bg-paper-desk px-[clamp(18px,3.4vw,32px)] py-[clamp(16px,3vw,26px)]">
        <p className="paper-serif paper-justify text-[clamp(0.88rem,0.84rem+0.25vw,0.98rem)] leading-[1.62] text-ink">
          {desk.text}
        </p>
      </div>

      {/* Video links — DM Serif, print blue. URLs wrap (break-all) so their
          no-space text can never push the sheet past the viewport. */}
      <dl className="reveal mt-[clamp(1.5rem,3vw,2.25rem)] space-y-2">
        {videos.map((video) => (
          <div key={video.url} className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
            <dt className="paper-display shrink-0 text-[clamp(0.85rem,1.8vw,0.98rem)] italic text-ink">
              {video.label}
            </dt>
            <dd className="min-w-0 break-all">
              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="paper-link paper-display text-[clamp(0.85rem,1.8vw,0.98rem)]"
              >
                {video.url}
              </a>
            </dd>
          </div>
        ))}
      </dl>

      {/* Contacts beside sponsors */}
      <div className="mt-[clamp(1.9rem,4vw,2.9rem)] grid items-start gap-9 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <dl className="reveal paper-serif min-w-0 space-y-3.5 text-[0.92rem] leading-[1.5] text-ink">
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-bold">Website:</dt>
            <dd className="min-w-0 break-all">
              <a
                href={contacts.website}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg underline-offset-4 transition-colors duration-200 hover:text-paper-link hover:underline"
              >
                {contacts.website}
              </a>
            </dd>
          </div>
          <div className="flex flex-wrap gap-x-2">
            <dt className="font-bold">Email Id:</dt>
            <dd>
              <a
                href={`mailto:${contacts.email}`}
                className="rounded-lg underline-offset-4 transition-colors duration-200 hover:text-paper-link hover:underline"
              >
                {contacts.email}
              </a>
              <span className="mt-1 block text-[0.8rem] text-ink-2">{contacts.emailNote}</span>
            </dd>
          </div>
          <div>
            <dt className="font-bold">Office Address:</dt>
            <dd className="mt-1 max-w-[46ch]">{contacts.office}</dd>
          </div>
        </dl>

        <div className="reveal min-w-0">
          <h3 className="paper-display text-center text-[clamp(1.02rem,2.4vw,1.25rem)] italic text-paper-navy">
            {sponsors.heading}
          </h3>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
            {sponsors.logos.map((logo) => (
              <li key={logo.name} className="flex items-center">
                <Image
                  src={logo.src}
                  alt={`${logo.name} — DD-Robocon 2026 sponsor`}
                  width={logo.width}
                  height={logo.height}
                  sizes="120px"
                  className="h-9 w-auto object-contain opacity-90 transition-opacity duration-200 hover:opacity-100 sm:h-10"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="reveal paper-serif mt-[clamp(1.9rem,4vw,2.9rem)] text-center text-[0.82rem] font-bold leading-relaxed text-ink">
        {credit}
      </p>
    </div>
  );
}
