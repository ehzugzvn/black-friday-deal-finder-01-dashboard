// render.js — one job: turn deal data into HTML (hero strip, category tiles,
// deal cards, top stats). All prices are formatted here, and the discount on
// every card comes from the same discountOf() helper as the filters, so the
// number on the card always matches the number the filters used.

import { DEALS, CHECKED_LABEL } from "./deals.js";
import { discountOf, savingsOf } from "./filters.js";
import { sortDeals } from "./sort.js";

const money = (n) =>
  "$" + n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

export const CATEGORY_ICONS = {
  "Audio": "🎧",
  "TVs": "📺",
  "Laptops": "💻",
  "Gaming": "🎮",
  "Home & Kitchen": "🏠",
  "Smart Home": "💡",
  "Toys": "🧸",
};

const VERDICT_LABEL = { "new-low": "NEW LOW", "strong": "STRONG", "routine": "ROUTINE" };

export function verdictChip(deal) {
  return `<span class="chip chip-${deal.verdict}">${VERDICT_LABEL[deal.verdict]}</span>`;
}

export function dealCard(deal) {
  const off = discountOf(deal);
  return `<article class="card">
    <div class="cat-line"><span class="cat-tag">${CATEGORY_ICONS[deal.category] || "🏷️"} ${deal.category}</span><span class="off-badge">${off}% off</span></div>
    <h3>${deal.name}</h3>
    <div class="store-row"><span class="store-badge">${deal.store}</span><span>Black Friday price</span></div>
    <div class="price-row"><span class="sale">${money(deal.sale)}</span><span class="usual">${money(deal.usual)}</span><span class="save">Save ${money(Math.round(savingsOf(deal) * 100) / 100)}</span></div>
    <div class="verdict">${verdictChip(deal)}<p>${deal.evidence}</p></div>
    <p class="checked">Checked ${CHECKED_LABEL} · Source: ${deal.source}</p>
    <a class="cta" href="${deal.link}" target="_blank" rel="noopener">View at ${deal.store} →</a>
  </article>`;
}

export function renderHero(el) {
  const best = sortDeals(DEALS, "discount").slice(0, 5);
  el.innerHTML = best.map((d, i) => {
    const off = discountOf(d);
    return `<article class="hero-card">
      <span class="rank">#${i + 1} best deal</span>
      <h3>${d.name}</h3>
      <div class="hero-price">${money(d.sale)}<s>${money(d.usual)}</s></div>
      <span class="hero-off">${off}% off · save ${money(Math.round(savingsOf(d) * 100) / 100)}</span>
      <span class="hero-store">${d.store} · ${VERDICT_LABEL[d.verdict]}</span>
      <a href="${d.link}" target="_blank" rel="noopener">View at ${d.store} →</a>
    </article>`;
  }).join("");
}

export function renderStats(el) {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const cats = new Set(DEALS.map((d) => d.category)).size;
  const totalSaved = DEALS.reduce((sum, d) => sum + savingsOf(d), 0);
  const best = Math.max(...DEALS.map(discountOf));
  el.innerHTML = `
    <div class="stat"><b>${DEALS.length}</b><span>deals checked</span></div>
    <div class="stat"><b>${stores}</b><span>stores</span></div>
    <div class="stat"><b>${cats}</b><span>categories</span></div>
    <div class="stat"><b>${best}%</b><span>biggest cut</span></div>
    <div class="stat"><b>$${Math.round(totalSaved).toLocaleString("en-US")}</b><span>total savings</span></div>`;
}

export function renderTiles(el, activeCat, onPick) {
  const counts = {};
  for (const d of DEALS) counts[d.category] = (counts[d.category] || 0) + 1;
  const cats = Object.keys(counts).sort();
  el.innerHTML = cats.map((c) => `
    <button type="button" class="cat-tile${activeCat === c ? " active" : ""}" data-cat="${c}">
      <span class="icon" aria-hidden="true">${CATEGORY_ICONS[c] || "🏷️"}</span>
      <b>${c}</b><span>${counts[c]} deal${counts[c] === 1 ? "" : "s"}</span>
    </button>`).join("");
  el.querySelectorAll(".cat-tile").forEach((btn) => {
    btn.addEventListener("click", () => onPick(btn.dataset.cat));
  });
}

export function renderGrid(el, deals) {
  el.innerHTML = deals.map(dealCard).join("");
}
