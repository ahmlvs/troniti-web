// The sitemap's dates and images, computed at build time from the built pages — never typed by hand (2026-12-01).
//
// lastmod: when a page's CONTENT last changed — its title, its description and the visible text of its <main> (the
// header, footer, scripts and markup don't count, so a style or layout change moves no date). Each build hashes that
// content and compares it with the previous build's manifest, which the live site serves at /sitemap-lastmod.json:
//   - the same hash          → the date stays;
//   - a different hash       → the date is this build's time;
//   - a page never seen      → the date its JSON-LD declares (an article's `updated`, the price page's capture), or
//                              this build's time;
// and never earlier than the JSON-LD's own dateModified. The price page's numbers change every day, so its date
// does; an article edited in place moves even if nobody bumped `updated`. If the previous manifest can't be read,
// the build warns and dates every page as new.
//
// images: each page's social card (og:image) and every <img> inside its <main>, absolute.
//
// Wiring (astro.config.mjs): this integration is listed BEFORE @astrojs/sitemap — Astro runs the build-done hooks one
// after another in that order — and the sitemap's `serialize` is `sitemapItem` below, which reads what this hook
// found. Test against another manifest with PAGE_DATES_PREVIOUS=<url>.
import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

export const MANIFEST = "sitemap-lastmod.json";
const found = new Map(); // absolute page URL → { lastmod, images }

const iso = (d) => new Date(d).toISOString().replace(/\.\d{3}Z$/, "Z");
const mainOf = (html) => html.match(/<main\b[\s\S]*?<\/main>/i)?.[0] ?? html.match(/<body\b[\s\S]*?<\/body>/i)?.[0] ?? html;

// The same character written as an entity or not is the same text to a reader: a template's words reach the page as
// written, the dictionary's (src/i18n, 2026-12-10) escaped by Astro - "Today's" and "Today&#39;s".
const decode = (s) =>
  s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** A short hash of what a reader gets: the title, the description and the visible text of <main>. */
export function contentHash(html) {
  const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "");
  const description = decode(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "");
  const text = decode(
    mainOf(html)
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " "),
  )
    .replace(/\s+/g, " ")
    .trim();
  return createHash("sha256").update(`${title}\n${description}\n${text}`).digest("hex").slice(0, 16);
}

/** The page's own JSON-LD dateModified (an article, the price page), if it declares one. */
export function declaredDate(html) {
  const m = html.match(/"dateModified":"([^"]+)"/);
  return m && !Number.isNaN(Date.parse(m[1])) ? iso(m[1]) : null;
}

/** The page's images, absolute: its og:image and every <img> in its <main> (no data: URIs). */
export function pageImages(html, site) {
  const out = new Set();
  const og = html.match(/<meta property="og:image" content="([^"]+)"/i)?.[1];
  if (og) out.add(new URL(og, site).href);
  for (const m of mainOf(html).matchAll(/<img\b[^>]*?\bsrc="([^"]+)"/gi)) {
    if (!m[1].startsWith("data:")) out.add(new URL(m[1], site).href);
  }
  return [...out];
}

/** The date a page gets, from its hash now, the previous manifest's record and its declared date. */
export function lastmodOf({ hash, was, declared, now }) {
  let at = was && was.hash === hash ? was.lastmod : was ? now : (declared ?? now);
  if (declared && Date.parse(declared) > Date.parse(at)) at = declared;
  return iso(at);
}

async function previous(site, logger) {
  const url = process.env.PAGE_DATES_PREVIOUS || new URL(`/${MANIFEST}`, site).href;
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(10_000) });
    if (r.ok) return (await r.json()).pages ?? {};
    logger.warn(`${url} answered ${r.status} — every page is dated as new`);
  } catch (e) {
    logger.warn(`${url} unreadable (${e}) — every page is dated as new`);
  }
  return {};
}

export function pageDates({ site }) {
  return {
    name: "troniti-page-dates",
    hooks: {
      "astro:build:done": async ({ dir, pages, logger }) => {
        const root = fileURLToPath(dir);
        const before = await previous(site, logger);
        const now = iso(Date.now());
        const manifest = {};
        let changed = 0;
        for (const { pathname } of pages) {
          const rel = pathname.replace(/^\/+/, "");
          let html;
          try {
            html = await readFile(join(root, rel, "index.html"), "utf8");
          } catch {
            continue; // not a directory page (404.html)
          }
          const path = `/${rel}`;
          const hash = contentHash(html);
          const lastmod = lastmodOf({ hash, was: before[path], declared: declaredDate(html), now });
          if (!before[path] || before[path].hash !== hash) changed += 1;
          manifest[path] = { hash, lastmod };
          found.set(new URL(path, site).href, { lastmod, images: pageImages(html, site) });
        }
        await writeFile(join(root, MANIFEST), JSON.stringify({ built: now, pages: manifest }, null, 1) + "\n");
        logger.info(`${Object.keys(manifest).length} page(s) dated, ${changed} changed since the live build`);
      },
    },
  };
}

/** @astrojs/sitemap's `serialize`: the item with its page's lastmod and images (as this build found them). */
export function sitemapItem(item) {
  const page = found.get(item.url);
  return page ? { ...item, lastmod: page.lastmod, img: page.images.map((url) => ({ url })) } : item;
}
