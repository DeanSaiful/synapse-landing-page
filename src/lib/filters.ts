import { budgets, featured, type Industry, type ToolType } from "../content";

export type Filters = { type: ToolType | ""; budget: string; industry: Industry | "" };
export const NO_FILTERS: Filters = { type: "", budget: "", industry: "" };

export const hasFilters = (f: Filters) => Boolean(f.type || f.budget || f.industry);

export function matchTools(f: Filters) {
  const range = budgets.find((b) => b.label === f.budget);
  return featured.tools.filter(
    (t) =>
      (!f.type || t.type === f.type) &&
      (!range || (t.price >= range.min && t.price <= range.max)) &&
      (!f.industry || t.industries.includes(f.industry)),
  );
}
