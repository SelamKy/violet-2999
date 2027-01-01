const BUILD = '__BUILD__', CACHE = 'valet2099-' + BUILD
const FILES = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', ...[/*PICS*/]]
const ROOT = new URL('./', self.location).pathname

self.addEventListener('install', e => {
  self.skipWaiting()
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))))
})
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('valet2099-') && k !== CACHE) await caches.delete(k)
  await self.clients.claim()
  for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage({ build: BUILD })
})()))
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url)
  if (r.method !== 'GET' || u.pathname.startsWith('/api/') || u.origin !== self.location.origin) return
  const page = r.mode === 'navigate' && (u.pathname === ROOT || u.pathname === ROOT + 'index.html')
  if (!page && !FILES.includes(u.pathname.slice(ROOT.length))) return
  const key = page ? './' : r.url
  e.respondWith((async () => {
    const c = await caches.open(CACHE)
    try {
      const n = await fetch(r, { cache: 'no-cache' })
      if (n.ok) {
        e.waitUntil(c.put(key, n.clone()))
        return n
      }
      return await c.match(key) || n
    } catch {
      return await c.match(key) || Response.error()
    }
  })())
})
