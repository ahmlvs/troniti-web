// Buy TRON Energy on troniti.com — the calculator (as TronSave's /tools/calculator) that hands off to the
// app. Orders are placed signed in (app.troniti.com/buy), never anonymously: an order reserves a unique
// amount, and anonymous ones could be multiplied. Here: the operation (a USDT transfer to a holder / to a
// address with no USDT, or an exact energy amount) and how many → the energy needed, the energy to order (steps of
// 1,000), the bandwidth, what the network would burn, our price and the saving; the receiver is optional
// but checked for real (base58check). "Continue in the app" carries energy + receiver (/buy?…) and a partner link's utm tags. A bundled
// module: the CSP allows no inline script.
import { API_URL, APP_URL, BUY, NETWORK, ourPriceTrx, toOrderEnergy } from "../config";
import { cleanAddress, isTronAddress } from "../lib/tronAddress";
import { clientLocale } from "../i18n/client.js";

type Terms = { ready: boolean; unit_energy: number; unit_price_sun: number; max_now: number;
               min_energy: number; max_energy: number; step: number };
type Op = "holder" | "fresh" | "custom";

const root = document.querySelector<HTMLElement>("[data-buy]");
if (root) {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  // The page's words and numbers (src/i18n, carried by the page): 64,285 / 64 285, 6.4285 / 6,4285.
  const L = clientLocale();
  const fmt = (n: number) => L.num(n);
  const trx = (sun: number) => L.dec(sun / 1e6, 4);
  let terms: Terms | null = null;
  let receiverOk = true; // empty is fine: the app fills in the signed-in wallet

  let current: Op = "holder";
  const opButtons = [...root.querySelectorAll<HTMLButtonElement>("[data-op]")];
  const transfersInput = $<HTMLInputElement>("[data-transfers]");
  const energyInput = $<HTMLInputElement>("[data-energy]");
  const receiverInput = $<HTMLInputElement>("[data-receiver]");
  const receiverError = $("[data-receiver-error]");
  const go = $<HTMLAnchorElement>("[data-continue]");

  const op = () => current;
  const perTransfer = () => (op() === "fresh" ? NETWORK.usdtToNew : NETWORK.usdtToHolder);
  // The most one order carries: once the live terms say, what one provider can fill right now (`max_now`, less a unit
  // to spare — founder, 2026-12-11: "why show 1M if we cannot fill it"); the product's range before that, or while
  // paused. At least one transfer, so a cap under a new-holder transfer is said by the status line (`overNow`), not by
  // an empty range.
  const maxEnergy = () => {
    const top = terms?.max_energy ?? BUY.maxEnergy;
    return terms?.ready && terms.max_now >= minEnergy() ? Math.min(top, terms.max_now) : top;
  };
  const maxTransfers = () => Math.max(1, Math.floor(maxEnergy() / perTransfer()));
  const step = () => terms?.step ?? BUY.step;
  const minEnergy = () => terms?.min_energy ?? BUY.minEnergy;

  // A count typed the reader's way. Both fields hold whole numbers, so a mark between groups of exactly three digits
  // groups thousands, the same mark each time: 131,000 (English), 131 000 (Russian) and 131.000 (Spanish) are
  // each 131000, and 1.000.000 is a million. Any other mark is a decimal point (2.5, 2,5), which the field's rule
  // then refuses. Anything else reads as 0, like an empty field, including 0x10, 1e5 and Infinity, which Number()
  // would take.
  const typed = (raw: string) => {
    const s = raw.replace(/\s/g, "");
    if (/^\d{1,3}([.,])\d{3}(\1\d{3})*$/.test(s)) return Number(s.replace(/[.,]/g, ""));
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(",", ".")) : 0;
  };
  const transfersValid = (n: number) => Number.isInteger(n) && n >= 1 && n <= maxTransfers();
  const energyValid = (e: number) => Number.isInteger(e) && e >= minEnergy() && e <= maxEnergy() && e % step() === 0;

  const setEnabled = (ok: boolean) => {
    go.setAttribute("aria-disabled", String(!ok));
    go.classList.toggle("pointer-events-none", !ok);
    go.classList.toggle("opacity-60", !ok);
  };
  const flag = (el: HTMLElement, bad: boolean) => {
    el.classList.toggle("text-negative", bad);
    el.classList.toggle("text-text-muted", !bad);
  };

  const update = () => {
    const custom = op() === "custom";
    $("[data-transfers-box]").classList.toggle("hidden", custom);
    $("[data-energy-box]").classList.toggle("hidden", !custom);
    $("[data-max-transfers]").textContent = String(maxTransfers());
    // the energy presets: none above what one order can carry now, and that maximum itself as the last one
    const cap = maxEnergy();
    const presets = [...root.querySelectorAll<HTMLButtonElement>("[data-preset]:not([data-preset-max])")];
    presets.forEach((b) => b.classList.toggle("hidden", Number(b.dataset.preset) > cap));
    const capButton = $<HTMLButtonElement>("[data-preset-max]");
    capButton.dataset.preset = String(cap);
    capButton.textContent = cap >= 1_000_000 ? L.t("fmt.M", { v: L.dec(cap / 1_000_000) }) : L.t("fmt.k", { v: L.dec(cap / 1000) });
    capButton.classList.toggle("hidden", presets.some((b) => Number(b.dataset.preset) === cap));
    $("[data-max-energy]").textContent = fmt(cap);

    const n = typed(transfersInput.value);
    const e = typed(energyInput.value);
    const inputOk = custom ? energyValid(e) : transfersValid(n);
    flag($("[data-transfers-hint]"), !custom && !inputOk);
    flag($("[data-limit]"), custom && !inputOk);

    const needed = custom ? e : n * perTransfer();
    const order = custom ? e : toOrderEnergy(needed);
    const show = inputOk && needed > 0;
    $("[data-needed]").textContent = show ? fmt(needed) : "—";
    $("[data-order-energy]").textContent = show ? fmt(order) : "—";
    $("[data-bandwidth]").textContent = show && !custom ? fmt(n * NETWORK.bandwidthPerUsdt) : "—";
    const burnSun = needed * NETWORK.burnSunPerEnergy;
    $("[data-burn]").textContent = show ? trx(burnSun) : "—";
    const price = show ? ourPriceTrx(order, terms?.unit_price_sun, terms?.unit_energy) : null;
    $("[data-price]").textContent = price ? L.fixed(Number(price), 2) : "—";
    if (show && price) {
      const save = burnSun / 1e6 - Number(price);
      $("[data-save]").textContent = L.t("buyjs.save", {
        trx: L.fixed(Number(save.toFixed(2)), 2),
        pct: Math.round((save / (burnSun / 1e6)) * 100),
      });
    } else $("[data-save]").textContent = "—";

    // more than one provider can fill right now: say so, and don't send them to an order that will be refused
    const overNow = show && terms !== null && terms.ready && order > terms.max_now;
    if (overNow) {
      $("[data-status]").dataset.state = "paused";
      $("[data-status-text]").textContent = L.t("live.buyOver", { max: fmt(terms!.max_now) });
    } else if (terms?.ready) {
      $("[data-status]").dataset.state = "ready";
      $("[data-status-text]").textContent = L.t("live.buyReady", { max: fmt(terms.max_now) });
    }

    const q = new URLSearchParams({ energy: String(order) });
    const rx = cleanAddress(receiverInput.value);
    if (rx && receiverOk) q.set("receiver", rx);
    carried.forEach(([k, v]) => q.set(k, v));
    go.href = `${APP_URL}/buy?${q}`;
    setEnabled(show && receiverOk && !overNow);
  };

  // leaving a field snaps it into its rule
  transfersInput.addEventListener("blur", () => {
    const n = Math.round(typed(transfersInput.value)) || 1;
    transfersInput.value = String(Math.min(maxTransfers(), Math.max(1, n)));
    update();
  });
  energyInput.addEventListener("blur", () => {
    const v = typed(energyInput.value) || minEnergy();
    energyInput.value = String(Math.min(maxEnergy(), Math.max(minEnergy(), Math.round(v / step()) * step())));
    update();
  });
  [transfersInput, energyInput].forEach((el) => el.addEventListener("input", update));
  opButtons.forEach((b) =>
    b.addEventListener("click", () => {
      current = b.dataset.op as Op;
      opButtons.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      if (current !== "custom") transfersInput.value = String(Math.min(maxTransfers(), Math.max(1, Math.round(typed(transfersInput.value)) || 1)));
      update();
    }),
  );
  // the stepper: one less / one more, within 1..the most one order carries
  root.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((b) =>
    b.addEventListener("click", () => {
      const v = (Math.round(typed(transfersInput.value)) || 1) + Number(b.dataset.step);
      transfersInput.value = String(Math.min(maxTransfers(), Math.max(1, v)));
      update();
    }),
  );
  root.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => {
      energyInput.value = b.dataset.preset!;
      update();
    }),
  );

  // The receiver: optional, but if given a real address. While typing, speak up once the value cannot
  // become an address or is complete but wrong; on leaving the field, about anything that is not one.
  const checkReceiver = async (final: boolean) => {
    const cleaned = cleanAddress(receiverInput.value);
    if (cleaned !== receiverInput.value) receiverInput.value = cleaned;
    const ok = cleaned ? await isTronAddress(cleaned) : true;
    if (receiverInput.value !== cleaned) return; // typed on meanwhile — a newer check decides
    receiverOk = ok;
    const hopeless = !/^T?[1-9A-HJ-NP-Za-km-z]*$/.test(cleaned) || cleaned.length > 34;
    const show = Boolean(cleaned) && !ok && (final || hopeless || cleaned.length === 34);
    receiverError.textContent = !show ? "" : cleaned.length === 34 && !hopeless
      ? L.t("buyjs.typo")
      : L.t("buyjs.notTron");
    receiverError.classList.toggle("hidden", !show);
    receiverInput.classList.toggle("border-negative", show);
    update();
  };
  receiverInput.addEventListener("input", () => void checkReceiver(false));
  receiverInput.addEventListener("blur", () => void checkReceiver(true));

  // Enter in any field: on to the app when everything is right (the form has no submit button, so the
  // browser itself would do nothing), never a page reload.
  $("[data-form]").addEventListener("submit", (e) => e.preventDefault());
  $("[data-form]").addEventListener("keydown", async (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    if (e.target === receiverInput) await checkReceiver(true);
    if (go.getAttribute("aria-disabled") !== "true") window.location.href = go.href;
  });

  // A partner's link fills the calculator (main repo docs/web/partner-links.md): `?receiver=T…` (checked like a typed
  // one), `?transfers=N` and `?to=new` (USDT to an address with no USDT: 131k each) or `?energy=N` (an exact amount).
  // Anything out of range is shown as such, as if typed. The partner's `utm_*` tags travel on to the app.
  const link = new URLSearchParams(window.location.search);
  const carried = [...link].filter(([k]) => /^utm_(source|medium|campaign|content|term)$/.test(k));
  {
    const e = Math.round(Number(link.get("energy")));
    const n = Math.round(Number(link.get("transfers")));
    const to = link.get("to");
    const pick: Op = Number.isFinite(e) && e > 0 ? "custom" : to === "new" || to === "fresh" ? "fresh" : "holder";
    current = pick;
    opButtons.forEach((x) => x.setAttribute("aria-checked", String(x.dataset.op === pick)));
    if (pick === "custom") energyInput.value = String(Math.max(minEnergy(), Math.round(e / step()) * step()));
    else if (Number.isFinite(n) && n > 0) transfersInput.value = String(n);
    const rx = link.get("receiver");
    if (rx) {
      receiverInput.value = rx;
      void checkReceiver(true);
    }
  }

  fetch(`${API_URL}/buy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((t: Terms) => {
      terms = t;
      if (!t.ready) {
        $("[data-status]").dataset.state = "paused";
        $("[data-status-text]").textContent = L.t("live.buyPaused");
      }
      update();
    })
    .catch(() => {
      $("[data-status]").dataset.state = "unknown";
      $("[data-status-text]").textContent = L.t("live.unknown");
    });

  update();
}
