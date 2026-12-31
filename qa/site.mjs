// The landing in every language, in the system Chrome, the API answered from qa/api/ (docs/i18n.md, "Checking a
// language"). Every page the build made, at seven widths: it answers 200, nothing runs off the screen or makes the
// page scroll sideways, the header stays on one line, no console error. Then each language's heads (lang, hreflang,
// canonical, og:locale, the structured data's inLanguage), the switcher, every internal link (it answers, and stays
// in its language), the scripts' words and numbers (Rent, Buy, the prices, home) and the 404.
//
// What a page should say comes from the dictionaries, so a new language needs nothing added here.
//
//   npx astro build && npx astro preview      (in another terminal)
//   cd qa && npm install && node site.mjs     (QA_BASE=http://localhost:4321 by default)
//
// QA_LANGS=vi (or es,tr) checks those languages alone, against the same whole build: one process per language, side by
// side, covers the site in minutes. Every language still has to be run.
//
// Prints what failed. Screenshots go to qa/shots/ (git-ignored): every page's top on a phone, and every page of each
// language but English whole, to read.
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import {
  BASE, ROOT, LANGS, DEFAULT_LANG, OG_LOCALES, locale, launch, context, builtPages, notFoundPath, clippedText, apiAnswer,
} from "./common.mjs";

const USDT_TO_HOLDER = 64_285; // src/config.ts NETWORK.usdtToHolder: the energy of one USDT transfer to a holder

