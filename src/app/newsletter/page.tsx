import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Sheet } from "@/components/newsletter/Sheet";
import { Masthead } from "@/components/newsletter/Masthead";
import { Opening } from "@/components/newsletter/Opening";
import { Journey } from "@/components/newsletter/Journey";
import { Voices } from "@/components/newsletter/Voices";
import { Closing } from "@/components/newsletter/Closing";

export const metadata: Metadata = {
  title: "Newsletter — DD-ROBOCON 2026, No. 1",
  description:
    "DD-Robocon 2026 Newsletter, No. 1 (2026–27): the Kung Fu Quest season at IIT Delhi, the road to the finals, national champion LD College of Engineering at ABU Robocon 2026 Hong Kong, volunteers' voices, and the move to Robocon 2027 — The Pursuit of Mustika Nusantara.",
  alternates: { canonical: "/newsletter" },
  openGraph: {
    title: "DD-ROBOCON 2026 Newsletter — No. 1, 2026-2027",
    description:
      "Igniting innovation through robotic excellence — the DD-Robocon 2026 season in review, and the move to Robocon 2027.",
    type: "article",
  },
};

/**
 * Newsletter — the organizer's DD-Robocon 2026 Newsletter (No. 1, 2026-27)
 * rebuilt page for page from UI/DD Robocon 2026 Newsletter-final with
 * corrections.pdf: four paper sheets on a watercolor wash, under the site
 * navbar and above the footer.
 */
export default function NewsletterPage() {
  return (
    <>
      <Navbar />
      <main className="paper-wash flex-1 pt-[var(--nav-h)]">
        <div className="mx-auto w-full max-w-[1130px] space-y-[clamp(1.25rem,3vw,2.25rem)] px-[clamp(14px,3.5vw,28px)] pb-[clamp(56px,8vw,96px)] pt-[clamp(24px,4vw,44px)]">
          <Sheet page={1}>
            <Masthead />
            <Opening />
          </Sheet>
          <Sheet page={2}>
            <Journey />
          </Sheet>
          <Sheet page={3}>
            <Voices />
          </Sheet>
          <Sheet page={4}>
            <Closing />
          </Sheet>
        </div>
      </main>
      <Footer />
    </>
  );
}
