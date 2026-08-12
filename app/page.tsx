import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ClientsScene } from "@/components/scenes/ClientsScene";
import { GetStartedScene } from "@/components/scenes/GetStartedScene";
import { HeroScene } from "@/components/scenes/HeroScene";
import { ServicesScene } from "@/components/scenes/ServicesScene";
import { WhereWeWorkScene } from "@/components/scenes/WhereWeWorkScene";

/**
 * Six beats: Hero → Services → Where we work → The call sheet → Get started →
 * Footer. The call sheet (client logos) is the credibility beat right before
 * the CTA push — proof, then ask.
 *
 * RHYTHM. Every scene grounds within six points of the same near-black, so the
 * page cannot alternate surfaces the way a paper-and-ink layout would. Light and
 * type carry it instead, and both alternate:
 *
 *   01 Hero           concert loop, ribbons       ANTON     loud
 *   02 Services       hover only, no ambient      ANTON     tight
 *   03 Where we work  bloom on the figure         serif     cinematic
 *   04 The call sheet clock-driven logo marquee   ANTON     credentials
 *   05 Get started    editorial photo spread      ANTON     art-directed
 *   06 Footer         blue CTA block              serif     the close
 *
 * Get started is photographic like Services, and stays distinct from it by
 * composition rather than by medium: Services is nine identical full-bleed bands
 * in a rhythm, Get started is three deliberately unequal frames — portrait,
 * landscape, full-bleed — with the type in a different place each time. It is
 * also the only beat that scrolls perfectly normally: no pin, no track, no
 * sideways travel. The call sheet doesn't scroll sideways either — its marquee
 * runs on its own clock, not on scroll position, which is what keeps two
 * horizontal-motion beats in a row from feeling like the same trick.
 *
 * Services deliberately carries no ambient light at all. It is nine rows of
 * Anton at 4.75rem — already the loudest static block here — and lighting it as
 * well would leave the hero with nothing left to be louder than.
 *
 * No Curtain handovers. Curtains exist to wipe one section over a pinned scene
 * that is still composed underneath, and with six beats there is still no join
 * that needs one; the tonal steps between `ground` / `ground-1` / `ground-2` do
 * the work instead.
 */
export default function Page() {
  return (
    <>
      <a
        href="#main"
        /* z-70: above the grain overlay, which is fixed at z-60. */
        className="mono sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-70 focus:rounded-[2px] focus:bg-ink focus:px-4 focus:py-3 focus:text-ground"
      >
        Skip to content
      </a>

      <Nav />

      <main id="main">
        <HeroScene />
        <ServicesScene />
        <WhereWeWorkScene />
        <ClientsScene />
        <GetStartedScene />
      </main>

      <Footer />
    </>
  );
}
