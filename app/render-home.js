// render-home.js — the deal grid and the toolbar that drives it.
// One job: turn a filtered deal list into the home page's HTML.

import { discountPct, formatMoney, savedAmount, verdictMeta } from "./verdicts.js";
import { CHECKED_DAY, CHECKED_TIME_UTC } from "./deals-data.js";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function dealCardHtml(deal) {
  const meta = verdictMeta(deal.verdict);
  const pct = discountPct(deal);
  return (
    '<article class="deal-card" data-verdict="' +
    deal.verdict +
    '">' +
    '<div class="card-top"><span class="stamp" style="--stamp:' +
    meta.color +
    '">' +
    meta.label +
    "</span>" +
    '<span class="discount-badge">-' +
    pct +
    "%</span></div>" +
    '<h3 class="deal-name"><a href="#/deal/' +
    deal.id +
    '">' +
    escapeHtml(deal.name) +
    "</a></h3>" +
    '<p class="deal-store">' +
    escapeHtml(deal.store) +
    " &middot; " +
    escapeHtml(deal.category) +
    "</p>" +
    '<p class="deal-price"><span class="sale">' +
    formatMoney(deal.sale) +
    '</span> <span class="usual"><s>' +
    formatMoney(deal.usual) +
    "</s></span></p>" +
    '<p class="deal-save">You save ' +
    formatMoney(savedAmount(deal)) +
    " (" +
    pct +
    "% off)</p>" +
    '<p class="deal-checked">Checked ' +
    CHECKED_DAY +
    ", " +
    CHECKED_TIME_UTC +
    " &middot; " +
    escapeHtml(deal.source) +
    "</p>" +
    '<p class="deal-actions"><a class="btn-detail" href="#/deal/' +
    deal.id +
    '">Verdict &amp; proof</a> ' +
    '<a class="btn-store" href="' +
    deal.url +
    '" target="_blank" rel="noopener">Buy at ' +
    escapeHtml(deal.store) +
    " &nearr;</a></p>" +
    "</article>"
  );
}

export function renderDealGrid(deals, totalCount) {
  if (deals.length === 0) {
    return (
      '<p class="no-results">No deals match these filters. ' +
      "Clear the search or widen the discount to see all " +
      totalCount +
      " deals.</p>"
    );
  }
  return (
    '<p class="result-count">Showing <strong>' +
    deals.length +
    "</strong> of " +
    totalCount +
    " deals</p>" +
    '<div class="deal-grid">' +
    deals.map(dealCardHtml).join("") +
    "</div>"
  );
}
