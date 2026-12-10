// The library (/learn/): one markdown file per article and language - English at the top of src/content/learn, every
// other language in its own folder (src/content/learn/ru/), under the same file name, so an article has the same slug
// in every language (docs/i18n.md). An entry's id is its path: "usdt-trc20-transfer-fee", "ru/usdt-trc20-transfer-fee".
import { getCollection } from "astro:content";
import { DEFAULT_LANG } from "../i18n/index.js";

/** An article's language: the folder it sits in, English at the top. */
export const langOf = (id: string) => (id.includes("/") ? id.split("/")[0] : DEFAULT_LANG);
/** An article's slug, the same in every language: its file name. */
export const slugOf = (id: string) => id.slice(id.lastIndexOf("/") + 1);

/** The articles written in `lang`. */
export const articles = async (lang: string) => (await getCollection("learn")).filter((p) => langOf(p.id) === lang);
