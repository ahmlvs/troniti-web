// After a deploy: troniti.com itself, in every language, with the real API - what the preview and site.mjs cannot
// show (docs/i18n.md, "Checking a language"). The live lines of home, Rent and Buy and the prices' "checked" line
// must come from api.troniti.com (its CORS allows troniti.com alone), and no page may log an error - the
// Content-Security-Policy is only in force there. Analytics is stubbed, so the check is no visit.
//
//   node qa/live.mjs
import { launch, locale, LANGS } from "./common.mjs";
const browser = await launch();
const out = [];
for (const lang of LANGS) {
  const L = locale(lang);
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  await ctx.route("https://www.googletagmanager.com/**", (r) => r.fulfill({ status: 200, body: "", headers: { "content-type": "text/javascript" } }));
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("pageerror", (e) => errors.push(String(e)));
  const live = async (path, sel, good) => {
    await page.goto(`https://troniti.com${L.path(path)}?v=${Date.now()}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(1500);
    const t = (await page.textContent(sel))?.trim();
    out.push(`${good(t) ? "PASS" : "FAIL"} ${L.path(path)} ${sel}: ${t}`);
  };
  const st = (keys) => (t) => keys.some((k) => L.has(k) && (t === L.t(k) || t?.startsWith(L.t(k).split("{")[0])));
  await live("/", "[data-status-text]", st(["live.homeReady", "live.homePaused"]));
  await live("/rent-tron-energy/", "[data-status-text]", st(["live.rentReady", "live.rentPaused", "live.rentHold"]));
  await live("/buy-tron-energy/", "[data-status-text]", st(["live.buyReady", "live.buyOver", "live.buyPaused"]));
  await live("/tron-energy-price/", "[data-updated-text]", (t) => t?.startsWith(L.t("pricejs.checked").split("{at}")[0]) || t?.startsWith(L.t("pricejs.late").split("{at}")[0]));
  out.push(`${errors.length ? "FAIL" : "PASS"} ${lang}: console ${errors.length ? errors.join(" | ") : "clean"}`);
  await ctx.close();
}
await browser.close();
console.log(out.join("\n"));
