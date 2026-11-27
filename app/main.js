// main.js — one job: wire the page together. Reads state from the URL hash,
// renders hero + tiles + stats once, then re-renders the grid on every change
// (typing in search, picking a filter, clicking a category tile, sorting).
// State is written back to the hash on every change, so a filtered view is
// shareable and survives a reload.

import { DEALS, CHECKED_LABEL } from "./deals.js";
import { readState, writeState, applyFilters } from "./filters.js";
import { sortDeals } from "./sort.js";
import { renderHero, renderStats, renderTiles, renderGrid } from "./render.js";

const $ = (id) => document.getElementById(id);
const grid = $("grid"), resultLine = $("resultLine"), emptyMsg = $("emptyMsg");
const qInput = $("q"), catSel = $("fCat"), storeSel = $("fStore"), minSel = $("fMin"), sortSel = $("fSort");

const CATEGORIES = ["All", ...new Set(DEALS.map((d) => d.category))];
const STORES = ["All", ...new Set(DEALS.map((d) => d.store))];

function fillSelect(sel, values) {
  sel.innerHTML = values.map((v) => `<option value="${v}">${v === "All" ? "All" : v}</option>`).join("");
}
fillSelect(catSel, CATEGORIES);
fillSelect(storeSel, STORES);

$("checkedWhen").textContent = CHECKED_LABEL;
$("checkedWhen2").textContent = CHECKED_LABEL;
renderHero($("heroStrip"));
renderStats($("topStats"));

let state = readState();

function renderAll() {
  const filtered = applyFilters(DEALS, state);
  const sorted = sortDeals(filtered, state.sort);
  renderGrid(grid, sorted);
  renderTiles($("catTiles"), state.cat, (cat) => {
    state.cat = state.cat === cat ? "All" : cat;
    syncControls();
    renderAll();
  });
  const shown = sorted.length;
  resultLine.innerHTML = shown === DEALS.length
    ? `Showing <b>all ${DEALS.length} deals</b>, sorted by ${sortSel.options[sortSel.selectedIndex].text.toLowerCase()}.`
    : `Showing <b>${shown} of ${DEALS.length} deals</b>${state.q ? ` matching “${state.q}”` : ""}${state.cat !== "All" ? ` in ${state.cat}` : ""}${state.store !== "All" ? ` at ${state.store}` : ""}${state.min > 0 ? `, ${state.min}% off or more` : ""}.`;
  emptyMsg.hidden = shown > 0;
  writeState(state);
}

function syncControls() {
  qInput.value = state.q;
  catSel.value = state.cat;
  storeSel.value = state.store;
  minSel.value = String(state.min);
  sortSel.value = state.sort;
}

qInput.addEventListener("input", () => { state.q = qInput.value.trim(); renderAll(); });
catSel.addEventListener("change", () => { state.cat = catSel.value; renderAll(); });
storeSel.addEventListener("change", () => { state.store = storeSel.value; renderAll(); });
minSel.addEventListener("change", () => { state.min = Number(minSel.value); renderAll(); });
sortSel.addEventListener("change", () => { state.sort = sortSel.value; renderAll(); });
$("resetBtn").addEventListener("click", () => {
  state = { q: "", cat: "All", store: "All", min: 0, sort: "discount" };
  syncControls();
  renderAll();
});
window.addEventListener("hashchange", () => { state = readState(); syncControls(); renderAll(); });

syncControls();
renderAll();
