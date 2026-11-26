// Google Analytics 4 and the landing's one key event, as a bundled module: the
// Content-Security-Policy (public/_headers) allows no inline script, so nothing here may live
// in a <script is:inline>. Production builds only, as before.
const GA_ID = 'G-0WNNZYSDS3'

declare global {
  interface Window {
    dataLayer: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

if (import.meta.env.PROD) {
  const loader = document.createElement('script')
  loader.async = true
  loader.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
  document.head.appendChild(loader)
  window.dataLayer = window.dataLayer || []
  window.gtag = function () {
    // gtag.js expects the live `arguments` object on the dataLayer, not a spread copy.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID)
}

// open_app — any CTA carrying data-open-app. A no-op without gtag (dev builds).
document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest?.('a[data-open-app]') as HTMLElement | null
  if (a && window.gtag) window.gtag('event', 'open_app', { cta_location: a.dataset.openApp })
})
