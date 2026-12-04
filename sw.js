"use strict";
const CACHE_NAME = "blip-multiverse-shell-v3";
const APP_SHELL = [
  "./",
  "./index.html",
  "./multiverse.html",
  "./ai-3d-lab.html",
  "./video_studio.html",
  "./admin_video_studio.html",
  "./admin.html",
  "./offline.html",
  "./black-ai.css",
  "./black-ai.js",
  "./account-center.js",
  "./orders.js",
  "./credits.js",
  "./blip-i18n.js",
  "./blip-videos.js"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(async path => {
      try {
        const response = await fetch(path, { cache: "reload" });
        if (response.ok) await cache.put(path, response);
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("blip-multiverse-") && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const copy = response.clone();
          await cache.put(request, copy);
        }
        return response;
      } catch (_) {
        return (await cache.match(request, { ignoreSearch: true }))
          || (await cache.match("./offline.html"))
          || Response.error();
      }
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request, { ignoreSearch: true });
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      return cached || Response.error();
    }
  })());
});
