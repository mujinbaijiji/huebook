const root = new URL('./', self.location).href
const name = 'huebook-static-v3'
const files = ['./','atlas.css','atlas.js','studio.js','practice.js','palette.js','culori.min.js','Huebook.html']
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache = await caches.open(name)
  await cache.addAll(files.map(path=>new Request(new URL(path,root),{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('huebook-static-') && key!==name) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const url = new URL(event.request.url)
  url.hash=''
  url.search=''
  if(url.href===root+'index.html') url.href=root
  if(event.request.method!=='GET'||!files.some(f=>new URL(f,root).href===url.href))return
  event.respondWith(caches.open(name).then(async cache=>(await cache.match(url.href))||fetch(event.request)))
})
