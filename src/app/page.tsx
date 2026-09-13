import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Game } from "@/components/Game";
import { Timeline } from "@/components/Timeline";
import { Rulebook } from "@/components/Rulebook";
import { Legacy } from "@/components/Legacy";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Game />
        <Timeline />
        <Rulebook />
        <Legacy />
      </main>
      <Footer />
    </>
  );
}
