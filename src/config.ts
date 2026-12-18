// Cabinet URL: the local Vite dev server during `npm run dev`, the production app
// otherwise. Override with PUBLIC_APP_URL in .env when the local cabinet runs on a
// different host/port.
export const APP_URL =
  import.meta.env.PUBLIC_APP_URL ??
  (import.meta.env.DEV ? "http://localhost:5173" : "https://app.troniti.com");

// Deep links into the app: Buy (any amount, any receiver) and the staking dashboard (Seller Partner). Signed out,
// the app's sign-in returns there (`?next=`).
export const BUY_APP_URL = `${APP_URL}/buy`;
export const STAKING_APP_URL = `${APP_URL}/dashboard`;

// The yield the staking page quotes (founder, 2026-11-30: 12%, to be reworked separately): voting ~3.3% + energy
// rental ~8.7%. Management is free since 2026-12-18 (D27): no fee, so this is also what the client keeps.
export const STAKING = { yieldPct: 12, votingPct: 3.3, energyPct: 8.7 };

// The public API (api.troniti.com): the Rent TRON Energy page reads the ZapBuy service's live
// status from it (GET /zapbuy). Override with PUBLIC_API_URL for a local API.
export const API_URL = import.meta.env.PUBLIC_API_URL ?? "https://api.troniti.com";

// Rent TRON Energy (the ZapBuy service in the main repo): the address it watches and its terms.
// The page renders these at build time (the QR code too); the live status from the API says whether to send now
// and how many units one payment can carry right now — and turns the page to "paused" if the API ever names another
// address.
export const RENT = {
  address: "TJfAQqWCHxYp8jriNwREhhCDhU4yUcm8JB",
  unitEnergy: 65_500,
  unitPriceTrx: 2.5,
  // The most one payment ever buys energy for (the service's cap; above it: energy for this much, the rest refunded
  // minus the fee). What it can carry RIGHT NOW is less: what one provider can fill, less a unit to spare — the API's
  // max_units (founder, 2026-12-11), which the buttons follow.
  maxTrx: 100,
  // The buttons the page renders before the live status has said (and keeps if it cannot be read): the cap before
  // 2026-12-11, 10 TRX.
  fallbackUnits: 4,
  support: "energy@troniti.com",
};

// Support for the energy products (founder, 2026-11-30): Telegram first, email beside it.
export const SUPPORT = {
  telegram: "tronitisupport",
  telegramUrl: "https://t.me/tronitisupport",
  email: RENT.support,
};

// Our TRON Builders League thread (pay-defi): the funding request and the monthly updates, linked from the footer
// (founder, 2026-12-14, after TronZap's footer badge). Text only: no TRON DAO logo, and no "member"/endorsement claim.
export const TBL_URL =
  "https://forum.trondao.org/t/troniti-by-team-troniti-open-tron-energy-prices-and-energy-for-usdt-payments-without-custody/34858";

// The Energy Autopilot for businesses (/business/, roadmap step 1.4 in the main repo; the offer in its
// docs/energy-exchange-plan.md §7.2): a covered wallet pays this per 65k energy its transfers used from our
// delegations, the bandwidth add-on per transfer, and a burn on our watch is credited up to this share of the week's
// bill (founder, plan §16). Prices in SUN: the page's arithmetic stays in integers.
export const BUSINESS = {
  unitEnergy: 65_000,
  unitPriceSun: 2_500_000,   // the list price (founder, 2026-12-11; was 2.40): a discount is agreed per client
  bandwidthSunPerTransfer: 200_000,
  creditCapPct: 5,
};

// Buy TRON Energy (orders in the main repo: src/troniti/zapbuy/orders.py): any receiver, any amount in
// the range, 1 hour, the Rent rate. The order — and the exact amount to pay — comes from the API.
export const BUY = {
  minEnergy: 65_000,
  maxEnergy: 1_000_000,
  step: 1_000,
  presets: [65_000, 131_000, 262_000, 524_000, 1_000_000],
};

// TRON network constants as of November 2026 (the calculator's burn side): what a transaction burns when
// the address has no resources, and what the common transfers need (measured: triggerconstantcontract).
export const NETWORK = {
  burnSunPerEnergy: 100,
  burnSunPerByte: 1_000,
  usdtToHolder: 64_285,
  usdtToNew: 130_285,
  bandwidthPerUsdt: 345,
  bandwidthPerTrx: 267,
};

/** The energy an order carries for `needed`: rounded up to the step, never under the minimum. */
export const toOrderEnergy = (needed: number) => Math.max(BUY.minEnergy, Math.ceil(needed / BUY.step) * BUY.step);

/** Our price for `energy` at the Rent rate, in TRX rounded up to 0.01 as the order rounds it. */
export const ourPriceTrx = (energy: number, unitPriceSun = RENT.unitPriceTrx * 1e6, unitEnergy = RENT.unitEnergy) =>
  (Math.ceil(Math.ceil((energy * unitPriceSun) / unitEnergy) / 10_000) / 100).toFixed(2);
