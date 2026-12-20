import { useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { budgets, search } from "../content";
import { NO_FILTERS, type Filters } from "../lib/filters";

type Field = { key: keyof Filters; label: string; placeholder: string; options: string[] };

const fields: Field[] = [
  { key: "type", ...search.type },
  { key: "budget", ...search.budget, options: budgets.map((b) => b.label) },
  { key: "industry", ...search.industry },
];

/** Every field is optional: leave one on its placeholder to match anything. */
export default function SearchBar({ onSearch }: { onSearch: (f: Filters) => void }) {
  const [values, setValues] = useState<Filters>(NO_FILTERS);

  return (
    <form
      role="search"
      aria-label="Find an AI tool"
      onSubmit={(e) => {
        e.preventDefault();
        onSearch(values);
      }}
      className="flex flex-col gap-3 rounded-[22px] bg-ink p-4 sm:flex-row sm:items-end sm:gap-3 sm:rounded-[24px] sm:p-3 sm:pl-5"
    >
      {fields.map((f) => {
        const id = `search-${f.key}`;
        return (
          <div key={f.key} className="flex min-w-0 flex-1 flex-col gap-1.5 sm:w-[190px] lg:w-[210px]">
            <label htmlFor={id} className="pl-1 font-body text-xs text-white/60">
              {f.label}
            </label>
            <div className="relative">
              <select
                id={id}
                name={f.key}
                value={values[f.key]}
                onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                className={`h-12 w-full cursor-pointer appearance-none rounded-full border border-white/5 bg-[#1f1f1f] pr-11 pl-5 font-body text-sm outline-none transition-colors hover:bg-[#262626] ${
                  values[f.key] ? "text-white" : "text-white/50"
                }`}
              >
                <option value="">{f.placeholder}</option>
                {f.options.map((o) => (
                  <option key={o} value={o} className="text-ink">
                    {o}
                  </option>
                ))}
              </select>
              <ChevronDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-white/60" />
            </div>
          </div>
        );
      })}
      <button
        type="submit"
        aria-label={search.buttonLabel}
        className="btn-press mt-1 grid h-12 place-items-center rounded-full bg-neon text-ink sm:mt-0 sm:size-14 sm:shrink-0"
      >
        <Search size={20} strokeWidth={2.4} />
      </button>
    </form>
  );
}
