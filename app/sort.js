// sort.js — one job: order a list of deals the way the shopper asked.
// "discount" = biggest % off first; "savings" = biggest $ saved first;
// "price-asc"/"price-desc" = by sale price. Ties break by bigger saving,
// then by name, so the order is stable and easy to explain.

import { discountOf, savingsOf } from "./filters.js";

export function sortDeals(deals, mode) {
  const list = [...deals];
  const byName = (a, b) => a.name.localeCompare(b.name);
  switch (mode) {
    case "savings":
      return list.sort((a, b) => savingsOf(b) - savingsOf(a) || discountOf(b) - discountOf(a) || byName(a, b));
    case "price-asc":
      return list.sort((a, b) => a.sale - b.sale || discountOf(b) - discountOf(a) || byName(a, b));
    case "price-desc":
      return list.sort((a, b) => b.sale - a.sale || discountOf(b) - discountOf(a) || byName(a, b));
    case "discount":
    default:
      return list.sort((a, b) => discountOf(b) - discountOf(a) || savingsOf(b) - savingsOf(a) || byName(a, b));
  }
}
