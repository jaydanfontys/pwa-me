"use strict";

self.addEventListener("install", function (event) {
  console.log("Service Worker installed");
});
self.addEventListener("activate", function (event) {
  console.log("Service Worker activated");
});
self.addEventListener("fetch", function (event) {
  event.respondWith(fetch(event.request));
});
//# sourceMappingURL=server-worker.dev.js.map
