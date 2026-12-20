import { useLayoutEffect, useRef, useState } from "react";
import { testimonials } from "../content";
import { gsap, MOTION_OK } from "../lib/gsap";
import TestimonialCard from "./TestimonialCard";

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const total = testimonials.items.length;

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // The green panel rises like a sheet (a shorter rise on phones, so it doesn't leave a gap above it).
        const rise = window.innerWidth < 768 ? 70 : 180;
        gsap.fromTo(
          "[data-panel]",
          { y: rise, scale: 0.95 },
          { y: 0, scale: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 35%", scrub: true } },
        );
        const cards = { trigger: "[data-tcards]", start: "top 78%" };
        gsap.from("[data-t-head] > *", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, scrollTrigger: { trigger: "[data-t-head]", start: "top 80%" } });
        gsap.from("[data-tcard]", { y: 90, opacity: 0, duration: 1, ease: "power3.out", stagger: 0.15, scrollTrigger: cards });
        gsap.from("[data-photo]", { y: 40, opacity: 0, duration: 0.9, ease: "power3.out", stagger: 0.15, delay: 0.45, scrollTrigger: cards });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const cardsEls = () => Array.from(track.current?.querySelectorAll<HTMLElement>("[data-tcard]") ?? []);

  /** Mobile slider: the current card is the one whose left edge is closest to the track's. */
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const left = el.scrollLeft;
    let best = 0;
    cardsEls().forEach((c, i) => {
      if (Math.abs(c.offsetLeft - el.offsetLeft - left) < Math.abs(cardsEls()[best].offsetLeft - el.offsetLeft - left)) best = i;
    });
    setCurrent(best);
  };

  const goTo = (i: number) => {
    const el = track.current;
    const card = cardsEls()[i];
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft - parseFloat(getComputedStyle(el).paddingLeft), behavior: "smooth" });
  };

  return (
    <section ref={root} id="testimonials" aria-labelledby="t-title" className="pb-12 md:pb-36">
      <div data-panel className="origin-top rounded-[28px] bg-neon px-5 py-12 will-change-transform sm:px-10 md:py-20 lg:px-14">
        <div data-t-head className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <h2 id="t-title" className="font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em] text-ink">
            <span className="font-light">What </span>
            <span className="font-bold">Builders</span>
            <span className="font-light"> Are </span>
            <span className="font-bold">Saying</span>
          </h2>
          <p className="max-w-[360px] font-body text-sm leading-relaxed text-ink/80 md:text-right">{testimonials.text}</p>
        </div>

        <div
          ref={track}
          data-tcards
          onScroll={onScroll}
          aria-label="Reviews"
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 sm:-mx-10 sm:px-10 md:mt-16 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0"
        >
          {testimonials.items.map((t) => (
            <TestimonialCard key={t.name} item={t} />
          ))}
        </div>

        {/* Slider position: only shown while the cards are a swipe carousel */}
        <div className="mt-5 flex items-center justify-center gap-3 lg:hidden">
          <div className="flex">
            {testimonials.items.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show review ${i + 1} of ${total}`}
                aria-current={current === i ? "true" : undefined}
                className="grid size-11 place-items-center"
              >
                <span className={`block h-2 rounded-full bg-ink transition-all duration-300 ${current === i ? "w-6" : "w-2 opacity-30"}`} />
              </button>
            ))}
          </div>
          <span aria-live="polite" className="min-w-10 font-body text-xs font-medium text-ink/70 tabular-nums">
            {current + 1} / {total}
          </span>
        </div>
      </div>
    </section>
  );
}
