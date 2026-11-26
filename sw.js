/**
 * Pariksha Service Worker
 * Version: 1.0.0
 * Provides offline-first caching for Indian Competitive Exam Prep PWA
 */

const CACHE_VERSION = 'pariksha-v2.2.0';
const STATIC_CACHE = `pariksha-static-${CACHE_VERSION}`;
const DATA_CACHE = `pariksha-data-${CACHE_VERSION}`;

const RAW_ASSETS = [
  './',
  'index.html',
  'manifest.json',
  'css/app.css',
  'css/components.css',
  'css/nta-mock.css',
  'css/dark-mode.css',
  'js/app.js',
  'js/state.js',
  'js/data-loader.js',
  'js/utils/helpers.js',
  'js/utils/charts.js',
  'js/utils/renderer.js',
  'js/utils/pwa.js',
  'js/views/home-view.js',
  'js/views/exams-view.js',
  'js/views/reader-view.js',
  'js/views/mock-view.js',
  'js/views/result-view.js',
  'js/views/notes-view.js',
  'js/views/saved-view.js',
  'js/views/search-view.js',
  'js/views/analytics-view.js',
  'icons/favicon.svg',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'data/catalog.json',
  'data/gate/ee/notes-electromagnetic-theory.json',
  'data/gate/ee/mcq-electromagnetic-theory.json',
  'data/gate/ee/mock-electromagnetic-theory.json',
  'data/gate/ee/pyq-gate-2026-ee.json',
  'data/gate/ee/mock-gate-2026-ee.json',
  'data/gate/ee/mcq-gate-ee-machines.json',
  'data/gate/ee/mcq-gate-ee-power-systems.json',
  'data/gate/ee/mcq-gate-ee-circuits.json',
  'data/gate/ee/mcq-gate-ee-power-electronics.json',
  'data/gate/ee/mcq-gate-ee-maths.json',
  'data/gate/ee/mcq-gate-ee-control-systems.json',
  'data/gate/ee/mcq-gate-ee-signals-systems.json',
  'data/gate/ee/mcq-gate-ee-analog-digital.json',
  'data/gate/ee/mcq-gate-ee-electromagnetics.json',
  'data/gate/ee/mcq-gate-ee-general-aptitude.json',
  'data/ugc-net/hrm-code-55/pyq-dec-2024.json',
  'data/ugc-net/hrm-code-55/pyq-june-2025.json',
  'data/ugc-net/hrm-code-55/pyq-dec-2025.json',
  'data/ugc-net/hrm-code-55/mcq-labour-laws.json',
  'data/ugc-net/hrm-code-55/mock-test-1.json',
  'data/ugc-net/hrm-code-55/notes-labour-codes.json',
  'data/ugc-net/hrm-code-55/notes-management-and-its-functions.json',
  'data/ugc-net/hrm-code-55/notes-theories-of-management.json',
  'data/ugc-net/hrm-code-55/notes-organization-structure-and-design.json',
  'data/ugc-net/hrm-code-55/notes-organizational-behaviour.json',
  'data/powergrid/powergrid-raw.json',
  'data/powergrid/notes-powergrid-standards.json',
  'data/powergrid/mcq-powergrid-standards.json',
  'data/powergrid/mock-powergrid-standards.json'
];

// Dynamically resolve against service worker registration scope so it works on any domain or subpath
const CORE_ASSETS = RAW_ASSETS.map((asset) => {
  return new URL(asset, self.registration ? self.registration.scope : self.location.origin).href;
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[SW] Pre-caching core application shell & seed data');
      return cache.addAll(CORE_ASSETS).catch((err) => {
        console.warn('[SW] Some assets failed to precache during install:', err);
      });
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== STATIC_CACHE && key !== DATA_CACHE) {
            console.log('[SW] Deleting legacy cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Only handle GET requests and http/https schemes
  if (request.method !== 'GET' || !url.protocol.startsWith('http')) {
    return;
  }

  // 1. Navigation requests (HTML SPA fallback)
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).catch(async () => {
        const cache = await caches.open(STATIC_CACHE);
        return cache.match('/index.html') || cache.match('/');
      })
    );
    return;
  }

  // 2. Data JSON files (Network-First with Cache Fallback: ensures latest papers appear instantly)
  if (url.pathname.endsWith('.json') || url.pathname.includes('/data/')) {
    event.respondWith(
      fetch(request)
        .then(async (networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(DATA_CACHE);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch(async () => {
          console.warn('[SW] Offline/Network failed for JSON, falling back to cache:', url.pathname);
          const cache = await caches.open(DATA_CACHE);
          const cached = await cache.match(request, { ignoreSearch: true });
          if (cached) return cached;
          const staticCache = await caches.open(STATIC_CACHE);
          return staticCache.match(url.pathname, { ignoreSearch: true });
        })
    );
    return;
  }

  // 3. Static Assets (CSS, JS, Fonts, Icons) - Stale-While-Revalidate with ignoreSearch
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cachedResponse) => {
      const fetchPromise = fetch(request)
        .then(async (networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const cache = await caches.open(STATIC_CACHE);
            cache.put(request, networkResponse.clone());
          }
          return networkResponse;
        })
        .catch((err) => {
          console.warn('[SW] Offline asset fetch failed:', request.url);
          return cachedResponse;
        });

      return cachedResponse || fetchPromise;
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});
