const CACHE = `neatnest-${new URL(self.location.href).searchParams.get('build')}`
const SHELL = [
  '/',
  '/login',
  '/register',
  '/dashboard',
  '/household',
  '/workplace',
  '/room',
  '/section',
  '/container',
  '/object',
  '/search',
  '/profile',
]
const NAVIGATION_TIMEOUT = 4000

async function savePage(cache, path) {
  const response = await fetch(path, { cache: 'no-cache' })
  if (!response.ok) return []
  const html = await response.clone().text()
  await cache.put(path, response)
  await cache.add(path === '/' ? '/index.txt' : `${path}.txt`)
  return html.match(/\/_next\/static\/[^"'\\\s)]+/g) ?? []
}

async function saveApp() {
  const cache = await caches.open(CACHE)
  const pages = await Promise.allSettled(SHELL.map((path) => savePage(cache, path)))
  const files = new Set(pages.flatMap(({ value }) => value ?? []))
  await Promise.allSettled([...files].map((file) => cache.add(file)))
}

self.addEventListener('install', (event) => {
  event.waitUntil(saveApp().then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  )
})

async function fromNetwork(request, path, signal) {
  const response = await fetch(request, { signal })
  if (response.ok && !response.redirected) {
    const cache = await caches.open(CACHE)
    await cache.put(path, response.clone())
  }
  return response
}

async function networkFirst(request, path) {
  try {
    return await fromNetwork(request, path, AbortSignal.timeout(NAVIGATION_TIMEOUT))
  } catch (error) {
    const cached = await caches.match(path)
    if (cached) return cached
    if (request.mode === 'navigate') return fetch(request)
    throw error
  }
}

async function cacheFirst(request) {
  return (await caches.match(request)) ?? fromNetwork(request, request)
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') {
    event.respondWith(networkFirst(request, url.pathname))
  } else if (url.pathname.startsWith('/_next/static/') || url.pathname.startsWith('/assets/')) {
    event.respondWith(cacheFirst(request))
  } else if (url.pathname.endsWith('.txt')) {
    event.respondWith(networkFirst(request, url.pathname))
  }
})
