// The TRON energy price index (/tron-energy-price/): the API's answer to GET /energy-prices (main repo:
// src/troniti/supply/index.py) and the helpers the page and its script share. Prices are integer SUN for one
// 65,000-energy package; TRX only for display.

export type Stat = { min_sun: number; median_sun: number; max_sun: number; samples: number; cheapest_share: number };
export type ProviderPrice = {
  provider: string;
  source: string; // api | public | estimate
  now_sun: Record<string, number | null>; // "300" | "900" | "3600" → SUN per 65k, null = not sold / no fresh quote
  stats: Record<string, Stat>;
};
export type PricePoint = { at: string; cheapest_sun: number; cheapest_provider: string; median_sun: number };
export type HourCheapest = { hour: number; provider: string; median_sun: number };
export type EnergyPrices = {
  package_energy: number;
  burn_sun: number;
  captured_at: string | null;
  window_from: string | null;
  captures: number;
  providers: ProviderPrice[];
  market_avg_sun: number | null;
  by_hour: HourCheapest[];
  series: PricePoint[];
};

export const DURATIONS = ["300", "900", "3600"] as const;
export const DURATION_LABEL: Record<string, string> = { "300": "5 min", "900": "15 min", "3600": "1 hour" };
export const HOUR = "3600";
export const FRESH_MS = 2 * 3600_000; // the capture runs hourly: older than two hours = something is wrong

// The providers' public names; a slug this list doesn't know yet shows as it is.
const NAMES: Record<string, string> = {
  tronagg: "TRONAgg",
  catfee: "CatFee",
  netts: "Netts",
  tronbid: "TronBid",
  justlend: "JustLend DAO",
  tronsave: "TronSave",
  feee: "Feee.io",
};
export const providerName = (slug: string) => NAMES[slug] ?? slug;

/** SUN → TRX with two decimals, rounded half up on the integer (never a float artefact like 1.105 → "1.10"). */
export const trx = (sun: number) => (Math.round(sun / 10_000) / 100).toFixed(2);

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};

/** The numbers the page leads with: the cheapest 1-hour price now and who quotes it, the median and the dearest. */
export function headline(d: EnergyPrices) {
  const now = d.providers
    .map((p) => ({ provider: p.provider, sun: p.now_sun[HOUR] }))
    .filter((x): x is { provider: string; sun: number } => x.sun != null)
    .sort((a, b) => a.sun - b.sun);
  if (!now.length) return null;
  return { cheapest: now[0], dearest: now[now.length - 1], median: median(now.map((x) => x.sun)), count: now.length };
}

const hh = (h: number) => `${String(h % 24).padStart(2, "0")}:00`;

/** The cheapest and the dearest hours of the day (UTC), each as the hours sharing the extreme price, in ranges. */
export function hourExtremes(byHour: HourCheapest[]) {
  if (byHour.length < 24) return null; // less than a full day of captures says nothing about the hour
  const pick = (target: number) => {
    const hours = byHour.filter((h) => h.median_sun === target).map((h) => h.hour);
    const runs: [number, number][] = [];
    for (const h of hours) {
      const last = runs[runs.length - 1];
      if (last && last[1] === h - 1) last[1] = h;
      else runs.push([h, h]);
    }
    return {
      sun: target,
      hours,
      runs,
      label: runs.map(([a, b]) => `${hh(a)}–${hh(b + 1)}`).join(", "),
      short: `${String(runs[0][0]).padStart(2, "0")}–${String((runs[0][1] + 1) % 24).padStart(2, "0")}`, // the first run, "04–08"
      providers: [...new Set(byHour.filter((h) => h.median_sun === target).map((h) => providerName(h.provider)))],
    };
  };
  const low = pick(Math.min(...byHour.map((h) => h.median_sun)));
  const high = pick(Math.max(...byHour.map((h) => h.median_sun)));
  return { low, high, spreadPct: Math.round(((high.sun - low.sun) / high.sun) * 100) };
}

// The "prices now" table: one row per provider, built from the same cells at build time (the page) and on every
// refresh (src/scripts/prices.ts), so the two never drift apart.
export type Cell = { text: string; cls: string };
const CELL = "whitespace-nowrap px-3 py-3 text-right sm:px-5";
export const COLUMNS: Cell[] = [
  { text: "Provider", cls: "px-3 py-3 text-left font-normal sm:px-5" },
  { text: "5 min", cls: "hidden px-5 py-3 text-right font-normal md:table-cell" },
  { text: "15 min", cls: "hidden px-5 py-3 text-right font-normal md:table-cell" },
  { text: "1 hour", cls: "px-3 py-3 text-right font-normal sm:px-5" },
  { text: "1 hour, week median", cls: "hidden px-5 py-3 text-right font-normal sm:table-cell" },
  { text: "Cheapest, % of checks", cls: "hidden px-5 py-3 text-right font-normal lg:table-cell" },
];

export function rowCells(p: ProviderPrice, cheapest: boolean): Cell[] {
  const price = (d: string, cls: string) => {
    const sun = p.now_sun[d];
    return sun == null ? { text: "—", cls: `${cls} text-text-muted/60` } : { text: trx(sun), cls: `${cls} text-text-soft` };
  };
  const hour = p.now_sun[HOUR];
  const week = p.stats[HOUR];
  return [
    { text: providerName(p.provider) + (p.source === "estimate" ? " *" : ""), cls: "px-3 py-3 font-sans text-text-soft sm:px-5" },
    price("300", `hidden ${CELL} md:table-cell`),
    price("900", `hidden ${CELL} md:table-cell`),
    hour == null
      ? { text: "—", cls: `${CELL} text-text-muted/60` }
      : { text: trx(hour), cls: `${CELL} font-semibold ${cheapest ? "text-accent" : "text-text"}` },
    week ? { text: trx(week.median_sun), cls: `hidden ${CELL} text-text-muted sm:table-cell` } : { text: "—", cls: `hidden ${CELL} text-text-muted/60 sm:table-cell` },
    week ? { text: `${Math.round(week.cheapest_share * 100)}%`, cls: `hidden ${CELL} text-text-muted lg:table-cell` } : { text: "—", cls: `hidden ${CELL} text-text-muted/60 lg:table-cell` },
  ];
}

/** "1 Dec 2026, 09:05 UTC" */
export const utcTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }) + " UTC";

/** "28 Nov" */
export const utcDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });

/** Whole days the series covers (at least 1). */
export const daysCovered = (d: EnergyPrices) =>
  d.window_from && d.captured_at
    ? Math.max(1, Math.round((Date.parse(d.captured_at) - Date.parse(d.window_from)) / 86_400_000))
    : 0;
