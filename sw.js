const CACHE_NAME = 'captasys-v2';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './css/style.css',
  './js/data.js',
  './js/api.js',
  './js/app.js',
  './manifest.json',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500&family=Outfit:wght@400;500;700&family=Playfair+Display:ital,wght@0,700;1,700&display=swap'
];

// Instalar SW y cachear assets estáticos
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(ASSETS_TO_CACHE);
      })
  );
});

// Interceptar peticiones y servir desde caché si no hay red
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Retornar desde cache si se encuentra
        if (response) {
          return response;
        }
        return fetch(event.request).then(
          function(response) {
            // Chequear si es una respuesta válida
            if(!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }
            
            // Clonar la respuesta para guardarla en caché y retornarla
            var responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(function(cache) {
                // No cachear las imágenes de unsplash para no saturar el storage simulado, o omitirlas
                if(!event.request.url.includes('images.unsplash.com')) {
                  cache.put(event.request, responseToCache);
                }
              });

            return response;
          }
        );
      })
  );
});

// Actualizar SW y limpiar cachés viejos
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});
