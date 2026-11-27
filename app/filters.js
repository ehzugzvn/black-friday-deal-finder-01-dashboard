// filters.js — one job: decide which deals match the current search + filters.
// State lives in the URL hash (#/?q=..&cat=..&store=..&min=..&sort=..) so any
// filtered view can be linked to, reloaded, and screenshotted as-is.

export function readState() {
  const raw = location.hash.replace(/^#\/?/, "");
  const params = new URLSearchParams(raw);
  return {
    q: (params.get("q") || "").trim(),
    cat: params.get("cat") || "All",
    store: params.get("store") || "All",
    min: Number(params.get("min") || 0),
    sort: params.get("sort") || "discount",
  };
}

export function writeState(state) {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  if (state.cat !== "All") params.set("cat", state.cat);
  if (state.store !== "All") params.set("store", state.store);
  if (state.min > 0) params.set("min", String(state.min));
  if (state.sort !== "discount") params.set("sort", state.sort);
  const next = "#/" + (params.toString() ? "?" + params.toString() : "");
  if (location.hash !== next) history.replaceState(null, "", next);
}

export function discountOf(deal) {
  return Math.round(((deal.usual - deal.sale) / deal.usual) * 100);
}

export function savingsOf(deal) {
  return deal.usual - deal.sale;
}

export function applyFilters(deals, state) {
  const q = state.q.toLowerCase();
  return deals.filter((d) => {
    if (state.cat !== "All" && d.category !== state.cat) return false;
    if (state.store !== "All" && d.store !== state.store) return false;
    if (discountOf(d) < state.min) return false;
    if (q) {
      const hay = (d.name + " " + d.category + " " + d.store).toLowerCase();
      if (!q.split(/\s+/).every((word) => hay.includes(word))) return false;
    }
    return true;
  });
}
