// Rent TRON Energy — the page's client side: the unit presets, the copy buttons, and the live
// status from api.troniti.com/zapbuy (the ZapBuy service's last check). A bundled module: the
// CSP allows no inline script. Everything degrades to the static page if a fetch fails.
import { API_URL, RENT } from "../config";

const root = document.querySelector<HTMLElement>("[data-rent]");
if (root) {
  let unitEnergy = RENT.unitEnergy;
  let unitPrice = RENT.unitPriceTrx;
  let units = 1;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const fmt = (n: number) => n.toLocaleString("en-US");
  const trx = (n: number) => `${Number(n.toFixed(6))}`;

  const render = () => {
    $("[data-energy]")!.textContent = fmt(units * unitEnergy);
    $("[data-pay]")!.textContent = trx(units * unitPrice);
    root.querySelectorAll<HTMLButtonElement>("[data-units]").forEach((b) => {
      const on = Number(b.dataset.units) === units;
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("border-accent", on);
      b.classList.toggle("text-accent", on);
    });
  };

  root.querySelectorAll<HTMLButtonElement>("[data-units]").forEach((b) =>
    b.addEventListener("click", () => {
      units = Number(b.dataset.units);
      render();
    }),
  );

  root.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      const what = b.dataset.copy === "pay" ? $("[data-pay]")!.textContent ?? "" : RENT.address;
      try {
        await navigator.clipboard.writeText(what);
        const label = b.textContent;
        b.textContent = "Copied";
        setTimeout(() => (b.textContent = label), 1500);
      } catch {
        /* the value stays selectable by hand */
      }
    }),
  );

  const status = (state: "ready" | "paused" | "unknown", text: string) => {
    const el = $("[data-status]")!;
    el.dataset.state = state;
    $("[data-status-text]")!.textContent = text;
  };

  fetch(`${API_URL}/zapbuy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((s: { address: string | null; ready: boolean; unit_energy: number; unit_price_sun: number }) => {
      if (s.address !== RENT.address) {
        status("paused", "Paused — please don't send now.");
        return;
      }
      unitEnergy = s.unit_energy;
      unitPrice = s.unit_price_sun / 1_000_000;
      render();
      if (s.ready) status("ready", "Ready — energy lands in about 15 seconds.");
      else status("paused", "Paused for a moment — please don't send now.");
    })
    .catch(() => status("unknown", "Live status unavailable — the service may still be running."));

  render();
}
