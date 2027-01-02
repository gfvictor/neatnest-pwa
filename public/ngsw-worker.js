self.addEventListener('install', () => {
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys()
      await Promise.all(
        keys.filter((key) => key.startsWith('ngsw:')).map((key) => caches.delete(key)),
      )
      await self.clients.claim()
      const pages = await self.clients.matchAll({ type: 'window' })
      await self.registration.unregister()
      await Promise.allSettled(pages.map((page) => page.navigate(page.url)))
    })(),
  )
})
