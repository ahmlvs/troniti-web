import { defineCollection } from "astro:content";
// z via astro/zod: the astro:content re-export is deprecated, and astro:schema
// trips more astro-check hints on this Astro version — this variant checks clean.
import { z } from "astro/zod";
import { glob } from "astro/loaders";

// /learn — a library of evergreen explainers (not a blog: "updated", no cadence).
// One markdown file in src/content/learn/ = one article at /learn/<file-name>/.
const learn = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/learn" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
    // The day the article comes out (UTC). Until then no page, card, sitemap line or link to it is built, and the
    // site's daily rebuild lets it out by itself (src/lib/learn.ts). None: out already.
    publish: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Which shelf of the library index: send = sending USDT (fees, errors - the buyers search
    // brings), move = exchanges, networks and wallets, safety = checks, freezes and scams, energy =
    // energy itself, earn = staking and renting out energy (the holders). Articles not marked are earn.
    section: z.enum(["send", "move", "safety", "energy", "earn"]).default("earn"),
    // Curated reading order within its section (a path, not a feed).
    order: z.number().default(999),
    // Optional terminal vignette rendered above the article — the skimmer's
    // 3-second version of the piece. tone colors the right column:
    // ok = live green, bad = negative red, accent = brand orange.
    figure: z
      .object({
        title: z.string(),
        lines: z.array(
          z.object({
            l: z.string(),
            r: z.string().optional(),
            tone: z.enum(["ok", "bad", "accent"]).optional(),
          }),
        ),
      })
      .optional(),
  }),
});

export const collections = { learn };
