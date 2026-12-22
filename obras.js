// Lista de obras do site.
// Obras com arquivo próprio (plantas do DWG) ficam fixas aqui; as obras cadastradas pelo próprio site
// (Cadastro da obra) vêm do banco (tabela "obras") e são acrescentadas automaticamente.
// "pre" é o começo dos códigos dos ambientes (usado para abrir links diretos de um ambiente na obra certa).
window.OBRAS=[
 {id:'gbm',n:'GBM Jaboatão',d:'Reforma do Grupamento do Corpo de Bombeiros — Jaboatão dos Guararapes',f:'dados.js',pre:'casa0'},
 {id:'itq',n:'Itaquitinga (PRSLOT3)',d:'Complexo Prisional de Itaquitinga — infraestrutura, saneamento e contenção da voçoroca',f:'dados-itq.js',pre:'itq-'}
];
(function(){
  const C=window.SUPABASE_CONFIG||{},v=(document.currentScript&&document.currentScript.src.split('?v=')[1])||'';
  const ls={get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},set(k,x){try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}}};
  function tok(){try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^sb-.*-auth-token$/.test(k)){const t=JSON.parse(localStorage.getItem(k));if(t&&t.access_token&&(!t.expires_at||t.expires_at*1000>Date.now()+60000))return t.access_token}}}catch(e){}return null}
  // leitura síncrona (o app precisa da obra antes de começar)
  function get(path){if(!C.url||!navigator.onLine)return null;try{const x=new XMLHttpRequest();x.open('GET',C.url+'/rest/v1/'+path,false);
    x.setRequestHeader('apikey',C.anonKey);x.setRequestHeader('Authorization','Bearer '+(tok()||C.anonKey));x.send();if(x.status===200)return JSON.parse(x.responseText)}catch(e){}return null}
  // se já há cópia guardada, usa ela na hora (não trava a abertura com internet ruim) e atualiza em segundo plano
  function bg(path,key){if(!C.url||!navigator.onLine)return;try{const ac=new AbortController();setTimeout(()=>ac.abort(),8000);
    fetch(C.url+'/rest/v1/'+path,{headers:{apikey:C.anonKey,Authorization:'Bearer '+(tok()||C.anonKey)},signal:ac.signal}).then(r=>r.ok?r.json():null).then(j=>{if(j)ls.set(key,key==='obras_db'?j:j[0]||null)}).catch(()=>{})}catch(e){}}
  const P1='obras?select=id,nome,descricao&ativo=eq.true&order=nome';
  let db=ls.get('obras_db');if(db)bg(P1,'obras_db');else{db=get(P1);if(db)ls.set('obras_db',db);else db=[]}
  db.forEach(o=>{if(!OBRAS.some(x=>x.id===o.id))OBRAS.push({id:o.id,n:o.nome,d:o.descricao||'',db:1,pre:o.id+'-'})});
  const q=new URLSearchParams(location.search).get('obra'),h=location.hash.slice(1);let id=q;
  if(!id&&h){const o=OBRAS.find(o=>h.startsWith(o.pre));if(o)id=o.id}
  if(!id){try{id=localStorage.getItem('obra')}catch(e){}}
  let o=OBRAS.find(x=>x.id===id);
  if(!o&&id&&/^[a-z0-9-]+$/.test(id))o={id,n:id,d:'',db:1,pre:id+'-'};   // obra privada: aparece depois do login
  o=o||OBRAS[0];
  try{localStorage.setItem('obra',o.id)}catch(e){}
  if(!o.db){document.write('<script src="'+o.f+(v?'?v='+v:'')+'"><\/script>');return}
  const P2='obras?select=nome,descricao,dados,publico&id=eq.'+encodeURIComponent(o.id);
  let row=ls.get('obra_db_'+o.id);if(row)bg(P2,'obra_db_'+o.id);else{row=(get(P2)||[])[0];if(row)ls.set('obra_db_'+o.id,row)}
  const d=(row&&row.dados)||{};
  window.OBRA=Object.assign({plantas:[],setores:[],servicos:[],etiquetas:[]},d,{id:o.id,fonte:'db',semAcesso:!row,publico:!!(row&&row.publico),
    titulo:d.titulo||(row&&row.nome)||o.n,tituloCurto:d.tituloCurto||(row&&row.nome)||o.n,descricao:(row&&row.descricao)||o.d});
  if(!OBRA.plantas.length)OBRA.plantas=[{id:'vazia',n:'Sem planta cadastrada',b:[0,0,1000,700],img:''}];
  document.write('<script src="catalogo.js'+(v?'?v='+v:'')+'"><\/script>');
})();
