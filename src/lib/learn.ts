// The library (/learn/): one markdown file per article and language - English at the top of src/content/learn, every
// other language in its own folder (src/content/learn/ru/), under the same file name, so an article has the same slug
// in every language (docs/i18n.md). An entry's id is its path: "usdt-trc20-transfer-fee", "ru/usdt-trc20-transfer-fee".
import { getCollection } from "astro:content";
import { DEFAULT_LANG } from "../i18n/index.js";

/** An article's language: the folder it sits in, English at the top. */
export const langOf = (id: string) => (id.includes("/") ? id.split("/")[0] : DEFAULT_LANG);
/** An article's slug, the same in every language: its file name. */
export const slugOf = (id: string) => id.slice(id.lastIndexOf("/") + 1);

// An article comes out on its `publish` day: before it the build leaves the article out, so writing a series ahead
// needs nobody at the keyboard on the day - the daily rebuild (main repo: deploy/bin/run-seo.sh, 06:30 UTC) picks it
// up. A branch preview on Cloudflare Pages shows every article, whatever its day: that is where they are read first.
// Locally: SHOW_SCHEDULED=1 for all of them, LEARN_TODAY=2027-01-15 for the site as it will be that day.
const branch = process.env.CF_PAGES_BRANCH;
const showAll = process.env.SHOW_SCHEDULED === "1" || (branch !== undefined && branch !== "main");
const today = process.env.LEARN_TODAY ? new Date(process.env.LEARN_TODAY) : new Date();

/** Every article that is out, in every language. */
export const published = async () =>
  (await getCollection("learn")).filter((p) => showAll || !p.data.publish || p.data.publish <= today);

/** The articles written in `lang` that are out. */
export const articles = async (lang: string) => (await published()).filter((p) => langOf(p.id) === lang);
