'use strict'

// 同一 GitHub Pages 域名下可有多个站点，只管理本目录的缓存。
const root = self.registration.scope
const prefix = 'msm:' + root + ':'
const version = prefix + 'v3.1'
const assets = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png']
  .map(name => new URL(name, root).href)

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(version)
    await cache.addAll(assets.map(url => new Request(url, { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter(key => key.startsWith(prefix) && key !== version)
    await Promise.all(old.map(key => caches.delete(key)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  const path = url.origin + url.pathname
  const key = path === root ? assets[0] : path
  if (!assets.includes(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(version)
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request)
        if (response.ok) return response
        return (await cache.match(key)) || response
      } catch {
        return (await cache.match(key)) || Response.error()
      }
    }
    return (await cache.match(key)) || fetch(request)
  })())
})
