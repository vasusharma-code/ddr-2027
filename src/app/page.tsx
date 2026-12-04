import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Preregister } from "@/components/Preregister";
import { WorkshopAnnounce } from "@/components/WorkshopAnnounce";
import { SessionAnnounce } from "@/components/SessionAnnounce";
import { ImportantDates } from "@/components/ImportantDates";
import { Footer } from "@/components/Footer";

/**
 * Home — the organizer's design PDF end to end: the hero (pages 1–3),
 * the DD Robocon 2027 pre-registration call to action, the robotics workshop
 * and Student Interaction Session announcements, and Important Dates
 * (page 4). Other sections (About, Game, Timeline, Rulebook, Legacy) are
 * kept in src/components for future pages.
 */
export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <Preregister />
        <WorkshopAnnounce />
        <SessionAnnounce />
        <ImportantDates />
      </main>
      <Footer />
    </>
  );
}
