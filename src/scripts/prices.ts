// TRON Energy Price Today — the page's client side (a bundled module: the CSP allows no inline script).
//  1. "Now" stays now: the tiles, the table and the "checked" line refresh from api.troniti.com/energy-prices at
//     load and every 5 minutes while the page is visible. The build-time numbers stay if a fetch fails.
//  2. The week chart's hover layer: a crosshair snapped to the nearest hourly check, one tooltip for both lines;
//     the same on keyboard focus with ← / → (Home / End jump to the ends).
//  3. The hour columns' tooltip, on hover and on focus.
// Everything from the API goes into the page with textContent, never as HTML.
import { API_URL } from "../config";
import type { EnergyPrices } from "../lib/prices";
import { FRESH_MS, headline, providerName, rowCells } from "../lib/prices";
import { clientLocale } from "../i18n/client.js";

// The page's words and numbers (src/i18n, carried by the page): what it says and how it writes 1.85 / 1,85.
const L = clientLocale();
const trx = L.trx;

const root = document.querySelector<HTMLElement>("[data-prices]");

function setText(sel: string, text: string) {
  const el = root?.querySelector<HTMLElement>(sel);
  if (el) el.textContent = text;
}

function showUpdated(at: string | null) {
  const chip = root?.querySelector<HTMLElement>("[data-updated]");
  if (!chip || !at) return;
  const fresh = Date.now() - Date.parse(at) < FRESH_MS;
  chip.dataset.state = fresh ? "ready" : "stale";
  setText("[data-updated-text]", L.t(fresh ? "pricejs.checked" : "pricejs.late", { at: L.utc(at) }));
}

function render(d: EnergyPrices) {
  if (!root || !d.captured_at) return;
  showUpdated(d.captured_at);
  const head = headline(d);
  if (head) {
    setText("[data-tile-cheapest]", trx(head.cheapest.sun));
    setText("[data-tile-cheapest-who]", L.t("pricejs.who", { who: providerName(head.cheapest.provider) }));
    setText("[data-tile-median]", trx(head.median));
    setText("[data-tile-median-who]", L.tn("pricejs.count", head.count));
    // The USDT-fee block: one package covers a transfer to a holder, two cover one to an empty balance.
    setText("[data-fee-cheapest-1]", trx(head.cheapest.sun));
    setText("[data-fee-cheapest-2]", trx(2 * head.cheapest.sun));
  }
  const tbody = root.querySelector<HTMLElement>("[data-now-rows]");
  if (tbody && d.providers.length) {
    const rows = d.providers.map((p, i) => {
      const tr = document.createElement("tr");
      for (const c of rowCells(L, p, i === 0 && p.now_sun["3600"] != null)) {
        const td = document.createElement("td");
        td.className = c.cls;
        td.textContent = c.text;
        tr.append(td);
      }
      return tr;
    });
    tbody.replaceChildren(...rows);
  }
  const avg = root.querySelector<HTMLElement>("[data-market-avg]");
  if (avg) {
    if (d.market_avg_sun == null) avg.replaceChildren();
    else {
      const v = document.createElement("span");
      v.className = "mono text-text-soft";
      v.textContent = trx(d.market_avg_sun);
      const [before, after] = L.t("pricejs.avg").split("{avg}");
      avg.replaceChildren(before, v, after);
    }
  }
}

if (root) {
  const at = root.querySelector<HTMLElement>("[data-updated]")?.dataset.at;
  if (at) showUpdated(at);
  const refresh = () =>
    fetch(`${API_URL}/energy-prices`, { cache: "no-store" })
      .then((r) => (r.ok ? (r.json() as Promise<EnergyPrices>) : Promise.reject(new Error(String(r.status)))))
      .then(render)
      .catch(() => {
        const chip = root.querySelector<HTMLElement>("[data-updated]");
        if (chip && chip.dataset.state === "checking") {
          chip.dataset.state = "unknown";
          setText("[data-updated-text]", L.t("pricejs.unavailable"));
        }
      });
  void refresh();
  setInterval(() => {
    if (document.visibilityState === "visible") void refresh();
  }, 5 * 60_000);
}

