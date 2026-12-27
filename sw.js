var C="dakhli-v1";
self.addEventListener("install",function(e){self.skipWaiting()});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  if(e.request.method!=="GET")return;
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(function(r){
    var cp=r.clone();
    caches.open(C).then(function(c){try{c.put(e.request,cp)}catch(x){}});
    return r;
  }).catch(function(){return caches.match(e.request)}));
});
