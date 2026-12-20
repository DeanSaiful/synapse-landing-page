import { useLayoutEffect, useRef } from "react";
import { stats } from "../content";
import { useCountUp } from "../hooks/useCountUp";
import { gsap, MOTION_OK } from "../lib/gsap";

function Stat({ value, suffix, label, i }: (typeof stats)[number] & { i: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useCountUp(ref, value, i * 0.1);
  return (
    <div className="flex justify-center lg:justify-start">
      <div className="inline-flex items-end">
        <span className="relative font-display text-[clamp(4rem,6vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.04em] text-[#d4d4d4]">
          <span ref={ref} className="tabular-nums">
            {value}
          </span>
          {suffix}
          <span aria-hidden="true" className="absolute -top-1 -right-5 font-display text-2xl font-bold tracking-normal text-neon md:text-3xl">
            +
          </span>
        </span>
        <span className="sr-only">+ </span>

        <div
          data-tag
          className="tag-shape relative mb-2 ml-6 flex shrink-0 items-center gap-2 bg-ink py-2 pr-4 pl-5 font-body text-[11px] leading-[1.25] text-white xl:text-xs"
        >
          <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-white/80" />
          <span className="whitespace-nowrap">
            {label[0]}{" "}
            <br />
            {label[1]}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Stats() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-tag]", {
          x: 90,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 80%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="stats" aria-label="Synapse in numbers" className="overflow-x-clip px-4 pt-8 pb-14 sm:px-8 md:pt-10 md:pb-32">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-y-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
        {stats.map((s, i) => (
          <Stat key={s.label.join(" ")} {...s} i={i} />
        ))}
      </div>
    </section>
  );
}
