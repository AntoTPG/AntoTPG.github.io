// Redirige cualquier dirección antigua a la web nueva conservando la ruta y el #.
(function () {
  var NUEVA = 'https://simulador-ecg.pages.dev';
  var ruta = location.pathname.replace(/^\/simulador-ecg/, '').replace(/index\.html$/, '') || '/';
  location.replace(NUEVA + ruta + '?desde=github' + location.hash);
})();
