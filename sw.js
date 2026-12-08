// Service worker mínimo: só permite instalar o app. Não guarda nada em cache (os dados vêm sempre da nuvem).
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
