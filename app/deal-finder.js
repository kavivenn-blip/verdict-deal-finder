// deal-finder.js — bootstrap: routing, toolbar, and the two views.
// One job: wire the static files together and keep the URL, the filters and
// the screen in agreement. No network calls: everything is in deals-data.js.

import { CATEGORIES, CHECKED_DAY, CHECKED_TIME_UTC, DEALS, SALE_WINDOW, STORES } from "./deals-data.js";
import { applyDealFilters, DEFAULT_FILTERS, readFiltersFromUrl } from "./deal-filters.js";
import { renderDealDetail } from "./render-deal-detail.js";
import { renderDealGrid } from "./render-home.js";
import { countByVerdict, formatMoney, totalSavings } from "./verdicts.js";

const app = document.getElementById("app");
const statsBar = document.getElementById("stats-bar");
const toolbar = document.getElementById("toolbar");

let filters = readFiltersFromUrl();

function option(value, label, selected) {
  return (
    '<option value="' +
    value +
    '"' +
    (selected === value ? " selected" : "") +
    ">" +
    label +
    "</option>"
  );
}

function renderToolbar() {
  toolbar.innerHTML =
    '<label>Search <input id="f-query" type="search" placeholder="Try &quot;headphones&quot;" value="' +
    filters.query.replace(/"/g, "&quot;") +
    '"></label>' +
    "<label>Category <select id='f-category'>" +
    option("all", "All categories", filters.category) +
    CATEGORIES.map((c) => option(c, c, filters.category)).join("") +
    "</select></label>" +
    "<label>Store <select id='f-store'>" +
    option("all", "All stores", filters.store) +
    STORES.map((s) => option(s, s, filters.store)).join("") +
    "</select></label>" +
    "<label>Discount <select id='f-discount'>" +
    option("any", "Any discount", filters.discount) +
    option("30", "30% off or more", filters.discount) +
    option("50", "50% off or more", filters.discount) +
    "</select></label>" +
    "<label>Verdict <select id='f-verdict'>" +
    option("all", "Any verdict", filters.verdict) +
    option("true-low", "TRUE LOW only", filters.verdict) +
    option("good-price", "GOOD PRICE only", filters.verdict) +
    option("routine-sale", "ROUTINE SALE only", filters.verdict) +
    "</select></label>" +
    "<label>Sort <select id='f-sort'>" +
    option("verdict", "Best verdict first", filters.sort) +
    option("discount", "Biggest discount", filters.sort) +
    option("saving", "Biggest saving ($)", filters.sort) +
    option("price-low", "Price: low to high", filters.sort) +
    option("price-high", "Price: high to low", filters.sort) +
    "</select></label>";

  document.getElementById("f-query").addEventListener("input", (e) => {
    filters.query = e.target.value;
    renderRoute();
  });
  for (const id of ["f-category", "f-store", "f-discount", "f-verdict", "f-sort"]) {
    document.getElementById(id).addEventListener("change", (e) => {
      filters[id.slice(2)] = e.target.value;
      renderRoute();
    });
  }
}

function renderStats() {
  const counts = countByVerdict(DEALS);
  statsBar.innerHTML =
    "<strong>" +
    DEALS.length +
    " deals checked</strong> &middot; " +
    counts["true-low"] +
    " TRUE LOW &middot; " +
    counts["good-price"] +
    " GOOD PRICE &middot; " +
    counts["routine-sale"] +
    " ROUTINE SALE &middot; " +
    formatMoney(totalSavings(DEALS)) +
    " total savings &middot; All prices checked " +
    CHECKED_DAY +
    ", " +
    CHECKED_TIME_UTC;
}

function renderHome() {
  toolbar.style.display = "";
  const shown = applyDealFilters(DEALS, filters);
  app.innerHTML = renderDealGrid(shown, DEALS.length);
}

function renderDetail(id) {
  toolbar.style.display = "none";
  const deal = DEALS.find((d) => d.id === id);
  if (!deal) {
    app.innerHTML =
      '<p class="no-results">No deal with that name. <a href="#/">Back to all deals</a>.</p>';
    return;
  }
  app.innerHTML = renderDealDetail(deal);
}

function renderRoute() {
  const hash = window.location.hash || "#/";
  if (hash.startsWith("#/deal/")) {
    renderDetail(hash.slice("#/deal/".length));
  } else {
    renderHome();
  }
  window.scrollTo(0, 0);
}

renderStats();
renderToolbar();
renderRoute();
window.addEventListener("hashchange", renderRoute);

document.getElementById("sale-window").textContent = SALE_WINDOW;
