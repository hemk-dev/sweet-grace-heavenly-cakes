import ActionBar from "@/components/ActionBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RevealObserver from "@/components/RevealObserver";
import { Closing, FaqSection, Footer, Gallery, Marquee, Menu, Occasions, Reviews, Story, Visit } from "@/components/Sections";
import Showcase from "@/components/Showcase";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <Showcase />
        <Menu />
        <Occasions />
        <Story />
        <Gallery />
        <Reviews />
        <Visit />
        <FaqSection />
        <Closing />
      </main>
      <Footer />
      <ActionBar />
      <RevealObserver />
    </>
  );
}
