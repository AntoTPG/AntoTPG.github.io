// Sustituye al service worker de la app antigua (antotpg.github.io/simulador-ecg):
// borra su caché, se da de baja y recarga las pestañas abiertas, que acaban
// en la página de redirección a https://simulador-ecg.pages.dev.
self.addEventListener('install', function () {
  self.skipWaiting();
});
self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (claves) { return Promise.all(claves.map(function (c) { return caches.delete(c); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll({ type: 'window' }); })
      .then(function (pestanas) { pestanas.forEach(function (p) { p.navigate(p.url); }); })
  );
});
