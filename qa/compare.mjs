// Two builds compared page by page (docs/i18n.md, "Checking a language"): the visible text of <body>, the head's
// title, description, canonical and og tags, every link, the structured data, the attributes a reader or a script
// meets (aria-label, title, alt, data-*), and the body's tags in order. For a change that should leave the pages as
// they were - the dictionary work did, for English - the answer is "identical", and any difference is shown with
// its place.
//
//   node qa/compare.mjs <before>/dist dist [--cut-i18n]
//
// --cut-i18n leaves out what a new language adds to every page on purpose: the switcher, the hreflang links,
// og:locale and its alternates, the structured data's inLanguage and the words a page carries for its scripts.
//
// Both builds need the same API answers, or the price page differs by the hour: build each with
// PUBLIC_API_URL=http://127.0.0.1:8787 and `python3 -m http.server 8787 --bind 127.0.0.1 --directory qa/api` running.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const [before, after, flag] = process.argv.slice(2);
if (!before || !after) throw new Error("usage: node qa/compare.mjs <before-dist> <after-dist> [--cut-i18n]");
const cut = flag === "--cut-i18n";
const walk = (d, base = d) =>
  readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(join(d, e.name), base) : e.name.endsWith(".html") ? [join(d, e.name).slice(base.length)] : [],
  );

const norm = (html) => {
  if (!cut) return html;
  return html
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">/g, "")
    .replace(/<meta property="og:locale(:alternate)?" content="[^"]*">/g, "")
    .replace(/<(details|nav) class="langs[^"]*"[\s\S]*?<\/\1>/g, "")
    .replace(/,?"inLanguage":"[^"]*"/g, "")
    .replace(/<script type="application\/json" data-i18n>[\s\S]*?<\/script>/g, "")
    .replace(/<script type="module" src="\/_astro\/LangSwitch[^"]*"><\/script>/g, "");
};
// The same character written as an entity or not: Astro escapes a dictionary's words, not a template's own.
const dec = (s) =>
  s.replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const text = (html) =>
  dec(
    (html.match(/<body[\s\S]*<\/body>/)?.[0] ?? "")
      .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ")
      .replace(/<\/?(span|a|strong|em|b|i|code|button|kbd|small|sup|sub|img|svg|path)\b[^>]*>/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;|&#160;/g, " ")
      .replace(/\s+/g, " ")
      .trim(),
  );
const head = (html) =>
  dec(
    [
      html.match(/<title>([\s\S]*?)<\/title>/)?.[1],
      ...[...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map((m) => `${m[1]}=${m[2]}`),
      ...[...html.matchAll(/<link rel="(canonical|alternate)"[^>]*>/g)].map((m) => m[0]),
    ].join("\n"),
  );
const hrefs = (html) =>
  [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => m[1]).filter((h) => !h.startsWith("/_astro/")).join("\n");
const ld = (html) => [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]).join("\n");
const attrs = (html) =>
  [...html.matchAll(/\s(aria-label|title|placeholder|alt|data-[a-z-]+)="([^"]*)"/g)].map((m) => `${m[1]}=${dec(m[2])}`).join("\n");
// The body's tags and attributes in order, less what differs between any two builds: Astro's scoped-style ids and
// hashed asset names; class tokens sorted.
const tags = (html) => {
  const body = (html.match(/<body[\s\S]*<\/body>/)?.[0] ?? "").replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, (m) =>
    m.startsWith('<script type="application/ld+json"') ? "" : "<script>",
  );
  const out = [];
  for (const m of body.matchAll(/<([a-zA-Z][\w-]*)((?:\s+[^\s=>]+(?:="[^"]*")?)*)\s*\/?>/g)) {
    const list = [...m[2].matchAll(/\s+([^\s=>]+)(?:="([^"]*)")?/g)]
      .map(([, k, v = ""]) => [k, v])
      .filter(([k]) => !k.startsWith("data-astro-cid"))
      .map(([k, v]) => [k, k === "class" ? v.split(/\s+/).filter(Boolean).sort().join(" ") : v.replace(/\/_astro\/[^"'\s]+/g, "/_astro/*")])
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${k}=${v}`);
    out.push(`<${m[1]} ${list.join(" ")}>`);
  }
  return out.join("\n");
};

let bad = 0;
for (const f of walk(before)) {
  const g = join(after, f);
  if (!existsSync(g)) {
    console.log(`MISSING ${f}`);
    bad++;
    continue;
  }
  const x = norm(readFileSync(join(before, f), "utf8"));
  const y = norm(readFileSync(g, "utf8"));
  for (const [name, fn] of [["text", text], ["head", head], ["hrefs", hrefs], ["jsonld", ld], ["attrs", attrs], ["tags", tags]]) {
    const p = fn(x);
    const q = fn(y);
    if (p === q) continue;
    bad++;
    let i = 0;
    while (i < p.length && p[i] === q[i]) i++;
    console.log(`DIFF ${f} [${name}] at ${i}:\n  was: …${p.slice(Math.max(0, i - 80), i + 120)}…\n  now: …${q.slice(Math.max(0, i - 80), i + 120)}…`);
  }
}
console.log(bad ? `${bad} difference(s)` : "identical");
process.exit(bad ? 1 : 0);
