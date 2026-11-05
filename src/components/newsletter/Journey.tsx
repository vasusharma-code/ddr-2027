import Image from "next/image";
import { Fragment } from "react";
import { newsletter } from "@/content/newsletter";

/** The two names the PDF sets in bold inside the winner copy. */
const BOLD_NAMES = ["LD College of Engineering", "MIT World Peace University (MIT-WPU)"];

function boldNames(text: string) {
  const pattern = new RegExp(`(${BOLD_NAMES.map((n) => n.replace(/[()]/g, "\\$&")).join("|")})`, "g");
  return text.split(pattern).map((part, i) =>
    BOLD_NAMES.includes(part) ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>
  );
}

/** Caption under newsletter photos — small DM Serif italics, centered. */
function Caption({ children }: { children: string }) {
  return (
    <figcaption className="paper-display mx-auto mt-2 text-center text-[0.82rem] italic leading-snug text-ink">
      {children}
    </figcaption>
  );
}

/**
 * Journey — newsletter page 2: the 77 → 70 → 50 → 43 → 39 road to the finals
 * on sage panels, the national winner beside the stage photo, and Team LDCE
 * at the international stage beside the Hong Kong photo.
 */
export function Journey() {
  const { journey, winner, international } = newsletter;
  return (
    <div className="px-[clamp(20px,4.5vw,44px)] pb-[clamp(28px,5vw,48px)] pt-[clamp(26px,4vw,40px)]">
      <h2 className="reveal paper-display text-center text-[clamp(1.45rem,3.4vw,2.05rem)] italic leading-[1.15] text-paper-navy">
        {journey.heading}
      </h2>
      <p className="reveal paper-serif mt-2.5 text-center text-[clamp(0.85rem,1.8vw,0.98rem)] text-ink">
        {journey.lede}
      </p>

      {/* Stage panels */}
      <div className="mt-[clamp(1.5rem,3vw,2.25rem)] space-y-[clamp(0.75rem,1.6vw,1.1rem)]">
        {journey.stages.map((stage) => (
          <p
            key={stage.label}
            className="reveal paper-serif paper-justify rounded-[14px] bg-paper-stage px-[clamp(16px,3vw,26px)] py-[clamp(12px,2.2vw,18px)] text-[clamp(0.85rem,0.8rem+0.25vw,0.98rem)] leading-[1.58] text-ink"
          >
            <strong>{stage.label}</strong>
            {stage.text}
          </p>
        ))}
      </div>

      {/* National winner — text beside the stage photo */}
      <div className="mt-[clamp(2rem,4vw,3rem)] grid items-start gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,54%)]">
        <div className="min-w-0">
          <h3 className="reveal paper-display text-[clamp(1.15rem,2.6vw,1.5rem)] leading-[1.2] text-paper-navy">
            {winner.heading}
          </h3>
          {winner.paragraphs.map((paragraph, i) => (
            <p
              key={i}
              className="reveal paper-serif paper-justify mt-4 text-[clamp(0.9rem,0.85rem+0.25vw,1rem)] leading-[1.6] text-ink"
            >
              {boldNames(paragraph)}
            </p>
          ))}
        </div>
        <figure className="reveal min-w-0">
          <Image
            src={winner.photo.src}
            alt={winner.photo.alt}
            width={winner.photo.width}
            height={winner.photo.height}
            sizes="(min-width: 768px) 52vw, 92vw"
            className="w-full rounded-xl shadow-sm"
          />
          <Caption>{winner.photo.caption}</Caption>
        </figure>
      </div>

      {/* International stage */}
      <div className="mt-[clamp(2rem,4vw,3rem)] grid items-start gap-7 md:grid-cols-[minmax(0,1fr)_minmax(0,56%)]">
        <div className="min-w-0">
          <h3 className="reveal paper-display text-[clamp(1.15rem,2.6vw,1.4rem)] leading-[1.2] text-paper-navy">
            {international.heading}
          </h3>
          <p className="reveal paper-serif paper-justify mt-4 text-[clamp(0.9rem,0.85rem+0.25vw,1rem)] leading-[1.6] text-ink">
            {international.text}
          </p>
        </div>
        <figure className="reveal min-w-0">
          <Image
            src={international.photo.src}
            alt={international.photo.alt}
            width={international.photo.width}
            height={international.photo.height}
            sizes="(min-width: 768px) 54vw, 92vw"
            className="w-full rounded-xl shadow-sm"
          />
          <Caption>{international.photo.caption}</Caption>
        </figure>
      </div>
    </div>
  );
}
