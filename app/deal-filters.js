// deal-filters.js — search, filter and sort for the deal list.
// One job: given the deals and a filter state, return the deals to show, in order.

import { discountPct } from "./verdicts.js";

export const DEFAULT_FILTERS = Object.freeze({
  query: "",
  category: "all",
  store: "all",
  discount: "any",
  verdict: "all",
  sort: "verdict",
});

const VERDICT_RANK = { "true-low": 0, "good-price": 1, "routine-sale": 2 };

export function readFiltersFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const filters = { ...DEFAULT_FILTERS };
  if (params.get("q")) filters.query = params.get("q");
  if (params.get("category")) filters.category = params.get("category");
  if (params.get("store")) filters.store = params.get("store");
  if (params.get("discount")) filters.discount = params.get("discount");
  if (params.get("verdict")) filters.verdict = params.get("verdict");
  if (params.get("sort")) filters.sort = params.get("sort");
  return filters;
}

export function applyDealFilters(deals, filters) {
  const q = filters.query.trim().toLowerCase();
  let out = deals.filter((d) => {
    if (filters.category !== "all" && d.category !== filters.category) return false;
    if (filters.store !== "all" && d.store !== filters.store) return false;
    if (filters.verdict !== "all" && d.verdict !== filters.verdict) return false;
    if (filters.discount === "50" && discountPct(d) < 50) return false;
    if (filters.discount === "30" && discountPct(d) < 30) return false;
    if (q && !(d.name + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
  out = sortDeals(out, filters.sort);
  return out;
}

export function sortDeals(deals, sort) {
  const list = [...deals];
  if (sort === "discount") {
    list.sort((a, b) => discountPct(b) - discountPct(a) || a.sale - b.sale);
  } else if (sort === "price-low") {
    list.sort((a, b) => a.sale - b.sale);
  } else if (sort === "price-high") {
    list.sort((a, b) => b.sale - a.sale);
  } else if (sort === "saving") {
    list.sort((a, b) => b.usual - b.sale - (a.usual - a.sale));
  } else {
    // "verdict": best verdict first, then biggest discount.
    list.sort(
      (a, b) =>
        VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
        discountPct(b) - discountPct(a),
    );
  }
  return list;
}
