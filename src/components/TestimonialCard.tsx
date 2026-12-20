import { Star } from "lucide-react";
import type { testimonials } from "../content";
import { SmartImage } from "./Visuals";

type Item = (typeof testimonials.items)[number];

/** Stars filled to the exact rating: 4.6 shows four full stars and 60% of the fifth. */
function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i));
        return (
          <span key={i} className="relative inline-block size-4">
            <Star size={16} className="absolute inset-0 fill-white/20 text-white/20" strokeWidth={0} />
            {fill > 0 && (
              <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
                <Star size={16} className="fill-neon text-neon" strokeWidth={0} />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

export default function TestimonialCard({ item }: { item: Item }) {
  const score = item.rating.toFixed(1);
  return (
    <figure
      data-tcard
      className="paper-noise relative flex min-h-[420px] w-[84%] shrink-0 snap-center flex-col overflow-hidden rounded-[24px] p-7 text-white sm:w-[60%] lg:w-auto"
    >
      <div className="flex items-start justify-between">
        <span aria-hidden="true" className="font-display text-7xl leading-[0.7] font-bold text-neon">
          ❞
        </span>
        <span className="font-body text-xs text-white/50">
          <span className="font-semibold text-white/80">{score}</span> / 5 rating
        </span>
      </div>

      <blockquote className="mt-8">
        <p className="font-display text-xl font-semibold leading-snug">{item.lead}</p>
        <p className="mt-3 font-body text-sm leading-relaxed text-white/80">{item.quote}</p>
      </blockquote>

      <figcaption className="relative z-10 mt-auto max-w-[55%] pt-8">
        <p className="font-display text-lg font-bold">{item.name}</p>
        <p className="font-body text-xs text-white/55">{item.role}</p>
        <div className="mt-3 flex items-center gap-2">
          <Stars rating={item.rating} />
          <span className="sr-only">Rated {score} out of 5</span>
        </div>
      </figcaption>

      <div data-photo className="pointer-events-none absolute right-0 bottom-0 h-[180px] w-[150px] lg:h-[200px] lg:w-[165px]">
        <SmartImage
          src={item.image}
          alt=""
          className="h-full w-full object-contain object-bottom"
          fallback={
            <span
              aria-hidden="true"
              className="absolute right-7 bottom-7 grid size-20 place-items-center rounded-full bg-neon font-display text-2xl font-bold text-ink ring-4 ring-white/10"
            >
              {initials(item.name)}
            </span>
          }
        />
      </div>
    </figure>
  );
}
