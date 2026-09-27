import type { CSSProperties } from "react";
import Image from "next/image";
import { home } from "@/content/site";

/**
 * Hero — rebuilt to the organizer's design PDF (UI folder, pages 1–3):
 * grid-paper ground, blue eyebrow, two-line display title with “Mustika” in
 * the PDF blue, two body paragraphs, and the official Mustika Nusantara
 * artwork on the right. Server-rendered, zero JS; entrance motion is the
 * CSS mask/fade system in globals.css.
 */
export function Hero() {
  return (
    <section id="top" aria-label="DD Robocon 2027" className="grid-paper relative overflow-hidden">
      <div className="mx-auto w-full max-w-[1464px] px-[clamp(20px,2.8vw,40px)] pb-[clamp(64px,9vh,100px)] pt-[calc(var(--nav-h)+clamp(48px,8vh,84px))]">
        <div className="grid items-center gap-[clamp(2.5rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,780px)_minmax(260px,1fr)] lg:gap-14">
          {/* Copy column — verbatim from the PDF */}
          <div>
            <p
              className="fade-in text-[13px] font-bold uppercase tracking-[0.11em] text-brand-blue sm:text-[15px] lg:text-[1.1875rem]"
              style={{ "--line-delay": "0ms" } as CSSProperties}
            >
              {home.eyebrow}
            </p>

            <h1 className="mt-5 text-[clamp(2.5rem,4.75vw,4.35rem)] font-bold leading-[1.09] tracking-[-0.02em] text-ink">
              {home.titleLines.map((line, i) => (
                <span
                  key={line.text}
                  className="mask-line"
                  style={{ "--line-delay": `${100 + i * 120}ms` } as CSSProperties}
                >
                  <span>
                    {line.text}
                    {line.accent && <span className="text-brand-blue">{line.accent}</span>}
                  </span>
                </span>
              ))}
            </h1>

            {home.paragraphs.map((paragraph, i) => (
              <p
                key={i}
                className="fade-in mt-14 max-w-[47.5rem] text-[clamp(1rem,0.95rem+0.3vw,1.25rem)] leading-[1.4] tracking-[-0.012em] text-ink"
                style={{ "--line-delay": `${340 + i * 140}ms` } as CSSProperties}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Official theme artwork — white ground as in the PDF */}
          <div
            className="fade-in relative"
            style={{ "--line-delay": "260ms" } as CSSProperties}
          >
            <Image
              src={home.heroArt.src}
              alt={home.heroArt.alt}
              width={home.heroArt.width}
              height={home.heroArt.height}
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
