// Buy TRON Energy — the page's client side: the live terms (GET /buy), the price as you type, the
// order (POST /buy/quote → the exact amount to pay), paying it with TronLink, and the order's status
// (GET /buy/orders/{code}, polled). The order code stays in the URL (#order=…), so a reload or a
// shared link comes back to the same order. A bundled module: the CSP allows no inline script.
import { API_URL, BUY } from "../config";
import { cleanAddress, isTronAddress } from "../lib/tronAddress";

type Terms = {
  address: string | null;
  ready: boolean;
  unit_energy: number;
  unit_price_sun: number;
  max_now: number;
  min_energy: number;
  max_energy: number;
  step: number;
};
type Order = {
  code: string;
  receiver: string;
  energy: number;
  pay_sun: number;
  pay_address: string;
  expires_at: string;
  status: string;
  payment_txid: string | null;
  delegation_txids: string[];
  refunded: boolean;
};

// The last order is remembered in this browser (a convenience only — the order itself lives on the
// server): a reload, or coming back later, resumes it. A finished order shows once more, then the page
// starts fresh. Storage may be missing (private mode) — every access is guarded.
const STORE_KEY = "troniti.buy.order";
const remember = (code: string | null) => {
  try {
    if (code) localStorage.setItem(STORE_KEY, code);
    else localStorage.removeItem(STORE_KEY);
  } catch {
    /* no storage: the URL's #order= still works */
  }
};
const remembered = (): string | null => {
  try {
    return localStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
};

const root = document.querySelector<HTMLElement>("[data-buy]");
if (root) {
  const $ = <T extends HTMLElement>(sel: string) => root.querySelector<T>(sel)!;
  const fmt = (n: number) => n.toLocaleString("en-US");
  const trx = (sun: number) => `${Number((sun / 1_000_000).toFixed(6))}`;
  let terms: Terms | null = null;
  let order: Order | null = null;
  let poll: number | undefined;
  let tick: number | undefined;

  const energyInput = $<HTMLInputElement>("[data-energy]");
  const receiverInput = $<HTMLInputElement>("[data-receiver]");
  const formError = $("[data-form-error]");

  const unitPrice = () => (terms ? terms.unit_price_sun / terms.unit_energy : 2_500_000 / 65_500);
  const renderPrice = () => {
    const e = Number(energyInput.value) || 0;
    // as the order will round it: up to 0.01 TRX (the order then adds its unique tail of a few SUN)
    $("[data-price]").textContent = e ? (Math.ceil((e * unitPrice()) / 10_000) / 100).toFixed(2) : "—";
  };
  // The amount: 65,000..1,000,000 in steps of 1,000 (the API refuses anything else). While typing, an
  // invalid value turns the hint red and locks "Create order"; leaving the field snaps it to the
  // nearest valid amount.
  const bounds = () => ({ min: terms?.min_energy ?? BUY.minEnergy, max: terms?.max_energy ?? BUY.maxEnergy,
                          step: terms?.step ?? BUY.step });
  const validEnergy = (v: number) => {
    const { min, max, step } = bounds();
    return Number.isInteger(v) && v >= min && v <= max && v % step === 0;
  };
  // "Create order" opens only when the receiver is a real TRON address (checksum included), the amount
  // follows its rule, and the service is not paused.
  let receiverOk = false;
  const updateCreate = () => {
    const ok = receiverOk && validEnergy(Number(energyInput.value)) && (terms === null || terms.ready);
    $<HTMLButtonElement>("[data-create]").disabled = !ok;
  };
  const checkEnergy = () => {
    const ok = validEnergy(Number(energyInput.value));
    $("[data-limit]").classList.toggle("text-negative", !ok);
    $("[data-limit]").classList.toggle("text-text-muted", ok);
    updateCreate();
    renderPrice();
  };
  const receiverError = $("[data-receiver-error]");
  const checkReceiver = async (final: boolean) => {
    const cleaned = cleanAddress(receiverInput.value);
    if (cleaned !== receiverInput.value) receiverInput.value = cleaned;
    const ok = cleaned ? await isTronAddress(cleaned) : false;
    if (receiverInput.value !== cleaned) return; // typed on meanwhile — a newer check decides
    receiverOk = ok;
    // While typing, speak up only once it cannot become an address (a wrong character, too long) or is
    // complete but wrong; on leaving the field, about anything that is not an address.
    const hopeless = !/^T?[1-9A-HJ-NP-Za-km-z]*$/.test(cleaned) || cleaned.length > 34;
    const show = Boolean(cleaned) && !ok && (final || hopeless || cleaned.length === 34);
    receiverError.textContent = !show ? "" : cleaned.length === 34 && !hopeless
      ? "This address has a typo — its checksum does not match. Copy it again."
      : "Not a TRON address — it starts with T and has 34 characters.";
    receiverError.classList.toggle("hidden", !show);
    receiverInput.classList.toggle("border-negative", show);
    updateCreate();
  };
  receiverInput.addEventListener("input", () => void checkReceiver(false));
  receiverInput.addEventListener("blur", () => void checkReceiver(true));
  const snapEnergy = () => {
    const { min, max, step } = bounds();
    const v = Number(energyInput.value) || min;
    energyInput.value = String(Math.min(max, Math.max(min, Math.round(v / step) * step)));
    checkEnergy();
  };
  root.querySelectorAll<HTMLButtonElement>("[data-preset]").forEach((b) =>
    b.addEventListener("click", () => {
      energyInput.value = b.dataset.preset!;
      checkEnergy();
    }),
  );
  energyInput.addEventListener("input", checkEnergy);
  energyInput.addEventListener("blur", snapEnergy);

  const status = (state: "ready" | "paused" | "unknown", text: string) => {
    $("[data-status]").dataset.state = state;
    $("[data-status-text]").textContent = text;
  };
  const showError = (text: string) => {
    formError.textContent = text;
    formError.classList.toggle("hidden", !text);
  };

  fetch(`${API_URL}/buy`, { cache: "no-store" })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((t: Terms) => {
      terms = t;
      renderPrice();
      updateCreate();
      if (t.ready) status("ready", `Ready — up to ${fmt(t.max_now)} energy in one order right now.`);
      else status("paused", "Paused for a moment — please don't order now.");
    })
    .catch(() => status("unknown", "Live status unavailable — the service may still be running."));

  // --- the order ---------------------------------------------------------------------------------
  const progress = (text: string, tone: "info" | "ok" | "error" = "info", link?: [string, string]) => {
    const el = $("[data-progress-text]");
    el.textContent = text;
    el.className = tone === "error" ? "text-negative" : tone === "ok" ? "text-text-soft" : "text-text-muted";
    if (link) {
      const a = document.createElement("a");
      a.href = link[0];
      a.target = "_blank";
      a.rel = "noopener";
      a.className = "ml-1 underline";
      a.textContent = link[1];
      el.append(a);
    }
  };
  const showOrder = (o: Order) => {
    order = o;
    $("[data-form]").classList.add("hidden");
    $("[data-order]").classList.remove("hidden");
    $("[data-code]").textContent = o.code.slice(0, 8);
    root.querySelectorAll<HTMLElement>("[data-pay]").forEach((el) => (el.textContent = trx(o.pay_sun)));
    $("[data-address]").textContent = o.pay_address;
    const done = ["delivered", "refund_due"].includes(o.status);
    $<HTMLButtonElement>("[data-tronlink]").classList.toggle("hidden", o.status !== "awaiting_payment");
    timer();
    if (o.status === "awaiting_payment") progress("Waiting for your payment…");
    else if (o.status === "expired") progress("The quote expired unpaid. A late payment of the exact amount is still served if we can — or start a new order.");
    else if (o.status === "delivering") progress("Payment received — delegating the energy…");
    else if (o.status === "delivered")
      progress(`Delivered ✓ ${fmt(o.energy)} energy is on the receiver for one hour.`, "ok",
        o.delegation_txids[0] ? [`https://tronscan.org/#/transaction/${o.delegation_txids[0]}`, "View the delegation"] : undefined);
    else if (o.status === "refund_due")
      progress(o.refunded ? "We could not deliver — the payment has been refunded." : "We could not deliver — the payment will be refunded in full. Questions: energy@troniti.com.", "error");
    const staleQuote = o.status === "expired" && Date.now() - new Date(o.expires_at).getTime() > 86_400_000;
    if (done || staleQuote) {
      window.clearInterval(poll);
      remember(null); // shown once; the next visit starts with an empty form
    }
  };
  const timer = () => {
    if (!order) return;
    const left = Math.max(0, new Date(order.expires_at).getTime() - Date.now());
    const m = Math.floor(left / 60_000);
    const s = Math.floor((left % 60_000) / 1000);
    $("[data-timer]").textContent = order.status === "awaiting_payment" && left > 0 ? `pay within ${m}:${String(s).padStart(2, "0")}` : "";
  };
  const follow = (code: string) => {
    window.clearInterval(poll);
    window.clearInterval(tick);
    const load = () =>
      fetch(`${API_URL}/buy/orders/${encodeURIComponent(code)}`, { cache: "no-store" })
        .then((r) => {
          if (r.status === 404) {
            // a code the server does not know (a stale link): forget it, back to the form
            window.clearInterval(poll);
            window.clearInterval(tick);
            remember(null);
            history.replaceState(null, "", location.pathname);
            return Promise.reject(new Error("404"));
          }
          return r.ok ? r.json() : Promise.reject(new Error(String(r.status)));
        })
        .then(showOrder)
        .catch(() => undefined);
    load();
    poll = window.setInterval(load, 3_000);
    tick = window.setInterval(timer, 1_000);
  };

  $("[data-form]").addEventListener("submit", async (e) => {
    e.preventDefault();
    snapEnergy();
    showError("");
    await checkReceiver(true);
    if (!receiverOk) return;
    const button = $<HTMLButtonElement>("[data-create]");
    button.disabled = true;
    try {
      const r = await fetch(`${API_URL}/buy/quote`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ receiver: receiverInput.value.trim(), energy: Number(energyInput.value) }),
      });
      const body = await r.json().catch(() => ({}));
      if (!r.ok) {
        showError(typeof body.detail === "string" ? body.detail : "The order could not be created — try again.");
        return;
      }
      history.replaceState(null, "", `#order=${body.code}`);
      remember(body.code);
      showOrder(body as Order);
      follow(body.code);
    } catch {
      showError("The order could not be created — check your connection and try again.");
    } finally {
      button.disabled = false;
    }
  });

  $("[data-new]").addEventListener("click", () => {
    window.clearInterval(poll);
    window.clearInterval(tick);
    order = null;
    remember(null);
    history.replaceState(null, "", location.pathname);
    $("[data-order]").classList.add("hidden");
    $("[data-form]").classList.remove("hidden");
  });

  root.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      if (!order) return;
      const what = b.dataset.copy === "pay" ? trx(order.pay_sun) : order.pay_address;
      try {
        await navigator.clipboard.writeText(what);
        const label = b.textContent;
        b.textContent = "Copied";
        setTimeout(() => (b.textContent = label), 1500);
      } catch {
        /* selectable by hand */
      }
    }),
  );

  // Pay with TronLink: the exact amount from the connected wallet; the energy goes to the order's receiver.
  const line = $("[data-send-status]");
  const say = (text: string, tone: "info" | "error" | "ok" = "info") => {
    line.textContent = text;
    line.classList.toggle("text-negative", tone === "error");
    line.classList.toggle("text-text-soft", tone === "ok");
    line.classList.toggle("text-text-muted", tone === "info");
  };
  $<HTMLButtonElement>("[data-tronlink]").addEventListener("click", async (ev) => {
    if (!order) return;
    const button = ev.currentTarget as HTMLButtonElement;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    const link = w.tronLink;
    try {
      button.disabled = true;
      if (link?.request) await link.request({ method: "tron_requestAccounts" });
      const tw = link?.tronWeb || w.tronWeb;
      if (!tw) return say("No TronLink here — send the exact amount from your wallet app, or open this page in TronLink.");
      if (!tw.defaultAddress?.base58) return say("Unlock TronLink and allow troniti.com, then press the button again.", "error");
      if (/nile|shasta/i.test(tw.fullNode?.host ?? "")) return say("TronLink is on a test network — switch it to TRON Mainnet first.", "error");
      const res = await tw.trx.sendTransaction(order.pay_address, order.pay_sun);
      if (res?.result || res?.txid) say("Sent ✓ — the order updates below as soon as the payment is on chain.", "ok");
      else say("The payment was not sent. Nothing left your wallet.", "error");
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      if (/cancel|reject|declin/i.test(msg)) say("Cancelled in TronLink — nothing was sent.");
      else say("TronLink could not send it. Try again, or send the exact amount by hand.", "error");
    } finally {
      button.disabled = false;
    }
  });

  const fromHash = location.hash.match(/^#order=([\w-]+)$/);
  const resume = fromHash?.[1] ?? remembered();
  if (resume) {
    history.replaceState(null, "", `#order=${resume}`);
    follow(resume);
  }
  // a link to another order opened on this page changes only the #: follow it
  window.addEventListener("hashchange", () => {
    const m = location.hash.match(/^#order=([\w-]+)$/);
    if (m && m[1] !== order?.code) follow(m[1]);
  });
  renderPrice();
}
