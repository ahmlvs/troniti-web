// @ts-check
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';
import { pageDates, sitemapItem } from './integrations/page-dates.mjs';
import { CARRIED, DEFAULT_LANG, DICTS, LANGS } from './src/i18n/index.js';

// The language of a page's address: its first folder when that is a language's, English otherwise.
/** @param {string} url */
const langOfUrl = (url) => {
  const first = new URL(url).pathname.split('/')[1];
  return LANGS.includes(first) && first !== DEFAULT_LANG ? first : DEFAULT_LANG;
};

// The landing's words (src/i18n, docs/i18n.md - ailiste-app's method). A page is rendered at build time, so a word
// missing from its dictionary already stops the build there. This checks what rendering cannot see:
//
// - every language holds every word English has, in the same shape - a sentence, a plural, a list - so no page in it
//   falls back to English or stops on a missing word;
// - every word the browser's scripts ask for is in the dictionary and comes with the pages (read off the built
//   bundles: a key the price page's script asks for and no page carries is a page that prints the key);
// - a page in a language links to that language and to no other, but for the switcher (`data-lang`);
// - every version a page names in its head (hreflang) is a page that was built;
// - a link to an article is to one that exists. An article may link to one that is not out yet (`publish`,
//   src/lib/learn.ts): until that day the link is taken off and its words stay, and the build of the day brings it back.
//
// It also puts each language's 404 page where Cloudflare Pages looks for it: the nearest 404.html up the path.
const i18n = {
  name: 'troniti-i18n',
  hooks: {
    /** @param {{ dir: URL }} options */
    'astro:build:done': ({ dir }) => {
      const root = fileURLToPath(dir);
      const articles = fileURLToPath(new URL('./src/content/learn/', import.meta.url));
      const others = LANGS.filter((l) => l !== DEFAULT_LANG);
      for (const lang of others) {
        const made = join(root, lang, '404', 'index.html');
        if (existsSync(made)) {
          renameSync(made, join(root, lang, '404.html'));
          rmSync(join(root, lang, '404'), { recursive: true });
        }
      }
      const en = DICTS[DEFAULT_LANG], keys = Object.keys(en), bad = [];
      /** @param {unknown} v */
      const shape = (v) => (Array.isArray(v) ? 'list' : typeof v === 'object' ? 'plural' : 'text');
      for (const lang of others) {
        const d = DICTS[lang];
        for (const k of keys) {
          if (d[k] === undefined) bad.push(`${lang}: no "${k}"`);
          else if (shape(d[k]) !== shape(en[k])) bad.push(`${lang}: "${k}" is a ${shape(d[k])}, English's a ${shape(en[k])}`);
          else if (shape(en[k]) === 'list' && d[k].length !== en[k].length) bad.push(`${lang}: "${k}" has ${d[k].length} items, English's ${en[k].length}`);
          else if (shape(en[k]) === 'plural' && d[k].other === undefined) bad.push(`${lang}: "${k}" has no "other" form`);
        }
        for (const k of Object.keys(d)) if (en[k] === undefined) bad.push(`${lang}: "${k}" is not an English key`);
      }
      // A string in a bundle that starts like a key: a whole one, or a template's head ("rentjs.status." + state).
      const tops = new Set(keys.map((k) => k.split('.')[0]));
      const carried = new Set(CARRIED);
      const asked = /["'`]([a-z0-9]+\.[A-Za-z0-9._]*)(?=["'`$])/g;
      const scripts = join(root, '_astro');
      for (const f of readdirSync(scripts).filter((x) => x.endsWith('.js'))) {
        for (const [, key] of readFileSync(join(scripts, f), 'utf8').matchAll(asked)) {
          const top = key.split('.')[0];
          if (!tops.has(top) || /\.(css|m?js|json|svg|png|jpe?g|webp|html|xml|txt)$/.test(key)) continue;
          const known = key.endsWith('.') ? keys.some((k) => k.startsWith(key)) : en[key] !== undefined;
          if (!known) bad.push(`${f}: asks for "${key}", which is not in the dictionary`);
          else if (!carried.has(top)) bad.push(`${f}: asks for "${key}", and no page carries "${top}" for its scripts`);
        }
      }
      if (others.length) {
        const asset = /^\/(_astro|images|flags)\/|^\/[^/]+\.[a-z0-9]+$/;
        /** @param {string} d @returns {string[]} */
        const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) =>
          e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.html') ? [join(d, e.name)] : []);
        for (const f of walk(root)) {
          const rel = '/' + f.slice(root.length).replace(/^\//, '');
          const lang = others.find((l) => rel.startsWith(`/${l}/`)) || DEFAULT_LANG;
          const html = readFileSync(f, 'utf8');
          for (const [tag, href] of html.matchAll(/<a\b[^>]*?\shref="(\/[^"]*)"[^>]*>/g)) {
            if (href.startsWith('//') || asset.test(href.split(/[?#]/)[0]) || /\sdata-lang=/.test(tag)) continue;
            const ok = lang === DEFAULT_LANG ? !others.some((l) => href.startsWith(`/${l}/`)) : href.startsWith(`/${lang}/`);
            if (!ok) bad.push(`${rel}: links to ${href}, out of its language (${lang})`);
          }
          let waiting = 0;
          const out = html.replace(/<a\b[^>]*?\shref="((?:\/[a-z]{2})?\/learn\/([a-z0-9-]+)\/)(?:#[^"]*)?"[^>]*>([\s\S]*?)<\/a>/g, (link, path, slug, words) => {
            if (existsSync(join(root, path, 'index.html'))) return link;
            if (!existsSync(join(articles, lang === DEFAULT_LANG ? '' : lang, `${slug}.md`))) bad.push(`${rel}: links to ${path}, and there is no such article`);
            waiting += 1;
            return words;
          });
          if (waiting) writeFileSync(f, out);
          for (const [, href] of html.matchAll(/<link rel="alternate" hreflang="[^"]+" href="https:\/\/troniti\.com([^"]*)"/g)) {
            const path = href.split('#')[0];
            if (!existsSync(join(root, path, 'index.html')) && !existsSync(join(root, path)))
              bad.push(`${rel}: names ${href} as a version of itself, and no such page was built`);
          }
        }
      }
      if (bad.length)
        throw new Error(`${bad.length} problem(s) with the site's words (src/i18n):\n  ` + bad.slice(0, 20).join('\n  '));
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: 'https://troniti.com',
  build: {
    // One-pager: inlining the whole stylesheet removes the only render-blocking
    // request and lets the browser discover @font-face URLs immediately.
    inlineStylesheets: 'always'
  },
  markdown: {
    // External links in articles open in a new tab; internal (/learn, /#...)
    // links are untouched.
    rehypePlugins: [[rehypeExternalLinks, { target: '_blank', rel: ['noopener', 'noreferrer'] }]]
  },
  vite: {
    plugins: [tailwindcss()],
    // Scripts are never inlined, whatever their size: the Content-Security-Policy
    // (public/_headers) allows no inline script, and Astro inlines a hoisted script under
    // this limit as `<script type="module">` - which the browser would then refuse to run
    // (the same setting as ailiste-app).
    build: { assetsInlineLimit: 0 }
  },

  // The legal pages are noindex (BaseLayout's `noindex`), so they stay out of the sitemap too, in every language -
  // a sitemap lists only the pages we want found. Not a robots.txt Disallow: a blocked page
  // is never fetched, so its noindex is never seen and an already indexed URL stays listed.
  // Astro runs the build-done hooks in this order: i18n first (it moves each language's 404 page out of the pages and
  // stops a build whose words are not whole), then pageDates, whose dates and images the sitemap's `serialize`
  // (sitemapItem) reads (integrations/page-dates.mjs).
  integrations: [
    i18n,
    pageDates({ site: 'https://troniti.com' }),
    sitemap({
      filter: (page) => !/\/(privacy|terms|404)\/$/.test(new URL(page).pathname),
      serialize: sitemapItem,
      // A file a language, `sitemap-<lang>-0.xml`, under the same index (as ailiste.app): Search Console's page
      // report is read a file at a time, so each language's indexing can be read on its own. Every page is in exactly
      // one, by its address's first folder - English's at the root.
      chunks: Object.fromEntries(LANGS.map((l) => [l, (item) => (langOfUrl(item.url) === l ? item : undefined)]))
    })
  ]
});