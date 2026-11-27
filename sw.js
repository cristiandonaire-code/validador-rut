// Service worker mínimo: permite instalar la app. Siempre usa la red (los registros requieren conexión).
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
