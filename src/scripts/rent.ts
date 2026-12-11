// Rent TRON Energy — the page's client side: the unit buttons, the copy buttons, and the live
// status from api.troniti.com/zapbuy (the ZapBuy service's last check): whether to send now, and how many units one
// payment can carry right now (`max_units`: what one provider can fill, less a unit to spare — the buttons go 1..that,
// founder 2026-12-11). A bundled module: the CSP allows no inline script. Everything degrades to the static page (its
// RENT.fallbackUnits buttons) if a fetch fails.
import { API_URL, RENT } from "../config";
import { clientLocale } from "../i18n/client.js";

const root = document.querySelector<HTMLElement>("[data-rent]");
if (root) {
  let unitEnergy = RENT.unitEnergy;
  let unitPrice = RENT.unitPriceTrx;
  let units = 1;
  let maxUnits = RENT.fallbackUnits;
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel);
  // The page's words and numbers (src/i18n): the amount is shown the page's way (2,5 on a Russian page), and copied
  // the way a wallet reads it (2.5).
  const L = clientLocale();
  const fmt = (n: number) => L.num(n);
  const plain = (n: number) => `${Number(n.toFixed(6))}`;
  const trx = (n: number) => L.dec(Number(n.toFixed(6)));

  const render = () => {
    $("[data-energy]")!.textContent = fmt(units * unitEnergy);
    root.querySelectorAll<HTMLElement>("[data-pay]").forEach((el) => (el.textContent = trx(units * unitPrice)));
    root.querySelectorAll<HTMLElement>("[data-max-pay]").forEach((el) => (el.textContent = trx(maxUnits * unitPrice)));
    root.querySelectorAll<HTMLButtonElement>("[data-units]").forEach((b) => {
      const on = Number(b.dataset.units) === units;
      b.setAttribute("aria-pressed", String(on));
      b.classList.toggle("border-accent", on);
      b.classList.toggle("text-accent", on);
    });
  };

  // The unit buttons, 1..n — redrawn when the live status says how many one payment can carry now. A choice above the
  // new top comes down to it: the page never asks for more than can be filled.
  const box = $("[data-units-box]")!;
  const template = box.querySelector<HTMLButtonElement>("[data-units]")!.cloneNode(true) as HTMLButtonElement;
  const drawUnits = (n: number) => {
    if (n === maxUnits && box.children.length === n) return;
    maxUnits = n;
    units = Math.min(units, n);
    box.replaceChildren(
      ...Array.from({ length: n }, (_, i) => {
        const b = template.cloneNode(true) as HTMLButtonElement;
        b.dataset.units = String(i + 1);
        b.textContent = String(i + 1);
        return b;
      }),
    );
  };
  box.addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-units]");
    if (!b) return;
    units = Number(b.dataset.units);
    render();
  });

  root.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      const what = b.dataset.copy === "pay" ? plain(units * unitPrice) : RENT.address;
      try {
        await navigator.clipboard.writeText(what);
        const label = b.textContent;
        b.textContent = L.t("rentjs.copied");
        setTimeout(() => (b.textContent = label), 1500);
      } catch {
        /* the value stays selectable by hand */
      }
    }),
  );

  // "Scan to pay": the QR, the address and the amount in a dialog. #pay opens it from a link.
  const dialog = root.querySelector<HTMLDialogElement>("[data-qr]")!;
  root.querySelector("[data-qr-open]")!.addEventListener("click", () => dialog.showModal());
  root.querySelector("[data-qr-close]")!.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());
  if (location.hash === "#pay") dialog.showModal();

  // "Send N TRX with TronLink" — on the card and in the dialog: pays from the connected wallet (the
  // energy goes to the wallet that pays). Each button reports on the line in its own [data-pay-box];
  // muted while it explains, red when something stopped the payment.
  const say = (line: HTMLElement, text: string, tone: "info" | "error" | "ok" = "info") => {
    line.textContent = text;
    line.classList.toggle("text-negative", tone === "error");
    line.classList.toggle("text-text-soft", tone === "ok");
    line.classList.toggle("text-text-muted", tone === "info");
  };
  const hints = new Map<HTMLElement, string>();
  root.querySelectorAll<HTMLElement>("[data-send-status]").forEach((l) => hints.set(l, l.textContent ?? ""));
  dialog.addEventListener("close", () => hints.forEach((hint, line) => say(line, hint)));

  const pay = async (button: HTMLButtonElement, line: HTMLElement) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const link = w.tronLink;
    try {
      button.disabled = true;
      if (link?.request) await link.request({ method: "tron_requestAccounts" });
      const tw = link?.tronWeb || w.tronWeb;
      if (!tw) {
        say(line, L.t("rentjs.noLink"));
        return;
      }
      const from: string | undefined = tw.defaultAddress?.base58;
      if (!from) {
        say(line, L.t("rentjs.unlock"), "error");
        return;
      }
      const host: string = tw.fullNode?.host ?? "";
      if (/nile|shasta/i.test(host)) {
        say(line, L.t("rentjs.testnet"), "error");
        return;
      }
      const sun = Math.round(units * unitPrice * 1_000_000);
      const res = await tw.trx.sendTransaction(RENT.address, sun);
      const txid: string | undefined = res?.txid ?? res?.transaction?.txID;
      if (res?.result || txid) {
        say(line, "", "ok");
        line.append(L.t("rentjs.sent", { energy: fmt(units * unitEnergy), wallet: `${from.slice(0, 5)}…${from.slice(-4)}` }));
        if (txid) {
          const a = document.createElement("a");
          a.href = `https://tronscan.org/#/transaction/${txid}`;
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "underline";
          a.textContent = L.t("rentjs.view");
          line.append(a);
        }
      } else {
        say(line, L.t("rentjs.notSent"), "error");
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (/cancel|reject|declin/i.test(msg)) say(line, L.t("rentjs.cancelled"));
      else say(line, L.t("rentjs.failed"), "error");
    } finally {
      button.disabled = false;
    }
  };
  root.querySelectorAll<HTMLElement>("[data-pay-box]").forEach((box) => {
    const button = box.querySelector<HTMLButtonElement>("[data-tronlink]")!;
    const line = box.querySelector<HTMLElement>("[data-send-status]")!;
    button.addEventListener("click", () => pay(button, line));
  });

  const status = (state: "ready" | "paused" | "unknown", text: string) => {
    const el = $("[data-status]")!;
    el.dataset.state = state;
    $("[data-status-text]")!.textContent = text;
  };

  // The live status: at load, then every minute while the page is visible — a page left open must not say
  // "Ready" after the service paused (audit 2026-11-30).
  const check = () => fetch(`${API_URL}/zapbuy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((s: { address: string | null; ready: boolean; unit_energy: number; unit_price_sun: number; max_sun: number;
                max_units?: number }) => {
      if (s.address !== RENT.address) {
        status("paused", L.t("live.rentHold"));
        return;
      }
      // the live terms only within sane bounds: the address is built in, and so is a ceiling on what the
      // TronLink button asks — a broken or tampered status must not make a visitor overpay (audit 2026-11-30)
      const sane = s.unit_price_sun >= 1_000_000 && s.unit_price_sun <= 10_000_000 &&
        s.unit_energy >= 10_000 && s.unit_energy <= 200_000;
      if (!sane) {
        status("paused", L.t("live.rentHold"));
        return;
      }
      unitEnergy = s.unit_energy;
      unitPrice = s.unit_price_sun / 1_000_000;
      // How many units one payment can carry now — never past the product's 100 TRX, whatever the status says. An API
      // from before 2026-12-11 says only its cap (max_sun): then no more than the buttons before it. A value that is
      // not a whole number, or 0 (paused), leaves the buttons as they were.
      const ceiling = Math.floor((RENT.maxTrx * 1_000_000) / s.unit_price_sun);
      const now = s.max_units === undefined
        ? Math.min(RENT.fallbackUnits, Math.floor(s.max_sun / s.unit_price_sun))
        : s.max_units;
      if (typeof now === "number" && Number.isInteger(now) && now >= 1) drawUnits(Math.min(ceiling, now));
      render();
      if (s.ready) status("ready", L.t("live.rentReady"));
      else status("paused", L.t("live.rentPaused"));
    })
    .catch(() => status("unknown", L.t("live.unknown")));
  void check();
  setInterval(() => {
    if (document.visibilityState === "visible") void check();
  }, 60_000);

  render();
}
