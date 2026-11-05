import Image from "next/image";
import { newsletter } from "@/content/newsletter";

/** Workshops seal — the PDF's orange scalloped stamp, rebuilt as SVG + type. */
function WorkshopsSeal() {
  const { heading, text, note } = newsletter.workshops;
  return (
    <div className="reveal seal relative mx-auto aspect-square w-[min(78vw,340px)]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <path
          fill="var(--paper-seal)"
          d="M 94.0 50.0 Q 96.0 56.1 92.5 61.4 Q 92.9 67.8 88.1 72.0 Q 86.8 78.3 81.1 81.1 Q 78.3 86.8 72.0 88.1 Q 67.8 92.9 61.4 92.5 Q 56.1 96.0 50.0 94.0 Q 43.9 96.0 38.6 92.5 Q 32.2 92.9 28.0 88.1 Q 21.7 86.8 18.9 81.1 Q 13.2 78.3 11.9 72.0 Q 7.1 67.8 7.5 61.4 Q 4.0 56.1 6.0 50.0 Q 4.0 43.9 7.5 38.6 Q 7.1 32.2 11.9 28.0 Q 13.2 21.7 18.9 18.9 Q 21.7 13.2 28.0 11.9 Q 32.2 7.1 38.6 7.5 Q 43.9 4.0 50.0 6.0 Q 56.1 4.0 61.4 7.5 Q 67.8 7.1 72.0 11.9 Q 78.3 13.2 81.1 18.9 Q 86.8 21.7 88.1 28.0 Q 92.9 32.2 92.5 38.6 Q 96.0 43.9 94.0 50.0 Z"
        />
        <path
          fill="none"
          stroke="var(--paper-seal-deep)"
          strokeWidth="1.1"
          d="M 90.0 50.0 Q 91.6 55.5 88.6 60.4 Q 88.8 66.1 84.6 70.0 Q 83.3 75.6 78.3 78.3 Q 75.6 83.3 70.0 84.6 Q 66.1 88.8 60.4 88.6 Q 55.5 91.6 50.0 90.0 Q 44.5 91.6 39.6 88.6 Q 33.9 88.8 30.0 84.6 Q 24.4 83.3 21.7 78.3 Q 16.7 75.6 15.4 70.0 Q 11.2 66.1 11.4 60.4 Q 8.4 55.5 10.0 50.0 Q 8.4 44.5 11.4 39.6 Q 11.2 33.9 15.4 30.0 Q 16.7 24.4 21.7 21.7 Q 24.4 16.7 30.0 15.4 Q 33.9 11.2 39.6 11.4 Q 44.5 8.4 50.0 10.0 Q 55.5 8.4 60.4 11.4 Q 66.1 11.2 70.0 15.4 Q 75.6 16.7 78.3 21.7 Q 83.3 24.4 84.6 30.0 Q 88.8 33.9 88.6 39.6 Q 91.6 44.5 90.0 50.0 Z"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[19%] py-[15%] text-center">
        <p className="text-[clamp(0.8rem,2vw,0.95rem)] font-bold leading-tight text-paper-ink">{heading}</p>
        <p className="paper-serif mt-2.5 text-[clamp(0.66rem,1.6vw,0.78rem)] leading-[1.45] text-black">{text}</p>
        <p className="mt-3 text-[clamp(0.62rem,1.5vw,0.72rem)] font-bold leading-snug text-black">{note}</p>
      </div>
    </div>
  );
}

/**
 * Opening — newsletter page 1 below the masthead: the season intro, the
 * “Kung Fu Quest” panel beside the arena photo, the golden pill into 2027,
 * the key art beside the workshops seal, and the Robocon 2027 brief.
 */
export function Opening() {
  const { intro, kungFuQuest, arena, robocoon2027 } = newsletter;
  return (
    <div className="px-[clamp(20px,4.5vw,44px)] pb-[clamp(28px,5vw,48px)] pt-[clamp(22px,3.5vw,32px)]">
      <p className="reveal paper-serif paper-justify text-[clamp(0.95rem,0.9rem+0.25vw,1.05rem)] leading-[1.62] text-ink">
        {intro}
      </p>

      {/* Kung Fu Quest panel + arena photo, as in the PDF's two-column row */}
      <div className="mt-[clamp(1.5rem,3vw,2.25rem)] grid items-start gap-5 md:grid-cols-[minmax(0,46%)_minmax(0,1fr)] md:gap-7">
        <div className="reveal min-w-0 rounded-2xl bg-paper-pink p-[clamp(14px,2.5vw,22px)] shadow-sm">
          <Image
            src={kungFuQuest.banner.src}
            alt={kungFuQuest.banner.alt}
            width={kungFuQuest.banner.width}
            height={kungFuQuest.banner.height}
            sizes="(min-width: 768px) 24vw, 88vw"
            className="w-full rounded-lg"
          />
          <p className="paper-serif paper-justify mt-3.5 text-[clamp(0.85rem,0.8rem+0.25vw,0.98rem)] leading-[1.55] text-ink">
            {kungFuQuest.text}
          </p>
        </div>

        <figure className="reveal min-w-0">
          <Image
            src={arena.src}
            alt={arena.alt}
            width={arena.width}
            height={arena.height}
            sizes="(min-width: 768px) 52vw, 92vw"
            className="w-full rounded-xl shadow-sm"
          />
          <figcaption className="paper-serif mx-auto mt-2.5 max-w-[58ch] text-center text-[0.78rem] leading-[1.5] text-ink">
            {arena.caption}
          </figcaption>
        </figure>
      </div>

      {/* Golden pill — the pivot to Robocon 2027 */}
      <h2 className="reveal mx-auto mt-[clamp(1.75rem,3.5vw,2.5rem)] w-fit rounded-full bg-paper-pill px-[clamp(1.25rem,3vw,2rem)] py-2.5 text-center text-[clamp(0.85rem,1.9vw,1rem)] font-semibold text-black shadow-sm">
        {robocoon2027.pill}
      </h2>

      {/* Key art + workshops seal */}
      <div className="mt-[clamp(1.5rem,3vw,2.25rem)] grid items-center gap-7 md:grid-cols-2">
        <figure className="reveal min-w-0">
          <Image
            src={robocoon2027.art.src}
            alt={robocoon2027.art.alt}
            width={robocoon2027.art.width}
            height={robocoon2027.art.height}
            sizes="(min-width: 768px) 46vw, 92vw"
            className="w-full rounded-xl shadow-sm"
          />
        </figure>
        <WorkshopsSeal />
      </div>

      <p className="reveal paper-serif paper-justify mt-[clamp(1.5rem,3vw,2.25rem)] text-[clamp(0.95rem,0.9rem+0.25vw,1.05rem)] leading-[1.62] text-ink">
        {robocoon2027.text}
      </p>
    </div>
  );
}
