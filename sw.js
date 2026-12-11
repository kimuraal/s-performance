// versão 2 (Strava Perf)
// Necessário para o celular oferecer "Instalar aplicativo". Não guarda nada: tudo vem do Google.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
