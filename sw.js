const prefix='ludeng:'+self.registration.scope+':', cacheID=prefix+'09511'
const root=new URL('./',self.registration.scope).href
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const c=await caches.open(cacheID)
 await c.addAll(['index.html','manifest.webmanifest','icon192.png','icon512.png','icon180.png'].map(p=>new Request(root+p,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheID)await caches.delete(name)
 await self.clients.claim()
})()))
self.addEventListener('fetch',ev=>{
 let u=new URL(ev.request.url)
 if(ev.request.method!=='GET'||!u.href.startsWith(root))return
 ev.respondWith((async()=>{
 let c=await caches.open(cacheID),key=u.origin+u.pathname
 return await c.match(key===root?root+'index.html':key)||fetch(ev.request)
 })())
})
