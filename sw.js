// Mapa da Obra — funciona sem internet (arquivos do site e fotos já vistas ficam guardados)
const V='mo-202612231358';
const SHELL=['./','index.html','app.js?v=202612231358','obras.js?v=202612231358','catalogo.js?v=202612231358','didatica.js?v=202612231358','config.js?v=202612231358','manifest.webmanifest','icone-192.png',
 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js'];
// o resto (dados, plantas e planilha de cada obra) fica guardado quando é aberto pela primeira vez
const FOTOS='mo-fotos-1';   // fotos e plantas: guardadas entre versões do site
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>fetch(u,{cache:'reload'}).then(res=>{if(res.ok||res.type==='opaque')return c.put(u,res)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
// apaga só as versões antigas do site; as fotos e plantas guardadas ficam
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==FOTOS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const guarda=(cache,r,res)=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(cache).then(c=>c.put(r,cp)).catch(()=>{})}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  // API do banco e login: sempre rede
  if(/supabase\.co$/.test(u.hostname)&&!u.pathname.includes('/storage/v1/object/public/'))return;
  const fotos=u.pathname.includes('/storage/v1/object/public/')||/\.(webp|png|jpg|jpeg)$/i.test(u.pathname);
  const estatico=fotos||u.hostname==='cdn.jsdelivr.net'||u.hostname.includes('fonts.g');
  if(estatico){const C=fotos?FOTOS:V;e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>guarda(C,r,res))));return}
  if(u.origin===location.origin){
    const nav=r.mode==='navigate';
    e.respondWith(fetch(r).then(res=>guarda(V,r,res)).catch(async()=>{
      // sem internet: a mesma versão do arquivo; se não houver, qualquer versão guardada dele
      const m=await caches.match(r)||await caches.match(r,{ignoreSearch:true});if(m)return m;
      if(nav)return (await caches.match('index.html'))||(await caches.match('./'))||Response.error();
      return Response.error()}))}
});
