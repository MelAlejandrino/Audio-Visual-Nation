import { Drift, Eyebrow, Lines, Reveal, Rule } from "@/components/motion";
import { Bloom } from "@/components/spectacle";
import { cta, footer, nav, offices } from "@/lib/content";

/**
 * The close and the colophon, in that order.
 *
 * The blue block is the page's only conversion moment — it used to be a
 * full-screen closing scene, and folding it into the footer is what keeps the
 * page at four beats without deleting the one place a visitor is asked to do
 * something. It is also the only saturated surface here, which is the whole
 * reason it reads as an instruction rather than a section.
 *
 * Grounded on --signal-deep rather than --signal, and that is a contrast
 * decision, not a taste one: white on #4B6FFF is about 3.5:1 and fails for body
 * text. #1B36C8 clears 7:1, and the brighter --signal then does its work as
 * light on top of it — the bloom — rather than as the floor.
 */
export function Footer() {
  const main = offices[0];

  return (
    <footer>
      <section
        id="request-crew"
        className="relative overflow-clip bg-signal-deep py-24 text-white md:py-32"
      >
        {/* Right side, away from the copy — and that is a contrast constraint,
            not a composition preference. Screen-blending --signal over
            --signal-deep lifts the ground toward #5E8DFF, where white falls to
            about 3.1:1 and --signal-soft to 2.1:1. Both fail. Over on the empty
            right half the type keeps the full 8.7:1 it gets from the deep blue
            and the block still reads as lit. */}
        <Bloom
          className="right-[-12%] bottom-[-40%] h-[115%] w-[55%]"
          scale={[0.85, 1.2]}
          opacity={[0.5, 0.95]}
        />
        <div className="relative mx-auto w-full max-w-[1280px] px-6">
          <Rule className="bg-white/30" />
          <Reveal className="mt-6">
            <Eyebrow className="text-signal-soft">Ready when the show is</Eyebrow>
          </Reveal>

          {/* The statement rises against the CTA row below it as the block
              scrolls up — the last movement on the page. */}
          <Drift y={[45, -30]}>
            <Lines
              as="p"
              lines={footer.lines}
              italicFrom={2}
              className="display-h2 mt-10 max-w-3xl text-white"
            />
          </Drift>

          <Reveal
            delay={0.3}
            mask={false}
            className="mt-12 flex flex-wrap items-baseline gap-x-10 gap-y-5"
          >
            {/* Set as a headline, not a control — which is why this reads as a
                statement rather than a form. */}
            <a
              href={`mailto:${main.email}?subject=Crew%20request`}
              className="group font-display text-3xl tracking-[-0.01em] text-white md:text-5xl"
            >
              <span className="underline-reveal">{cta.primary.label}</span>{" "}
              <span className="arrow inline-block">→</span>
            </a>
            <a
              href={`tel:${main.tel}`}
              className="mono text-signal-soft transition-colors duration-150 hover:text-white"
            >
              <span className="underline-reveal">{main.phone}</span>
            </a>
            <a
              href={cta.secondary.href}
              className="mono text-signal-soft transition-colors duration-150 hover:text-white"
            >
              <span className="underline-reveal">{cta.secondary.label}</span>{" "}
              <span className="arrow">↗</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* The colophon. An editorial credit line, not a corporate sitemap. */}
      <div className="mx-auto w-full max-w-[1280px] px-6 py-16 md:py-20">
        <Rule />
        <Reveal className="mt-6">
          <Eyebrow>Audio Visual Nation</Eyebrow>
        </Reveal>

        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] md:gap-16">
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {offices.map((office, i) => (
              <Reveal as="li" key={office.email} delay={i * 0.07}>
                <p className="mono text-ink">{office.city}</p>
                <a
                  href={`tel:${office.tel}`}
                  className="mono mt-2 inline-block text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  <span className="underline-reveal">{office.phone}</span>
                </a>
                <a
                  href={`mailto:${office.email}`}
                  className="mono mt-1 inline-block break-all text-ink-muted transition-colors duration-150 hover:text-ink"
                >
                  <span className="underline-reveal">{office.email}</span>
                </a>
              </Reveal>
            ))}
          </ul>

          <nav aria-label="Footer">
            <ul className="mono flex flex-wrap gap-x-8 gap-y-2 text-ink-muted md:justify-end">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="transition-colors duration-150 hover:text-ink">
                    <span className="underline-reveal">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Reveal delay={0.1}>
          <p className="mono mt-12 text-ink-muted">
            © {new Date().getFullYear()} Audio Visual Nation
          </p>
        </Reveal>
      </div>
    </footer>
  );
}
