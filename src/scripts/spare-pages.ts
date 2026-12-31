/** Asks the browser to keep the pages for bad moments. See service-worker.js. */
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  // Only after everything on this page has loaded, because this page is what the visitor came for.
  addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => undefined);
  });
}
