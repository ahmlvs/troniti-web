// Buy TRON Energy on troniti.com — the calculator (as TronSave's /tools/calculator) that hands off to the
// app. Orders are placed signed in (app.troniti.com/buy), never anonymously: an order reserves a unique
// amount, and anonymous ones could be multiplied. Here: the operation (a USDT transfer to a holder / to a
// address with no USDT, or an exact energy amount) and how many → the energy needed, the energy to order (steps of
// 1,000), the bandwidth, what the network would burn, our price and the saving; the receiver is optional
// but checked for real (base58check). "Continue in the app" carries energy + receiver (/buy?…). A bundled
// module: the CSP allows no inline script.
import { API_URL, APP_URL, BUY, NETWORK, ourPriceTrx, toOrderEnergy } from "../config";
import { cleanAddress, isTronAddress } from "../lib/tronAddress";

type Terms = { ready: boolean; unit_energy: number; unit_price_sun: number; max_now: number;
               min_energy: number; max_energy: number; step: number };
type Op = "holder" | "fresh" | "custom";

const root = document.querySelector<HTMLElement>("[data-buy]");
if (root) {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const fmt = (n: number) => n.toLocaleString("en-US");
  const trx = (sun: number) => (sun / 1e6).toLocaleString("en-US", { maximumFractionDigits: 4 });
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
  const maxEnergy = () => terms?.max_energy ?? BUY.maxEnergy;
  const maxTransfers = () => Math.floor(maxEnergy() / perTransfer());
  const step = () => terms?.step ?? BUY.step;
  const minEnergy = () => terms?.min_energy ?? BUY.minEnergy;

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

    const n = Number(transfersInput.value);
    const e = Number(energyInput.value);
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
    $("[data-price]").textContent = price ?? "—";
    if (show && price) {
      const save = burnSun / 1e6 - Number(price);
      $("[data-save]").textContent = `${save.toFixed(2)} TRX (${Math.round((save / (burnSun / 1e6)) * 100)}%)`;
    } else $("[data-save]").textContent = "—";

    // more than one provider can fill right now: say so, and don't send them to an order that will be refused
    const overNow = show && terms !== null && terms.ready && order > terms.max_now;
    if (overNow) {
      $("[data-status]").dataset.state = "paused";
      $("[data-status-text]").textContent = `Right now one order can carry up to ${fmt(terms!.max_now)} energy — order less, or try later.`;
    } else if (terms?.ready) {
      $("[data-status]").dataset.state = "ready";
      $("[data-status-text]").textContent = `Ready — up to ${fmt(terms.max_now)} energy in one order right now.`;
    }

    const q = new URLSearchParams({ energy: String(order) });
    const rx = cleanAddress(receiverInput.value);
    if (rx && receiverOk) q.set("receiver", rx);
    go.href = `${APP_URL}/buy?${q}`;
    setEnabled(show && receiverOk && !overNow);
  };

  // leaving a field snaps it into its rule
  transfersInput.addEventListener("blur", () => {
    const n = Math.round(Number(transfersInput.value)) || 1;
    transfersInput.value = String(Math.min(maxTransfers(), Math.max(1, n)));
    update();
  });
  energyInput.addEventListener("blur", () => {
    const v = Number(energyInput.value) || minEnergy();
    energyInput.value = String(Math.min(maxEnergy(), Math.max(minEnergy(), Math.round(v / step()) * step())));
    update();
  });
  [transfersInput, energyInput].forEach((el) => el.addEventListener("input", update));
  opButtons.forEach((b) =>
    b.addEventListener("click", () => {
      current = b.dataset.op as Op;
      opButtons.forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      if (current !== "custom") transfersInput.value = String(Math.min(maxTransfers(), Math.max(1, Number(transfersInput.value) || 1)));
      update();
    }),
  );
  // the stepper: one less / one more, within 1..the most one order carries
  root.querySelectorAll<HTMLButtonElement>("[data-step]").forEach((b) =>
    b.addEventListener("click", () => {
      const v = (Math.round(Number(transfersInput.value)) || 1) + Number(b.dataset.step);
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
      ? "This address has a typo — its checksum does not match. Copy it again."
      : "Not a TRON address — it starts with T and has 34 characters.";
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

  fetch(`${API_URL}/buy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((t: Terms) => {
      terms = t;
      if (!t.ready) {
        $("[data-status]").dataset.state = "paused";
        $("[data-status-text]").textContent = "Paused for a moment — orders open again soon.";
      }
      update();
    })
    .catch(() => {
      $("[data-status]").dataset.state = "unknown";
      $("[data-status-text]").textContent = "Live status unavailable — the service may still be running.";
    });

  update();
}
