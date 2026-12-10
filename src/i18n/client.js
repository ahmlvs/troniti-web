/**
 * `L` in the browser: the page's language (`<html lang>`) and the words the page carried for its scripts
 * (`<script type="application/json" data-i18n>`, written by components/I18n.astro). Read once; every script on the
 * page shares it. Lenient: a missing word is said in the console and its key shown (core.js).
 */
import { makeLocale } from "./core.js";

let L = null;

export function clientLocale() {
  if (L) return L;
  const dict = {};
  for (const el of document.querySelectorAll("script[data-i18n]")) {
    try {
      Object.assign(dict, JSON.parse(el.textContent || "{}"));
    } catch {
      /* a page with no words for scripts */
    }
  }
  L = makeLocale(document.documentElement.lang || "en", dict, { strict: false });
  return L;
}
