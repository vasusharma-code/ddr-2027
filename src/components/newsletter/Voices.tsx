import Image from "next/image";
import { newsletter } from "@/content/newsletter";

/** Panel offsets that keep the print collage's staggered rhythm. */
const PANEL_ALIGN: Record<string, string> = {
  blue: "md:ml-auto md:w-[79%]",
  pink: "md:w-[74%]",
  lime: "md:mx-auto md:w-[87%]",
};

const PANEL_TONE: Record<string, string> = {
  blue: "bg-paper-quote-blue",
  pink: "bg-paper-quote-pink",
  lime: "bg-paper-quote-lime",
};

/**
 * Voices — newsletter page 3: the volunteers story (set in navy, as printed)
 * beside the committee photo, then the three comment panels — blue, pink and
 * lime — each with its attribution line centered below, like the PDF.
 */
export function Voices() {
  const { volunteers, voices } = newsletter;
  return (
    <div className="px-[clamp(20px,4.5vw,44px)] pb-[clamp(28px,5vw,48px)] pt-[clamp(26px,4vw,40px)]">
      <h2 className="reveal paper-display text-[clamp(1.2rem,2.8vw,1.65rem)] italic leading-[1.2] text-paper-navy">
        {volunteers.heading}
      </h2>
      <p className="reveal paper-serif paper-justify mt-4 text-[clamp(0.88rem,0.84rem+0.25vw,0.98rem)] leading-[1.6] text-paper-navy">
        {volunteers.text}
      </p>

      {/* Voices intro beside the committee photo */}
      <div className="mt-[clamp(1.5rem,3vw,2.25rem)] grid items-start gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,52%)]">
        <div className="min-w-0">
          <h3 className="reveal paper-display text-[clamp(1.02rem,2.4vw,1.25rem)] italic leading-[1.25] text-paper-navy">
            {voices.heading.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
          <p className="reveal paper-serif paper-justify mt-3.5 text-[clamp(0.85rem,0.8rem+0.25vw,0.95rem)] leading-[1.58] text-ink">
            {voices.intro}
          </p>
        </div>
        <figure className="reveal min-w-0">
          <Image
            src={volunteers.photo.src}
            alt={volunteers.photo.alt}
            width={volunteers.photo.width}
            height={volunteers.photo.height}
            sizes="(min-width: 768px) 50vw, 92vw"
            className="w-full rounded-xl shadow-sm"
          />
          <figcaption className="paper-display mx-auto mt-2 text-center text-[0.82rem] italic leading-snug text-ink">
            {volunteers.photo.caption}
          </figcaption>
        </figure>
      </div>

      {/* The three comment panels */}
      <div className="mt-[clamp(1.75rem,3.5vw,2.5rem)] space-y-[clamp(1.4rem,3vw,2.1rem)]">
        {voices.quotes.map((quote) => (
          <figure key={quote.attribution} className={`reveal ${PANEL_ALIGN[quote.tone]}`}>
            <blockquote
              className={`rounded-2xl px-[clamp(18px,3.2vw,30px)] py-[clamp(14px,2.6vw,22px)] shadow-sm ${PANEL_TONE[quote.tone]}`}
            >
              <p className="paper-serif paper-justify text-[clamp(0.85rem,0.8rem+0.25vw,0.95rem)] leading-[1.58] text-ink">
                {quote.text}
              </p>
            </blockquote>
            <figcaption className="paper-serif mt-2.5 text-center text-[0.78rem] font-bold italic text-ink">
              {quote.attribution}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
