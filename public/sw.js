// ROKA BRAND — Service Worker
// App-shell caching strategy with runtime caching for images and API calls.

const CACHE_VERSION = 'roka-v5';
const STATIC_CACHE = `${CACHE_VERSION}-static`;
const IMAGE_CACHE = `${CACHE_VERSION}-images`;
const RUNTIME_CACHE = `${CACHE_VERSION}-runtime`;

const STATIC_ASSETS = [
  '/',
  '/manifest.webmanifest',
  '/roka-logo.png',
  '/icon-192.png',
  '/icon-512.png',
  '/favicon.ico',
  '/offline',
];

const IMAGE_CACHE_MAX = 60;
const IMAGE_CACHE_MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30 days

// --- Install: pre-cache app shell ---
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => cache.addAll(STATIC_ASSETS)).then(() => self.skipWaiting()),
  );
});

// --- Activate: clean old caches ---
self.addEventListener('activate', (event) => {
  const validCaches = [STATIC_CACHE, IMAGE_CACHE, RUNTIME_CACHE];
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => !validCaches.includes(k)).map((k) => caches.delete(k))),
    ).then(() => self.clients.claim()),
  );
});

// --- Fetch: routing strategy ---
self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Skip cross-origin requests (except Pexels images)
  const isSameOrigin = url.origin === self.location.origin;
  const isPexels = url.hostname.includes('images.pexels.com');

  // Navigation requests — network-first with offline fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(RUNTIME_CACHE).then((cache) => cache.put(request, copy));
          return response;
        })
        .catch(() => caches.match(request).then((cached) => cached || caches.match('/offline'))),
    );
    return;
  }

  // Images — cache-first with expiration (Pexels + same-origin)
  if (isPexels || request.destination === 'image') {
    event.respondWith(
      caches.open(IMAGE_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        if (cached) {
          // Check age
          const cachedTime = cached.headers.get('date');
          if (cachedTime) {
            const age = Date.now() - new Date(cachedTime).getTime();
            if (age < IMAGE_CACHE_MAX_AGE) return cached;
          }
        }
        try {
          const response = await fetch(request);
          if (response.ok) {
            const keys = await cache.keys();
            if (keys.length >= IMAGE_CACHE_MAX) {
              await cache.delete(keys[0]);
            }
            cache.put(request, response.clone());
          }
          return response;
        } catch {
          return cached || Response.error();
        }
      }),
    );
    return;
  }

  // Same-origin static assets — stale-while-revalidate
  if (isSameOrigin) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const cached = await cache.match(request);
        const fetchPromise = fetch(request).then((response) => {
          if (response.ok) cache.put(request, response.clone());
          return response;
        }).catch(() => cached);
        return cached || fetchPromise;
      }),
    );
  }
});

// --- Message: skip waiting for immediate activation ---
self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

// --- Push notifications (FCM background) ---
self.addEventListener('push', (event) => {
  let payload;
  try {
    payload = event.data ? event.data.json() : {};
  } catch {
    payload = { notification: { title: 'ROKA BRAND', body: event.data ? event.data.text() : '' } };
  }

  const title = payload.notification?.title || 'ROKA BRAND';
  const options = {
    body: payload.notification?.body || '',
    icon: '/icon.svg',
    badge: '/icon-96.png',
    icon: '/roka-logo.png',
    vibrate: [100, 50, 100],
    data: payload.data || {},
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// --- Notification click ---
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === targetUrl && 'focus' in client) return client.focus();
      }
      return clients.openWindow(targetUrl);
    }),
  );
});
