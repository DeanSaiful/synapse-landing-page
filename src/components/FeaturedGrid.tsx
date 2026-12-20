import { useEffect, useLayoutEffect, useRef } from "react";
import { X } from "lucide-react";
import { featured } from "../content";
import { hasFilters, matchTools, type Filters } from "../lib/filters";
import { gsap, MOTION_OK, ScrollTrigger } from "../lib/gsap";
import ToolCard from "./ToolCard";

type Props = { filters: Filters; onClear: () => void };

export default function FeaturedGrid({ filters, onClear }: Props) {
  const root = useRef<HTMLElement>(null);
  const filtering = hasFilters(filters);
  const tools = matchTools(filters);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const head = { trigger: "[data-feat-head]", start: "top 85%" };
        gsap.from("[data-feat-title]", { x: -90, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: head });
        gsap.from("[data-feat-text]", { x: 90, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: head });

        // Cards reveal row by row, staggered within each row.
        gsap.set("[data-card]", { y: 60, opacity: 0 });
        ScrollTrigger.batch("[data-card]", {
          start: "top 90%",
          once: true,
          onEnter: (batch) =>
            gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, clearProps: "transform" }),
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // After a search, show the matching cards straight away and re-measure the page below.
  useEffect(() => {
    if (!filtering) return;
    gsap.set(root.current!.querySelectorAll("[data-card]"), { y: 0, opacity: 1 });
    ScrollTrigger.refresh();
  }, [filters, filtering]);

  const summary = [filters.type, filters.budget, filters.industry].filter(Boolean).join(" · ");

  return (
    <section ref={root} id="featured" className="scroll-mt-24 px-4 pb-14 sm:px-8 md:pb-36">
      <div className="mx-auto max-w-[1280px]">
        <div data-feat-head className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 data-feat-title className="font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.02em]">
            <span className="block font-extralight text-thin">{featured.heading.thin}</span>{" "}
            <span className="block font-bold text-ink">{featured.heading.bold}</span>
          </h2>
          <p data-feat-text className="max-w-[380px] font-body text-sm leading-relaxed text-muted md:pb-2 md:text-right">
            {featured.text}
          </p>
        </div>

        <div aria-live="polite" className="mt-10 min-h-10">
          {filtering && (
            <div className="flex flex-wrap items-center gap-3 font-body text-sm">
              <span className="text-muted">
                Showing {tools.length} of {featured.tools.length} tools for{" "}
                <span className="font-medium text-ink">{summary}</span>
              </span>
              <button
                type="button"
                onClick={onClear}
                className="btn-press inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-medium text-white"
              >
                <X size={14} /> Clear filters
              </button>
            </div>
          )}
        </div>

        {tools.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {tools.map((t) => (
              <ToolCard key={t.name} tool={t} seed={featured.tools.indexOf(t) + 10} />
            ))}
          </div>
        ) : (
          <div className="mt-4 rounded-[24px] border border-dashed border-black/15 px-6 py-16 text-center">
            <p className="font-display text-2xl font-semibold">No tools match all three filters.</p>
            <p className="mt-2 font-body text-sm text-muted">Try leaving one of them on its default.</p>
          </div>
        )}
      </div>
    </section>
  );
}
