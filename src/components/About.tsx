import { useLayoutEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { about } from "../content";
import { useCountUp } from "../hooks/useCountUp";
import { gsap, MOTION_OK } from "../lib/gsap";
import { AIVisual, SmartImage } from "./Visuals";

export default function About() {
  const root = useRef<HTMLElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  useCountUp(countRef, about.counter.value, 0.2);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        gsap.from("[data-about-heading] > *", {
          y: 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-about-heading]", start: "top 85%" },
        });
      });

      // Desktop: the centre image starts wide and large and settles as the sides slide in.
      mm.add(`${MOTION_OK} and (min-width: 1024px)`, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: "[data-about-grid]", start: "top 95%", end: "top 25%", scrub: true },
        });
        tl.fromTo("[data-about-frame]", { scaleX: 1.6, scaleY: 1.22 }, { scaleX: 1, scaleY: 1 }, 0)
          // counter-scale the picture so it never looks stretched
          .fromTo("[data-about-pic]", { scaleY: 1.6 / 1.22 }, { scaleY: 1 }, 0)
          .fromTo("[data-from-left]", { x: -180, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, 0.15)
          .fromTo("[data-from-right]", { x: 180, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.08 }, 0.15);
      });

      // Smaller screens: gentler version of the same idea.
      mm.add(`${MOTION_OK} and (max-width: 1023px)`, () => {
        gsap.fromTo(
          "[data-about-frame]",
          { scale: 1.12 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-about-frame]", start: "top bottom", end: "center center", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>("[data-from-left], [data-from-right]").forEach((el) => {
          gsap.from(el, {
            x: el.hasAttribute("data-from-left") ? -60 : 60,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });
      });

      mm.add(MOTION_OK, () => {
        gsap.from("[data-green-card]", {
          scale: 0.6,
          opacity: 0,
          duration: 0.8,
          ease: "back.out(1.9)",
          transformOrigin: "20% 20%",
          scrollTrigger: { trigger: "[data-about-frame]", start: "top 30%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="about" className="overflow-x-clip px-4 pt-16 pb-20 sm:px-8 md:pt-36 lg:pb-40">
      <h2
        data-about-heading
        className="mx-auto max-w-5xl text-center font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.05] tracking-[-0.02em]"
      >
        <span className="block">
          <span className="font-light text-thin">{about.heading.pre} </span>
          <span className="font-bold text-ink">{about.heading.bold}</span>
        </span>{" "}
        <span className="block font-extralight text-thin">{about.heading.sub}</span>
      </h2>

      <div
        data-about-grid
        className="mx-auto mt-12 grid max-w-[1180px] grid-cols-1 gap-10 md:mt-24 lg:grid-cols-[1fr_auto_1fr] lg:gap-14"
      >
        {/* Left column */}
        <div className="flex flex-col justify-between gap-10 lg:py-4">
          <div data-from-left className="w-fit rounded-[22px] border border-black/10 bg-white px-7 py-6 shadow-[0_12px_40px_-24px_rgba(0,0,0,0.35)]">
            <div className="flex items-start font-display font-bold leading-none text-neon [text-shadow:0_1px_0_rgba(0,0,0,0.08)]">
              <span ref={countRef} className="text-7xl tabular-nums">
                {about.counter.value}
              </span>
              <span className="mt-1 text-3xl">+</span>
            </div>
            <p className="mt-3 font-body text-sm leading-snug text-ink">
              {about.counter.label[0]}{" "}
              <br />
              {about.counter.label[1]}
            </p>
          </div>
          <div data-from-left className="max-w-[300px]">
            <h3 className="font-display text-2xl font-semibold leading-tight">{about.left.title}</h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">{about.left.text}</p>
          </div>
        </div>

        {/* Centre image */}
        <div className="relative mx-auto w-full max-w-[440px] lg:w-[clamp(320px,32vw,440px)]">
          <div
            data-about-frame
            className="relative h-[460px] overflow-hidden rounded-[28px] will-change-transform sm:h-[560px]"
          >
            <div data-about-pic className="absolute inset-0 origin-center">
              <SmartImage
                src={about.image}
                alt="Team working with AI models"
                className="h-full w-full object-cover"
                fallback={<AIVisual seed={5} animated />}
              />
            </div>
          </div>

          <a
            data-green-card
            href="#featured"
            className="group absolute -right-3 -bottom-10 flex w-[230px] flex-col justify-between gap-8 rounded-[24px] bg-neon p-6 shadow-[0_24px_60px_-20px_rgba(31,255,42,0.6)] sm:-right-10 sm:w-[260px] lg:-right-40"
          >
            <p className="font-display text-xl leading-tight text-ink">
              {about.greenCard.line1}{" "}
              <br />
              <span className="font-bold">{about.greenCard.line2}</span>
            </p>
            <span className="arrow-hover grid size-11 place-items-center self-end rounded-full bg-white text-ink">
              <ArrowUpRight size={20} strokeWidth={2.2} />
            </span>
          </a>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-10 pt-10 lg:pt-4">
          <div data-from-right className="max-w-[300px] lg:ml-auto">
            <h3 className="font-display text-2xl font-semibold leading-tight">{about.right.title}</h3>
            <p className="mt-3 font-body text-sm leading-relaxed text-muted">{about.right.text}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
