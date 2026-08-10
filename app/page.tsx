import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { HeroScene } from "@/components/scenes/HeroScene";
import { ServicesScene } from "@/components/scenes/ServicesScene";
import { WhereWeWorkScene } from "@/components/scenes/WhereWeWorkScene";

/**
 * Four beats: Hero → Services → Where we work → Footer.
 *
 * RHYTHM. Every scene grounds within six points of the same near-black, so the
 * page cannot alternate surfaces the way a paper-and-ink layout would. Light and
 * type carry it instead, and both alternate:
 *
 *   01 Hero           concert loop, ribbons       ANTON     loud
 *   02 Services       hover only, no ambient      ANTON     tight
 *   03 Where we work  bloom on the figure         serif     cinematic
 *   04 Footer         blue CTA block              serif     the close
 *
 * Services deliberately carries no ambient light at all. It is nine rows of
 * Anton at 4.75rem — already the loudest static block here — and lighting it as
 * well would leave the hero with nothing left to be louder than.
 *
 * No Curtain handovers. Curtains exist to wipe one section over a pinned scene
 * that is still composed underneath, and with four beats there is no join that
 * needs one; the tonal step into `ground-1` does the work instead.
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
      </main>

      <Footer />
    </>
  );
}
