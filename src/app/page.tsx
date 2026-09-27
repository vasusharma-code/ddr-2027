import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { ImportantDates } from "@/components/ImportantDates";
import { Footer } from "@/components/Footer";

/**
 * Home — the organizer's design PDF end to end: the hero (pages 1–3) and
 * Important Dates (page 4). Other sections (About, Game, Timeline, Rulebook,
 * Legacy) are kept in src/components for future pages.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ImportantDates />
      </main>
      <Footer />
    </>
  );
}