// --- the week chart: crosshair + tooltip ---------------------------------------------------------------------

type Island = { t0: number; t1: number; top: number; points: [number, number, number, string][] };
const chart = document.querySelector<HTMLElement>("[data-chart]");
const island = chart?.querySelector<HTMLScriptElement>("[data-chart-data]");
if (chart && island?.textContent) {
  const { t0, t1, top, points } = JSON.parse(island.textContent) as Island;
  const plot = chart.querySelector<HTMLElement>("[data-plot]")!;
  const cross = chart.querySelector<HTMLElement>("[data-crosshair]")!;
  const tip = chart.querySelector<HTMLElement>("[data-tip]")!;
  const dotC = chart.querySelector<HTMLElement>("[data-dot-c]")!;
  const dotM = chart.querySelector<HTMLElement>("[data-dot-m]")!;
  const q = (sel: string) => chart.querySelector<HTMLElement>(sel)!;
  const xPct = (t: number) => ((t - t0) / (t1 - t0)) * 100;
  const yPct = (v: number) => 100 - (v / top) * 100;
  let current = points.length - 1;

  const show = (i: number) => {
    current = Math.max(0, Math.min(points.length - 1, i));
    const [t, c, m, who] = points[current];
    const left = xPct(t);
    cross.style.left = `${left}%`;
    dotC.style.left = dotM.style.left = `${left}%`;
    dotC.style.top = `${yPct(c)}%`;
    dotM.style.top = `${yPct(m)}%`;
    q("[data-tip-time]").textContent = L.utc(t);
    q("[data-tip-c]").textContent = `${trx(c)} TRX`;
    q("[data-tip-p]").textContent = who;
    q("[data-tip-m]").textContent = `${trx(m)} TRX`;
    // keep the tooltip inside the plot: right of the crosshair on the left half, left of it on the right half
    tip.style.left = left < 55 ? `calc(${left}% + 12px)` : "";
    tip.style.right = left < 55 ? "" : `calc(${100 - left}% + 12px)`;
    for (const el of [cross, tip, dotC, dotM]) el.hidden = false;
  };
  const hide = () => {
    for (const el of [cross, tip, dotC, dotM]) el.hidden = true;
  };
  const nearest = (clientX: number) => {
    const box = plot.getBoundingClientRect();
    const t = t0 + ((clientX - box.left) / box.width) * (t1 - t0);
    let best = 0;
    for (let i = 1; i < points.length; i++) if (Math.abs(points[i][0] - t) < Math.abs(points[best][0] - t)) best = i;
    return best;
  };

  plot.addEventListener("pointermove", (e) => show(nearest(e.clientX)));
  plot.addEventListener("pointerdown", (e) => show(nearest(e.clientX)));
  plot.addEventListener("pointerleave", hide);
  plot.addEventListener("focus", () => show(current));
  plot.addEventListener("blur", hide);
  plot.addEventListener("keydown", (e) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (step) show(current + step);
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(points.length - 1);
    else return;
    e.preventDefault();
  });
}

// --- the hour columns: one tooltip ---------------------------------------------------------------------------

const hoursFig = document.querySelector<HTMLElement>("[data-hours]");
if (hoursFig) {
  const tip = hoursFig.querySelector<HTMLElement>("[data-hour-tip]")!;
  const set = (sel: string, text: string) => (tip.querySelector<HTMLElement>(sel)!.textContent = text);
  const show = (col: HTMLElement) => {
    set("[data-tip-hour]", col.dataset.label ?? "");
    set("[data-tip-value]", col.dataset.value ?? "");
    set("[data-tip-provider]", col.dataset.provider ?? "");
    const left = parseFloat(col.style.left) + parseFloat(col.style.width) / 2;
    tip.style.left = `${Math.min(88, Math.max(12, left))}%`;
    tip.hidden = false;
  };
  hoursFig.querySelectorAll<HTMLElement>("[data-hour]").forEach((col) => {
    col.addEventListener("pointerenter", () => show(col));
    col.addEventListener("focus", () => show(col));
    col.addEventListener("pointerleave", () => (tip.hidden = true));
    col.addEventListener("blur", () => (tip.hidden = true));
  });
}