const SITE = "https://troniti.com";
const OUT = join(ROOT, "qa/shots/");
mkdirSync(OUT, { recursive: true });
const PAGES = builtPages();
const RUN = process.env.QA_LANGS ? process.env.QA_LANGS.split(",") : LANGS;
if (!RUN.length || RUN.some((l) => !LANGS.includes(l))) throw new Error(`qa: QA_LANGS=${process.env.QA_LANGS}: the site has ${LANGS}`);
const results = [];
const ok = (name, cond, detail = "") => results.push(`${cond ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
const shot = (lang, tag, base) => `${OUT}${lang}-${tag}-${base === "/" ? "home" : base.replace(/^\/|\/$/g, "").replace(/\//g, "_")}.png`;
const pagesIn = (lang) => PAGES.filter((p) => p.langs.includes(lang));

// How a language writes a number, read back: the group mark and the decimal mark, from the language's own 12,345.6.
const marks = (L) => {
  const s = L.fixed(12345.6, 1);
  return { group: s.slice(2, s.length - 5), decimal: s[s.length - 2] };
};
const back = (L, s) => {
  const { group, decimal } = marks(L);
  return Number((group ? s.split(group).join("") : s).replace(decimal, "."));
};
// A dictionary template as a pattern: its words as they are, each {slot} as what it may hold.
const pattern = (template, slots = {}) =>
  new RegExp(
    `^${String(template)
      .replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
      .replace(/\\\{(\w+)\\\}/g, (_, k) => slots[k] ?? ".+")}$`,
  );

const browser = await launch();

// 1. Every page, every width.
const WIDTHS = [[1280, 900, "desktop"], [1024, 768, "laptop"], [768, 1024, "tablet"], [640, 900, "sm"], [375, 812, "phone"], [360, 740, "small"], [320, 640, "narrow"]];
for (const lang of RUN) {
  const L = locale(lang);
  for (const [w, h, tag] of WIDTHS) {
    const ctx = await context(browser, { viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    const errors = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    page.on("pageerror", (e) => errors.push(String(e)));
    for (const { base, path } of [...pagesIn(lang).map((p) => ({ base: p.base, path: L.path(p.base) })), { base: null, path: notFoundPath(lang) }]) {
      errors.length = 0;
      const r = await page.goto(BASE + path, { waitUntil: "networkidle" });
      await page.waitForTimeout(150);
      const bad = [];
      if (r.status() !== 200) bad.push(`HTTP ${r.status()}`);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 0) bad.push(`scrolls ${overflow}px sideways`);
      const clipped = await page.evaluate(clippedText);
      if (clipped.length) bad.push(`off screen: ${clipped.join(" | ")}`);
      const head = await page.evaluate(() => {
        const nav = document.querySelector("header nav");
        if (!nav) return null;
        const logo = nav.firstElementChild.getBoundingClientRect();
        const right = nav.lastElementChild;
        const items = [...right.children].filter((e) => e.getBoundingClientRect().width > 0);
        const mids = new Set(items.map((e) => Math.round(e.getBoundingClientRect().top + e.getBoundingClientRect().height / 2)));
        const r = right.getBoundingClientRect();
        return { lines: mids.size, gap: Math.round(r.left - logo.right), over: Math.round(r.right - window.innerWidth) };
      });
      if (head?.lines > 1) bad.push(`header on ${head.lines} lines`);
      if (head?.gap < 0) bad.push(`header over the logo by ${-head.gap}px`);
      if (head?.over > 0) bad.push(`header ${head.over}px off screen`);
      if (errors.length) bad.push(`console: ${errors.join(" | ")}`);
      ok(`${path} @${w}`, bad.length === 0, bad.join("; "));
      if (tag === "phone" && base) await page.screenshot({ path: shot(lang, tag, base) });
    }
    await ctx.close();
  }
}

// 2. Each language's heads, switcher and links.
for (const lang of RUN) {
  const L = locale(lang);
  const ctx = await context(browser, { viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  for (const { base, langs } of pagesIn(lang)) {
    const path = L.path(base);
    await page.goto(BASE + path, { waitUntil: "domcontentloaded" });
    const got = await page.evaluate(() => ({
      lang: document.documentElement.lang,
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? null,
      alt: [...document.querySelectorAll('link[rel="alternate"][hreflang]')].map((l) => `${l.hreflang}=${l.getAttribute("href")}`),
      og: document.querySelector('meta[property="og:locale"]')?.content,
      ogAlt: [...document.querySelectorAll('meta[property="og:locale:alternate"]')].map((m) => m.content),
      ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { return JSON.parse(s.textContent); } catch { return "INVALID"; } }),
      robots: document.querySelector('meta[name="robots"]')?.content ?? "",
    }));
    const noindex = /noindex/.test(got.robots);
    // A page names its versions - each language it was built in, and English as the default - unless it is kept
    // out of search or there is only the one (BaseLayout.astro).
    const versions = noindex || langs.length < 2 ? [] : langs;
    const want = [...versions.map((l) => `${l}=${SITE}${locale(l).path(base)}`), ...(versions.includes(DEFAULT_LANG) ? [`x-default=${SITE}${base}`] : [])];
    const bad = [];
    if (got.lang !== lang) bad.push(`lang=${got.lang}`);
    if (JSON.stringify(got.alt) !== JSON.stringify(want)) bad.push(`hreflang ${got.alt.join(", ")}`);
    if (!noindex && got.canonical !== `${SITE}${path}`) bad.push(`canonical ${got.canonical}`);
    if (got.og !== OG_LOCALES[lang]) bad.push(`og:locale ${got.og}`);
    const ogAlt = versions.filter((l) => l !== lang).map((l) => OG_LOCALES[l]);
    if (JSON.stringify(got.ogAlt) !== JSON.stringify(ogAlt)) bad.push(`og:locale:alternate ${got.ogAlt}`);
    if (got.ld.includes("INVALID")) bad.push("JSON-LD does not parse");
    const tagged = got.ld.filter((j) => j.inLanguage);
    if (tagged.some((j) => j.inLanguage !== lang)) bad.push(`inLanguage ${tagged.map((j) => j.inLanguage)}`);
    ok(`${path}: head`, bad.length === 0, bad.join("; "));
  }

  // The header's switcher: it lists every language, each at this page's version (or that language's home where
  // there is none), marks this one, and goes to the next language's version with the #anchor kept.
  const staking = PAGES.find((p) => p.base === "/tron-staking/");
  if (staking?.langs.includes(lang)) {
    await page.goto(`${BASE}${L.path("/tron-staking/")}#trust`, { waitUntil: "networkidle" });
    await page.click("header details.langs summary");
    const listed = await page.$$eval("header details.langs a[data-lang]", (as) => as.map((a) => `${a.dataset.lang}=${a.getAttribute("href")}`));
    const want = LANGS.map((l) => `${l}=${locale(l).path(staking.langs.includes(l) ? "/tron-staking/" : "/")}`);
    ok(`${L.path("/tron-staking/")}: the switcher lists ${LANGS.join(" + ")}`, JSON.stringify(listed) === JSON.stringify(want), listed.join(", "));
    const current = await page.$eval("header details.langs a[aria-current=page]", (a) => a.dataset.lang).catch(() => null);
    ok(`${L.path("/tron-staking/")}: this language is marked`, current === lang, String(current));
    // Who picks the SR: the FAQ says so on the page and in its JSON-LD.
    const faq = await page.$$eval('script[type="application/ld+json"]', (ss) => ss.map((x) => JSON.parse(x.textContent)).filter((x) => x["@type"] === "FAQPage").flatMap((x) => x.mainEntity.map((q) => q.name)));
    const shown = await page.$eval("#faq", (s) => s.textContent);
    ok(`${L.path("/tron-staking/")}: the FAQ answers who we vote for`, faq.includes(L.t("stk.faq.vote.q")) && shown.includes(L.t("stk.faq.vote.q")), faq.join(" | "));
    const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
    if (next !== lang && staking.langs.includes(next)) {
      await page.click(`header details.langs a[data-lang="${next}"]`);
      await page.waitForLoadState("networkidle");
      const target = `${BASE}${locale(next).path("/tron-staking/")}#trust`;
      ok(`${L.path("/tron-staking/")}#trust → ${next}, the anchor kept`, page.url() === target, page.url());
    }
  }
  // An outside click closes the list, and so does Escape; the footer lists every language's home.
  await page.goto(BASE + L.path("/"), { waitUntil: "networkidle" });
  await page.click("header details.langs summary");
  await page.evaluate(() => document.querySelector("main h1").dispatchEvent(new MouseEvent("click", { bubbles: true })));
  ok(`${L.path("/")}: an outside click closes the switcher`, !(await page.$eval("header details.langs", (d) => d.open)));
  await page.click("header details.langs summary");
  await page.keyboard.press("Escape");
  ok(`${L.path("/")}: Escape closes the switcher`, !(await page.$eval("header details.langs", (d) => d.open)));
  const foot = await page.$$eval("footer nav.langs-foot a[data-lang]", (as) => as.map((a) => `${a.dataset.lang}=${a.getAttribute("href")}`));
  const footWant = LANGS.map((l) => `${l}=${locale(l).path("/")}`);
  ok(`${L.path("/")}: the footer's switcher`, JSON.stringify(foot) === JSON.stringify(footWant), foot.join(", "));

  // Every internal link answers 200 and stays in its language (the switcher's own, data-lang, are the exception).
  const seen = new Map();
  for (const { base } of pagesIn(lang)) {
    await page.goto(BASE + L.path(base), { waitUntil: "domcontentloaded" });
    for (const href of await page.$$eval("a[href^='/']", (as) => as.filter((a) => !a.dataset.lang).map((a) => a.getAttribute("href"))))
      if (!seen.has(href)) seen.set(href, L.path(base));
  }
  const others = LANGS.filter((l) => l !== DEFAULT_LANG);
  const bad = [], strays = [];
  for (const [href, from] of seen) {
    const res = await page.request.get(BASE + href.split("#")[0]);
    if (res.status() !== 200) bad.push(`${href} (on ${from}) ${res.status()}`);
    const asset = /^\/(_astro|images|flags)\//.test(href) || /^\/[^/]+\.[a-z0-9]+$/.test(href);
    const inLang = lang === DEFAULT_LANG ? !others.some((l) => href.startsWith(`/${l}/`)) : href.startsWith(`/${lang}/`);
    if (!asset && !inLang) strays.push(`${href} (on ${from})`);
  }
  ok(`${lang}: internal links answer 200 (${seen.size})`, bad.length === 0, bad.join(", "));
  ok(`${lang}: internal links stay in ${lang}`, strays.length === 0, strays.join(", "));
  await ctx.close();
}

// 3. The scripts, in each language: the words they write are the dictionary's, and the numbers the language's.
for (const lang of RUN) {
  const L = locale(lang);
  // A number with two decimals as the language writes it: 2.50 / 2,50, grouped above a thousand.
  const { group, decimal } = marks(L);
  const esc = (c) => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const dec2 = `\\d{1,3}(?:${esc(group)}\\d{3})*${esc(decimal)}\\d\\d`;
  const ctx = await context(browser, { viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });

  // Rent: the live status; three transfers in the language's numbers; the copy button copies what a wallet reads.
  await page.goto(BASE + L.path("/rent-tron-energy/"), { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.querySelector("[data-status]")?.dataset.state !== "checking", null, { timeout: 5000 }).catch(() => {});
  const status = (await page.textContent("[data-status-text]")).trim();
  ok(`${L.path("/rent-tron-energy/")}: the live status`, status === L.t("live.rentReady"), status);
  const units = await page.$$eval("[data-rent] [data-units-box] [data-units]", (bs) => bs.map((b) => b.dataset.units).join(","));
  const want = Array.from({ length: apiAnswer("zapbuy").max_units }, (_, i) => i + 1).join(",");
  ok(`${L.path("/rent-tron-energy/")}: the buttons go 1..what one payment carries now`, units === want, units);
  await page.click('[data-rent] [data-units="3"]');
  const pay = (await page.textContent("[data-rent] [data-pay]")).trim();
  const energy = (await page.textContent("[data-rent] [data-energy]")).trim();
  await page.click('[data-rent] [data-copy="pay"]');
  await page.waitForTimeout(150);
  const label = (await page.textContent('[data-rent] [data-copy="pay"]')).trim();
  const clip = await page.evaluate(() => navigator.clipboard.readText());
  ok(`${L.path("/rent-tron-energy/")}: three transfers, the ${lang} way`, pay === L.dec(Number(clip)) && energy === L.num(back(L, energy)) && back(L, energy) > 0, `${pay} TRX, ${JSON.stringify(energy)} energy`);
  ok(`${L.path("/rent-tron-energy/")}: copy says so and copies a plain number`, label === L.t("rentjs.copied") && /^\d+(\.\d+)?$/.test(clip), `${label} / ${clip}`);
  await page.click("[data-qr-open]");
  const dialogOpen = await page.$eval("[data-qr]", (d) => d.open);
  await page.click("[data-qr-close]");
  ok(`${L.path("/rent-tron-energy/")}: the QR opens and closes`, dialogOpen && !(await page.$eval("[data-qr]", (d) => d.open)));

  // Buy: the calculator's numbers, a wrong address refused, the way on to the app (English, the order in its link).
  // The most one order carries is the API's max_now (qa/api/buy: 555,000 — eight USDT transfers); ten are over it.
  await page.goto(BASE + L.path("/buy-tron-energy/"), { waitUntil: "networkidle" });
  const maxNow = apiAnswer("buy").max_now;
  const most = Math.floor(maxNow / USDT_TO_HOLDER);
  ok(`${L.path("/buy-tron-energy/")}: from 1 to what one order carries now`, (await page.textContent("[data-max-transfers]")).trim() === String(most), `${most}`);
  await page.fill("[data-transfers]", String(most + 2));
  await page.dispatchEvent("[data-transfers]", "input");
  const over = await page.$eval("[data-transfers-hint]", (e) => e.classList.contains("text-negative"));
  ok(`${L.path("/buy-tron-energy/")}: more than that is refused`, over && (await page.textContent("[data-needed]")).trim() === "—"
     && (await page.$eval("[data-continue]", (a) => a.getAttribute("aria-disabled"))) === "true");
  await page.fill("[data-transfers]", String(most));
  await page.dispatchEvent("[data-transfers]", "input");
  const needed = (await page.textContent("[data-needed]")).trim();
  const price = (await page.textContent("[data-price]")).trim();
  const save = (await page.textContent("[data-save]")).trim();
  ok(`${L.path("/buy-tron-energy/")}: ${most} transfers' energy, the ${lang} way`, needed === L.num(back(L, needed)) && back(L, needed) > 0, JSON.stringify(needed));
  ok(`${L.path("/buy-tron-energy/")}: the price and the saving, the ${lang} way`, new RegExp(`^${dec2}$`).test(price) && pattern(L.v("buyjs.save"), { trx: dec2, pct: "\\d+" }).test(save), `${price} / ${save}`);
  await page.fill("[data-receiver]", "0x1234");
  await page.dispatchEvent("[data-receiver]", "input");
  await page.dispatchEvent("[data-receiver]", "change");
  await page.$eval("[data-receiver]", (i) => i.blur());
  await page.waitForTimeout(200);
  const refused = (await page.textContent("[data-receiver-error]")).trim();
  ok(`${L.path("/buy-tron-energy/")}: a wrong address is refused`, refused === L.t("buyjs.notTron"), refused);
  const onward = await page.getAttribute("[data-continue]", "href");
  ok(`${L.path("/buy-tron-energy/")}: "continue" goes to the app with the order`, /^https:\/\/app\.troniti\.com\/buy\?energy=\d+/.test(onward ?? ""), onward);

  // A partner's link fills the calculator (main repo docs/web/partner-links.md): two transfers to new holders for a
  // given receiver, the partner's utm tags carried on to the app; an exact amount opens "custom"; a bad receiver is
  // refused as if typed.
  const RX = "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t";
  await page.goto(BASE + L.path("/buy-tron-energy/") + `?receiver=${RX}&transfers=2&to=new&utm_source=partnerx&utm_medium=checkout&ref=ignored`, { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const linked = await page.evaluate(() => ({
    op: document.querySelector('[data-op][aria-checked="true"]')?.dataset.op,
    transfers: document.querySelector("[data-transfers]").value,
    receiver: document.querySelector("[data-receiver]").value,
    href: document.querySelector("[data-continue]").getAttribute("href"),
    disabled: document.querySelector("[data-continue]").getAttribute("aria-disabled"),
  }));
  const onwardQ = new URL(linked.href).searchParams;
  ok(`${L.path("/buy-tron-energy/")}: a partner link fills the form`, linked.op === "fresh" && linked.transfers === "2" && linked.receiver === RX, JSON.stringify(linked));
  ok(`${L.path("/buy-tron-energy/")}: ... and carries it on`, onwardQ.get("receiver") === RX && onwardQ.get("utm_source") === "partnerx"
     && onwardQ.get("utm_medium") === "checkout" && !onwardQ.has("ref") && Number(onwardQ.get("energy")) === 261_000 && linked.disabled === "false", linked.href);
  await page.goto(BASE + L.path("/buy-tron-energy/") + "?energy=200000", { waitUntil: "networkidle" });
  const exact = await page.evaluate(() => ({
    op: document.querySelector('[data-op][aria-checked="true"]')?.dataset.op,
    energy: document.querySelector("[data-energy]").value,
    href: document.querySelector("[data-continue]").getAttribute("href"),
  }));
  ok(`${L.path("/buy-tron-energy/")}: an exact amount from a link`, exact.op === "custom" && exact.energy === "200000" && new URL(exact.href).searchParams.get("energy") === "200000", JSON.stringify(exact));
  // An amount typed the way the language writes it (131,000 / 131 000 / 131.000) is that amount: a number field
  // took Spain's 131.000 for 131 and, on leaving it, made it the 65,000 minimum.
  const written = L.num(131_000);
  await page.fill("[data-energy]", written);
  await page.dispatchEvent("[data-energy]", "input");
  await page.$eval("[data-energy]", (i) => i.blur());
  const typedIn = await page.evaluate(() => ({
    field: document.querySelector("[data-energy]").value,
    needed: document.querySelector("[data-needed]").textContent.trim(),
    href: document.querySelector("[data-continue]").getAttribute("href"),
    disabled: document.querySelector("[data-continue]").getAttribute("aria-disabled"),
  }));
  ok(`${L.path("/buy-tron-energy/")}: ${JSON.stringify(written)} typed is 131 thousand`, typedIn.field === "131000" && typedIn.needed === written
     && new URL(typedIn.href).searchParams.get("energy") === "131000" && typedIn.disabled === "false", JSON.stringify(typedIn));
  await page.goto(BASE + L.path("/buy-tron-energy/") + "?receiver=TNotAnAddress&transfers=abc", { waitUntil: "networkidle" });
  await page.waitForTimeout(200);
  const badLink = await page.evaluate(() => ({
    error: document.querySelector("[data-receiver-error]").textContent.trim(),
    transfers: document.querySelector("[data-transfers]").value,
    disabled: document.querySelector("[data-continue]").getAttribute("aria-disabled"),
  }));
  ok(`${L.path("/buy-tron-energy/")}: a bad link is refused, not trusted`, badLink.error === L.t("buyjs.notTron") && badLink.transfers === "1" && badLink.disabled === "true", JSON.stringify(badLink));

  // The prices: when they were checked, and how many providers.
  await page.goto(BASE + L.path("/tron-energy-price/"), { waitUntil: "networkidle" });
  const tbl = await page.$eval("footer [data-tbl]", (a) => ({ href: a.getAttribute("href"), text: a.textContent.replace(/\s+/g, " ").trim() }));
  ok(`${L.path("/tron-energy-price/")}: the footer links our TBL thread`, tbl.href.endsWith("/34858") && tbl.text.includes(L.t("foot.tbl")), JSON.stringify(tbl));
  const lic = await page.$$eval('a[href^="https://creativecommons.org/licenses/by/4.0/"]', (as) => as.map((a) => a.textContent.trim()));
  const ld = await page.$$eval('script[type="application/ld+json"]', (ss) => ss.map((x) => JSON.parse(x.textContent)));
  ok(`${L.path("/tron-energy-price/")}: open data, CC BY 4.0`, lic.includes("CC BY 4.0") && ld.some((x) => x["@type"] === "WebPage" && x.license === "https://creativecommons.org/licenses/by/4.0/"), JSON.stringify(lic));
  await page.waitForTimeout(300);
  const checked = (await page.textContent("[data-updated-text]")).trim();
  const [before] = L.t("pricejs.checked").split("{at}");
  const [, after] = L.t("date.utc").split("{at}");
  ok(`${L.path("/tron-energy-price/")}: when checked`, checked.startsWith(before) && checked.endsWith(after), checked);
  const who = (await page.textContent("[data-tile-median-who]")).trim();
  const forms = Object.values(L.v("pricejs.count"));
  ok(`${L.path("/tron-energy-price/")}: the providers counted`, forms.some((f) => pattern(f, { n: "\\d+" }).test(who)), who);

  // Home: the live line; Buy's door and the price table's last row say the most one order carries now (qa/api/buy),
  // never the product's 1,000,000 — not in the text, not in the FAQ's JSON-LD (textContent: NBSPs as they are).
  await page.goto(BASE + L.path("/"), { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  const home = (await page.textContent("[data-status-text]")).trim();
  ok(`${L.path("/")}: the live line`, home === L.t("live.homeReady"), home);
  const terms = apiAnswer("buy");
  const door = (await page.textContent('[data-fact="door-buy-0"]')).trim();
  ok(`${L.path("/")}: Buy's door, up to what one order carries now`, door === L.t("live.homeBuyRange", { min: L.num(terms.min_energy), max: L.num(terms.max_now) }), door);
  const firsts = await page.$$eval("#prices tbody tr", (rs) => rs.map((r) => r.cells[0].textContent.trim()));
  ok(`${L.path("/")}: the price table ends at it`, firsts.length === 4 && firsts[3] === L.t("live.homeBuyMax", { energy: L.num(terms.max_now) }), firsts.at(-1));
  const all = await page.evaluate(() => document.documentElement.textContent);
  ok(`${L.path("/")}: no 1,000,000 on the page`, !all.includes(L.num(1_000_000)), "");

  ok(`${lang}: no console errors in the scripts`, errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// 4. The 404 in each language: its words, kept out of search, the way home in its language.
{
  const ctx = await context(browser, { viewport: { width: 375, height: 812 } });
  const page = await ctx.newPage();
  for (const lang of RUN) {
    const L = locale(lang);
    await page.goto(BASE + notFoundPath(lang), { waitUntil: "networkidle" });
    const got = await page.evaluate(() => ({ lang: document.documentElement.lang, h1: document.querySelector("h1")?.textContent, home: document.querySelector("section > a:last-child")?.getAttribute("href"), robots: document.querySelector('meta[name="robots"]')?.content }));
    ok(`${notFoundPath(lang)}: in ${lang}, noindex, home in ${lang}`, got.lang === lang && got.h1 === L.t("nf.h1") && got.home === L.path("/") && /noindex/.test(got.robots ?? ""), JSON.stringify(got));
    await page.screenshot({ path: `${OUT}${lang}-404.png` });
  }
  await ctx.close();
}

// 5. Every page of each language but English, whole, on a phone: to read.
{
  const ctx = await context(browser, { viewport: { width: 375, height: 812 } });
  const page = await ctx.newPage();
  for (const lang of RUN.filter((l) => l !== DEFAULT_LANG)) {
    for (const { base } of pagesIn(lang)) {
      await page.goto(BASE + locale(lang).path(base), { waitUntil: "networkidle" });
      await page.waitForTimeout(200);
      await page.screenshot({ path: shot(lang, "full", base), fullPage: true });
    }
  }
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => r.startsWith("FAIL"));
console.log(failed.join("\n") || "(no failures)");
console.log(`\n${failed.length} failed of ${results.length}`);
process.exit(failed.length ? 1 : 0);
