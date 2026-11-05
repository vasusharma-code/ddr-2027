import type { ReactNode } from "react";

/**
 * Sheet — one printed page of the newsletter as a floating paper card on
 * the watercolor wash. The folio badge carries the PDF's page number.
 */
export function Sheet({ page, children }: { page: number; children: ReactNode }) {
  return (
    <article className="card relative overflow-hidden rounded-[24px]">
      {children}
      <span
        aria-hidden="true"
        className="absolute bottom-4 right-5 flex h-7 w-7 items-center justify-center rounded-full bg-paper-navy text-[13px] font-bold text-white"
      >
        {page}
      </span>
    </article>
  );
}
