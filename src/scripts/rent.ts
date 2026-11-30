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
    root.querySelectorAll<HTMLElement>("[data-pay]").forEach((el) => (el.textContent = trx(units * unitPrice)));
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
        say(line, "No TronLink here — scan the QR with your wallet app, or open this page in TronLink.");
        return;
      }
      const from: string | undefined = tw.defaultAddress?.base58;
      if (!from) {
        say(line, "Unlock TronLink and allow troniti.com, then press the button again.", "error");
        return;
      }
      const host: string = tw.fullNode?.host ?? "";
      if (/nile|shasta/i.test(host)) {
        say(line, "TronLink is on a test network — switch it to TRON Mainnet first.", "error");
        return;
      }
      const sun = Math.round(units * unitPrice * 1_000_000);
      const res = await tw.trx.sendTransaction(RENT.address, sun);
      const txid: string | undefined = res?.txid ?? res?.transaction?.txID;
      if (res?.result || txid) {
        say(line, "", "ok");
        line.append(`Sent ✓ — ${fmt(units * unitEnergy)} energy lands on ${from.slice(0, 5)}…${from.slice(-4)} in about 15 s. `);
        if (txid) {
          const a = document.createElement("a");
          a.href = `https://tronscan.org/#/transaction/${txid}`;
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "underline";
          a.textContent = "View the payment";
          line.append(a);
        }
      } else {
        say(line, "The payment was not sent. Nothing left your wallet.", "error");
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (/cancel|reject|declin/i.test(msg)) say(line, "Cancelled in TronLink — nothing was sent.");
      else say(line, "TronLink could not send it. Try again, or scan the QR.", "error");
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
    .then((s: { address: string | null; ready: boolean; unit_energy: number; unit_price_sun: number }) => {
      if (s.address !== RENT.address) {
        status("paused", "Paused — please don't send now.");
        return;
      }
      // the live terms only within sane bounds: the address is built in, and so is a ceiling on what the
      // TronLink button asks — a broken or tampered status must not make a visitor overpay (audit 2026-11-30)
      const sane = s.unit_price_sun >= 1_000_000 && s.unit_price_sun <= 10_000_000 &&
        s.unit_energy >= 10_000 && s.unit_energy <= 200_000;
      if (!sane) {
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
  void check();
  setInterval(() => {
    if (document.visibilityState === "visible") void check();
  }, 60_000);

  render();
}
