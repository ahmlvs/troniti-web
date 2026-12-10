// What the browser checks share (docs/i18n.md, "Checking a language"): the built site as `astro preview` serves it,
// the system Chrome, every page the build made in every language, and the API's answers from qa/api/ in place of
// api.troniti.com - so a check never depends on the live service, and a script's numbers are always the same.
import { chromium } from "playwright-core";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { LANGS, DEFAULT_LANG } from "../src/i18n/index.js";

export { LANGS, DEFAULT_LANG, OG_LOCALES, locale } from "../src/i18n/index.js";

export const ROOT = fileURLToPath(new URL("..", import.meta.url));
export const DIST = join(ROOT, "dist");
export const BASE = process.env.QA_BASE ?? "http://localhost:4321";
export const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
// Where a page's scripts ask: the live API, or the local stand-in a build made with PUBLIC_API_URL names.
const APIS = ["https://api.troniti.com", "http://127.0.0.1:8787"];

if (!existsSync(DIST)) throw new Error("qa: no dist/ - build the site first");

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(dir, e.name)) : e.name === "index.html" ? [join(dir, e.name)] : [],
  );

/** Every page the build made: its address with the language taken off, and the languages it was made in. */
export function builtPages() {
  const by = new Map();
  for (const file of walk(DIST)) {
    const path = file.slice(DIST.length).replace(/index\.html$/, "");
    const m = /^\/([a-z]{2})\//.exec(path);
    const lang = m && m[1] !== DEFAULT_LANG && LANGS.includes(m[1]) ? m[1] : DEFAULT_LANG;
    const base = lang === DEFAULT_LANG ? path : path.slice(lang.length + 1);
    by.set(base, [...(by.get(base) ?? []), lang]);
  }
  return [...by]
    .map(([base, langs]) => ({ base, langs: LANGS.filter((l) => langs.includes(l)) }))
    .sort((a, b) => a.base.localeCompare(b.base));
}

/** The 404 page of a language, as Cloudflare Pages serves it under the language's folder. */
export const notFoundPath = (lang) => (lang === DEFAULT_LANG ? "/404.html" : `/${lang}/404.html`);

// The API's answers as saved, their times moved to now: a fresh check, not a late one.
const answer = (name) => {
  const d = JSON.parse(readFileSync(join(ROOT, "qa/api", name), "utf8"));
  if (d.checked_at) d.checked_at = new Date().toISOString();
  if (d.captured_at) d.captured_at = new Date(Date.now() - 10 * 60_000).toISOString();
  return JSON.stringify(d);
};
export const apiAnswer = (name) => JSON.parse(answer(name));

export const launch = () => chromium.launch({ executablePath: CHROME });

/** A browser context whose API calls are answered from qa/api/ and whose analytics never loads. */
export async function context(browser, opts = {}) {
  const ctx = await browser.newContext({ deviceScaleFactor: 1, ...opts });
  for (const api of APIS) {
    await ctx.route(`${api}/**`, (route) => {
      const name = new URL(route.request().url()).pathname.slice(1);
      const cors = { "access-control-allow-origin": "*" };
      return /^[a-z-]+$/.test(name) && existsSync(join(ROOT, "qa/api", name))
        ? route.fulfill({ status: 200, body: answer(name), headers: { ...cors, "content-type": "application/json" } })
        : route.fulfill({ status: 404, body: "{}", headers: cors });
    });
  }
  await ctx.route("https://www.googletagmanager.com/**", (route) =>
    route.fulfill({ status: 200, body: "", headers: { "content-type": "text/javascript" } }),
  );
  return ctx;
}

/** Text that runs past the screen's edge, even where a section's `overflow: hidden` keeps the page from scrolling
 * sideways (so `scrollWidth` never sees it). Runs in the page. */
export function clippedText() {
  const vw = document.documentElement.clientWidth;
  const res = [];
  const scrolls = (el) => {
    for (let e = el.parentElement; e; e = e.parentElement) {
      const o = getComputedStyle(e).overflowX;
      if (o === "auto" || o === "scroll") return true;
    }
    return false;
  };
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let t = walker.nextNode(); t; t = walker.nextNode()) {
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (!el || el.closest(".sr-only,script,style,template,dialog:not([open]),details:not([open]) > :not(summary)") || scrolls(el))
      continue;
    const range = document.createRange();
    range.selectNodeContents(t);
    for (const r of range.getClientRects()) {
      if (r.width && (r.right > vw + 0.5 || r.left < -0.5)) {
        res.push(`"${t.textContent.trim().slice(0, 40)}" ${Math.round(r.left)}..${Math.round(r.right)} of ${vw}`);
        break;
      }
    }
  }
  return [...new Set(res)].slice(0, 6);
}
