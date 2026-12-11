// Mapa da Obra — funciona sem internet (arquivos do site e fotos já vistas ficam guardados)
const V='mo-202612111448';
const SHELL=['./','index.html','app.js?v=202612111448','obras.js?v=202612111448','catalogo.js?v=202612111448','dados.js?v=202612111448','licitacao.js?v=202612111448','dados-ortho.js?v=202612111448','vista3d.js?v=202612111448','ortho-planta.webp','config.js?v=202612111448','manifest.webmanifest','icone-192.png','casa01-dxf.webp','casa02t-dxf.webp','casa02p1-dxf.webp','casa03-dxf.webp','externa-dxf.webp',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js',
 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js','https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // API do banco e login: sempre rede
  if(/supabase\.co$/.test(u.hostname)&&!u.pathname.includes('/storage/v1/object/public/'))return;
  const fotos=u.pathname.includes('/storage/v1/object/public/');
  const estatico=/\.(webp|png|jpg)$/i.test(u.pathname)||fotos||u.hostname==='cdn.jsdelivr.net'||u.hostname.includes('fonts.g');
  if(estatico){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})));return}
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))))}
});
