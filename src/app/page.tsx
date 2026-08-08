"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Journey from "@/components/Journey";
import Player from "@/components/Player";
import Career from "@/components/Career";
import Honours from "@/components/Honours";
import SuperFalcons from "@/components/SuperFalcons";
import Media from "@/components/Media";
import BeyondFootball from "@/components/BeyondFootball";
import Legacy from "@/components/Legacy";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-surface text-text-primary selection:bg-primary/40 selection:text-white">
      <Navigation />
      <Hero />
      <Journey />
      <Player />
      <Career />
      <Honours />
      <SuperFalcons />
      <Media />
      <BeyondFootball />
      <Legacy />
      <Contact />
      <Footer />
    </main>
  );
}
