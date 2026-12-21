/* Arthur's English: works offline. Bump VERSION when pages change; bump AUDIO only if recordings are remade. */
const VERSION="english-v6",AUDIO="english-audio-v1";
const FILES=["./","index.html","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/apple-touch-icon.png","voice.js","rec.js","mouth.js",
  "sound-camp/","sound-camp/index.html","words/","words/index.html","words/words.js","words/questions.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION&&k!==AUDIO).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* recordings: saved copy first. Safari asks for audio in byte ranges, so cut the piece it wants. */
async function audio(req){
  const c=await caches.open(AUDIO);let r=await c.match(req.url);
  if(!r){r=await fetch(req.url);if(!r.ok)return r;await c.put(req.url,r.clone())}
  const h=req.headers.get("range"),m=h&&/bytes=(\d+)-(\d*)/.exec(h);if(!m)return r;
  const b=await r.arrayBuffer(),s=+m[1],e=Math.min(m[2]?+m[2]:b.byteLength-1,b.byteLength-1);
  return new Response(b.slice(s,e+1),{status:206,headers:{"Content-Type":"audio/mpeg","Content-Range":`bytes ${s}-${e}/${b.byteLength}`,"Content-Length":String(e-s+1),"Accept-Ranges":"bytes"}});
}
/* pages: network first (so updates arrive), saved copy when offline */
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  if(e.request.url.endsWith(".mp3")){e.respondWith(audio(e.request));return}
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200&&(r.type==="basic"||r.type==="cors")){const c=r.clone();caches.open(VERSION).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
