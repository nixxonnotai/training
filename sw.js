// Zeichnungen und 3D-Teile liegen getrennt im Speicher „uebungen-1“ (siehe vorrat() in app.js); ändern sie sich, dort die Nummer erhöhen.
// Bei jeder Änderung an der App die Nummer erhöhen, sonst bleibt die alte Fassung.
const CACHE='training-9';
const FILES=['./','index.html','style.css','app.js','daten.js','uebungen.js','puppe.js','bewegung.js','figur3d.js','bewegung3d.js','figur.js','klein.webp','montserrat.woff2','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('training-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(()=>e.request.mode==='navigate'?caches.match('index.html'):Response.error())))});
