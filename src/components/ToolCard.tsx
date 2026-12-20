import { ArrowUpRight } from "lucide-react";
import type { featured } from "../content";
import { AIVisual, SmartImage } from "./Visuals";

type Tool = (typeof featured.tools)[number];

export default function ToolCard({ tool, seed }: { tool: Tool; seed: number }) {
  return (
    <article
      data-card
      className="group relative rounded-[24px] bg-white p-3 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.35)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.45)]"
    >
      <div className="relative h-56 overflow-hidden rounded-[18px] bg-[#0a1226]">
        <div className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110">
          <SmartImage
            src={tool.image}
            alt={`${tool.name} preview`}
            className="h-full w-full object-cover"
            fallback={<AIVisual seed={seed} />}
          />
        </div>
        <span className="arrow-hover absolute top-3 right-3 grid size-11 scale-75 place-items-center rounded-full bg-neon text-ink opacity-0 transition-[transform,opacity] duration-400 group-hover:scale-100 group-hover:opacity-100">
          <ArrowUpRight size={20} strokeWidth={2.2} />
        </span>
      </div>

      <div className="flex items-center gap-4 px-2 pt-5">
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-xl font-semibold leading-tight">
            <a href="#featured" className="after:absolute after:inset-0 after:rounded-[24px]">
              {tool.name}
            </a>
          </h3>
          <p className="mt-0.5 truncate font-body text-[13px] text-muted">{tool.subtitle}</p>
        </div>
        <span aria-hidden="true" className="h-10 w-px bg-black/10" />
        <p className="font-display text-xl font-bold whitespace-nowrap">${tool.price}/mo</p>
      </div>

      <ul className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-black/5 px-2 pt-4 pb-2 font-body text-xs text-ink/75">
        {tool.specs.map((s) => (
          <li key={s} className="flex items-center gap-1.5">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-ink" />
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}
