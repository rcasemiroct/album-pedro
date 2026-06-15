/* Service Worker do Álbum do Pedro — guarda o app para abrir offline.
   Ao publicar uma versão nova, troque o número de CACHE (v1 -> v2 ...) para forçar a atualização. */
const CACHE = "album-pedro-v1";
const ASSETS = [
  "./",
  "index.html",
  "manifest.json",
  "icon-180.png",
  "icon-192.png",
  "icon-512.png"
];

// Instala: guarda os arquivos do app
self.addEventListener("install", function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){ return c.addAll(ASSETS); }).then(function(){ return self.skipWaiting(); })
  );
});

// Ativa: limpa caches antigos
self.addEventListener("activate", function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

// Busca: responde do cache primeiro; se não tiver, vai à rede; offline cai no app guardado
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then(function(hit){
      return hit || fetch(req).then(function(res){
        if(res && res.status === 200 && res.type === "basic"){
          var copy = res.clone();
          caches.open(CACHE).then(function(c){ c.put(req, copy); });
        }
        return res;
      }).catch(function(){ return caches.match("index.html"); });
    })
  );
});
