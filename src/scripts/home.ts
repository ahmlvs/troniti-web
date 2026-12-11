// The homepage's client side (landing v2) — a bundled module: the CSP allows no inline script.
// 1. Links to the old homepage's yield anchors (/#how, /#trust, … in tweets, bookmarks, other sites) go to the
//    staking page, where those sections live now. A fragment never reaches the server, so _redirects cannot.
// 2. The live status of the Rent service (api.troniti.com/zapbuy), refreshed every minute while visible.
// 3. Buy's live maximum (api.troniti.com/buy `max_now`: what one provider can fill right now, less a unit to spare),
//    refreshed with it — never the product's 1,000,000 (founder, 2026-12-11: "why show 1M if we cannot fill it"). The
//    Buy door's first fact becomes the range ("Right now: 65,000 to 547,000 energy for 1 hour") and the price table
//    gets its last row, the most one order carries. Unknown, paused or not sane: the door says "From 65,000 energy for
//    1 hour" as built, and that row is not there.
import { API_URL, NETWORK, RENT, ourPriceTrx } from "../config";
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

type Terms = { ready: boolean; unit_energy: number; unit_price_sun: number; max_now: number; min_energy: number; max_energy: number };

const range = document.querySelector<HTMLElement>('[data-fact="door-buy-0"]');
const built = range?.textContent ?? "";
const tbody = document.querySelector<HTMLTableSectionElement>("#prices tbody");
const rowTpl = document.querySelector<HTMLTemplateElement>("template[data-buy-max-row]");

// What the page may show: an open service whose maximum is a whole amount inside the product's range, at a price in
// the Rent rate's neighbourhood (1..10 TRX a unit, as rent.ts checks it).
const sane = (t: Terms) =>
  t.ready === true &&
  [t.max_now, t.min_energy, t.max_energy, t.unit_energy, t.unit_price_sun].every((v) => Number.isInteger(v)) &&
  t.min_energy > 0 && t.max_now >= t.min_energy && t.max_now <= t.max_energy &&
  t.unit_energy > 0 && t.unit_price_sun >= 1_000_000 && t.unit_price_sun <= 10_000_000;

const showBuy = (got: Terms | null) => {
  const t = got !== null && typeof got === "object" && sane(got) ? got : null;
  if (range) range.textContent = t ? L.t("live.homeBuyRange", { min: L.num(t.min_energy), max: L.num(t.max_now) }) : built;
  tbody?.querySelector("[data-live-row]")?.remove();
  // the row only while it is the largest: under the rows built in, it would read as more than it is
  if (!t || !tbody || !rowTpl || !(t.max_now > Number(rowTpl.dataset.above))) return;
  const row = rowTpl.content.firstElementChild!.cloneNode(true) as HTMLElement;
  const ours = Number(ourPriceTrx(t.max_now, t.unit_price_sun, t.unit_energy));
  const burnedSun = t.max_now * NETWORK.burnSunPerEnergy;
  const burned = Math.round(burnedSun / 10_000) / 100;
  const cells: Record<string, string> = {
    what: L.t("live.homeBuyMax", { energy: L.num(t.max_now) }),
    energy: L.num(t.max_now),
    ours: L.fixed(ours, 2),
    burned: L.trx(burnedSun),
    save: String(Math.round(((burned - ours) / burned) * 100)),
  };
  for (const [k, v] of Object.entries(cells)) row.querySelector<HTMLElement>(`[data-cell="${k}"]`)!.textContent = v;
  row.dataset.liveRow = "";
  tbody.append(row);
};

const checkBuy = () =>
  fetch(`${API_URL}/buy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((t: Terms) => showBuy(t))
    .catch(() => showBuy(null));

const refresh = () => {
  if (chip) void check();
  if (range || rowTpl) void checkBuy();
};
if (chip || range || rowTpl) {
  refresh();
  setInterval(() => {
    if (document.visibilityState === "visible") refresh();
  }, 60_000);
}
