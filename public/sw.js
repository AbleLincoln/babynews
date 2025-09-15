const CACHE_NAME = 'baby-news-cache-v1'
const urlsToCache = ['/', '/icon-192.png', '/icon-512.png']

// Install
self.addEventListener('install', (event) => {
  console.log('SW installing...')
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache))
  )
  self.skipWaiting()
})

// Activate
self.addEventListener('activate', (event) => {
  console.log('SW activated')
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
        )
      )
  )
})

// Fetch
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((resp) => resp || fetch(event.request))
  )
})
