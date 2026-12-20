import { Fragment, useLayoutEffect, useRef } from "react";
import { hero } from "../content";
import { gsap, MOTION_OK } from "../lib/gsap";
import type { Filters } from "../lib/filters";
import SearchBar from "./SearchBar";
import { AIVisual, SmartImage } from "./Visuals";

export default function Hero({ onSearch }: { onSearch: (f: Filters) => void }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-word]", {
          yPercent: 110,
          opacity: 0,
          duration: 1.1,
          ease: "power4.out",
          stagger: 0.09,
          delay: 0.15,
        });
        gsap.from("[data-search]", { y: 40, opacity: 0, duration: 1, ease: "power3.out", delay: 0.6 });

        const scroll = { trigger: "[data-hero-card]", start: "top top", end: "bottom top", scrub: true };
        gsap.to("[data-hero-img]", { scale: 1.18, yPercent: 8, ease: "none", scrollTrigger: scroll });
        gsap.to("[data-hero-title]", { y: -220, opacity: 0.2, ease: "none", scrollTrigger: scroll });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="top" className="relative">
      <div
        data-hero-card
        className="relative h-[60svh] min-h-[420px] overflow-hidden md:h-[min(calc(100svh-24px),900px)] md:min-h-[560px] rounded-[28px] bg-[#0a1226]"
      >
        <div data-hero-img className="absolute inset-0 origin-[50%_70%] will-change-transform">
          <SmartImage
            src={hero.image}
            alt=""
            className="h-full w-full object-cover"
            fallback={<AIVisual seed={3} variant="hero" animated />}
          />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/50" />

        <h1
          data-hero-title
          className="absolute inset-x-0 top-[34%] px-4 text-center font-display text-[clamp(3.2rem,9vw,9rem)] leading-[0.95] tracking-[-0.02em] text-white sm:top-[28%]"
        >
          {hero.lines.map((line, li) => (
            <Fragment key={li}>
            {li > 0 && " "}
            <span className="block">
              {line.map(([word, bold], wi) => (
                <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
                  <span data-word className={`inline-block ${bold ? "font-bold" : "font-light"}`}>
                    {word}
                  </span>
                  {wi < line.length - 1 && <span>&nbsp;</span>}
                </span>
              ))}
            </span>
            </Fragment>
          ))}
        </h1>
      </div>

      {/* One form: set into a notch in the hero's bottom edge on desktop, below the hero on mobile */}
      <div
        data-search
        className="relative z-10 mt-3 notch md:absolute md:bottom-0 md:left-1/2 md:mt-0 md:-translate-x-1/2 md:rounded-t-[28px] md:bg-white md:px-3 md:pt-3"
      >
        <SearchBar onSearch={onSearch} />
      </div>
    </section>
  );
}
