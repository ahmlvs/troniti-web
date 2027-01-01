/**
 * The languages the landing is built in, and `L` for a page (docs/i18n.md). The app (app.troniti.com) stays in
 * English (founder, 2026-12-10: "app английский -- кому надо -- разберется").
 *
 * Read at build time only: it holds every dictionary whole. A script in the browser gets its words through the page
 * (`clientPart` here, `<I18n>` in the markup, `client.js` there), never by importing this.
 */
import { makeLocale } from "./core.js";
import en from "./en.js";
import ru from "./ru.js";
import es from "./es.js";
import tr from "./tr.js";
import pt from "./pt.js";
import vi from "./vi.js";
import id from "./id.js";

/** @type {Record<string, Record<string, any>>} */
export const DICTS = { en, ru, es, tr, pt, vi, id };
/** The languages a page is built in, English first. A language is added here once it is whole. */
export const LANGS = Object.keys(DICTS);
export const DEFAULT_LANG = "en";

// Each language as the switcher shows it: its own name, in its own words, and a flag beside it (as on Booking - the
// founder's choice for ailiste, 2026-10-23). English wears the United Kingdom's, as on ailiste.
/** @type {Record<string, string>} */
export const LANG_NAMES = {
  en: "English", ru: "Русский", es: "Español", tr: "Türkçe", pt: "Português", vi: "Tiếng Việt", id: "Bahasa Indonesia",
};
/** @type {Record<string, string>} */
export const FLAGS = { en: "gb", ru: "ru", es: "es", tr: "tr", pt: "br", vi: "vn", id: "id" };
/** How Open Graph names each: a language and the country it is most read in. @type {Record<string, string>} */
export const OG_LOCALES = {
  en: "en_GB", ru: "ru_RU", es: "es_ES", tr: "tr_TR", pt: "pt_BR", vi: "vi_VN", id: "id_ID",
};

const made = new Map();
export const locale = (lang = DEFAULT_LANG) => {
  if (!made.has(lang)) made.set(lang, makeLocale(lang, DICTS[lang]));
  return made.get(lang);
};

/** A path's language: its first segment where that is one of ours, English otherwise. */
export const langOfPath = (pathname) => {
  const m = /^\/([a-z]{2})(?:\/|$)/.exec(String(pathname || ""));
  return m && m[1] !== DEFAULT_LANG && LANGS.includes(m[1]) ? m[1] : DEFAULT_LANG;
};

/** `L` for the page being built - from a page or from any component on it. */
export const localeOf = (Astro) => locale(langOfPath(Astro.url.pathname));

/** A page's address with its language taken off: `/ru/business/` is `/business/`. */
export const basePath = (pathname) => {
  const lang = langOfPath(pathname);
  return lang === DEFAULT_LANG ? pathname : pathname.slice(lang.length + 1) || "/";
};

// The pages are one file per kind for every language, under `src/pages/[...lang]/`: the segment is empty for
// English, whose addresses are what they always were, and the language's code for the others.
export const langParam = (lang) => (lang === DEFAULT_LANG ? undefined : lang);
/** `getStaticPaths` for a page that is one page in each language. */
export const langPaths = () => LANGS.map((lang) => ({ params: { lang: langParam(lang) } }));

/** The words each page's scripts say, by dictionary prefix (the page carries them with <I18n keys>). Every one carries
 * the formatters' own (numbers, dates, lists): `L` in the browser is the whole of core.js, whichever of them a script
 * calls, and they are a few hundred bytes. */
const CORE_WORDS = ["fmt", "date", "list"];
export const HOME_WORDS = [...CORE_WORDS, "live"];
export const RENT_WORDS = [...CORE_WORDS, "live", "rentjs"];
export const BUY_WORDS = [...CORE_WORDS, "live", "buyjs"];
export const PRICE_WORDS = [...CORE_WORDS, "pricejs"];
/** Every prefix some page carries - what the build checks the scripts' keys against. */
export const CARRIED = [...new Set([...HOME_WORDS, ...RENT_WORDS, ...BUY_WORDS, ...PRICE_WORDS])];

/** The words a page's scripts use: every key under the prefixes named, in the page's language. */
export const clientPart = (lang, prefixes) => {
  const dict = DICTS[lang] || DICTS[DEFAULT_LANG];
  return Object.fromEntries(
    Object.entries(dict).filter(([k]) => prefixes.some((p) => k === p || k.startsWith(`${p}.`))),
  );
};
