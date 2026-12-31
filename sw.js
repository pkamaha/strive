const prefix = 'strive:' + self.registration.scope + ':'
const version = prefix + '9'
const home = new URL('index.html', self.registration.scope).href
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(version)
  await cache.addAll(['index.html','manifest.json','icon.png'].map(path => new Request(path,{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys())
    if (name.startsWith(prefix) && name !== version) await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  const url = new URL(req.url)
  url.search = ''
  const key = url.href === self.registration.scope ? home : url.href
  event.respondWith((async () => {
    const cached = await (await caches.open(version)).match(key)
    return cached || fetch(req)
  })())
})
