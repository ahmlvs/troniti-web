// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';
import rehypeExternalLinks from 'rehype-external-links';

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

  // The legal pages are noindex (BaseLayout's `noindex`), so they stay out of the sitemap too -
  // a sitemap lists only the pages we want found. Not a robots.txt Disallow: a blocked page
  // is never fetched, so its noindex is never seen and an already indexed URL stays listed.
  integrations: [
    sitemap({
      filter: (page) => !['/privacy/', '/terms/'].some((path) => new URL(page).pathname === path)
    })
  ]
});