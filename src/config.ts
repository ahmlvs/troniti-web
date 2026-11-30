// Cabinet URL: the local Vite dev server during `npm run dev`, the production app
// otherwise. Override with PUBLIC_APP_URL in .env when the local cabinet runs on a
// different host/port.
export const APP_URL =
  import.meta.env.PUBLIC_APP_URL ??
  (import.meta.env.DEV ? "http://localhost:5173" : "https://app.troniti.com");

// The public API (api.troniti.com): the Rent TRON Energy page reads the ZapBuy service's live
// status from it (GET /zapbuy). Override with PUBLIC_API_URL for a local API.
export const API_URL = import.meta.env.PUBLIC_API_URL ?? "https://api.troniti.com";

// Rent TRON Energy (the ZapBuy service in the main repo): the address it watches and its terms.
// The page renders these at build time (the QR code too); the live status from the API only says
// whether to send now — and turns the page to "paused" if the API ever names another address.
export const RENT = {
  address: "TJfAQqWCHxYp8jriNwREhhCDhU4yUcm8JB",
  unitEnergy: 65_500,
  unitPriceTrx: 2.5,
  maxTrx: 10,
  support: "energy@troniti.com",
};
