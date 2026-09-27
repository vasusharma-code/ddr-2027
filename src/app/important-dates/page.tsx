import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { ImportantDates } from "@/components/ImportantDates";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Important Dates",
  description:
    "The India edition calendar of DD Robocon 2027 — pre-registration, Stage 1 and Stage 2 milestones, and the final event, 1–4 July 2027.",
  alternates: { canonical: "/important-dates" },
};

/**
 * Important Dates — the organizer's design PDF (page 4) as a standalone
 * page: the same section the homepage shows, under the fixed navbar.
 */
export default function ImportantDatesPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-[var(--nav-h)]">
        <ImportantDates showLogo={false} />
      </main>
      <Footer />
    </>
  );
}
