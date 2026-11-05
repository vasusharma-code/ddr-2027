import Image from "next/image";
import { newsletter } from "@/content/newsletter";

type MastheadLogo = { name: string; src: string; width: number; height: number };

/**
 * Masthead — the newsletter's cover strip rebuilt from the PDF: the painted
 * robot sky as a full-bleed background, the institutional logo row on top,
 * and the translucent brush band carrying the wordmark, title and tagline in
 * navy. The band is in normal flow (the art is the absolutely-positioned
 * layer), so type and artwork can never collide at any width — on narrow
 * screens the art simply crops tighter to the robots, as in the PDF.
 */
export function Masthead() {
  const { art, logos } = newsletter.masthead;

  const logo = (l: MastheadLogo) => (
    <span
      key={l.name + l.src}
      className="flex items-center rounded-md bg-white/95 px-1.5 py-1 shadow-sm"
    >
      <Image
        src={l.src}
        alt={`${l.name} logo`}
        width={l.width}
        height={l.height}
        className="h-8 w-auto object-contain sm:h-9"
      />
    </span>
  );

  return (
    <header className="relative flex min-h-[clamp(300px,76vw,470px)] flex-col overflow-hidden">
      {/* Painted sky — covers the whole masthead, robots anchored to the bottom */}
      <Image
        src={art.src}
        alt={art.alt}
        fill
        priority
        sizes="(min-width: 1130px) 1098px, 100vw"
        className="object-cover object-bottom"
      />

      {/* Institutional logo row — white matte chips as in the PDF */}
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-x-4 gap-y-2 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="flex flex-wrap items-start gap-2">{logos.left.map((l) => logo(l))}</div>
        <div className="flex flex-wrap items-start justify-end gap-2">{logos.right.map((l) => logo(l))}</div>
      </div>

      {/* Translucent brush band with the masthead type */}
      <div className="paper-band relative z-10 m-auto flex w-full flex-col items-center px-6 py-5 text-center">
        <p className="text-[clamp(1.05rem,2.4vw,1.5rem)] font-bold tracking-[-0.01em] text-paper-navy">
          {newsletter.wordmark}
        </p>
        <h1 className="mt-0.5 text-[clamp(1.9rem,5vw,3.3rem)] font-extrabold leading-[1.04] tracking-[-0.025em] text-paper-navy">
          {newsletter.title}
        </h1>
        <p className="mt-1.5 text-[clamp(0.7rem,1.6vw,0.95rem)] font-bold uppercase leading-snug tracking-[0.06em] text-paper-navy">
          {newsletter.tagline.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      </div>

      {/* Issue stamp — white on the artwork's dark corner, as printed */}
      <p className="absolute bottom-3 left-4 z-10 rounded-full bg-[rgba(22,43,87,0.62)] px-3.5 py-1 text-[12px] font-bold text-white">
        {newsletter.issue}
      </p>
    </header>
  );
}
