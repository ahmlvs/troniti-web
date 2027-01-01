/**
 * A language, as everything on the site that writes a word asks for it: its dictionary, and how it writes a
 * number, an amount of TRX, a date, a list and a plural (docs/i18n.md). The method is ailiste's (its repo's
 * docs/i18n.md, owner 2026-10), cut to what a landing needs.
 *
 * Browser-safe and dictionary-free. The build hands it a language's whole dictionary (`index.js`); a page's
 * scripts get the part the page carried for them (`client.js`). Either way the result is `L`, and nothing on the
 * site writes a word that did not come through one.
 *
 * A dictionary is data: a string with `{slots}` (markup allowed - see `h`), one string per plural form, or a list.
 * Nothing in it is code, so a reader of the language can read it whole, and a script can be handed its part as JSON.
 */

// How each language groups and points a number. English as the site always printed it: 64,285 and 2.50; Russian
// 64 285 and 2,50 (the group mark a no-break space, so a number never breaks across lines).
const NUMBERS = { en: "en-US", ru: "ru-RU", es: "es-ES", tr: "tr-TR", pt: "pt-BR", vi: "vi-VN", id: "id-ID" };

const HTML = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const escape = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => HTML[c]);
const two = (n) => String(n).padStart(2, "0");

// `strict`: a word that is not in the dictionary stops the build - every page is rendered at build time, so a
// missing word there is a page that cannot be made. In the browser it is said in the console and the key stands in
// its place: a calculator that stopped over one word would be worse than the word missing (the build's `i18n`
// check, astro.config.mjs, is what keeps it from happening).
export function makeLocale(lang, dict, { strict = true } = {}) {
  const word = (key) => {
    const v = dict[key];
    if (v !== undefined) return v;
    if (strict) throw new Error(`i18n: "${key}" is not in the ${lang} dictionary`);
    console.error(`i18n: "${key}" is not in the words this page carries (${lang})`);
    return key;
  };
  const fill = (s, vars, esc) =>
    String(s).replace(/\{(\w+)\}/g, (m, k) => (vars && k in vars ? (esc ? escape(vars[k]) : String(vars[k])) : m));
  const rules = new Intl.PluralRules(lang);
  const form = (key, n) => {
    const forms = word(key);
    return forms[rules.select(Number(n))] ?? forms.other;
  };
  const loc = NUMBERS[lang] || lang;
  const fixed = (v, places) =>
    Number(v).toLocaleString(loc, { minimumFractionDigits: places, maximumFractionDigits: places });
  // A moment's parts in UTC: the site says every time in UTC, the way the hourly price checks run.
  const parts = (at) => {
    const d = at instanceof Date ? at : new Date(at);
    return { d: d.getUTCDate(), m: d.getUTCMonth(), y: d.getUTCFullYear(), hh: two(d.getUTCHours()), mm: two(d.getUTCMinutes()) };
  };

  const L = {
    lang,
    /** A path on this site in this language: `/rent-tron-energy/` is `/ru/rent-tron-energy/` on a Russian page. */
    path: (p) => (lang === "en" || !String(p).startsWith("/") ? p : `/${lang}${p}`),
    /** A string with its slots filled: text that Astro escapes, or that a script puts in with textContent. */
    t: (key, vars) => fill(word(key), vars),
    /** The same as markup (for `set:html`): the dictionary's own tags kept, every value put in escaped. */
    h: (key, vars) => fill(word(key), vars, true),
    /** The plural form for `n`. `{n}` is `n` as given, unless `vars.n` says how to write it. */
    tn: (key, n, vars) => fill(form(key, n), { n, ...vars }),
    /** What is not a sentence: a list of words. */
    v: (key) => word(key),
    has: (key) => dict[key] !== undefined,

    /** A whole number, grouped: 64,285 / 64 285. */
    num: (v) => Number(v).toLocaleString(loc),
    /** A number with exactly `places` decimals: 2.50 / 2,50. */
    fixed,
    /** A number with up to `max` decimals, none trailing: 2.5 / 2,5. */
    dec: (v, max = 6) => Number(v).toLocaleString(loc, { maximumFractionDigits: max }),
    /** SUN as TRX with two decimals, rounded half up on the integer (never a float artefact like 1.105 → 1.10). */
    trx: (sun) => fixed(Math.round(Number(sun) / 10_000) / 100, 2),

    /** "Dec 2026": a month and its year, short (the library's cards). */
    monthYear: (at) => {
      const { m, y } = parts(at);
      return fill(word("date.monthYear"), { mon: word("date.monShort")[m], y });
    },
    /** "December 2026": the same in full (an article's byline). */
    monthYearLong: (at) => {
      const { m, y } = parts(at);
      return fill(word("date.monthYear"), { mon: word("date.monLong")[m], y });
    },
    /** "1 Dec 2026, 09:05": a moment, to the minute, in UTC (no zone named - `utc` names it). */
    stamp: (at) => {
      const p = parts(at);
      return fill(word("date.stamp"), { ...p, mon: word("date.monOf")[p.m] });
    },
    /** "1 Dec 2026, 09:05 UTC". */
    utc: (at) => fill(word("date.utc"), { at: L.stamp(at) }),
    /** "28 Nov": a day, short, for a chart's axis. */
    day: (at) => {
      const { d, m } = parts(at);
      return fill(word("date.day"), { d, mon: word("date.monAxis")[m] });
    },

    /** Items joined the way the dictionary joins them: "a and b" / "a и b". */
    and: (items) => items.join(word("list.and")),
  };
  return L;
}

export { escape as escapeHtml };
