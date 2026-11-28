// render-deal-detail.js — one deal's full page: verdict, evidence, cross-store prices.
// One job: turn a single deal into the detail view's HTML.

import { discountPct, formatMoney, savedAmount, verdictMeta } from "./verdicts.js";
import { CHECKED_DAY, CHECKED_TIME_UTC } from "./deals-data.js";

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function comparisonTableHtml(deal) {
  if (!deal.compare || deal.compare.length === 0) return "";
  const rows = deal.compare
    .map(
      (c) =>
        "<tr><td>" +
        escapeHtml(c.store) +
        "</td><td class='num'>" +
        formatMoney(c.price) +
        "</td><td>" +
        escapeHtml(c.note) +
        "</td></tr>",
    )
    .join("");
  return (
    "<section class='compare'><h2>Same product, other stores</h2>" +
    "<table><thead><tr><th>Store</th><th>Price</th><th>Note</th></tr></thead>" +
    "<tbody>" +
    rows +
    "</tbody></table>" +
    "<p class='compare-note'>Prices as checked " +
    CHECKED_DAY +
    ". The cheapest store is the one to buy from — unless you hold credit elsewhere.</p></section>"
  );
}

export function renderDealDetail(deal) {
  const meta = verdictMeta(deal.verdict);
  const pct = discountPct(deal);
  return (
    '<p class="back-link"><a href="#/">&larr; All deals</a></p>' +
    '<article class="detail">' +
    '<p class="detail-kicker">' +
    escapeHtml(deal.category) +
    " &middot; " +
    escapeHtml(deal.store) +
    "</p>" +
    "<h2>" +
    escapeHtml(deal.name) +
    "</h2>" +
    '<p class="detail-price"><span class="sale">' +
    formatMoney(deal.sale) +
    '</span> <span class="usual"><s>' +
    formatMoney(deal.usual) +
    "</s></span> " +
    '<span class="discount-badge">-' +
    pct +
    "%</span></p>" +
    '<p class="detail-save">You save ' +
    formatMoney(savedAmount(deal)) +
    " &middot; " +
    escapeHtml(deal.ends) +
    "</p>" +
    '<section class="verdict-box" style="--stamp:' +
    meta.color +
    '">' +
    '<span class="stamp">' +
    meta.label +
    "</span>" +
    "<p><strong>" +
    meta.blurb +
    "</strong></p>" +
    "<p>" +
    escapeHtml(deal.evidence) +
    "</p></section>" +
    comparisonTableHtml(deal) +
    '<section class="proof"><h2>How this price was checked</h2>' +
    "<p>Price read " +
    CHECKED_DAY +
    ", " +
    CHECKED_TIME_UTC +
    ", from " +
    escapeHtml(deal.source) +
    ". The sale price, the usual price and the discount above all come from that check — " +
    "the discount is the difference between the two prices, not a number the store invented.</p>" +
    '<p><a class="btn-store" href="' +
    deal.url +
    '" target="_blank" rel="noopener">Buy at ' +
    escapeHtml(deal.store) +
    " &nearr;</a></p></section>" +
    "</article>"
  );
}
