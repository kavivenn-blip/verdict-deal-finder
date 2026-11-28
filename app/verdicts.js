// verdicts.js — what a verdict means, and the money math behind each deal.
// One job: turn a deal's two prices into the numbers and labels the site shows.

export const VERDICTS = {
  "true-low": {
    label: "TRUE LOW",
    short: "True low",
    color: "#b3352b",
    blurb: "At or near its lowest recorded price.",
  },
  "good-price": {
    label: "GOOD PRICE",
    short: "Good price",
    color: "#4a6b2f",
    blurb: "A solid cut, fairly priced.",
  },
  "routine-sale": {
    label: "ROUTINE SALE",
    short: "Routine sale",
    color: "#6b6560",
    blurb: "A small cut — buy it if you want it, not for the price.",
  },
};

// How a verdict is earned (shown on the site under "How we check"):
// TRUE LOW — a deal tracker names this price the lowest ever / lowest this year.
// GOOD PRICE — a cut of 20% or more at a major store, with no record-low claim.
// ROUTINE SALE — a cut under 20%.
export function verdictMeta(key) {
  return VERDICTS[key] || VERDICTS["good-price"];
}

export function discountPct(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function savedAmount(deal) {
  return deal.usual - deal.sale;
}

export function formatMoney(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function totalSavings(deals) {
  return deals.reduce((sum, d) => sum + savedAmount(d), 0);
}

export function countByVerdict(deals) {
  const counts = { "true-low": 0, "good-price": 0, "routine-sale": 0 };
  for (const d of deals) {
    if (counts[d.verdict] !== undefined) counts[d.verdict] += 1;
  }
  return counts;
}
