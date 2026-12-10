// The homepage's client side (landing v2) — a bundled module: the CSP allows no inline script.
// 1. Links to the old homepage's yield anchors (/#how, /#trust, … in tweets, bookmarks, other sites) go to the
//    staking page, where those sections live now. A fragment never reaches the server, so _redirects cannot.
// 2. The live status of the Rent service (api.troniti.com/zapbuy), refreshed every minute while visible.
import { API_URL, RENT } from "../config";
import { clientLocale } from "../i18n/client.js";

const L = clientLocale();
const MOVED = new Set(["#how", "#trust", "#pricing", "#proof", "#engine", "#yield", "#cta"]);
if (MOVED.has(location.hash)) location.replace(`${L.path("/tron-staking/")}${location.hash}`);

const chip = document.querySelector<HTMLElement>("[data-status]");
const text = document.querySelector<HTMLElement>("[data-status-text]");
const show = (state: "ready" | "paused" | "unknown", line: string) => {
  if (!chip || !text) return;
  chip.dataset.state = state;
  text.textContent = line;
};

const check = () =>
  fetch(`${API_URL}/zapbuy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((s: { address: string | null; ready: boolean }) => {
      // the address the page sends people to pay is built in (config.ts); a status naming another is no "go"
      if (s.address !== RENT.address || !s.ready) show("paused", L.t("live.homePaused"));
      else show("ready", L.t("live.homeReady"));
    })
    .catch(() => show("unknown", L.t("live.homeUnknown")));

if (chip) {
  void check();
  setInterval(() => {
    if (document.visibilityState === "visible") void check();
  }, 60_000);
}
