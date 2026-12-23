{
// =====================================================================
//  Mapa da Obra — app (site externo, banco Supabase)
// =====================================================================
const O=window.OBRA,OID=O.id||'gbm',OBRAS=window.OBRAS||[];
if(O.fonte==='db'){const K=window.CATALOGO||{servicos:[]},off=new Set(O.servicosOff||[]);if(!O.servicos||!O.servicos.length)O.servicos=K.servicos.filter(v=>!off.has(v.id));if(!O.areasMolhadas)O.areasMolhadas=K.areasMolhadas}
const SECTORS=O.setores, VIEWS=O.plantas, SVC=O.servicos;
const WET=new RegExp(O.areasMolhadas||'^$','i');
const COL={C:'var(--c)',NC:'var(--nc)',NA:'var(--na)',P:'var(--pend)','':'var(--ini)'};
const STN={C:'Conforme',NC:'Não conforme',NA:'Não se aplica',P:'Em andamento','':'Pendente'};
const SIT={rec:['Recebido','#1F3864'],lib:['Liberado','var(--c)'],nc:['Com não conformidade','var(--nc)'],and:['Em andamento','var(--pend)'],ini:['Não iniciado','var(--ini)']};
const svcsOf=s=>{const L=SVC.filter(v=>(s.svc?s.svc.includes(v.id):(!v.ext&&(!v.w||WET.test(s.n)))));const k=L.findIndex(v=>v.id==='limpeza');if(k>=0&&k<L.length-1)L.push(L.splice(k,1)[0]);return L};
const areaTxt=s=>s.m?` · ${nf(s.m)} m de extensão`:s.a?` · ${String(s.a).replace('.',',')} m²`:'';
const byId=Object.fromEntries(SECTORS.map(s=>[s.id,s]));
const svcById=Object.fromEntries(SVC.map(v=>[v.id,v]));
const ixOf=v=>SVC.indexOf(v)+1;
const itemOf=(vid,iid)=>(svcById[vid]?.itens||[]).find(i=>i.id===iid);
const code=(vid,iid)=>{const v=svcById[vid];if(!v)return'';const k=v.itens.findIndex(i=>i.id===iid);return ixOf(v)+(k>=0?'.'+(k+1):'')};
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const fmt=ms=>ms?new Date(ms).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
const fmtD=d=>{if(!d)return'';const[y,m,dd]=String(d).slice(0,10).split('-');return `${dd}/${m}/${y}`};
const today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const uuid=()=>(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&3|8)).toString(16)}));
const $=id=>document.getElementById(id);
const svcName=id=>svcById[id]?.n||'';
const label=(v,i)=>v?(code(v,i)+' '+svcName(v)+(i&&itemOf(v,i)?' › '+itemOf(v,i).n:'')):'Ambiente em geral';
const viewName=id=>VIEWS.find(v=>v.id===id)?.n||'';
const touch=matchMedia('(pointer:coarse)').matches;
document.title='Mapa da Obra'+(O.tituloCurto?' — '+O.tituloCurto:'');$('ttl').textContent=O.titulo;
$('sub').innerHTML=(O.etiquetas||[O.subtitulo]).map(x=>`<span class="chip">${esc(x)}</span>`).join('');

// ---------- estado ----------
let LIB={},CMS=[],NCS={},REC={},canWrite=false,ME='',ROLE='',EMPRESA='',localImg={},VI=null;
const moneyFmt=v=>v==null||v===''||isNaN(+v)?'':Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2});
function moneyParse(t){t=String(t||'').replace(/[^\d,.-]/g,'');if(!t)return null;if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if((t.match(/\./g)||[]).length>1||/\.\d{3}$/.test(t))t=t.replace(/\./g,'');const n=Math.round(parseFloat(t)*100)/100;return isNaN(n)?null:n}
document.addEventListener('blur',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('money')){const n=moneyParse(i.value);i.value=n==null?'':moneyFmt(n)}},true);
document.addEventListener('focus',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('money')&&i.value)setTimeout(()=>i.select(),0)},true);
document.addEventListener('keydown',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('int')&&e.key&&e.key.length===1&&/\D/.test(e.key)&&!e.ctrlKey&&!e.metaKey)e.preventDefault()},true);
document.addEventListener('beforeinput',e=>{const i=e.target;if(i&&i.classList&&i.classList.contains('int')&&e.data&&/\D/.test(e.data)&&e.inputType==='insertText')e.preventDefault()},true);
document.addEventListener('input',e=>{const i=e.target;if(i&&i.classList){if(i.classList.contains('int')){const v=i.value.replace(/\D/g,'');if(v!==i.value)i.value=v}else if(i.classList.contains('money')){const v=i.value.replace(/[^\d.,]/g,'');if(v!==i.value)i.value=v}}},true);
const emp=(ic,t,sub,btn)=>`<div class="empty2"><span class="ei">${ic}</span><b>${t}</b>${sub?`<span>${sub}</span>`:''}${btn?`<div>${btn}</div>`:''}</div>`;
const isEmp=()=>ROLE==='empreiteira',isAdm=()=>ROLE==='admin';
let view=VIEWS[0].id,sel=null,mode='geral',filt='',vb=null,tab='mapa',draft={t:'',v:'',i:''},cmOpen=false,pf='',pAll=false,LB=null,open=new Set(),ncTab='ab';
const H=location.hash.slice(1);if(byId[H]){sel=H;view=byId[H].v}
const isStandalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const mqApp=matchMedia('(max-width:900px)');let APP=false,AT=byId[H]?'amb':'mapa';

// ---------- cálculo de situação ----------
const key=(s,v,i)=>s+'__'+v+'__'+i;
const rec=(s,v,i)=>LIB[key(s,v,i)]||{};
function svcStat(s,v){let c=0,nc=0,na=0,p=0,first=null;
  for(const it of v.itens){const st=rec(s.id,v.id,it.id).st;if(st==='C')c++;else if(st==='NC')nc++;else if(st==='NA')na++;else p++;if(!first&&st!=='C'&&st!=='NA')first=it}
  const t=v.itens.length;const st=nc?'NC':(na===t?'NA':(p===0?'C':(c+na?'P':'')));
  return{c,nc,na,p,t,st,first,pct:Math.round((c+na)/t*100)}}
function info(s){let c=0,nc=0,na=0,p=0,t=0,et=null,eti=null;
  for(const v of svcsOf(s)){const x=svcStat(s,v);c+=x.c;nc+=x.nc;na+=x.na;p+=x.p;t+=x.t;if(!et&&x.st!=='C'&&x.st!=='NA'){et=v;eti=x.first}}
  t=t||1;const sit=nc?'nc':(p===0?(REC[s.id]?'rec':'lib'):(c+na?'and':'ini'));
  return{c,nc,na,p,t,et,eti,sit,pct:Math.round((c+na)/t*100)}}
function colorOf(s){
  if(mode==='geral')return SIT[info(s).sit][1];
  const v=svcsOf(s).find(v=>v.id===mode);if(!v)return 'transparent';
  return COL[svcStat(s,v).st]}
function bar(x,cls){const w=n=>(n/x.t*100).toFixed(1)+'%';
  return `<div class="${cls}"><span style="width:${w(x.c)};background:var(--c)"></span><span style="width:${w(x.na)};background:var(--na)"></span><span style="width:${w(x.nc)};background:var(--nc)"></span></div>`}
// NCs
const ncList=()=>Object.values(NCS).filter(n=>byId[n.setor]&&itemOf(n.servico,n.item));
const ncIsOpen=n=>n.status==='Aberta'||n.status==='Corrigida';
const ncOpen=(s,v,i)=>ncList().find(n=>n.setor===s&&n.servico===v&&n.item===i&&ncIsOpen(n));
const ncLate=n=>ncIsOpen(n)&&n.prazo&&n.prazo<today();
const ncDays=n=>Math.max(0,Math.floor(((n.resolvida_em||Date.now())-n.aberta_em)/864e5));
// número fixo da NC (gravado pelo banco ao criar); enquanto não chega do banco, número provisório depois do maior conhecido
function ncNum(n){if(n&&n.numero)return 'NC-'+String(n.numero).padStart(3,'0');const all=ncList(),mx=Math.max(0,...all.map(x=>x.numero||0));
  if(!mx){const o=all.sort((a,b)=>a.aberta_em-b.aberta_em||String(a.id).localeCompare(b.id));return 'NC-'+String(o.indexOf(n)+1).padStart(3,'0')}
  const sem=all.filter(x=>!x.numero).sort((a,b)=>a.aberta_em-b.aberta_em||String(a.id).localeCompare(b.id));return 'NC-'+String(mx+sem.indexOf(n)+1).padStart(3,'0')}
const photosOf=s=>CMS.filter(c=>c.s===s&&c.f&&photoUrl(c.f)).sort((a,b)=>b.at-a.at);
const ncHasPhoto=n=>CMS.some(c=>c.s===n.setor&&c.v===n.servico&&c.i===n.item&&c.f&&c.at>=n.aberta_em-60000&&c.fase!=='depois');
function passFilter(s){if(!filt)return true;const I=info(s);
  if(filt==='nc')return I.nc>0;if(filt==='ncv')return ncList().some(n=>n.setor===s.id&&ncLate(n));
  if(filt==='pend'){const v=svcsOf(s).find(v=>v.id===mode);return !!v&&['','P','NC'].includes(svcStat(s,v).st)}
  return I.sit===filt}

// ---------- desenho ----------
function renderKpis(){
  let lib=0,rc=0,t=0,ok=0;for(const s of SECTORS){const i=info(s);if(i.sit==='lib'||i.sit==='rec')lib++;if(i.sit==='rec')rc++;t+=i.t;ok+=i.c+i.na}
  const ab=ncList().filter(n=>ncIsOpen(n)),late=ab.filter(ncLate).length;
  $('kpis').innerHTML=[[`${lib} de ${SECTORS.length}`,`ambientes liberados${rc?` · ${rc} recebidos`:''}`,'ok'],[(t?Math.round(ok/t*100):0)+'%','dos itens liberados (C + NA)',''],[ab.length,`NCs abertas${late?` · ${late} vencidas`:''}${window.LICIT&&ab.length?` · ${brl(retTotal(ab))} retidos`:''}${ab.filter(n=>n.status==='Corrigida').length?` · ${ab.filter(n=>n.status==='Corrigida').length} a conferir`:''}`,ab.length?'bad':''],[t-ok,'itens pendentes ou em NC','pd']]
    .map(([b,s,c])=>`<div class="kpi ${c}"><b>${b}</b><span>${s}</span></div>`).join('');
  const bd=$('ncBdg');bd.hidden=!ab.length;bd.textContent=ab.length}
function renderBar(){
  $('tabs').innerHTML=areasHtml();
  $('mode').innerHTML=`<option value="geral">Situação geral</option>`+SVC.map(v=>`<option value="${v.id}">${ixOf(v)}. ${esc(v.n)}</option>`).join('');$('mode').value=mode;
  const fo=[['','Todos os ambientes'],['nc','Com NC aberta'],['ncv','Com NC vencida'],...(mode!=='geral'?[['pend','Pendentes em '+svcName(mode)]]:[]),['ini','Não iniciados'],['and','Em andamento'],['lib','Liberados (sem recebimento)'],['rec','Recebidos']];
  if(filt==='pend'&&mode==='geral')filt='';
  $('filt').innerHTML=fo.map(([k,n])=>`<option value="${k}" ${k===filt?'selected':''}>${esc(n)}</option>`).join('');
  {const fc=$('fchips');if(fc){const sv=filt,cnt={};fo.forEach(([k])=>{filt=k;cnt[k]=SECTORS.filter(x=>x.v===view&&passFilter(x)).length});filt=sv;
    const dot={nc:'var(--nc)',ncv:'#7a1d15',pend:'var(--acc)',ini:SIT.ini?SIT.ini[1]:'#a0a8b4',and:SIT.and?SIT.and[1]:'#e0a800',lib:SIT.lib?SIT.lib[1]:'var(--c)',rec:SIT.rec?SIT.rec[1]:'#1F3864'};
    fc.innerHTML=fo.map(([k,n])=>`<button class="fchip${k===filt?' on':''}" data-fk="${k}" aria-pressed="${k===filt}">${k?`<i style="background:${dot[k]||'#999'}"></i>`:''}${esc(k?n.replace('Liberados (sem recebimento)','Liberados'):'Todos')}<em>${cnt[k]}</em></button>`).join('')}}
  $('vMapa').setAttribute('aria-pressed',tab==='mapa');$('vPainel').setAttribute('aria-pressed',tab==='painel');
  $('bLote').hidden=!canWrite;$('bDoc').hidden=!ROLE;$('bVis').hidden=$('bVis2').hidden=!canWrite;if(!canWrite&&VI)closeVis();
  $('atName').textContent=O.tituloCurto||O.titulo;$('pl').innerHTML=VIEWS.map(v=>`<option value="${v.id}" ${v.id===view?'selected':''}>${esc(v.n)}</option>`).join('')}
// seletor de áreas (plantas agrupadas por edificação)
function areaGroups(){const G=[];VIEWS.forEach(v=>{const [g,sub]=v.n.includes(' — ')?v.n.split(' — '):[v.n,''];let x=G.find(y=>y.g===g);if(!x)G.push(x={g,vs:[]});x.vs.push({v,sub})});return G}
function viewStat(vid){const S=SECTORS.filter(s=>s.v===vid);let lib=0,t=0,ok=0;S.forEach(s=>{const I=info(s);if(I.sit==='lib'||I.sit==='rec')lib++;t+=I.t;ok+=I.c+I.na});
  const nc=ncList().filter(n=>ncIsOpen(n)&&byId[n.setor]&&byId[n.setor].v===vid).length;return{n:S.length,lib,pct:t?Math.round(ok/t*100):0,nc}}
let AROPEN=false;
function areasHtml(){const cur=VIEWS.find(v=>v.id===view);
  return `<div class="areas"><button class="arb" id="arB" aria-haspopup="true" aria-expanded="${AROPEN}"><span class="ari">📍</span><span><small>Área</small><b>${esc(cur?cur.n:'')}</b></span><span class="arc" aria-hidden="true">▾</span></button>
   ${AROPEN?`<div class="arpop" role="menu">${areaGroups().map(G=>`<div class="arg"><div class="argh">${esc(G.g)}</div>${G.vs.map(({v,sub})=>{const st=viewStat(v.id);
     return `<button role="menuitemradio" aria-checked="${v.id===view}" data-v="${v.id}" class="ari2${v.id===view?' on':''}"><span class="arn">${esc(sub||v.n)}</span><span class="ars">${st.lib}/${st.n} ambientes · ${st.pct}%${st.nc?` · <b>${st.nc} NC</b>`:''}</span><span class="arbar"><i style="width:${st.pct}%"></i></span></button>`}).join('')}</div>`).join('')}</div>`:''}</div>`}
function renderLegend(){
  $('legend').innerHTML=(APP?'<button class="lgb" data-lg>Legenda ▾</button>':'')+'<div class="legend">'+(mode==='geral'?Object.values(SIT).map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join(''):
   ['C','NC','NA','P',''].map(k=>`<span><i style="background:${COL[k]}"></i>${STN[k]}</span>`).join(''))+`<button class="symbtn" data-sym><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 15h-2v-6h2v6Zm0-8h-2V7h2v2Z"/></svg>Como ler a planta: símbolos e códigos</button></div>`}
function openSimbolos(){const box=(n,side)=>`<span class="sbox ${side}">${n}</span>`;
  openDlg('Como ler a planta',`<table class="symt"><tbody>
   <tr><td><svg viewBox="0 0 84 28" width="92" aria-hidden="true"><g fill="#fff" stroke="#111" stroke-width="1.6"><circle cx="13" cy="14" r="10"/><rect x="32" y="5" width="18" height="18"/><path d="M71 4 82 23H60Z"/></g><g font-size="11" text-anchor="middle" font-family="Arial"><text x="13" y="18">2</text><text x="41" y="18">1</text><text x="71" y="20">1</text></g></svg></td><td><b>Selo de acabamentos do ambiente.</b> <b>Círculo = piso</b> · <b>quadrado = parede</b> · <b>triângulo = teto/forro</b>. O número dentro de cada figura é o tipo de acabamento, conforme o quadro de acabamentos do projeto.</td></tr>
   <tr><td><span class="room">DA / SCP<br><small>A=36,59 m²<br>PD=2,64<br>P=25,63</small></span></td><td><b>Identificação do ambiente.</b> A = área de piso (m²) · PD = pé-direito (altura do piso ao forro, m) · P = perímetro (m).</td></tr>
   <tr><td><svg viewBox="0 0 60 26" width="70"><circle cx="12" cy="13" r="8" fill="none" stroke="#222" stroke-width="1.4"/><path d="M12 5a8 8 0 0 1 8 8H12zM12 21a8 8 0 0 1-8-8h8z" fill="#222"/><text x="24" y="12" font-size="9">1,36</text></svg></td><td><b>Nível do piso acabado</b> (m), medido a partir da referência da obra.</td></tr>
   <tr><td><span class="tagov">PM01</span> <span class="tagov">PC02</span> <span class="tagov">JA15</span></td><td><b>Código de esquadria.</b> Começa com P = porta, J = janela, seguido do número que aparece no quadro de esquadrias (medidas, material e ferragens).</td></tr>
   <tr><td><span class="tagci">BS01</span> <span class="tagci">CI01</span> <span class="tagci">T01</span></td><td><b>Código de louça, metal ou acessório</b> (ex.: bacia sanitária, cuba, torneira). Ver o memorial de louças e metais.</td></tr>
   <tr><td><svg viewBox="0 0 60 30" width="60"><circle cx="30" cy="15" r="12" fill="none" stroke="#222" stroke-width="1.4"/><line x1="18" y1="15" x2="42" y2="15" stroke="#222"/><text x="30" y="12" font-size="8" text-anchor="middle">1</text><text x="30" y="24" font-size="8" text-anchor="middle">07</text><path d="M18 15 8 9v12z" fill="#222"/></svg></td><td><b>Indicação de corte ou vista.</b> Número de cima = corte; de baixo = prancha onde ele está. A seta mostra o lado para onde se olha.</td></tr>
   <tr><td><svg viewBox="0 0 70 10" width="70"><line x1="2" y1="5" x2="68" y2="5" stroke="#222" stroke-dasharray="6 4"/></svg></td><td><b>Linha tracejada:</b> projeção de algo acima do plano de corte (cobertura, forro, marquise, pergolado) ou eixo.</td></tr>
   <tr><td><svg viewBox="0 0 70 14" width="70"><line x1="2" y1="7" x2="68" y2="7" stroke="#222"/><path d="M8 3l-4 8M64 3l-4 8" stroke="#222"/><text x="35" y="5" font-size="7" text-anchor="middle">2,75</text></svg></td><td><b>Cota:</b> medida em metros entre as marcas.</td></tr>
  </tbody></table><p class="meta" style="margin:0">A legenda completa (quadro de acabamentos, esquadrias, louças) fica nas outras pranchas do projeto; as 3 pranchas recebidas (01, 02 e 04) não trazem essas tabelas.</p>`,`<button class="btn pri" id="symx">Fechar</button>`);$('symx').onclick=closeDlg}
let PPN=0;
// alfinete vermelho (ponta da agulha no ponto marcado)
function pushpin(late){const g='pp'+(++PPN),c=late==='fix'?['#ffd27a','#f09a00','#8a5200']:late?['#e0605a','#9b1010','#4a0000']:['#ff7a70','#e01b1b','#8a0000'];
  return `<defs><radialGradient id="${g}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${c[0]}"/><stop offset=".55" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient><linearGradient id="${g}n" x1="0" x2="1"><stop offset="0" stop-color="#8d939a"/><stop offset=".5" stop-color="#e6e9ec"/><stop offset="1" stop-color="#6b7178"/></linearGradient></defs>`+
  `<ellipse cx="0" cy="0" rx="4.5" ry="1.6" fill="#000" opacity=".28"/><path d="M-.9-13 L.9-13 L.15 0 L-.15 0Z" fill="url(#${g}n)"/>`+
  `<circle cx="0" cy="-21" r="9.5" fill="url(#${g})" stroke="${c[2]}" stroke-width=".6"/><ellipse cx="-3" cy="-25" rx="3.2" ry="2.1" fill="#fff" opacity=".75" transform="rotate(-30 -3 -25)"/>`}
// enquadramento inicial: a planta inteira na parte do mapa que está visível na tela (sem encolher o mapa)
function fitVb(V){const r=$("map").getBoundingClientRect();if(!r.width||!r.height)return[...V.b];
  const top=Math.max(r.top,0),bot=Math.min(r.bottom,innerHeight),visH=bot-top;if(visH<=0||visH>=r.height*.92)return[...V.b];
  const sc=Math.max(V.b[2]/r.width,V.b[3]/visH)*1.04,cx=V.b[0]+V.b[2]/2,cy=V.b[1]+V.b[3]/2;
  return[cx-r.width*sc/2,cy-((top+bot)/2-r.top)*sc,r.width*sc,r.height*sc]}
function renderMap(){
  const V=VIEWS.find(v=>v.id===view);if(!vb)vb=fitVb(V);
  $('map').setAttribute('viewBox',vb.join(' '));
  $('map').innerHTML=(V.opaco?`<image href="${V.img}" x="${V.b[0]}" y="${V.b[1]}" width="${V.b[2]}" height="${V.b[3]}" preserveAspectRatio="none"/>`:'')+SECTORS.filter(s=>s.v===view&&!s.l).map(s=>{const c=colorOf(s),cls='sec'+(c==='var(--ini)'?' ini':'')+(s.id===sel?' sel':'')+(passFilter(s)?'':' dim');const tt=`<title>${esc(s.n)} — ${SIT[info(s).sit][0]}</title>`;
    return s.p?`<polygon class="${cls}" data-id="${s.id}" points="${s.p}" fill="${c}" stroke="${c==='transparent'?'#999':c}">${tt}</polygon>`:
    `<circle class="${cls} pin" data-id="${s.id}" cx="${s.x}" cy="${s.y}" r="11" fill="${c==='transparent'?'#bbb':c}" style="fill-opacity:.9">${tt}</circle>`}).join('')+(V.opaco?'':`<image href="${V.img}" x="${V.b[0]}" y="${V.b[1]}" width="${V.b[2]}" height="${V.b[3]}" preserveAspectRatio="none" style="pointer-events:none"/>`)+
   SECTORS.filter(s=>s.v===view&&s.l).map(s=>{const c=colorOf(s),w=V.b[2]/(s.ring?260:170),cls='ln'+(c==='var(--ini)'?' ini':'')+(s.id===sel?' sel':'')+(passFilter(s)?'':' dim');const tt=`<title>${esc(s.n)} — ${SIT[info(s).sit][0]}</title>`;
     return s.l.split('|').map(pt=>`<polyline class="lnh" data-id="${s.id}" points="${pt}" stroke-width="${w*3.2}">${tt}</polyline><polyline class="${cls}" data-id="${s.id}" points="${pt}" stroke="${c==='transparent'?'#999':c}" stroke-width="${w}"${s.ring?' stroke-dasharray="'+w*2.2+' '+w*1.2+'"':''}/>`).join('')}).join('')+
   (O.rotulos?SECTORS.filter(s=>s.v===view&&s.r).map(s=>{const fs=Math.max(V.b[2],V.b[3])/(s.rf||70);return `<text class="slab${s.id===sel?' on':''}" x="${s.lx??s.x}" y="${s.ly??s.y}" font-size="${fs}"${s.rot?` transform="rotate(${s.rot} ${s.lx??s.x} ${s.ly??s.y})"`:''}>${esc(s.r)}</text>`}).join(''):'')+
   (V.links||[]).map(L=>{const st=viewStat(L.to),fs=Math.max(V.b[2]/48,20);return `<g class="blk" data-lk="${L.to}"><title>Abrir a planta da ${esc(L.n)}</title><polygon points="${L.p}"/>
    <text x="${L.c[0]}" y="${L.c[1]}" font-size="${fs}" text-anchor="middle">${esc(L.n)} ›</text><text class="blks" x="${L.c[0]}" y="${L.c[1]+fs*1.15}" font-size="${fs*.62}" text-anchor="middle">${st.pct}% liberado${st.nc?` · ${st.nc} NC`:''}</text></g>`}).join('')+
   ncList().filter(n=>ncIsOpen(n)&&n.px!=null&&byId[n.setor].v===view).map(n=>`<g class="ncpin${ncLate(n)?' late':''}" data-ncpin="${n.setor}|${n.servico}|${n.item}" transform="translate(${n.px} ${n.py}) scale(.7)"><title>${ncNum(n)} — ${esc(byId[n.setor].n)}: ${esc(label(n.servico,n.item))}</title>${pushpin(n.status==='Corrigida'?'fix':ncLate(n))}</g>`).join('')}
function renderLeft(){return keepTyping(_renderLeft)}
function _renderLeft(){
  const all=ncList(),ab=all.filter(n=>ncIsOpen(n)),late=ab.filter(ncLate),res=all.filter(n=>n.status==='Resolvida'),cor=all.filter(n=>n.status==='Corrigida');if(ncTab==='cor'&&!cor.length)ncTab='ab';
  const L={ab,late,res,cor}[ncTab].sort((a,b)=>ncTab==='res'?b.resolvida_em-a.resolvida_em:(a.prazo||'9')<(b.prazo||'9')?-1:(a.prazo||'9')>(b.prazo||'9')?1:b.aberta_em-a.aberta_em);
  $('nccard').innerHTML=`<h2>Não conformidades <span class="count ${ab.length?'bad':''}">${ab.length} abertas</span></h2>
   <div class="ncf" role="group" aria-label="Filtrar NCs">${[['ab','Abertas',ab.length],...(cor.length?[['cor','Corrigidas · conferir',cor.length]]:[]),['late','Vencidas',late.length],['res','Resolvidas',res.length]].map(([k,n,c])=>`<button data-nct="${k}" aria-pressed="${ncTab===k}">${n} (${c})</button>`).join('')}</div>`+
   (L.length?`<ul class="ncl">${L.map(n=>{const s=byId[n.setor];
     return `<li><button data-nc="${esc(n.setor)}|${esc(n.servico)}|${esc(n.item)}" style="${n.status==='Resolvida'?'border-left-color:var(--c)':''}"><span class="nn">${ncNum(n)}</span>${n.status==='Corrigida'?'<span class="tagf">corrigida · conferir</span>':''}${ncIsOpen(n)&&!ncHasPhoto(n)?'<span class="tagw">sem foto</span>':''}<b>${esc(s.n)}</b>
      <span class="q">${esc(label(n.servico,n.item))}</span>${n.descricao?`<div class="o">${esc(n.descricao)}</div>`:''}
      <div class="meta">${ncIsOpen(n)?retTxt(n)+' ':''}${n.responsavel?esc(n.responsavel)+' · ':''}${n.prazo?`prazo <span class="${ncLate(n)?'late':''}">${fmtD(n.prazo)}</span> · `:''}${n.status==='Resolvida'?'resolvida em '+fmt(n.resolvida_em):ncDays(n)+' dia(s) em aberto'}</div></button></li>`}).join('')}</ul>`
     :`<div class="empty-s">${ncTab==='ab'?'Nenhuma NC aberta. Quando um item for marcado NC ele aparece aqui até ser corrigido.':ncTab==='late'?'Nenhuma NC com prazo vencido.':'Nenhuma NC resolvida ainda.'}</div>`);
  const rows=SECTORS.filter(s=>s.v===view);const nlib=rows.filter(s=>['lib','rec'].includes(info(s).sit)).length;
  const wasOpen=$('setcard').open;
  $('setcard').innerHTML=`<summary>Ambientes desta planta <span class="count" title="liberados">${nlib}/${rows.length}</span></summary>
   <ul class="setl">${rows.filter(passFilter).map(s=>{const i=info(s);return `<li><button data-id="${s.id}" aria-current="${s.id===sel}"><span class="dot" style="background:${SIT[i.sit][1]}"></span>
    <span class="nm">${esc(s.n)}${i.nc?` <span class="count bad">${i.nc} NC</span>`:''}</span><span class="pc">${i.sit==='rec'?'Recebido':i.pct+'%'}</span>${bar(i,'mini')}</button></li>`}).join('')}</ul>`;
  $('setcard').open=wasOpen}
const camSvg='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M9 4 7.2 6H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-3.2L15 4H9Zm3 4.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/></svg>';
function thumb(c,cls){return c?`<button class="th ${cls||''}" data-lb="${esc(c.id)}" aria-label="Abrir foto"><img src="${esc(photoUrl(c.f))}" alt="" loading="lazy"></button>`:''}
// ---------- ditado por voz ----------
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const micSvg='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-2.08A7 7 0 0 0 19 12h-2Z"/></svg>';
const mic=()=>SR?`<button type="button" class="mic" data-mic aria-label="Ditar por voz" title="Ditar por voz">${micSvg}</button>`:'';
let DIC=null;
function dictate(btn){const inp=btn.parentNode.querySelector('input,textarea');if(!inp||inp.disabled)return;
  if(DIC){const same=DIC.btn===btn;try{DIC.r.stop()}catch(e){}if(same)return}
  const r=new SR();r.lang='pt-BR';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  const base=inp.value.trim();DIC={r,btn,inp};btn.classList.add('on');btn.setAttribute('aria-pressed','true');
  r.onresult=e=>{let t='';for(const x of e.results)t+=x[0].transcript;t=t.trim();if(!t)return;if(!base)t=t[0].toUpperCase()+t.slice(1);
    inp.value=(base?base+(/[.!?]$/.test(base)?' ':', '):'')+t;inp.dispatchEvent(new Event('input',{bubbles:true}))};
  r.onerror=e=>{if(/not-allowed|service-not-allowed/.test(e.error))banner('Para ditar, permita o uso do microfone para este site.');else if(e.error==='no-speech')banner('Não ouvi nada. Toque no microfone e fale perto do celular.');setTimeout(()=>{if(/microfone|Não ouvi/.test($('banner').textContent))banner('')},5000)};
  r.onend=()=>{btn.classList.remove('on');btn.setAttribute('aria-pressed','false');if(DIC&&DIC.r===r)DIC=null;inp.dispatchEvent(new Event('change',{bubbles:true}))};
  try{r.start();inp.focus({preventScroll:true})}catch(e){DIC=null;btn.classList.remove('on')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mic]');if(!b)return;e.preventDefault();e.stopPropagation();dictate(b)},true);
if(!SR)document.documentElement.classList.add('nosr');
function ncHasFix(n){return CMS.some(c=>c.s===n.setor&&c.v===n.servico&&c.i===n.item&&c.f&&c.fase==='depois'&&c.at>=n.aberta_em-60000)}
function ncFixHtml(nc,v,it){
  const rec=nc.recusas?`<div class="meta">Correção recusada ${nc.recusas} vez${nc.recusas>1?'es':''} pelo fiscal.</div>`:'';
  if(nc.status==='Corrigida')return `<div class="ncfix"><b>🔧 Empreiteira informou a correção</b> em ${fmt(nc.corrigida_em)}${nc.corrigida_por?' — '+esc(nc.corrigida_por):''}${nc.correcao?`: “${esc(nc.correcao)}”`:''}.${rec}
    ${canWrite?`<div class="ncfixb"><button class="btn pri" data-ncok="${v.id}|${it.id}">Conferi no local: corrigido (C)</button><button class="btn" data-ncno="${nc.id}">Recusar correção</button></div>`:'<div class="meta">Aguardando a reverificação do fiscal.</div>'}</div>`;
  if(isEmp()){const ok=ncHasFix(nc);return `<div class="ncfix emp"><b>Para a empreiteira</b>${rec}<ol><li>Corrija o problema e tire a <b>foto da correção</b>. <button class="btn" data-cam="${v.id}|${it.id}|depois">📷 Foto da correção</button>${ok?' <span class="okk">✓ foto enviada</span>':''}</li>
    <li>Avise o fiscal: <button class="btn pri" data-ncfix="${nc.id}" ${ok?'':'disabled'}>Marcar como corrigida</button>${ok?'':'<div class="meta">Liberado depois da foto da correção.</div>'}</li></ol></div>`}
  return rec}
// ---------- aviso de NC para a empreiteira (WhatsApp / e-mail / compartilhar) ----------
const lsG=k=>{try{return localStorage.getItem(k)||''}catch(e){return ''}},lsS=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
function ncLink(n){return location.origin+location.pathname+'?obra='+encodeURIComponent(OID)+'#'+encodeURIComponent(n.setor)}
function ncFoto(n){const c=CMS.filter(c=>c.s===n.setor&&c.v===n.servico&&c.i===n.item&&c.f&&c.fase==='antes').sort((a,b)=>b.at-a.at)[0]||CMS.filter(c=>c.s===n.setor&&c.v===n.servico&&c.i===n.item&&c.f).sort((a,b)=>b.at-a.at)[0];return c?photoUrl(c.f):''}
function ncAvisoTxt(n){const s=byId[n.setor],f=ncFoto(n);
  return [`*${O.tituloCurto||O.titulo} — ${ncNum(n)}*`,'',`*Local:* ${s?s.n:n.setor}`,`*Serviço/item:* ${label(n.servico,n.item)}`,`*Problema:* ${n.descricao||'—'}`,
    n.acao?`*Ação exigida:* ${n.acao}`:'',n.responsavel?`*Responsável:* ${n.responsavel}`:'',`*Prazo:* ${n.prazo?fmtD(n.prazo):'a combinar'}`,f&&!/^blob:/.test(f)?`*Foto:* ${f}`:'','',
    `Após corrigir, envie a foto da correção pelo Mapa da Obra: ${ncLink(n)}`,'',`Fiscal: ${ME||''}`].filter((x,i,a)=>x!==''||a[i-1]!=='').join('\n')}
function ncAvisoDlg(id){const n=NCS[id];if(!n)return;const fk='empfone_'+OID,mk='empmail_'+OID;
  const falta=[!n.acao&&'ação exigida',!n.prazo&&'prazo',!ncHasPhoto(n)&&'foto'].filter(Boolean);
  openDlg(ncNum(n)+' — avisar a empreiteira',`${falta.length?`<div class="warn" style="margin:0">Antes de avisar, vale preencher: <b>${falta.join(', ')}</b>.</div>`:''}
   <label>Mensagem (pode editar)<textarea id="avT" rows="11">${esc(ncAvisoTxt(n))}</textarea></label>
   <div class="ad" style="margin:0"><label>WhatsApp da empreiteira<input type="tel" id="avF" inputmode="tel" placeholder="(81) 9 9999-9999" value="${esc(lsG(fk))}"></label><label>E-mail da empreiteira<input type="email" id="avM" placeholder="contato@empreiteira.com.br" value="${esc(lsG(mk))}"></label></div>
   <p class="meta" style="margin:0">O telefone e o e-mail ficam lembrados neste aparelho. Sem telefone, o WhatsApp abre para você escolher o contato.</p>`,
   `<span class="meta" id="avS" style="flex:1"></span><button class="btn" id="avC">Fechar</button>${navigator.share?'<button class="btn" id="avSh">Compartilhar com foto</button>':''}<button class="btn" id="avE">✉️ E-mail</button><button class="btn pri" id="avW">📲 WhatsApp</button>`);
  const save=()=>{lsS(fk,$('avF').value.trim());lsS(mk,$('avM').value.trim())},txt=()=>$('avT').value.trim(),ok=m=>{$('avS').textContent=m};
  const log=via=>{if(TREINO)return;const cm={id:uuid(),setor:n.setor,servico:n.servico,item:n.item,tipo:'nota',texto:`${ncNum(n)}: empreiteira avisada por ${via}.`,por:ME,em:Date.now()};CMS.push(cRow(cm));send({t:'upsert',tb:'comentarios',rows:[cm],ign:true})};
  $('avC').onclick=closeDlg;
  $('avW').onclick=()=>{save();let f=$('avF').value.replace(/\D/g,'');if(f&&f.length<=11)f='55'+f;window.open('https://wa.me/'+(f||'')+'?text='+encodeURIComponent(txt()),'_blank');log('WhatsApp');ok('WhatsApp aberto. É só enviar.')};
  $('avE').onclick=()=>{save();const t=txt().replace(/\*/g,'');location.href='mailto:'+encodeURIComponent($('avM').value.trim())+'?subject='+encodeURIComponent(`${O.tituloCurto||O.titulo} — ${ncNum(n)} — ${byId[n.setor]?.n||''}`)+'&body='+encodeURIComponent(t);log('e-mail');ok('E-mail aberto. É só enviar.')};
  if($('avSh'))$('avSh').onclick=async()=>{save();const t=txt().replace(/\*/g,'');let files=[];
    try{const u=ncFoto(n);if(u){const b=await (await fetch(u)).blob();const fl=new File([b],ncNum(n)+'.jpg',{type:b.type||'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[fl]}))files=[fl]}}catch(e){}
    try{await navigator.share(files.length?{files,text:t}:{text:t,title:ncNum(n)});log('compartilhamento');ok('Enviado.')}catch(e){if(e&&e.name!=='AbortError')ok('Não foi possível compartilhar neste aparelho.')}}}
function ncFixDlg(id){const n=NCS[id];if(!n)return;
  openDlg(ncNum(n)+' — informar correção',`<p style="margin:0"><b>${esc(byId[n.setor].n)}</b> · ${esc(label(n.servico,n.item))}</p><p class="meta" style="margin:0">Problema: ${esc(n.descricao||'—')}${n.acao?`<br>Ação exigida: ${esc(n.acao)}`:''}</p>
   <label>O que foi feito<span class="dw"><textarea id="nfT" rows="3" placeholder="Ex.: peças trocadas e rejuntadas"></textarea>${mic()}</span></label>
   <p class="meta" style="margin:0">O fiscal recebe o aviso e confere no local. Só ele pode dar a NC como resolvida.</p>`,
   `<button class="btn" id="nfC">Cancelar</button><button class="btn pri" id="nfOk">Marcar como corrigida</button>`);
  $('nfC').onclick=closeDlg;
  $('nfOk').onclick=()=>{const t=$('nfT').value.trim(),now=Date.now();Object.assign(n,{status:'Corrigida',corrigida_em:now,corrigida_por:ME,correcao:t,em:now});
    send({t:'rpc',fn:'nc_corrigir',args:{p_id:n.id,p_texto:t},emp:true});closeDlg();renderAll();banner(`${ncNum(n)} marcada como corrigida. O fiscal foi avisado no mapa.`);setTimeout(()=>{if(/marcada como corrigida/.test($('banner').textContent))banner('')},5000)}}
function ncRefuseDlg(id){const n=NCS[id];if(!n||!canWrite)return;
  openDlg(ncNum(n)+' — recusar correção',`<p style="margin:0">A NC volta para <b>Aberta</b> e a empreiteira vê o motivo.</p><label>Motivo<span class="dw"><textarea id="nrT" rows="3" placeholder="Ex.: ainda há 1 peça com som cavo junto à porta"></textarea>${mic()}</span></label>
   <label>Novo prazo (opcional)<input type="date" id="nrP" value="${esc(n.prazo||'')}"></label>`,`<span class="meta" id="nrM" style="flex:1"></span><button class="btn" id="nrC">Cancelar</button><button class="btn pri" id="nrOk">Recusar correção</button>`);
  $('nrC').onclick=closeDlg;
  $('nrOk').onclick=()=>{const t=$('nrT').value.trim();if(!t){$('nrM').textContent='Escreva o motivo.';return}const now=Date.now();
    const patch={status:'Aberta',recusas:(n.recusas||0)+1,prazo:$('nrP').value||n.prazo||null,em:now};Object.assign(n,patch);send({t:'update',tb:'ncs',id:n.id,patch});
    const cm={id:uuid(),setor:n.setor,servico:n.servico,item:n.item,tipo:'nota',texto:'Correção recusada pelo fiscal: '+t,por:ME,em:now};CMS.push(cRow(cm));send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});closeDlg();renderAll()}}
// ---------- didático: glossário, ferramentas, linha do tempo e ficha "como fazer" ----------
const DID=window.DIDATICA||{servicos:{},glossario:{},ferramentas:[]};
const GLT=Object.keys(DID.glossario||{}).filter(t=>t!=='NA'&&t!=='NC').sort((a,b)=>b.length-a.length);
const GLR=GLT.length?new RegExp('(^|[^\\p{L}])('+GLT.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}])','giu'):null;
function glo(t){let h=esc(t||'');if(!GLR)return h;const seen=new Set();
  return h.replace(GLR,(m,pre,w)=>{const k=GLT.find(x=>x.toLowerCase()===w.toLowerCase());if(!k||seen.has(k))return m;seen.add(k);return `${pre}<abbr class="gl" data-gl="${esc(k)}" tabindex="0">${w}</abbr>`})}
function toolsHtml(m){const t=(m||'').toLowerCase(),seen=new Set(),out=[];for(const [k,ic,n] of DID.ferramentas||[]){if(t.includes(k)&&!seen.has(n)){seen.add(n);out.push(`<span class="tool">${ic} ${esc(n)}</span>`)}if(out.length>=4)break}
  return out.length?`<div class="tools">${out.join('')}</div>`:''}
function tline(s,I){const L=svcsOf(s);if(L.length<2)return'';
  return `<div class="tline" role="list" aria-label="Ordem dos serviços">${L.map(v=>{const x=svcStat(s,v);return `<button role="listitem" data-tlv="${v.id}" class="${I.et&&I.et.id===v.id?'cur':''}" title="${ixOf(v)}. ${esc(v.n)} — ${STN[x.st]}"><i style="background:${COL[x.st]}"></i><span>${esc(v.n.split(/[ ,(]/)[0])}</span></button>`}).join('')}</div><div class="tlcap">Ordem de execução${I.et?` · agora: <b>${esc(I.et.n)}</b>`:' · tudo liberado'}</div>`}
function openHow(vid){const v=svcById[vid];if(!v)return;const D=(DID.servicos||{})[vid]||{};
  const pre=D.antes||v.itens.filter(i=>i.et==='Pré-requisito').map(i=>i.n),ent=D.entrega||v.itens.filter(i=>i.et==='Entrega').map(i=>i.c);
  const refs=CMS.filter(c=>c.v===vid&&c.ref&&c.f&&photoUrl(c.f)),rc=refs.filter(c=>c.ref==='certo'),re=refs.filter(c=>c.ref==='errado');
  const th=L=>L.length?`<div class="gal">${L.slice(0,6).map(c=>`<button class="th" data-howlb="${esc(c.id)}"><img src="${esc(photoUrl(c.f))}" alt="" loading="lazy"></button>`).join('')}</div>`:'<p class="meta">Ainda sem foto. O fiscal marca fotos como referência ao abrir uma foto.</p>';
  const tools=[...new Set(v.itens.map(i=>toolsHtml(i.m)).join('').match(/<span class="tool">[^<]*<\/span>/g)||[])].join('');
  openDlg(`${ixOf(v)}. ${esc(v.n)} — como fazer`,`<div class="how">
    ${pre.length?`<h3>🧱 Antes de começar</h3><ul>${pre.map(x=>`<li>${glo(x)}</li>`).join('')}</ul>`:''}
    ${D.passos?`<h3>🛠️ Passo a passo</h3><ol>${D.passos.map(x=>`<li>${glo(x)}</li>`).join('')}</ol>`:''}
    <h3>🏁 Como deve ficar na entrega</h3><ul class="hok">${ent.map(x=>`<li>${glo(x)}</li>`).join('')}</ul>
    ${D.erros?`<h3>⚠️ Erros que viram NC</h3><ul class="hbad">${D.erros.map(x=>`<li>${glo(x)}</li>`).join('')}</ul>`:''}
    ${tools?`<h3>🧰 Ferramentas para conferir</h3><div class="tools">${tools}</div>`:''}
    <h3>📸 Fotos de referência</h3><div class="refg"><div class="rc"><b>✓ Assim está certo</b>${th(rc)}</div><div class="re"><b>✗ Assim é NC</b>${th(re)}</div></div></div>`,
   `<span class="sp"></span><button class="btn pri" id="howOk">Entendi</button>`,true);
  $('howOk').onclick=closeDlg;$('dbox').querySelectorAll('[data-howlb]').forEach(b=>b.onclick=()=>{const L=refs;closeDlg();LB={list:L,i:Math.max(0,L.findIndex(c=>c.id===b.dataset.howlb))};showLB()})}
document.addEventListener('click',e=>{const g=e.target.closest('abbr.gl');const pop=$('glpop');
  if(!g){if(pop&&!e.target.closest('#glpop'))pop.remove();return}e.preventDefault();e.stopPropagation();if(pop)pop.remove();
  const d=document.createElement('div');d.id='glpop';d.innerHTML=`<b>${esc(g.dataset.gl)}</b>${esc(DID.glossario[g.dataset.gl]||'')}`;document.body.appendChild(d);
  const r=g.getBoundingClientRect(),w=d.offsetWidth,h=d.offsetHeight;d.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+'px';d.style.top=(r.bottom+h+12>innerHeight?r.top-h-8:r.bottom+6)+'px'},true);
document.addEventListener('click',e=>{const h=e.target.closest('[data-how]');if(h){openHow(h.dataset.how);return}
  const t=e.target.closest('[data-tlv]');if(t){open.add(t.dataset.tlv);renderSide();const el=document.querySelector(`[data-tog="${t.dataset.tlv}"]`);el&&el.scrollIntoView({behavior:'smooth',block:'start'})}});
// modo treinamento: tudo funciona na tela, nada é gravado
async function treino(on){if(on===TREINO)return;
  if(on){TRCW=canWrite;TREINO=true;canWrite=true;document.body.classList.add('treino');const b=document.createElement('div');b.id='trbar';b.innerHTML='<span>🎓 MODO TREINAMENTO — pode testar à vontade: nada é salvo</span><button id="trOff">Sair do treino</button>';document.body.appendChild(b);$('trOff').onclick=()=>treino(false);
    banner('');if(!APP&&tab!=='mapa')setTab('mapa');renderAll();return}
  TREINO=false;canWrite=TRCW;document.body.classList.remove('treino');$('trbar')?.remove();localImg={};await load();renderAll();banner('Treinamento encerrado. O mapa voltou aos dados reais.')}
window.treino=treino;
function itemHtml(s,v,it,k){const r=rec(s.id,v.id,it.id),dis=canWrite?'':'disabled';
  const ph=photosOf(s.id).filter(c=>c.v===v.id&&c.i===it.id),nc=ncOpen(s.id,v.id,it.id);
  const resolved=ncList().filter(n=>n.setor===s.id&&n.servico===v.id&&n.item===it.id&&n.status==='Resolvida');
  const ant=ph.find(c=>c.fase==='antes'),dep=ph.find(c=>c.fase==='depois');
  return `<div class="it${r.st==='NC'?' isnc':r.st==='C'?' isc':r.st==='NA'?' isna':''}" id="it-${v.id}-${it.id}" data-v="${v.id}" data-i="${it.id}"><div class="row">
   <div class="nm"><em>${ixOf(v)}.${k+1}</em>${esc(it.n)}<small>${glo(it.c)}</small><small><b>Como verificar:</b> ${glo(it.m)}</small>${toolsHtml(it.m)}</div>
   <div class="ctl">${canWrite?`<button class="cam" data-cam="${v.id}|${it.id}" aria-label="Tirar foto: ${esc(it.n)}" title="Tirar foto deste item">${camSvg}</button>`:''}
   <div class="seg" role="group" aria-label="Resultado ${esc(it.n)}">${['C','NC','NA'].map(x=>`<button data-st="${x}" ${r.st===x?`data-on="${x}"`:''} aria-pressed="${r.st===x}" ${dis}>${x}</button>`).join('')}</div></div></div>
   <div class="dw"><input type="text" data-obs placeholder="Observação${r.st==='NC'?' — descreva a não conformidade':''}" value="${esc(r.obs||'')}" ${dis} aria-label="Observação: ${esc(it.n)}">${canWrite?mic():''}</div>
   ${nc?`<div class="ncbox"><div class="hd">${ncNum(nc)} · aberta há ${ncDays(nc)} dia(s)${ncLate(nc)?' · <span class="late">PRAZO VENCIDO</span>':''} ${retTxt(nc)}</div>
     <label>Ação exigida<span class="dw"><input type="text" data-nc="acao" data-id="${nc.id}" value="${esc(nc.acao)}" placeholder="O que a empreiteira deve fazer" ${dis}>${canWrite?mic():''}</span></label>
     <div class="two"><label>Responsável<input type="text" data-nc="responsavel" data-id="${nc.id}" value="${esc(nc.responsavel)}" ${dis}></label><label>Prazo<input type="date" data-nc="prazo" data-id="${nc.id}" value="${esc(nc.prazo||'')}" ${dis}></label></div>
     ${ncFixHtml(nc,v,it)}
     ${canWrite&&!TREINO?`<div class="ncav"><button class="btn" data-ncav="${nc.id}">📲 Avisar a empreiteira</button></div>`:''}
     <div class="ncloc">${nc.px!=null?`📍 Local marcado na planta · <button class="lnk" data-ncsee="${nc.id}">ver</button>${canWrite?` · <button class="lnk" data-ncpick="${nc.id}">remarcar</button>`:''}`:canWrite?`<button class="btn" data-ncpick="${nc.id}">📍 Marcar o local na planta</button>`:''}</div></div>
     ${!ncHasPhoto(nc)&&canWrite?`<div class="warn">Falta a foto da NC. <button class="btn" data-cam="${v.id}|${it.id}|antes">Tirar foto</button></div>`:''}`:''}
   ${ant||dep?`<div class="ad"><figure><figcaption>Antes (NC)</figcaption>${ant?thumb(ant):'<div class="none">sem foto</div>'}</figure><figure><figcaption>Depois (correção)</figcaption>${dep?thumb(dep):`<div class="none">${(canWrite&&!nc)||(isEmp()&&nc)?`<button class="lnk" data-cam="${v.id}|${it.id}|depois">tirar foto</button>`:'aguardando'}</div>`}</figure></div>`:''}
   ${r.at||ph.length||resolved.length?`<div class="who">${r.at&&r.st?`${esc(r.st)} · ${esc(r.by||'')} ${fmt(r.at)}`:''}${ph.length?` <button class="lnk" data-pf="${v.id}|${it.id}">${ph.length} foto${ph.length>1?'s':''}</button>`:''}${resolved.length?` · ${resolved.length} NC resolvida${resolved.length>1?'s':''}`:''}</div>`:''}</div>`}
function pfMatch(c){if(!pf)return true;if(pf==='geral')return !c.v;if(pf==='nc')return !!c.fase;const[v,i]=pf.split('|');return c.v===v&&(!i||c.i===i)}
// itens da planilha de licitação ligados ao serviço, no local (casa) do ambiente
const VLOC=O.vloc||{casa01:'casa01',casa02t:'casa02',casa02p1:'casa02',casa03:'casa03',externa:'areaexterna'};
// local da planilha para um serviço naquela planta: o da planta ou, se ele não tiver itens do serviço, outro local que inclua a planta (Itaquitinga: esgoto, elétrica e PITs)
function locDe(s,vid){const b=VLOC[s.v];if(!window.LICIT)return b;const IT=itensAtuais(),tem=l=>IT.some(x=>x[9]===vid&&x[8]===l);
  return tem(b)?b:(Object.keys(LV).find(l=>LV[l]&&LV[l].includes(s.v)&&tem(l))||b)}
const locNome=l=>(O.locn||{casa01:'Casa 01',casa02:'Casa 02',casa03:'Casa 03',areaexterna:'Área externa'})[l]||'';
function licitHtml(s,v){if(!HASLIC)return '';if(!window.LICIT){if(!licitHtml.p)licitHtml.p=needLicit().then(ok=>{if(ok)renderSide()});return '<div class="licit meta">Carregando itens da planilha de licitação…</div>'}
  const loc=locDe(s,v.id),L=itensAtuais().filter(x=>x[9]===v.id&&(x[8]===loc||(x[8]==='geral'&&v.id==='limpeza')));
  const locN=locNome(loc);
  if(!L.length)return `<div class="licit meta">Nenhum item da planilha de licitação ligado a ${esc(v.n)} na ${esc(locN)}.</div>`;
  const tot=L.reduce((a,x)=>a+x[7],0);
  return `<details class="licit"><summary>Itens da planilha de licitação — ${L.some(x=>x[8]==='geral')?'obra toda':esc(locN)} (${L.length} · ${brl(tot)})</summary>
   <div class="lw"><table><thead><tr><th>Item</th><th>Descrição</th><th>Un</th><th>Quant.</th><th>Preço c/ BDI</th><th>Total</th></tr></thead><tbody>
   ${L.map(([it,cod,b,d,u,q,pu,t])=>`<tr><td><b>${it}</b>${abcOf(it)?`<span class="abc ${abcOf(it)}" title="Curva ABC: classe ${abcOf(it)}">${abcOf(it)}</span>`:''}<small>${esc(b)} ${esc(cod)}</small></td><td>${esc(d)}</td><td>${esc(u)}</td><td class="n">${nfm(q)}</td><td class="n">${brl(pu)}</td><td class="n">${brl(t)}</td></tr>`).join('')}</tbody></table></div>
   <p class="meta">Quantidades e valores ${x8(L)}, conforme a planilha da licitação (${esc(LICIT.fonte||'')}) — não só deste ambiente.</p></details>`}
const x8=L=>L.some(x=>x[8]==='geral')?'da obra toda (limpeza é item único)':'do local inteiro';
function renderSide(){return keepTyping(_renderSide)}
function _renderSide(){
  const el=$('side');
  if(!sel){el.innerHTML=`<div class="empty"><h2>Selecione um ambiente no mapa</h2><p>Toque em um ambiente colorido (ou na bolinha, nos ambientes pequenos). Cada serviço abre a lista de itens a verificar, na ordem de execução, para marcar <b>C</b> (conforme), <b>NC</b> (não conforme) ou <b>NA</b> (não se aplica), anotar e fotografar.</p><p>Arraste para mover a planta; use a roda do mouse, o gesto de pinça ou os botões + e − para aproximar.</p></div>`;return}
  const s=byId[sel],I=info(s),[sn,sc]=SIT[I.sit],dis=canWrite?'':'disabled',R=REC[s.id];
  const all=CMS.filter(c=>c.s===s.id).sort((a,b)=>b.at-a.at),photos=photosOf(s.id);
  const shown=photos.filter(pfMatch),lim=pAll?shown.length:8;
  const og=svcsOf(s).map(v=>{const pv=photos.filter(c=>c.v===v.id);if(!pv.length)return '';
     const its=v.itens.map(it=>[it,pv.filter(c=>c.i===it.id).length]).filter(x=>x[1]);
     return `<optgroup label="${ixOf(v)}. ${esc(v.n)}"><option value="${v.id}" ${pf===v.id?'selected':''}>${esc(v.n)} — todas (${pv.length})</option>${its.map(([it,n])=>`<option value="${v.id}|${it.id}" ${pf===v.id+'|'+it.id?'selected':''}>${code(v.id,it.id)} ${esc(it.n)} (${n})</option>`).join('')}</optgroup>`}).join('');
  const ng=photos.filter(c=>!c.v).length,nn=photos.filter(c=>c.fase).length;
  const gal=photos.length?`<div class="gal-f"><label class="meta" for="pf">Mostrar</label><select id="pf"><option value="">Todas as fotos do ambiente (${photos.length})</option>${nn?`<option value="nc" ${pf==='nc'?'selected':''}>Só NC — antes e depois (${nn})</option>`:''}${ng?`<option value="geral" ${pf==='geral'?'selected':''}>Ambiente em geral (${ng})</option>`:''}${og}</select></div>
   <div class="gal">${shown.slice(0,lim).map(c=>`<button class="th" data-lb="${esc(c.id)}" aria-label="Abrir foto: ${esc(label(c.v,c.i))}"><img src="${esc(photoUrl(c.f))}" alt="" loading="lazy">${c.v?`<span>${c.fase?(c.fase==='antes'?'NC · ':'Correção · '):''}${esc(code(c.v,c.i)+' '+(c.i&&itemOf(c.v,c.i)?itemOf(c.v,c.i).n:svcName(c.v)))}</span>`:''}</button>`).join('')}</div>
   ${shown.length>lim?`<button class="btn" id="pall">Ver todas (${shown.length})</button>`:''}`
   :`${emp('📷','Nenhuma foto ainda','Use o botão de câmera de cada item ou "Adicionar fotos" nos comentários.')}`;
  const MBM=medBM(),bmC={};
  const svcHtml=svcsOf(s).map(v=>{const bmLoc=MBM?locDe(s,v.id):'',bmLocN=locNome(bmLoc),x=svcStat(s,v),isO=open.has(v.id),bm=MBM&&MBM.loc[bmLoc+'|'+v.id],bmP=bm&&bm.c?bm.m/bm.c:null,bmL=bmP!=null?(pctOf(bmLoc,v.id,bmC)||0):null;let lastEt='',body='';
    if(isO){const nref=CMS.filter(c=>c.v===v.id&&c.ref&&c.f).length;body=licitHtml(s,v)+`<div class="items"><button class="howbtn" data-how="${v.id}">📘 Como fazer e como deve ficar<small>${nref?nref+' foto'+(nref>1?'s':'')+' de referência':'passo a passo'}</small></button>${canWrite&&x.p?`<div class="svcact"><button class="lnk" data-allna="${v.id}">Não se aplica a este ambiente (marcar pendentes como NA)</button></div>`:''}`+
      v.itens.map((it,k)=>{const h=it.et!==lastEt?`<div class="et et-${it.et==='Pré-requisito'?'pre':it.et==='Execução'?'exe':'ent'}"><span>${esc(it.et)}</span></div>`:'';lastEt=it.et;return h+itemHtml(s,v,it,k)}).join('')+'</div>'}
    return `<div class="svc st-${x.st}${isO?' open':''}${I.et&&I.et.id===v.id?' cur':''}" style="--sc:${COL[x.st]}"><button class="sh" data-tog="${v.id}" aria-expanded="${isO}"><span class="ix">${ixOf(v)}</span>
     <span class="nm">${esc(v.n)}<small>${x.c+x.na} de ${x.t} itens liberados${bmP!=null&&bm.m>0?` · <span class="bmtag${bmP-bmL>0.1?' over':''}" title="Medido no BM: ${brl(bm.m)} de ${brl(bm.c)} deste serviço na ${esc(bmLocN)}. Liberado no mapa (FVS) na ${esc(bmLocN)}: ${Math.round(bmL*100)}%.">BM ${esc(bmLocN)}: ${Math.round(bmP*100)}% medido${bmP-bmL>0.1?' · acima do liberado':''}</span>`:''}${x.nc?` · ${x.nc} NC`:''}</small></span>
     <span class="stb" style="background:${COL[x.st]}">${STN[x.st]}</span><span class="chev" aria-hidden="true"></span>${bar(x,'mini')}</button>${body}</div>`}).join('');
  const opts=svcsOf(s).map(v=>`<optgroup label="${ixOf(v)}. ${esc(v.n)}"><option value="${v.id}|" ${draft.v===v.id&&!draft.i?'selected':''}>${esc(v.n)} — geral</option>${v.itens.map((it,k)=>`<option value="${v.id}|${it.id}" ${draft.v===v.id&&draft.i===it.id?'selected':''}>${ixOf(v)}.${k+1} ${esc(it.n)}</option>`).join('')}</optgroup>`).join('');
  const feed=all.filter(c=>c.k!=='status'),hist=all.filter(c=>c.k==='status');
  el.innerHTML=`<div class="abk"><button data-back>‹ Mapa</button><span>${esc(s.n)}</span></div><div class="head fh" style="--sc:${sc}">
   <div class="fh-top"><div class="fh-t"><div class="fh-k">${esc(viewName(s.v))}${areaTxt(s)}</div><h2>${esc(s.n)}</h2><span class="pill" style="background:${sc}">${sn}</span></div>
    <div class="fh-ring" title="${I.pct}% dos itens liberados">${ring(I.pct,78)}<small>liberado</small></div></div>
   <div class="fh-stats"><span class="fs fc" title="Conforme"><b>${I.c}</b>C</span><span class="fs fnc" title="Não conforme"><b>${I.nc}</b>NC</span><span class="fs fna" title="Não se aplica"><b>${I.na}</b>NA</span><span class="fs fp" title="Pendentes"><b>${I.p}</b>pendentes</span></div>
   <div class="fh-next ${I.et?'':'done'}"><span class="fh-ni">${I.et?'➜':'✓'}</span><span class="fh-nt"><small>${I.et?'Próximo a verificar':'Situação'}</small><b>${I.et?`${ixOf(I.et)}. ${esc(I.et.n)}${I.eti?` <em>${esc(I.eti.et)} · ${esc(I.eti.n)}</em>`:''}`:'Todos os serviços liberados'}</b></span>${I.et?`<button class="btn sm pri" data-tlv="${I.et.id}">Abrir</button>`:''}</div>
   ${tline(s,I)}
   ${R?`<div class="recb"><b>✓ Recebido em ${fmtD(R.data)}</b><br>Fiscal: ${esc(R.fiscal_nome)} · Empreiteira: ${esc(R.emp_nome)}${R.obs?`<br>${esc(R.obs)}`:''}<br><button class="lnk" data-rep="fvs1">Ver termo / FVS</button>${canWrite?` · <button class="lnk" id="recdel">Desfazer recebimento</button>`:''}</div>`
     :I.sit==='lib'&&canWrite?`<div class="recb">Todos os itens liberados. <button class="btn pri" id="recnew">Registrar recebimento</button></div>`:''}
   <div class="fh-act"><button class="btn sm" data-rep="fvs1">📄 FVS em PDF</button>${photos.length>1?'<button class="btn sm" data-tl>🕓 Linha do tempo</button>':''}${ROLE?'<button class="btn sm" data-hist>🗂 Histórico</button>':''}</div></div>
   ${s.renders&&s.renders.length?`<h3>Projeto · como vai ficar (${s.renders.length})</h3><div class="pics"><div class="gal rgal">${s.renders.map((f,i)=>`<button class="th" data-rd="${i}" aria-label="Abrir imagem do projeto ${i+1}"><img src="${esc(f)}" alt="" loading="lazy"></button>`).join('')}</div><p class="meta" style="margin:6px 0 0">Imagens ilustrativas do conceito aprovado (Keeping Arquitetura).${O.modelo3d?` <button class="lnk" data-go3d>Entrar no ambiente em 3D</button>`:''}</p></div>`:O.modelo3d?`<div style="margin:10px 14px 0"><button class="lnk" data-go3d>Entrar no ambiente em 3D</button></div>`:''}
   <h3 class="fsec"><span>🧱 Serviços</span><em>${svcsOf(s).length}</em><small>na ordem de execução · toque para abrir</small></h3><div class="svcs">${svcHtml}</div>
   <h3 id="fotos" class="fsec"><span>📷 Fotos</span><em>${photos.length}</em></h3><div class="pics">${gal}</div>
   <h3 class="fsec"><span>💬 Comentários</span><em>${feed.length}</em></h3><div class="cm">
   <label class="meta" for="csvc">Sobre</label><select id="csvc"><option value="|">O ambiente todo</option>${opts}</select>
   ${cmOpen||draft.t?`<div class="dw"><textarea id="ctx" placeholder="Escreva ou dite um comentário…" aria-label="Comentário" ${dis}>${esc(draft.t)}</textarea>${canWrite?mic():''}</div>`:''}
   <div class="act">${canWrite?`${cmOpen||draft.t?'':'<button class="btn" id="cmopen">Escrever comentário</button>'}<button class="btn" id="addf">Adicionar fotos</button>`:''}<span class="sp"></span>${cmOpen||draft.t?`<button class="btn pri" id="send" ${dis}>Enviar</button>`:''}</div>
   <ul class="feed">${feed.map(c=>`<li><div class="t">${c.v?`<span class="tag">${esc(label(c.v,c.i))}</span>`:''}${c.fase?`<span class="tag">${c.fase==='antes'?'NC':'Correção'}</span>`:''}${esc(c.by||'')} · ${fmt(c.at)}</div>
     ${c.t?`<div>${esc(c.t)}</div>`:''}${c.f&&photoUrl(c.f)?thumb(c,'sm'):''}</li>`).join('')||'<li class="meta">Nenhum comentário ainda.</li>'}</ul>
   ${hist.length?`<details class="hist"><summary>Histórico de liberações (${hist.length})</summary><ul class="feed">${hist.map(c=>`<li><div class="t">${c.v?`<span class="tag">${esc(label(c.v,c.i))}</span>`:''}${esc(c.by||'')} · ${fmt(c.at)}</div><div>Marcou <b style="color:${COL[c.st]||'var(--mute)'}">${esc(c.st||'pendente')}</b>${c.t?' — '+esc(c.t):''}</div></li>`).join('')}</ul></details>`:''}</div>`}
function renderAll(){return keepTyping(_renderAll)}
function _renderAll(){renderKpis();renderBar();if(VI)renderVis();if(window.V3D&&V3D.on)V3D.update();
  if(APP){renderMap();renderLeft();renderSide();renderLegend();renderPeek();if(AT==='painel')renderPainel();return}
  if(tab==='mapa'){renderMap();renderLeft();renderSide();renderLegend()}else renderPainel();renderNav()}
function renderPeek(){const p=$('peek');if(!APP||AT!=='mapa'||!sel){p.hidden=true;return}const s=byId[sel],I=info(s),[sn,sc]=SIT[I.sit];
  p.hidden=false;p.innerHTML=`<b>${esc(s.n)}</b><button class="btn pri open" data-goamb>Abrir ›</button><div><span class="pill" style="background:${sc}">${sn}</span> <span class="meta">${I.pct}% liberado${I.nc?` · <b style="color:var(--nc)">${I.nc} NC</b>`:''}${s.m?` · ${nf(s.m)} m`:''}</span></div>${I.et?`<div class="pke">Próximo: <b>${esc(I.et.n)}</b></div>`:''}${bar(I,'mini')}`}
$('peek').addEventListener('click',e=>{if(e.target.closest('[data-goamb]')||e.target.closest('#peek'))setAt('amb')});
function setAt(x){AT=x;document.body.dataset.at=x;document.querySelectorAll('#appnav [data-at]').forEach(b=>b.setAttribute('aria-current',b.dataset.at===x));
  if(x==='painel')renderPainel();renderPeek();if(x==='mapa'){renderMap()}window.scrollTo(0,0)}
$('legend').addEventListener('click',e=>{if(e.target.closest('[data-sym]')){openSimbolos();return}if(e.target.closest('[data-lg]'))$('legend').classList.toggle('open')});
$('appnav').addEventListener('click',e=>{const b=e.target.closest('[data-at]');if(b)setAt(b.dataset.at)});
// move elementos entre o layout do site e o do app
const HOME={};['bell','obx','auth','kpis','gMode','gFilt','gAct'].forEach(id=>{const n=$(id);HOME[id]=[n.parentNode,n.nextSibling]});
function buildMais(){if($('mAuth'))return;$('mais').innerHTML=`<div class="mcard"><h2>Conta</h2><div id="mAuth"></div></div>
  <div class="mcard"><h2>Obra</h2><b>${esc(O.titulo)}</b><div class="chips">${(O.etiquetas||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>${OBRAS.length>1?'<button class="btn" id="mObra" style="margin-top:10px">Trocar de obra</button>':''}</div>
  <div class="mcard"><h2>Mapa</h2><div id="mExib" style="display:grid;gap:10px"></div></div>
  <div class="mcard"><h2>Ações</h2><div id="mAct"></div>${ROLE?'<button class="btn" id="mHelp">Ajuda rápida</button> ':''}<button class="btn" id="mTr">Modo treinamento</button> <button class="btn" id="mSol">${document.body.classList.contains('sol')?'☀️ Desligar modo sol':'☀️ Modo sol'}</button> ${isStandalone()?'':'<button class="btn" id="mInst">Instalar app</button>'}</div>`;
  const mh=$('mHelp');if(mh)mh.onclick=()=>tour(true);const mt=$('mTr');if(mt)mt.onclick=()=>{treino(!TREINO);setAt('mapa')};
  const mi=$('mInst');if(mi)mi.onclick=()=>$('inst').click();const mo=$('mObra');if(mo)mo.onclick=()=>openObras()}
function applyLayout(){const app=mqApp.matches||(isStandalone()&&matchMedia('(max-width:1100px)').matches);if(app===APP)return;APP=app;document.body.classList.toggle('app',app);
  if(app){buildMais();$('atSync').after($('bell'));$('atSync').appendChild($('obx'));$('mAuth').appendChild($('auth'));$('pKpis').appendChild($('kpis'));$('mExib').append($('gMode'),$('gFilt'));$('mAct').appendChild($('gAct'));
    $('main').hidden=false;$('painel').hidden=false;setAt(AT);renderAll()}
  else{for(const id of ['gAct','gFilt','gMode','kpis','auth','obx','bell']){const[p,n]=HOME[id];p.insertBefore($(id),n&&n.parentNode===p?n:null)}$('peek').hidden=true;setTab(tab)}}
const PERS=/Sem internet|sessão expirou|recusou|Somente leitura|permissão|não está cadastrado|Erro ao conectar|ainda não foi ativada|Recurso ainda não ativado/i;
function banner(t){if(!t){$('banner').textContent='';$('banner').classList.remove('on');return}if(PERS.test(t)){$('banner').textContent=t;$('banner').classList.add('on')}else toast(t)}
function toast(t,ms){const box=$('toasts');if(!box)return;[...box.children].forEach(x=>{if(x.textContent===t)x.remove()});const el=document.createElement('div');
  el.className='toast'+(/Não foi possível|Falha|inválid|Erro|Confira|Preencha|Informe|Escolha|não pode|Nada a incluir/i.test(t)?' err':'');el.setAttribute('role','status');el.innerHTML=`<span>${esc(t)}</span>`;box.appendChild(el);
  while(box.children.length>3)box.firstChild.remove();requestAnimationFrame(()=>el.classList.add('on'));const k=()=>{el.classList.remove('on');setTimeout(()=>el.remove(),300)};setTimeout(k,ms||(t.length>90?7000:4000));el.onclick=k}
$('banner').addEventListener('click',()=>banner(''));

// =====================================================================
//  Banco (Supabase) + fila sem internet
// =====================================================================
const C=window.SUPABASE_CONFIG;const sb=window.supabase.createClient(C.url,C.anonKey);
function photoUrl(f){if(!f)return'';if(localImg[f])return localImg[f];const u=sb.storage.from('fotos').getPublicUrl(f).data.publicUrl;return /^https:\/\//.test(u)?u:''}
// IndexedDB mínimo
const idb=new Promise(res=>{try{const r=indexedDB.open('mapaobra',1);r.onupgradeneeded=()=>{r.result.createObjectStore('outbox',{keyPath:'k',autoIncrement:true});r.result.createObjectStore('kv')};r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}});
async function tx(store,mode,fn){const d=await idb;if(!d)return null;return new Promise((res,rej)=>{const t=d.transaction(store,mode);const s=t.objectStore(store);const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})}
const obAll=()=>tx('outbox','readonly',s=>s.getAll());
const obAdd=op=>tx('outbox','readwrite',s=>s.add(op));
const obDel=k=>tx('outbox','readwrite',s=>s.delete(k));
const kvSet=(k,v)=>tx('kv','readwrite',s=>s.put(v,k));
const kvGet=k=>tx('kv','readonly',s=>s.get(k));
// lê, altera e grava na mesma transação: duas gravações seguidas não apagam uma à outra
async function kvUpd(k,fn){const d=await idb;if(!d)return null;return new Promise((res,rej)=>{let v;const t=d.transaction('kv','readwrite'),s=t.objectStore('kv'),g=s.get(k);g.onsuccess=()=>{v=fn(g.result);s.put(v,k)};t.oncomplete=()=>res(v);t.onerror=()=>rej(t.error)})}
const isNet=e=>!navigator.onLine||!e||/fetch|network|load failed|timeout/i.test(e.message||String(e))||e.status===0;
const OBT=new Set(['liberacoes','comentarios','ncs','recebimentos','rdo','medicoes','termos','aditivos','config','projetos','ensaios','comunicacoes','prazos','aditivos_ctrl']);let HASOBRA=false;
const tagO=(tb,r,ob)=>HASOBRA&&OBT.has(tb)&&r&&r.obra==null?{...r,obra:ob||OID}:r;
// obra em que a alteração foi feita (a fila é uma só para todas as obras). Envios antigos, sem a obra guardada: descobre pelo código do ambiente
const opObra=op=>{if(op.obra)return op.obra;const r=op.rows&&op.rows[0]||op.row||{},s=String(r.setor||(op.col==='setor'?op.id:'')||'');if(r.obra)return r.obra;const o=s&&OBRAS.find(o=>s.startsWith(o.pre));return o?o.id:OID};
const qO=(q,tb)=>HASOBRA&&OBT.has(tb)?q.eq('obra',OID):q;
async function exec(op){let r;const ob=opObra(op);
  if(op.t==='upsert')r=await sb.from(op.tb).upsert(op.rows.map(x=>tagO(op.tb,x,ob)),op.ign?{ignoreDuplicates:true}:{});
  else if(op.t==='update')r=await sb.from(op.tb).update(op.patch).eq(op.col||'id',op.id);
  else if(op.t==='delete')r=await sb.from(op.tb).delete().eq(op.col||'id',op.id);
  else if(op.t==='photo'){r=await sb.storage.from('fotos').upload(op.path,op.blob,{contentType:'image/jpeg',upsert:true});if(r.error&&!/exists/i.test(r.error.message))throw r.error;r=await sb.from('comentarios').upsert([tagO('comentarios',op.row,ob)],{ignoreDuplicates:true})}
  else if(op.t==='rmfile')r=await sb.storage.from('fotos').remove([op.path]);
  else if(op.t==='rpc')r=await sb.rpc(op.fn,op.args);
  if(r&&r.error)throw r.error}
let pendingN=0,flushing=false,loaded=false;
async function obCount(){const a=await obAll();pendingN=a?a.length:0;const rj=(await rejAll()).length,b=$('obx');b.hidden=!pendingN&&!rj;b.classList.toggle('rj',!!rj);
  b.textContent=[pendingN?`${pendingN} envio${pendingN>1?'s':''} pendente${pendingN>1?'s':''}`:'',rj?`${rj} recusada${rj>1?'s':''}`:''].filter(Boolean).join(' · ');b.title='Clique para ver o que está guardado neste aparelho';b.onclick=openRej}
let TREINO=false,TRCW=false;
async function send(op){if(TREINO)return;
  if(!canWrite&&!(isEmp()&&op.emp)){banner('Somente leitura: entre com uma conta da equipe para alterar.');return}
  op.qa=Date.now();op.by=ME;op.obra=OID;
  const q=await obAll();let exp=false;
  if(!(q&&q.length)){try{await exec(op);snapLater();return}catch(e){
    if(isAuth(e)&&await reAuth()){try{await exec(op);snapLater();return}catch(e2){e=e2}}
    exp=isAuth(e);
    if(!isNet(e)&&!isAuth(e)){await rejAdd(op,e);if(isPerm(e))fail(e,true);return}}}
  await obAdd(op);await obCount();
  banner(exp?'Sua sessão expirou: a alteração ficou guardada neste aparelho. Entre de novo (botão Entrar) para enviá-la.':'Sem internet: as alterações ficam guardadas neste aparelho e serão enviadas automaticamente.')}
// erros de login expirado e de permissão
const isAuth=e=>!!e&&(e.status===401||e.code==='PGRST301'||e.code==='PGRST303'||/jwt|token.*expired|invalid claim|not authenticated/i.test(e.message||''));
const isPerm=e=>!!e&&(e.code==='42501'||/row-level security|permission denied/i.test(e.message||''));
async function reAuth(){try{const r=await sb.auth.refreshSession();return !!(r&&r.data&&r.data.session)}catch(e){return false}}
// envios recusados pelo banco: nunca são apagados sem o usuário ver
const rejAll=async()=>(await kvGet('recusados-'+OID))||[];
async function rejAdd(op,e){const ob=opObra(op),a=await kvUpd('recusados-'+ob,v=>[...(v||[]),{...op,obra:ob,rid:uuid(),erro:(e&&(e.message||e.code))||'erro desconhecido',em:Date.now()}])||[];await obCount();
  if(ob!==OID){banner(`O banco recusou uma alteração da obra ${obraNome(ob)}. Nada foi perdido: abra essa obra e clique no aviso "recusadas" no topo.`);return}
  banner(`O banco recusou ${a.length===1?'1 alteração':a.length+' alterações'}. Nada foi perdido: clique no aviso "recusadas" no topo para ver e tentar de novo.`)}
const obraNome=id=>{const o=OBRAS.find(o=>o.id===id);return o?o.n:id};
const OPN=op=>{const ob=opObra(op),t=(typeof TBN!=='undefined'&&TBN[op.tb])||op.tb||'Foto',r=op.rows&&op.rows[0]||op.row||op.patch||{};const sv=r.setor&&byId[r.setor]?byId[r.setor].n:'';
  return `${op.t==='delete'||op.t==='rmfile'?'Exclusão':op.t==='photo'?'Foto':'Alteração'} · ${op.t==='photo'?'Foto / comentário':t}${sv?' · '+sv:''}${r.item?' · item '+r.item:''}${r.st?' → '+r.st:''}${ob!==OID?' · obra '+obraNome(ob):''}`};
async function openRej(){const RK='recusados-'+OID,a=await kvUpd(RK,v=>(v||[]).map(o=>o.rid?o:{...o,rid:uuid()}))||[],q=await obAll()||[];
  openDlg('Envios pendentes e recusados',`${q.length?`<h3>Aguardando envio (${q.length})</h3><p class="meta">Ficam guardados neste aparelho e são enviados sozinhos quando há internet e você está conectado.</p><ul class="rjl">${q.map(o=>`<li>${esc(OPN(o))}<small>${o.qa?fmt(o.qa):''}</small></li>`).join('')}</ul>`:''}
    ${a.length?`<h3>Recusados pelo banco (${a.length})</h3><p class="meta">O banco não aceitou estas alterações. Leia o motivo: se for permissão, peça acesso ao responsável. Você pode tentar de novo ou descartar.</p>
    <ul class="rjl">${a.map((o,i)=>`<li><label class="rjc"><input type="checkbox" data-rj="${i}" checked><span>${esc(OPN(o))}</span></label><small>${fmt(o.em)} · motivo: ${esc(o.erro)}</small></li>`).join('')}</ul>
`:''}
    ${!q.length&&!a.length?'<p class="meta">Nada pendente. Tudo o que foi feito neste aparelho já está no banco.</p>':''}`,
    a.length?'<button class="btn danger" id="rjDel">Descartar os marcados</button><button class="btn pri" id="rjTry">Tentar de novo os marcados</button>':'<button class="btn" onclick="this.closest(\'#dlg\')&&document.getElementById(\'dx\').click()">Fechar</button>');
  const sel=()=>[...document.querySelectorAll('[data-rj]:checked')].map(x=>+x.dataset.rj);
  const t=$('rjTry');if(t)t.onclick=async()=>{if(treinoNao())return;t.disabled=true;let ok=0;for(const i of sel()){const {erro,em,rid,...op}=a[i];try{await exec(op);ok++;await kvUpd(RK,v=>(v||[]).filter(o=>o.rid!==rid))}catch(e){await kvUpd(RK,v=>(v||[]).map(o=>o.rid===rid?{...o,erro:(e&&e.message)||erro,em:Date.now()}:o))}}
    await obCount();closeDlg();toast(ok?`${ok} enviada${ok>1?'s':''} com sucesso.`:'O banco recusou de novo. Veja o motivo.');if(ok)load()};
  const d=$('rjDel');if(d)d.onclick=async e=>{if(treinoNao())return;if(!confirmDel(e.currentTarget))return;const ids=new Set(sel().map(i=>a[i].rid));await kvUpd(RK,v=>(v||[]).filter(o=>!ids.has(o.rid)));await obCount();closeDlg();toast('Descartado.')}}
async function flush(){if(flushing||!navigator.onLine)return 0;flushing=true;let sent=0,authStop=false;
  try{const q=await obAll()||[];if(q.length){const {data}=await sb.auth.getSession();if(!data.session)authStop=true}
    if(!authStop)for(const op of q){try{await exec(op);await obDel(op.k);sent++}
      catch(e){if(isNet(e))break;
        if(isAuth(e)){if(await reAuth()){try{await exec(op);await obDel(op.k);sent++;continue}catch(e2){if(!isAuth(e2)&&!isNet(e2)){console.error(e2);await obDel(op.k);await rejAdd(op,e2);continue}}}authStop=true;break}
        console.error(e);await obDel(op.k);await rejAdd(op,e)}}}
  finally{flushing=false;await obCount();
    if(authStop&&pendingN)banner(`Sua sessão expirou: ${pendingN} ${pendingN>1?'alterações estão guardadas':'alteração está guardada'} neste aparelho. Entre de novo (botão Entrar) para enviar. Nada foi perdido.`);
    else if(!pendingN&&/Sem internet|sessão expirou/.test($('banner').textContent))banner('');
    if(sent)toast(`${sent} ${sent>1?'alterações':'alteração'} guardada${sent>1?'s':''} enviada${sent>1?'s':''}.`)}
  return sent}
addEventListener('online',async()=>{await flush();load()});setInterval(async()=>{if(await flush()&&!TREINO)load()},30000);
// modo treinamento: gravações que não passam pela fila (equipe, cadastro da obra) também são bloqueadas
const treinoNao=()=>{if(TREINO)toast('Modo treinamento: nada foi salvo.');return TREINO};
function fail(e,guardada){console.error(e);
  if(e&&(e.code==='42501'||/row-level security|permission/i.test(e.message||''))){canWrite=false;banner('Você não tem permissão para alterar este mapa. Peça acesso ao responsável.'+(guardada?' A alteração ficou guardada no aviso "recusadas", no topo.':''));renderAll();return}
  banner('Não foi possível salvar: '+(e&&e.message||'erro desconhecido'))}
// leitura
const fromRow=r=>({s:r.setor,v:r.servico,i:r.item,st:r.st,obs:r.obs||'',by:r.por,at:+r.em});
const cRow=r=>({id:r.id,s:r.setor,v:r.servico,i:r.item,k:r.tipo,st:r.st,t:r.texto||'',f:r.foto,fase:r.fase,by:r.por,at:+r.em,lat:r.lat??null,lng:r.lng??null,acc:r.gps_prec??null,fem:r.foto_em?+r.foto_em:null,ref:r.ref||null});
const nRow=r=>({...r,aberta_em:+r.aberta_em,resolvida_em:r.resolvida_em?+r.resolvida_em:null,corrigida_em:r.corrigida_em?+r.corrigida_em:null,em:+r.em});
// o banco devolve no máximo 1000 linhas por vez: busca em páginas até acabar
async function allRows(mk,max=50000){const out=[];for(let i=0;i<max;i+=1000){const r=await mk().range(i,i+999);if(r.error)return r;out.push(...r.data);if(r.data.length<1000)break}return {data:out,error:null}}
// põe na tela o que ainda está na fila deste aparelho (senão a marcação feita sem internet some ao recarregar)
function applyQ(q){for(const op of q||[]){if(opObra(op)!==OID)continue;const rows=op.rows||[];
  if(op.t==='upsert'){for(const r of rows){
      if(op.tb==='liberacoes'){if(byId[r.setor])LIB[r.id]=fromRow(r)}
      else if(op.tb==='comentarios'){if(!CMS.some(c=>c.id===r.id))CMS.push(cRow(r))}
      else if(op.tb==='ncs')NCS[r.id]=nRow({...NCS[r.id],...r});
      else if(op.tb==='recebimentos')REC[r.setor]=r}}
  else if(op.t==='update'){if(op.tb==='ncs'&&NCS[op.id])NCS[op.id]=nRow({...NCS[op.id],...op.patch});
    else if(op.tb==='comentarios'){const c=CMS.find(c=>c.id===op.id);if(c){if('foto' in op.patch)c.f=op.patch.foto;if('ref' in op.patch)c.ref=op.patch.ref}}}
  else if(op.t==='delete'){if(op.tb==='ncs')delete NCS[op.id];else if(op.tb==='comentarios')CMS=CMS.filter(c=>c.id!==op.id);else if(op.tb==='recebimentos')delete REC[op.id]}
  else if(op.t==='photo'){if(!localImg[op.path]&&op.blob)localImg[op.path]=URL.createObjectURL(op.blob);if(!CMS.some(c=>c.id===op.row.id))CMS.push(cRow(op.row))}
  else if(op.t==='rpc'&&op.fn==='nc_corrigir'&&NCS[op.args.p_id])Object.assign(NCS[op.args.p_id],{status:'Corrigida',corrigida_em:op.qa,corrigida_por:op.by,correcao:op.args.p_texto})}}
// cópia para abrir sem internet
const saveSnap=()=>kvSet('snap-'+OID,{LIB,CMS:CMS.filter(x=>!localImg[x.f]),NCS,REC:Object.fromEntries(Object.entries(REC).map(([k,v])=>[k,{...v,fiscal_assinatura:null,emp_assinatura:null}])),at:Date.now()});
let snapT=0;function snapLater(){clearTimeout(snapT);snapT=setTimeout(()=>{if(loaded&&!TREINO)saveSnap()},1500)}
async function load(){
  try{const q0=await obAll()||[];const recCols=canWrite?'*':'setor,fiscal_nome,emp_nome,data,obs,por,em';
    const [a,b,c,d]=await Promise.all([allRows(()=>qO(sb.from('liberacoes').select('*').not('item','is',null),'liberacoes').order('id')),allRows(()=>qO(sb.from('comentarios').select('*'),'comentarios').order('em',{ascending:false}).order('id')),qO(sb.from('ncs').select('*'),'ncs'),qO(sb.from('recebimentos').select(recCols),'recebimentos')]);
    const er=a.error||b.error||c.error;if(er)throw er;if(d.error){console.warn('recebimentos:',d.error.message);d.data=[]}
    const o={};for(const r of a.data)if(byId[r.setor])o[r.id]=fromRow(r);LIB=o;
    const local=CMS.filter(x=>localImg[x.f]);CMS=b.data.map(cRow).concat(local.filter(x=>!b.data.some(r=>r.id===x.id)));
    NCS=Object.fromEntries(c.data.map(r=>[r.id,nRow(r)]));REC=Object.fromEntries(d.data.map(r=>[r.setor,r]));
    const q1=await obAll()||[];applyQ([...q0,...q1.filter(x=>!q0.some(y=>y.k===x.k))]);
    loaded=true;renderAll();renderBell();saveSnap();
    if(/Sem internet: mostrando/.test($('banner').textContent))banner('')}
  catch(e){console.error(e);const s=await kvGet('snap-'+OID);
    if(!Object.keys(LIB).length){if(s){LIB=s.LIB||{};CMS=s.CMS||[];NCS=s.NCS||{};REC=s.REC||{}}applyQ(await obAll());renderAll()}
    banner(s?`Sem internet: mostrando os dados salvos em ${fmt(s.at)}. O que você marcar será enviado quando a conexão voltar.`:'Não foi possível carregar os dados da obra.')}}
function realtime(){
  sb.channel('obra').on('postgres_changes',{event:'*',schema:'public',table:'liberacoes'},p=>{
      if(p.eventType==='DELETE')delete LIB[p.old.id];else if(p.new.item&&byId[p.new.setor])LIB[p.new.id]=fromRow(p.new);renderAll()})
    .on('postgres_changes',{event:'*',schema:'public',table:'comentarios'},p=>{
      const id=(p.new&&p.new.id)||(p.old&&p.old.id);CMS=CMS.filter(c=>c.id!==id);
      if(p.eventType!=='DELETE'&&byId[p.new.setor])CMS.push(cRow(p.new));tab==='mapa'?(renderSide(),renderLeft()):0})
    .on('postgres_changes',{event:'*',schema:'public',table:'ncs'},p=>{
      if(p.eventType==='DELETE')delete NCS[p.old.id];else NCS[p.new.id]=nRow(p.new);renderAll()})
    .subscribe()}

// =====================================================================
//  Escrita
// =====================================================================
function setStatus(sid,vid,iid,st,force){if(!canWrite)return;
  const k=key(sid,vid,iid),cur=LIB[k]||{};const nst=cur.st===st?null:st,now=Date.now();
  const nc0=ncOpen(sid,vid,iid);
  // desmarcar um NC que já tem NC registrada com dados: pergunta antes, para não apagar sem querer
  if(!force&&nc0&&!nst&&ncTemDados(nc0)){ncDesmarcarDlg(sid,vid,iid,nc0);return}
  const ncLab=nc0?ncNum(nc0):'',undo={k,prev:LIB[k]?{...LIB[k]}:null,nc:nc0?{...nc0}:null,ncNew:null};
  const doc={s:sid,v:vid,i:iid,st:nst,obs:cur.obs||'',by:ME,at:now};LIB[k]=doc;
  send({t:'upsert',tb:'liberacoes',rows:[{id:k,setor:sid,servico:vid,item:iid,st:nst,obs:doc.obs,por:ME,em:now}]});
  const cm={id:uuid(),setor:sid,servico:vid,item:iid,tipo:'status',st:nst,texto:doc.obs,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});
  const nc=ncOpen(sid,vid,iid);let ask=null;
  if(nst==='NC'&&!nc){const n={id:uuid(),setor:sid,servico:vid,item:iid,descricao:doc.obs,acao:'',responsavel:'',prazo:null,status:'Aberta',aberta_em:now,resolvida_em:null,reverificacao:null,por:ME,em:now};
    NCS[n.id]=n;send({t:'upsert',tb:'ncs',rows:[n]});ask='antes';undo.ncNew=n.id}
  else if(nc&&(nst==='C'||nst==='NA')){const patch={status:'Resolvida',resolvida_em:now,reverificacao:today(),em:now};Object.assign(nc,patch);send({t:'update',tb:'ncs',id:nc.id,patch});if(nst==='C')ask='depois'}
  else if(nc&&!nst){delete NCS[nc.id];send({t:'delete',tb:'ncs',id:nc.id})}
  renderAll();
  if(cur.st&&(!nst||(nc&&nst!=='NC'))){const it=(svcById[vid]?.itens||[]).find(x=>x.id===iid);
    undoToast(`${it?'“'+it.n+'”: ':''}${!nst?'marcação '+cur.st+' retirada':'marcado '+nst}${nc&&!nst?' e '+ncLab+' excluída':nc&&nst!=='NC'?' e '+ncLab+' resolvida':''}.`,()=>undoStatus(undo))}
  return ask}
// a NC tem informação que se perderia? (ação, responsável, prazo, correção, ou foi aberta há mais de 10 min)
const ncTemDados=n=>!!(n.acao||n.responsavel||n.prazo||n.correcao||n.corrigida_em||(Date.now()-(n.aberta_em||0)>10*60*1000));
function ncDesmarcarDlg(sid,vid,iid,nc){
  openDlg('Desmarcar NC?',`<p>Este item tem a <b>${ncNum(nc)}</b> aberta${nc.acao?' com ação exigida':''}${nc.responsavel?', responsável '+esc(nc.responsavel):''}${nc.prazo?', prazo '+fmtD(nc.prazo):''}.</p>
    <p class="meta">Se o problema foi corrigido, marque o item como <b>C</b>: a NC fica registrada como resolvida no histórico. Excluir apaga a NC como se nunca tivesse existido.</p>`,
    `<button class="btn" id="ndX">Cancelar</button><button class="btn danger" id="ndDel">Excluir a NC</button><button class="btn pri" id="ndC">Item corrigido: marcar C</button>`);
  $('ndX').onclick=closeDlg;$('ndC').onclick=()=>{closeDlg();setStatus(sid,vid,iid,'C',true)};
  $('ndDel').onclick=e=>{if(!armBtn(e.currentTarget,'Toque de novo para excluir'))return;closeDlg();setStatus(sid,vid,iid,'NC',true)}}
function undoStatus(u){const now=Date.now(),p=u.prev,[sid,vid,iid]=[p?p.s:u.nc?.setor,p?p.v:u.nc?.servico,p?p.i:u.nc?.item];
  if(p){LIB[u.k]={...p,by:ME,at:now};send({t:'upsert',tb:'liberacoes',rows:[{id:u.k,setor:p.s,servico:p.v,item:p.i,st:p.st??null,obs:p.obs||'',por:ME,em:now}]});
    const cm={id:uuid(),setor:p.s,servico:p.v,item:p.i,tipo:'status',st:p.st??null,texto:'Desfeito',por:ME,em:now};CMS.push(cRow(cm));send({t:'upsert',tb:'comentarios',rows:[cm],ign:true})}
  if(u.ncNew&&NCS[u.ncNew]){delete NCS[u.ncNew];send({t:'delete',tb:'ncs',id:u.ncNew})}
  if(u.nc){const old=u.nc;NCS[old.id]=old;
    const row={};['id','setor','servico','item','descricao','acao','responsavel','prazo','status','aberta_em','resolvida_em','reverificacao','por','em','px','py','corrigida_em','corrigida_por','correcao','recusas','numero'].forEach(f=>{if(old[f]!==undefined)row[f]=old[f]});
    send({t:'upsert',tb:'ncs',rows:[row]})}
  renderAll();toast('Desfeito.')}
// re-desenhar a tela não apaga o que está sendo digitado (observação, comentário, campos da NC)
let KEEPD=0;
function keepTyping(fn){if(KEEPD)return fn();KEEPD++;let snap=[];
  try{const ae=document.activeElement;
    document.querySelectorAll('#side input[type=text],#side textarea,#side input:not([type]),#left input[type=text],#left textarea,#vis input[type=text],#vis textarea,#peek input[type=text],#peek textarea').forEach(el=>{
      const dirty=el.value!==el.defaultValue,foc=el===ae;if(!dirty&&!foc)return;const k=fieldKey(el);if(!k)return;
      snap.push({k,v:el.value,dirty,foc,ss:foc?el.selectionStart:null,se:foc?el.selectionEnd:null})})}catch(e){snap=[]}
  try{return fn()}finally{KEEPD--;if(snap.length)snap.forEach(o=>{const el=findField(o.k);if(!el)return;if(o.dirty&&el.value===el.defaultValue)el.value=o.v;
    if(o.foc&&document.activeElement!==el){try{el.focus({preventScroll:true});if(o.ss!=null)el.setSelectionRange(o.ss,o.se)}catch(e){}}})}}
function fieldKey(el){const it=el.closest('[data-i]'),box=el.closest('#side,#left,#vis,#peek');if(!box)return null;
  const at=[...el.attributes].filter(a=>a.name.startsWith('data-')||a.name==='id'||a.name==='name').map(a=>a.name+'='+a.value).join('&');
  return box.id+'|'+(it?(it.dataset.v||'')+'/'+it.dataset.i:'')+'|'+el.tagName+'|'+at}
function findField(k){const [bid,it,tag]=k.split('|'),box=$(bid);if(!box)return null;return [...box.querySelectorAll(tag)].find(e=>fieldKey(e)===k)||null}
function undoToast(t,fn,ms=9000){const box=$('toasts');if(!box)return;const el=document.createElement('div');el.className='toast undo';el.setAttribute('role','status');
  el.innerHTML=`<span>${esc(t)}</span><button class="undob">Desfazer</button>`;box.appendChild(el);while(box.children.length>3)box.firstChild.remove();
  requestAnimationFrame(()=>el.classList.add('on'));const k=()=>{el.classList.remove('on');setTimeout(()=>el.remove(),300)};const tm=setTimeout(k,ms);
  el.querySelector('.undob').onclick=ev=>{ev.stopPropagation();clearTimeout(tm);k();fn()}}
// botão que pede um segundo toque para confirmar
function armBtn(b,msg){if(b.dataset.arm)return true;const t0=b.textContent;b.dataset.arm=1;b.classList.add('arm');b.textContent=msg;setTimeout(()=>{if(!b.isConnected)return;delete b.dataset.arm;b.classList.remove('arm');b.textContent=t0},4000);return false}
function allNA(sid,vid){if(!canWrite)return;const v=svcById[vid],now=Date.now();
  const its=v.itens.filter(it=>!rec(sid,vid,it.id).st);if(!its.length)return;
  const prev=its.map(it=>[key(sid,vid,it.id),LIB[key(sid,vid,it.id)]?{...LIB[key(sid,vid,it.id)]}:null,it.id]);
  setTimeout(()=>undoToast(`${its.length} ite${its.length>1?'ns marcados':'m marcado'} como NA em ${v.n}.`,()=>undoBulk(sid,vid,prev)),50);
  const rows=its.map(it=>{const k=key(sid,vid,it.id);LIB[k]={s:sid,v:vid,i:it.id,st:'NA',obs:'Não se aplica a este ambiente',by:ME,at:now};return{id:k,setor:sid,servico:vid,item:it.id,st:'NA',obs:'Não se aplica a este ambiente',por:ME,em:now}});
  send({t:'upsert',tb:'liberacoes',rows});
  const cm={id:uuid(),setor:sid,servico:vid,item:null,tipo:'status',st:'NA',texto:`Serviço não se aplica a este ambiente (${rows.length} itens)`,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});renderAll()}
function undoBulk(sid,vid,prev){const now=Date.now();const rows=prev.map(([k,p,iid])=>{if(p)LIB[k]={...p,by:ME,at:now};else delete LIB[k];return{id:k,setor:sid,servico:vid,item:iid,st:p?p.st??null:null,obs:p?p.obs||'':'',por:ME,em:now}});
  send({t:'upsert',tb:'liberacoes',rows});const cm={id:uuid(),setor:sid,servico:vid,item:null,tipo:'status',st:null,texto:`Desfeito: ${rows.length} item(ns) voltaram a pendente`,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});renderAll();toast('Desfeito.')}
function setObs(sid,vid,iid,obs){if(!canWrite)return;
  const k=key(sid,vid,iid),cur=LIB[k]||{};if((cur.obs||'')===obs)return;const now=Date.now();
  LIB[k]={s:sid,v:vid,i:iid,st:cur.st||null,obs,by:ME,at:now};
  send({t:'upsert',tb:'liberacoes',rows:[{id:k,setor:sid,servico:vid,item:iid,st:cur.st||null,obs,por:ME,em:now}]});
  const nc=ncOpen(sid,vid,iid);if(nc){nc.descricao=obs;send({t:'update',tb:'ncs',id:nc.id,patch:{descricao:obs,em:now}})}
  renderLeft()}
function setNC(id,field,val){const n=NCS[id];if(!n||(n[field]||'')===val)return;n[field]=val||(field==='prazo'?null:'');
  send({t:'update',tb:'ncs',id,patch:{[field]:n[field],em:Date.now()}});renderLeft();renderKpis()}
function sendComment(){if(!canWrite)return;const t=($('ctx')?.value||'').trim();if(!t)return;
  const cm={id:uuid(),setor:sel,servico:draft.v||null,item:draft.i||null,tipo:'nota',texto:t,por:ME,em:Date.now()};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});draft.t='';cmOpen=false;renderSide()}
function sendPhoto(blob,ctx,note,meta){if(!canWrite&&!(isEmp()&&ctx.fase==='depois'))return;meta=meta||{};
  const d=new Date(),ymd=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const path=`${ctx.s}/${ctx.v||'geral'}${ctx.i?'-'+ctx.i:''}_${ymd}_${Date.now()}${ctx.fase?'_'+ctx.fase:''}.jpg`;
  localImg[path]=URL.createObjectURL(blob);
  const row={id:meta.id||uuid(),setor:ctx.s,servico:ctx.v||null,item:ctx.i||null,tipo:'nota',texto:note||'',foto:path,fase:ctx.fase||null,por:ME,em:Date.now()};
  if(meta.lat!=null){row.lat=meta.lat;row.lng=meta.lng;row.gps_prec=meta.acc}if(meta.foto_em)row.foto_em=meta.foto_em;
  CMS.push(cRow(row));send({t:'photo',path,blob,row,emp:ctx.fase==='depois'});renderSide();renderLeft()}
async function delPhoto(c){if(!canWrite)return;CMS=CMS.filter(x=>x!==c);
  if(c.t){CMS.push({...c,f:null});send({t:'update',tb:'comentarios',id:c.id,patch:{foto:null}})}else send({t:'delete',tb:'comentarios',id:c.id});
  send({t:'rmfile',path:c.f})}

// =====================================================================
//  Editor de foto: marcação + carimbo
// =====================================================================
let ED=null;
const fileIn=$('file'),camIn=$('cam');let capCtx=null;
function capture(ctx,useCam){if(!canWrite&&!(isEmp()&&ctx.fase==='depois'))return;capCtx=ctx;(useCam?camIn:fileIn).click()}
async function onFiles(e){const fs=[...e.target.files];e.target.value='';if(!fs.length||!capCtx)return;openEditor(fs,capCtx)}
fileIn.addEventListener('change',onFiles);camIn.addEventListener('change',onFiles);
// localização (GPS) e data de captura para o carimbo
let GEO=null;
function geoStart(){if(!navigator.geolocation)return Promise.resolve(null);if(GEO&&GEO.at&&Date.now()-GEO.at<120000)return Promise.resolve(GEO);
  if(geoStart.p)return geoStart.p;
  geoStart.p=new Promise(res=>{navigator.geolocation.getCurrentPosition(p=>{GEO={lat:+p.coords.latitude.toFixed(6),lng:+p.coords.longitude.toFixed(6),acc:Math.round(p.coords.accuracy),at:Date.now()};geoStart.p=null;res(GEO)},
    ()=>{geoStart.p=null;res(GEO&&Date.now()-GEO.at<600000?GEO:null)},{enableHighAccuracy:true,timeout:12000,maximumAge:120000})});return geoStart.p}
async function geoWait(ms){const g=geoStart();return Promise.race([g,new Promise(r=>setTimeout(()=>r(GEO&&Date.now()-GEO.at<600000?GEO:null),ms))])}
// data em que a foto foi tirada: EXIF DateTimeOriginal (JPEG) ou data do arquivo
async function shotTime(f){try{const b=new DataView(await f.slice(0,262144).arrayBuffer());if(b.getUint16(0)!==0xFFD8)throw 0;let o=2;
  while(o<b.byteLength-4){const m=b.getUint16(o),len=b.getUint16(o+2);if(m===0xFFE1&&b.getUint32(o+4)===0x45786966){const t=o+10,le=b.getUint16(t)===0x4949,u16=x=>b.getUint16(x,le),u32=x=>b.getUint32(x,le);
      const ifd=(off,tag)=>{const n=u16(t+off);for(let k=0;k<n;k++){const e=t+off+2+k*12;if(u16(e)===tag)return e}return 0};
      const ex=ifd(u32(t+4),0x8769);if(!ex)break;const d=ifd(u32(ex+8),0x9003)||ifd(u32(ex+8),0x9004);if(!d)break;
      let str='';const p=t+u32(d+8);for(let k=0;k<19;k++)str+=String.fromCharCode(b.getUint8(p+k));
      const m2=str.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);if(m2)return new Date(+m2[1],m2[2]-1,+m2[3],+m2[4],+m2[5],+m2[6]).getTime();break}
    if((m&0xFF00)!==0xFF00)break;o+=2+len}}catch(e){}return f.lastModified||Date.now()}
const ED0={};
async function openEditor(files,ctx){ED={files,k:0,ctx,shapes:[],tool:ED0.tool||'circ',cor:ED0.cor||'#ff1744',img:null};geoStart();$('ed').hidden=false;$('edall').hidden=files.length<2;await edLoad()}
async function edLoad(){const f=ED.files[ED.k];ED.shapes=[];ED.img=null;$('edok').disabled=true;$('ednote').value='';
  const s=byId[ED.ctx.s];$('edt').textContent=`${ED.files.length>1?`Foto ${ED.k+1} de ${ED.files.length} · `:''}${s?s.n:''} · ${label(ED.ctx.v,ED.ctx.i)}${ED.ctx.fase?(ED.ctx.fase==='antes'?' · foto da NC':' · foto da correção'):''}`;
  try{ED.img=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){const u=URL.createObjectURL(f);ED.img=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u})}
  const k=Math.min(1,1920/Math.max(ED.img.width,ED.img.height));const cv=$('edcv');cv.width=Math.round(ED.img.width*k);cv.height=Math.round(ED.img.height*k);edFit();edDraw();$('edok').disabled=false}
function edFit(){if(!ED||!ED.img)return;const c=$('edc').getBoundingClientRect(),cv=$('edcv');const k=Math.min(c.width/cv.width,c.height/cv.height);cv.style.width=Math.floor(cv.width*k)+'px';cv.style.height=Math.floor(cv.height*k)+'px'}
addEventListener('resize',edFit);
function drawShapes(g,shapes,W){g.lineCap='round';g.lineJoin='round';
  for(const sh of shapes){g.strokeStyle=sh.c||'#ff1744';g.lineWidth=Math.max(4,W*.006);g.beginPath();
    if(sh.t==='txt'){const fs=Math.max(22,W*.035);g.font=`bold ${fs}px Arial,sans-serif`;g.textBaseline='middle';g.lineWidth=Math.max(3,fs*.16);g.strokeStyle=sh.c==='#ffffff'||sh.c==='#ffd600'?'rgba(0,0,0,.85)':'#fff';g.strokeText(sh.s,sh.a[0],sh.a[1]);g.fillStyle=sh.c||'#ff1744';g.fillText(sh.s,sh.a[0],sh.a[1]);continue}
    if(sh.t==='circ'){const cx=(sh.a[0]+sh.b[0])/2,cy=(sh.a[1]+sh.b[1])/2,rx=Math.abs(sh.b[0]-sh.a[0])/2,ry=Math.abs(sh.b[1]-sh.a[1])/2;g.ellipse(cx,cy,Math.max(rx,2),Math.max(ry,2),0,0,Math.PI*2);g.stroke()}
    else if(sh.t==='seta'){const[x1,y1]=sh.a,[x2,y2]=sh.b,an=Math.atan2(y2-y1,x2-x1),h=Math.max(18,W*.025);g.moveTo(x1,y1);g.lineTo(x2,y2);g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(an-.45),y2-h*Math.sin(an-.45));g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(an+.45),y2-h*Math.sin(an+.45));g.stroke()}
    else{sh.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}}}
function edDraw(){if(!ED||!ED.img)return;const cv=$('edcv'),g=cv.getContext('2d');g.drawImage(ED.img,0,0,cv.width,cv.height);drawShapes(g,ED.shapes,cv.width)}
function edPt(e){const cv=$('edcv'),r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
{const cv=$('edcv');let cur=null;
 cv.addEventListener('pointerdown',e=>{if(!ED||!ED.img)return;cv.setPointerCapture(e.pointerId);const p=edPt(e);if(ED.tool==='txt'){const t=$('edtxt').value.trim();if(!t){$('edtxt').focus();$('edtxt').placeholder='Primeiro digite o texto aqui';return}ED.shapes.push({t:'txt',a:p,s:t,c:ED.cor});edDraw();return}
   cur=ED.tool==='livre'?{t:'livre',p:[p],c:ED.cor}:{t:ED.tool,a:p,b:p,c:ED.cor};ED.shapes.push(cur);edDraw()});
 cv.addEventListener('pointermove',e=>{if(!cur)return;const p=edPt(e);if(cur.t==='livre')cur.p.push(p);else cur.b=p;edDraw()});
 const end=()=>{if(cur&&cur.t!=='livre'&&Math.hypot(cur.b[0]-cur.a[0],cur.b[1]-cur.a[1])<8)ED.shapes.pop();cur=null;ED&&edDraw()};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}
document.querySelectorAll('#ed [data-tool]').forEach(b=>b.onclick=()=>{ED.tool=ED0.tool=b.dataset.tool;document.querySelectorAll('#ed [data-tool]').forEach(x=>x.setAttribute('aria-pressed',x===b));$('edtxt').hidden=ED.tool!=='txt';if(ED.tool==='txt')$('edtxt').focus()});
document.querySelectorAll('#ed [data-cor]').forEach(b=>b.onclick=()=>{ED.cor=ED0.cor=b.dataset.cor;document.querySelectorAll('#ed [data-cor]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('edundo').onclick=()=>{ED.shapes.pop();edDraw()};
$('edcancel').onclick=()=>{$('ed').hidden=true;ED=null};
const gpsTxt=c=>c.lat!=null?`<div class="rw">GPS ${String(c.lat).replace('.',',')}; ${String(c.lng).replace('.',',')} (±${c.acc} m)${c.fem&&Math.abs(c.fem-c.at)>9e5?' · tirada em '+fmt(c.fem):''}</div>`:'';
const dtx=ms=>{const d=new Date(ms);return `${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`};
function stamp(cv,ctx,note,meta){meta=meta||{};const g=cv.getContext('2d'),W=cv.width,H=cv.height,fs=Math.max(15,Math.round(W*.016)),lh=fs*1.3;
  const s=byId[ctx.s],now=Date.now(),shot=meta.foto_em||now,old=Math.abs(now-shot)>15*60000;
  const gps=meta.lat!=null?`GPS ${String(meta.lat).replace('.',',')}; ${String(meta.lng).replace('.',',')} (±${meta.acc} m)`:'GPS indisponível';
  const lines=[`${old?'Tirada em '+dtx(shot)+' · enviada em '+dtx(now):dtx(shot)} · ${ME||''}${isEmp()?' (empreiteira)':''}`,`${gps} · registro ${String(meta.id||'').slice(0,8).toUpperCase()}`,`${s?s.n:''} — ${s?viewName(s.v):''}`,
    `${label(ctx.v,ctx.i)}${ctx.fase?(ctx.fase==='antes'?' · NC (antes)':' · correção (depois)'):''}`,...(note?[note]:[])];
  const bh=lines.length*lh+fs*.8;g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,H-bh,W,bh);g.fillStyle='#fff';g.font=`600 ${fs}px Arial,sans-serif`;g.textBaseline='top';
  lines.forEach((l,i)=>{let t=l;while(g.measureText(t).width>W*.78&&t.length>4)t=t.slice(0,-2);if(t!==l)t+='…';g.fillText(t,fs*.6,H-bh+fs*.4+i*lh)});
  g.font=`${Math.round(fs*.8)}px Arial,sans-serif`;g.textAlign='right';g.fillText(O.tituloCurto||'Mapa da Obra',W-fs*.6,H-bh+fs*.4);g.textAlign='left'}
async function edFinish(withShapes){const cv=document.createElement('canvas'),src=$('edcv');cv.width=src.width;cv.height=src.height;const g=cv.getContext('2d');
  g.drawImage(ED.img,0,0,cv.width,cv.height);if(withShapes)drawShapes(g,ED.shapes,cv.width);const note=$('ednote').value.trim();
  const geo=await geoWait(4000),meta={id:uuid(),foto_em:await shotTime(ED.files[ED.k])};if(geo){meta.lat=geo.lat;meta.lng=geo.lng;meta.acc=geo.acc}
  stamp(cv,ED.ctx,note,meta);
  const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.82));sendPhoto(blob,ED.ctx,note,meta)}
$('edok').onclick=async()=>{if(!ED||!ED.img)return;$('edok').disabled=true;await edFinish(true);ED.k++;if(ED.k<ED.files.length)await edLoad();else{$('ed').hidden=true;ED=null}};
$('edall').onclick=async()=>{await edFinish(true);ED.k++;while(ED.k<ED.files.length){await edLoad();await edFinish(false);ED.k++}$('ed').hidden=true;ED=null};

// =====================================================================
//  Visualizador de foto
// =====================================================================
function openRenders(id,i){const s=byId[id];if(!s||!s.renders||!s.renders.length)return;
  LB={list:s.renders.map((f,k)=>({url:f,cap:`${s.n} — imagem ${k+1} de ${s.renders.length} do conceito aprovado (ilustrativa)`})),i:i||0};showLB()}
function showLB(){const c=LB.list[LB.i];if(!c){closeLB();return}$('lb').hidden=false;
  if(c.url){$('lbref').innerHTML='';$('lbimg').src=c.url;$('lbcap').textContent=c.cap;$('lbn').textContent=(LB.i+1)+' de '+LB.list.length;$('lbprev').disabled=LB.i<=0;$('lbnext').disabled=LB.i>=LB.list.length-1;$('lbopen').href=c.url;$('lbdel').hidden=true;$('lbclose').focus();return}
  $('lbimg').src=photoUrl(c.f);
  $('lbcap').innerHTML=esc([label(c.v,c.i),c.fase?(c.fase==='antes'?'NC (antes)':'Correção (depois)'):'',c.t,c.by||'',fmt(c.at)].filter(Boolean).join(' · '))+(c.lat!=null?` · <a href="https://www.google.com/maps?q=${c.lat},${c.lng}" target="_blank" rel="noopener">📍 local da foto (±${c.acc} m)</a>`:'');
  $('lbn').textContent=(LB.i+1)+' de '+LB.list.length;$('lbprev').disabled=LB.i<=0;$('lbnext').disabled=LB.i>=LB.list.length-1;$('lbopen').href=photoUrl(c.f);
  const d=$('lbdel');d.hidden=!canWrite;d.classList.remove('arm');d.textContent='Excluir foto';d.disabled=false;
  $('lbref').innerHTML=c.v&&canWrite&&!TREINO?`<button class="c" data-ref="certo" aria-pressed="${c.ref==='certo'}" title="Usar como exemplo de serviço bem feito">✓ Exemplo certo</button><button class="e" data-ref="errado" aria-pressed="${c.ref==='errado'}" title="Usar como exemplo de NC">✗ Exemplo de NC</button>`:(c.ref?`<span class="meta">${c.ref==='certo'?'✓ exemplo certo':'✗ exemplo de NC'}</span>`:'');$('lbclose').focus()}
$('lbref').addEventListener('click',e=>{const b=e.target.closest('[data-ref]');if(!b||!LB)return;const c=LB.list[LB.i];if(!c||!c.id)return;const nr=c.ref===b.dataset.ref?null:b.dataset.ref;c.ref=nr;const m=CMS.find(x=>x.id===c.id);if(m)m.ref=nr;send({t:'update',tb:'comentarios',id:c.id,patch:{ref:nr}});showLB();banner(nr?'Foto marcada como exemplo '+(nr==='certo'?'certo':'de NC')+'. Ela aparece no “Como fazer” do serviço.':'')})
function closeLB(){$('lb').hidden=true;$('lbimg').src='';LB=null}
$('lbclose').onclick=closeLB;$('lbprev').onclick=()=>{LB.i--;showLB()};$('lbnext').onclick=()=>{LB.i++;showLB()};
$('lbdel').onclick=()=>{if(!canWrite||!LB||LB.list[LB.i].url)return;const d=$('lbdel');if(!d.classList.contains('arm')){d.classList.add('arm');d.textContent='Confirmar exclusão';return}
  const c=LB.list[LB.i];delPhoto(c);LB.list.splice(LB.i,1);if(LB.i>=LB.list.length)LB.i--;renderSide();LB.list.length?showLB():closeLB()};
$('lb').addEventListener('click',e=>{if(e.target.id==='lb')closeLB()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(LB)closeLB();else if(!$('dlg').hidden)closeDlg()}
  if(!LB)return;if(e.key==='ArrowLeft'&&LB.i>0){LB.i--;showLB()}if(e.key==='ArrowRight'&&LB.i<LB.list.length-1){LB.i++;showLB()}});

// =====================================================================
//  Diálogos: lote, recebimento, relatórios
// =====================================================================
function openDlg(title,body,foot,wide){$('dbox').classList.remove('tourbox');$('dbox').classList.toggle('wide',!!wide);$('dbox').classList.toggle('full',wide==='full');$('dbox').innerHTML=`<header><h2>${title}</h2><button class="btn" id="dx" aria-label="Fechar">✕</button></header><div class="dbody">${body}</div><div class="dfoot">${foot}</div>`;$('dlg').hidden=false;$('dx').onclick=closeDlg;const f=$('dbox').querySelector('input,select,button:not(#dx)');f&&f.focus()}
function closeDlg(){$('dlg').hidden=true;$('dbox').innerHTML='';$('dbox').classList.remove('wide','full');if(typeof TL!=='undefined')TL=null}
$('dlg').addEventListener('click',e=>{if(e.target.id==='dlg')closeDlg()});
// --- lote ---
function openLote(){
  const vOpts=`<option value="*">Todas as plantas</option>`+VIEWS.map(v=>`<option value="${v.id}" ${v.id===view?'selected':''}>${esc(v.n)}</option>`).join('');
  openDlg('Liberar em lote',`<p class="meta" style="margin:0">Marque o mesmo resultado em vários ambientes de uma vez. Itens que estão em NC não são alterados (precisam ser verificados um a um).</p>
   <div class="ad" style="margin:0"><label>Planta<select id="lV">${vOpts}</select></label><label>Serviço<select id="lS">${SVC.map(v=>`<option value="${v.id}">${ixOf(v)}. ${esc(v.n)}</option>`).join('')}</select></label></div>
   <fieldset><legend>Itens <button class="lnk" data-all="lI">marcar todos</button> · <button class="lnk" data-none="lI">nenhum</button></legend><div class="chk" id="lI"></div></fieldset>
   <fieldset><legend>Ambientes <button class="lnk" data-all="lA">marcar todos</button> · <button class="lnk" data-none="lA">nenhum</button></legend><div class="chk" id="lA"></div></fieldset>
   <div class="ad" style="margin:0"><label>Resultado<select id="lR"><option value="C">C — Conforme</option><option value="NA">NA — Não se aplica</option></select></label><label>Observação (opcional)<input type="text" id="lO"></label></div>`,
   `<span class="meta" id="lsum" style="flex:1"></span><button class="btn" id="lc">Cancelar</button><button class="btn pri" id="lok">Aplicar</button>`);
  const fill=()=>{const vid=$('lS').value,vv=$('lV').value,v=svcById[vid];
    $('lI').innerHTML=v.itens.map((it,k)=>`<label><input type="checkbox" value="${it.id}"> ${ixOf(v)}.${k+1} ${esc(it.n)}</label>`).join('');
    $('lA').innerHTML=SECTORS.filter(s=>(vv==='*'||s.v===vv)&&svcsOf(s).includes(v)).map(s=>`<label><input type="checkbox" value="${s.id}"> ${esc(s.n)}${vv==='*'?` <span class="meta">(${esc(viewName(s.v))})</span>`:''}</label>`).join('')||'<span class="meta">Nenhum ambiente com este serviço.</span>';sum()};
  const sum=()=>{const n=[...$('lI').querySelectorAll(':checked')].length,a=[...$('lA').querySelectorAll(':checked')].length;$('lsum').textContent=`${n} item(ns) × ${a} ambiente(s)`};
  $('lV').onchange=fill;$('lS').onchange=fill;$('dbox').addEventListener('change',sum);
  $('dbox').addEventListener('click',e=>{const a=e.target.dataset.all||e.target.dataset.none;if(!a)return;$(a).querySelectorAll('input').forEach(x=>x.checked=!!e.target.dataset.all);sum()});
  $('lc').onclick=closeDlg;
  $('lok').onclick=()=>{const vid=$('lS').value,st=$('lR').value,obs=$('lO').value.trim(),its=[...$('lI').querySelectorAll(':checked')].map(x=>x.value),amb=[...$('lA').querySelectorAll(':checked')].map(x=>x.value);
    if(!its.length||!amb.length){$('lsum').textContent='Escolha ao menos um item e um ambiente.';return}
    const now=Date.now(),rows=[],cms=[];let skip=0;
    for(const sid of amb){let n=0;for(const iid of its){const k=key(sid,vid,iid);if(rec(sid,vid,iid).st==='NC'){skip++;continue}
      LIB[k]={s:sid,v:vid,i:iid,st,obs,by:ME,at:now};rows.push({id:k,setor:sid,servico:vid,item:iid,st,obs,por:ME,em:now});n++}
      if(n)cms.push({id:uuid(),setor:sid,servico:vid,item:null,tipo:'status',st,texto:`Liberação em lote: ${n} item(ns) de ${svcName(vid)}${obs?' — '+obs:''}`,por:ME,em:now})}
    for(let i=0;i<rows.length;i+=500)send({t:'upsert',tb:'liberacoes',rows:rows.slice(i,i+500)});
    if(cms.length){cms.forEach(c=>CMS.push(cRow(c)));send({t:'upsert',tb:'comentarios',rows:cms,ign:true})}
    closeDlg();renderAll();banner(`${rows.length} itens marcados como ${st}${skip?` · ${skip} em NC não foram alterados`:''}.`);setTimeout(()=>{if(/marcados como/.test($('banner').textContent))banner('')},6000)};
  fill()}
// --- recebimento ---
function sigPad(cv){const g=cv.getContext('2d');let dn=false,used=false;const fit=()=>{const r=cv.getBoundingClientRect();cv.width=r.width*2;cv.height=r.height*2;g.lineWidth=4;g.lineCap='round';g.strokeStyle='#0b1a33'};fit();
  const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*2,(e.clientY-r.top)*2]};
  cv.onpointerdown=e=>{dn=true;used=true;cv.setPointerCapture(e.pointerId);g.beginPath();g.moveTo(...pt(e))};cv.onpointermove=e=>{if(!dn)return;g.lineTo(...pt(e));g.stroke()};cv.onpointerup=cv.onpointercancel=()=>dn=false;
  return{clear(){g.clearRect(0,0,cv.width,cv.height);used=false},data(){if(!used)return null;const c=document.createElement('canvas');c.width=cv.width/2;c.height=cv.height/2;c.getContext('2d').drawImage(cv,0,0,c.width,c.height);return c.toDataURL('image/png')}}}
function openRec(){const s=byId[sel];
  openDlg('Registrar recebimento — '+esc(s.n),`<p class="meta" style="margin:0">Todos os itens deste ambiente estão liberados (C ou NA). O recebimento fica registrado com as assinaturas e entra na FVS.</p>
   <label>Data do recebimento<input type="date" id="rD" value="${today()}"></label>
   <fieldset><legend>Fiscal</legend><label>Nome<input type="text" id="rFn" value="${esc(ME)}"></label><canvas class="sig" id="rFs" aria-label="Assinatura do fiscal"></canvas><button class="lnk" id="rFc">limpar assinatura</button></fieldset>
   <fieldset><legend>Responsável da empreiteira</legend><label>Nome<input type="text" id="rEn"></label><canvas class="sig" id="rEs" aria-label="Assinatura da empreiteira"></canvas><button class="lnk" id="rEc">limpar assinatura</button></fieldset>
   <label>Observação (opcional)<input type="text" id="rO"></label>`,`<span class="meta" id="rmsg" style="flex:1"></span><button class="btn" id="rc">Cancelar</button><button class="btn pri" id="rok">Registrar recebimento</button>`);
  const pf=sigPad($('rFs')),pe=sigPad($('rEs'));$('rFc').onclick=()=>pf.clear();$('rEc').onclick=()=>pe.clear();$('rc').onclick=closeDlg;
  $('rok').onclick=()=>{const fn=$('rFn').value.trim(),en=$('rEn').value.trim(),fa=pf.data(),ea=pe.data();
    if(!fn||!en||!fa||!ea){$('rmsg').textContent='Preencha os dois nomes e as duas assinaturas.';return}
    const r={setor:s.id,fiscal_nome:fn,fiscal_assinatura:fa,emp_nome:en,emp_assinatura:ea,data:$('rD').value||today(),obs:$('rO').value.trim(),por:ME,em:Date.now()};
    REC[s.id]=r;send({t:'upsert',tb:'recebimentos',rows:[r]});
    const cm={id:uuid(),setor:s.id,servico:null,item:null,tipo:'nota',texto:`Ambiente recebido em ${fmtD(r.data)} — fiscal ${fn}, empreiteira ${en}`,por:ME,em:r.em};CMS.push(cRow(cm));send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});
    closeDlg();renderAll()}}
// --- modo vistoria ---
const VORD=Object.fromEntries(VIEWS.map((v,i)=>[v.id,i]));
const pendOf=(s,v)=>v.itens.filter(it=>{const st=rec(s.id,v.id,it.id).st;return !st||st==='NC'}).length;
function visList(vid,vv,onlyP){const v=svcById[vid];
  return SECTORS.filter(s=>(vv==='*'||s.v===vv)&&svcsOf(s).includes(v)&&(!onlyP||pendOf(s,v)))
    .sort((a,b)=>VORD[a.v]-VORD[b.v]||Math.round(a.y/110)-Math.round(b.y/110)||a.x-b.x).map(s=>s.id)}
function openVisDlg(){if(!canWrite)return;
  const curV=[...open][0]||(mode!=='geral'?mode:SVC[0].id);
  openDlg('Modo vistoria',`<p class="meta" style="margin:0">Escolha um serviço. O app passa de ambiente em ambiente, na ordem da planta, com botões grandes para marcar C, NC ou NA, tirar foto e ditar a observação.</p>
   <label>Serviço<select id="vS">${SVC.map(v=>`<option value="${v.id}" ${v.id===curV?'selected':''}>${ixOf(v)}. ${esc(v.n)}</option>`).join('')}</select></label>
   <label>Planta<select id="vV"><option value="*">Todas as plantas</option>${VIEWS.map(v=>`<option value="${v.id}" ${v.id===view?'selected':''}>${esc(v.n)}</option>`).join('')}</select></label>
   <label class="ck"><input type="checkbox" id="vP" checked> Só ambientes com itens pendentes ou em NC</label>
   <div class="vinfo" id="vN"></div>`,`<button class="btn" id="vc">Cancelar</button><button class="btn pri" id="vok">Começar vistoria</button>`);
  const upd=()=>{const L=visList($('vS').value,$('vV').value,$('vP').checked);$('vN').innerHTML=L.length?`<b>${L.length}</b> ambiente${L.length>1?'s':''} para vistoriar, começando por <b>${esc(byId[L[0]].n)}</b>.`:'Nenhum ambiente pendente neste serviço e planta.';$('vok').disabled=!L.length};
  ['vS','vV','vP'].forEach(id=>$(id).onchange=upd);upd();$('vc').onclick=closeDlg;
  $('vok').onclick=()=>{const vid=$('vS').value,L=visList(vid,$('vV').value,$('vP').checked);if(!L.length)return;closeDlg();startVis(vid,L)}}
function startVis(vid,list){VI={v:vid,list,k:Math.max(0,list.indexOf(sel)),end:false,t0:Date.now()};
  $('vis').hidden=false;document.body.classList.add('visopen');goVis(VI.k)}
function goVis(k){if(!VI)return;VI.end=k>=VI.list.length;VI.k=Math.max(0,Math.min(k,VI.list.length-1));
  if(VI.end){renderVis();$('vbody').scrollTop=0;return}
  const id=VI.list[VI.k];if(sel!==id)select(id,false);else renderVis();$('vbody').scrollTop=0;
  const s=byId[id],v=svcById[VI.v],first=v.itens.find(it=>{const st=rec(id,v.id,it.id).st;return !st||st==='NC'});
  if(first&&v.itens.indexOf(first)>1)setTimeout(()=>{const el=$('vbody').querySelector(`.it[data-i="${first.id}"]`);el&&el.scrollIntoView({block:'center'})},60)}
function closeVis(){VI=null;$('vis').hidden=true;document.body.classList.remove('visopen');renderAll()}
function renderVis(){return keepTyping(_renderVis)}
function _renderVis(){if(!VI)return;const v=svcById[VI.v],N=VI.list.length,box=$('vbody'),top=box.scrollTop;
  const doneAmb=VI.list.filter(id=>!pendOf(byId[id],v)).length;
  $('vtit').innerHTML=`<b>${ixOf(v)}. ${esc(v.n)}</b><small>${VI.end?'Vistoria concluída':`Ambiente ${VI.k+1} de ${N}`} · ${doneAmb} de ${N} concluído${doneAmb===1?'':'s'}</small>`;
  $('vprog').innerHTML=`<i style="width:${(doneAmb/N*100).toFixed(1)}%"></i><span>${Math.round(doneAmb/N*100)}%</span>`;
  if(VI.end){let c=0,nc=0,na=0,p=0;VI.list.forEach(id=>{const x=svcStat(byId[id],v);c+=x.c;nc+=x.nc;na+=x.na;p+=x.p});
    const ok=!(p+nc);box.innerHTML=`<div class="vend"><div class="vbig${ok?'':' warn'}">${ok?'✓':'!'}</div><h2>${ok?`${esc(v.n)}: tudo liberado`:'Fim da lista de ambientes'}</h2><p>${N} ambiente${N>1?'s':''} percorrido${N>1?'s':''}${ok?'.':' — ainda há itens pendentes ou em NC.'}</p>
      <div class="vsum"><div><b>${c}</b>C</div><div class="n"><b>${nc}</b>NC</div><div><b>${na}</b>NA</div><div><b>${p}</b>pendentes</div></div>
      ${p+nc?`<button class="btn" id="vRestart">Voltar aos ambientes com pendência</button>`:''}${nc?`<button class="btn" id="vRepNC">Ver relatório das NCs</button>`:''}</div>`;
    $('vnav').innerHTML=`<button class="btn" id="vPrev">‹ Último ambiente</button><span></span><button class="btn pri" id="vExit3">Encerrar vistoria</button>`;return}
  const s=byId[VI.list[VI.k]],x=svcStat(s,v),nul=v.itens.filter(it=>!rec(s.id,v.id,it.id).st).length,done=!pendOf(s,v);
  const prox=VI.list[VI.k+1]?byId[VI.list[VI.k+1]]:null;
  box.innerHTML=`<div class="vamb"><div><small>${esc(viewName(s.v))}${areaTxt(s)}</small><h2>${esc(s.n)}</h2></div><span class="pill" style="background:${COL[x.st]}">${esc(STN[x.st])}</span></div>
    <div class="vstat2"><div class="vs2"><span class="fs fc"><b>${x.c}</b>C</span><span class="fs fnc"><b>${x.nc}</b>NC</span><span class="fs fna"><b>${x.na}</b>NA</span><span class="fs fp"><b>${x.p}</b>pendentes</span></div>${bar(x,'mini')}</div>
    ${done?`<div class="vok">✓ ${esc(v.n)} concluído neste ambiente.${prox?' Toque em <b>Próximo</b> para seguir.':''}</div>`:''}
    ${v.itens.map((it,k)=>itemHtml(s,v,it,k)).join('').replace(/id="it-/g,'id="vit-')}
    ${nul?`<div class="vqa"><button class="btn" id="vAllC">Marcar os ${nul} pendentes como C</button><button class="btn" id="vNA">Serviço não se aplica aqui</button></div>`:''}`;
  box.scrollTop=top;
  $('vnav').innerHTML=`<button class="btn" id="vPrev" ${VI.k?'':'disabled'}>‹ Anterior</button><span class="vnext-n">${prox?'Próximo: '+esc(prox.n):'Último ambiente'}</span><button class="btn ${done?'pri':''}" id="vNext">${prox?'Próximo ›':'Concluir ✓'}</button>`}
function visAllC(){const s=byId[VI.list[VI.k]],v=svcById[VI.v],now=Date.now();
  const its=v.itens.filter(it=>!rec(s.id,v.id,it.id).st);if(!its.length)return;
  const prev=its.map(it=>[key(s.id,v.id,it.id),LIB[key(s.id,v.id,it.id)]?{...LIB[key(s.id,v.id,it.id)]}:null,it.id]);
  setTimeout(()=>undoToast(`${its.length} ite${its.length>1?'ns marcados':'m marcado'} como C em ${v.n}.`,()=>undoBulk(s.id,v.id,prev)),50);
  const rows=its.map(it=>{const k=key(s.id,v.id,it.id);LIB[k]={s:s.id,v:v.id,i:it.id,st:'C',obs:'',by:ME,at:now};return{id:k,setor:s.id,servico:v.id,item:it.id,st:'C',obs:'',por:ME,em:now}});
  send({t:'upsert',tb:'liberacoes',rows});
  const cm={id:uuid(),setor:s.id,servico:v.id,item:null,tipo:'status',st:'C',texto:`Vistoria: ${rows.length} item(ns) de ${v.n} marcados como C`,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});renderAll()}
$('vis').addEventListener('click',e=>{if(!VI)return;const sb2=e.target.closest('.it [data-st]');if(sb2&&!VI.end){const it0=sb2.closest('.it'),iid=it0&&it0.dataset.i,st=sb2.dataset.st;
    setTimeout(()=>{const L=[...$('vbody').querySelectorAll('.it')],k=L.findIndex(x=>x.dataset.i===iid),cur=L[k];if(!cur)return;if(st==='NC'){cur.scrollIntoView({behavior:'smooth',block:'center'});return}
      const nx=L.slice(k+1).find(x=>!x.querySelector('.seg [data-on]'));if(nx){nx.scrollIntoView({behavior:'smooth',block:'center'});nx.classList.remove('vnext');void nx.offsetWidth;nx.classList.add('vnext')}else{const b=$('vNext');if(b){b.scrollIntoView({block:'nearest'});b.classList.add('pulse');setTimeout(()=>b.classList.remove('pulse'),1600)}}},180)}},true);
$('vis').addEventListener('click',e=>{const id=e.target.id;if(!VI)return;
  if(id==='vExit'||id==='vExit2'||id==='vExit3'){closeVis();return}
  if(id==='vPrev'){goVis(VI.end?VI.list.length-1:VI.k-1);return}
  if(id==='vNext'){goVis(VI.k+1);return}
  if(id==='vRestart'){const L=VI.list.filter(x=>pendOf(byId[x],svcById[VI.v]));if(L.length){VI.list=L;goVis(0)}return}
  if(id==='vRepNC'){repNC(VI.list.map(x=>byId[x]),{fotos:true,st:'Aberta'});return}
  if(id==='vAllC'||id==='vNA'){const b=e.target;if(!b.dataset.arm){b.dataset.arm=1;b.classList.add('arm');b.textContent=id==='vAllC'?'Toque de novo para confirmar':'Toque de novo: marcar tudo NA';return}
    if(id==='vAllC')visAllC();else allNA(VI.list[VI.k],VI.v);$('vbody').scrollTop=0}});
document.addEventListener('keydown',e=>{if(!VI||!$('dlg').hidden||!$('ed').hidden||!$('lb').hidden||/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))return;
  if(e.key==='ArrowRight')goVis(VI.k+1);else if(e.key==='ArrowLeft'&&VI.k)goVis(VI.k-1);else if(e.key==='Escape')closeVis()});
// --- resumo do dia (para WhatsApp / diário de obra) ---
function resumoTxt(day){const d0=new Date(day+'T00:00').getTime(),d1=d0+864e5,inD=t=>t>=d0&&t<d1,ids=new Set(SECTORS.map(s=>s.id));
  const rec=Object.values(LIB).filter(r=>ids.has(r.s)&&r.st&&inD(r.at)),c=rec.filter(r=>r.st==='C'),na=rec.filter(r=>r.st==='NA');
  const all=ncList(),nab=all.filter(n=>inD(n.aberta_em)),nres=all.filter(n=>n.status==='Resolvida'&&inD(n.resolvida_em)),late=all.filter(ncLate),aberta=all.filter(n=>ncIsOpen(n));
  const fot=CMS.filter(x=>ids.has(x.s)&&x.f&&inD(x.at)),recb=Object.values(REC).filter(r=>ids.has(r.setor)&&r.data===day);
  const lib=SECTORS.filter(s=>info(s).sit==='lib'||info(s).sit==='rec').length;
  const por={};rec.forEach(r=>{const k=r.s;por[k]=por[k]||{C:0,NA:0,NC:0,sv:new Set()};por[k][r.st]=(por[k][r.st]||0)+1;por[k].sv.add(svcName(r.v))});
  const [y,m,dd]=day.split('-'),L=[];
  L.push(`*${O.tituloCurto||O.titulo} — resumo de ${dd}/${m}/${y}*`,'');
  L.push(`✅ ${c.length} ite${c.length===1?'m':'ns'} liberado${c.length===1?'':'s'} (C)${na.length?` · ${na.length} NA`:''}`);
  L.push(`⚠️ ${nab.length} NC aberta${nab.length===1?'':'s'} hoje · ${nres.length} resolvida${nres.length===1?'':'s'}`);
  if(fot.length)L.push(`📷 ${fot.length} foto${fot.length>1?'s':''} registrada${fot.length>1?'s':''}`);
  if(recb.length)L.push(`📝 Recebido${recb.length>1?'s':''}: ${recb.map(r=>byId[r.setor].n).join(', ')}`);
  const ks=Object.keys(por);if(ks.length){L.push('','*Por ambiente*');ks.sort((a,b)=>SECTORS.indexOf(byId[a])-SECTORS.indexOf(byId[b])).slice(0,15).forEach(k=>{const p=por[k];L.push(`• ${byId[k].n}: ${[p.C?p.C+' C':'',p.NA?p.NA+' NA':'',p.NC?p.NC+' NC':''].filter(Boolean).join(', ')} (${[...p.sv].join(', ')})`)});if(ks.length>15)L.push(`• e mais ${ks.length-15} ambiente(s)`)}
  if(nab.length){L.push('','*NCs abertas hoje*');nab.slice(0,10).forEach(n=>L.push(`• ${ncNum(n)} ${byId[n.setor].n} — ${label(n.servico,n.item).replace(/^[\d.]+ /,'')}${n.descricao?': '+n.descricao:''}${n.prazo?` (prazo ${fmtD(n.prazo)})`:''}`))}
  if(late.length){L.push('',`🔴 *${late.length} NC${late.length>1?'s':''} com prazo vencido*`);late.slice(0,8).forEach(n=>L.push(`• ${ncNum(n)} ${byId[n.setor].n} — venceu em ${fmtD(n.prazo)}${n.responsavel?' ('+n.responsavel+')':''}`))}
  L.push('',`📊 Situação geral: ${lib} de ${SECTORS.length} ambientes liberados · ${aberta.length} NC${aberta.length===1?'':'s'} aberta${aberta.length===1?'':'s'}`);
  L.push(location.origin+location.pathname);return L.join('\n')}
function openResumo(){openDlg('Resumo do dia',`<label>Dia<input type="date" id="rsD" value="${today()}" max="${today()}"></label><textarea id="rsT" rows="14" style="width:100%;font:14px/1.45 system-ui,sans-serif"></textarea>
   <p class="meta" style="margin:0">Pode editar o texto antes de enviar. Serve para o grupo da obra ou para colar no diário de obra.</p>`,
   `<span class="meta" id="rsM" style="flex:1"></span><button class="btn" id="rsC">Copiar</button><a class="btn pri" id="rsW" target="_blank" rel="noopener">Enviar no WhatsApp</a>`);
  const up=()=>{$('rsT').value=resumoTxt($('rsD').value||today());wa()},wa=()=>{$('rsW').href='https://wa.me/?text='+encodeURIComponent($('rsT').value)};
  $('rsD').onchange=up;$('rsT').oninput=wa;up();
  $('rsC').onclick=async()=>{try{await navigator.clipboard.writeText($('rsT').value);$('rsM').textContent='Copiado.'}catch(e){$('rsT').select();document.execCommand('copy');$('rsM').textContent='Copiado.'}}}
// --- relatórios ---
// ---------- pacote para o processo (SEI): capa + índice + relatórios num PDF só ----------
async function openPkg(){if(!ROLE){banner('Entre com sua conta para montar o pacote.');return}await loadSec();
  const meds=(MEDS||[]).slice().sort((a,b)=>(b.numero||0)-(a.numero||0)),lm=meds[0];
  const de0=lm&&lm.ini?lm.ini:addDays(today(),-30),ate0=lm&&lm.fim?lm.fim:today();
  const sc=[['obra','Obra toda'],['planta','Planta: '+viewName(view)]];
  openDlg('Pacote para o processo (SEI)',`<p class="meta" style="margin-top:0">Junta os documentos do período num arquivo único, com capa e índice. No final, use <b>Imprimir / salvar PDF</b> e escolha "Salvar como PDF".</p>
   <div class="fgrid"><label>De<input type="date" id="kDe" value="${de0}"></label><label>Até<input type="date" id="kAte" value="${ate0}"></label>
   <label class="w2">Abrangência<select id="kA">${sc.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</select></label>
   <label class="w2">Nº do processo (opcional)<input type="text" id="kP" placeholder="Ex.: SEI 0000000-00.2026.0.00.0000" value="${esc(CFG.processo||'')}"></label></div>
   <fieldset class="pkf"><legend>Incluir</legend>
    <label class="chk"><input type="checkbox" id="kFvs" checked> FVS dos ambientes com movimento no período</label>
    <label class="chk"><input type="checkbox" id="kFot" checked> Relatório fotográfico do período</label>
    <label class="chk"><input type="checkbox" id="kNc" checked> Relatório de não conformidades</label>
    <label class="chk"><input type="checkbox" id="kRdo" ${(RDOS||[]).length?'checked':''}> Diários de obra (RDO) do período</label>
    ${HASLIC&&meds.length?`<label class="chk"><input type="checkbox" id="kBm" checked> Boletim de medição <select id="kBmN">${meds.map(m=>`<option value="${m.id}">Nº ${m.numero} · ${m.ini?fmtD(m.ini)+' a '+fmtD(m.fim):fmtD(m.data)}</option>`).join('')}</select></label>`:''}
   </fieldset>`,`<button class="btn" id="kC">Cancelar</button><button class="btn pri" id="kOk">Montar pacote</button>`);
  $('kC').onclick=closeDlg;
  $('kOk').onclick=async()=>{const de=$('kDe').value,ate=$('kAte').value;if(!de||!ate||de>ate){banner('Confira o período.');return}
    const d0=new Date(de+'T00:00').getTime(),d1=new Date(ate+'T23:59:59').getTime(),secs=$('kA').value==='planta'?SECTORS.filter(x=>x.v===view):SECTORS,ids=new Set(secs.map(x=>x.id));
    const proc=$('kP').value.trim();if(proc!==(CFG.processo||'')&&canWrite){CFG.processo=proc;send({t:'upsert',tb:'config',rows:[{k:'processo',v:proc,por:ME,em:Date.now()}]})}
    const want={fvs:$('kFvs').checked,fot:$('kFot').checked,nc:$('kNc').checked,rdo:$('kRdo').checked,bm:$('kBm')?.checked,bmId:$('kBmN')?.value};closeDlg();
    const mov=secs.filter(x=>Object.values(LIB).some(r=>r.s===x.id&&r.at>=d0&&r.at<=d1)||CMS.some(c=>c.s===x.id&&c.at>=d0&&c.at<=d1)||ncList().some(n=>n.setor===x.id&&((n.aberta_em>=d0&&n.aberta_em<=d1)||(n.resolvida_em&&n.resolvida_em>=d0&&n.resolvida_em<=d1))));
    const parts=[];REPCAP=[];
    try{
      if(want.bm){const m=(MEDS||[]).find(x=>x.id===want.bmId);if(m){repMed(m,(MEDS||[]).filter(x=>x.numero<m.numero));parts.push(['Boletim de medição nº '+m.numero,'Quantidades e valores medidos no período, só com serviços liberados no mapa.'])}}
      if(want.fvs&&mov.length){repFVS(mov,{fotos:false});parts.push([`Fichas de verificação (FVS) — ${mov.length} ambiente${mov.length>1?'s':''}`,'Situação de cada item (C, NC, NA) nos ambientes com movimento no período.'])}
      if(want.fot){repFotos(secs,{de,ate});parts.push(['Relatório fotográfico','Fotos registradas no período, com data, autor e localização.'])}
      if(want.nc){const L=ncList().filter(n=>ids.has(n.setor)&&(n.aberta_em<=d1)&&(!n.resolvida_em||n.resolvida_em>=d0));if(L.length){repNC(secs.filter(x=>L.some(n=>n.setor===x.id)),{fotos:true});parts.push([`Relatório de não conformidades — ${L.length} NC`,'NCs abertas ou resolvidas no período, com fotos antes e depois.'])}}
      if(want.rdo){const R=(RDOS||[]).filter(r=>r.data>=de&&r.data<=ate&&rdoOk(r)).sort((a,b)=>a.data.localeCompare(b.data));R.forEach(r=>repRdo(r));if(R.length)parts.push([`Diários de obra — ${R.length} RDO`,'Registros diários de clima, efetivo, equipamentos, atividades e ocorrências.'])}
    }finally{var caps=REPCAP;REPCAP=null}
    if(!caps.length){banner('Nada a incluir nesse período.');return}
    const code='PKG-'+today().replace(/-/g,'');
    const capa=capaPage('Pacote de documentos da fiscalização',`Período de ${fmtD(de)} a ${fmtD(ate)}`,code,[['Processo',esc(proc||'—')],['Abrangência',secs.length===SECTORS.length?'Obra toda':esc(viewName(view))],['Documentos',String(caps.length)]],parts.map(([t,d])=>`<b>${esc(t)}</b><br><small>${esc(d)}</small>`),'portrait',true);
    const body=[{html:capa,orient:'portrait'},...caps].map((c,i)=>`<div class="pkpart pk-${c.orient==='landscape'?'l':'p'}${i?' pkbr':''}">${c.html}</div>`).join('');
    showRep('Pacote para o processo '+code,body,'portrait');
    const st=$('pgsz'),q=t=>'"'+String(t).replace(/["\\]/g,'').replace(/\s+/g,' ')+'"',ft=`@bottom-left{content:${q((O.tituloCurto||'Obra')+' · Pacote '+code)};font:7.5pt Arial,sans-serif;color:#667}@bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Arial,sans-serif;color:#667}`;
    st.textContent+=`@page pkl{size:A4 landscape;margin:9mm 9mm 13mm;${ft}}@page pkp{size:A4 portrait;margin:9mm 9mm 13mm;${ft}}`}}
function openRelDlg(pre){
  const sc=[...(sel?[['amb','Ambiente selecionado: '+byId[sel].n]]:[]),['planta','Planta: '+viewName(view)],['obra','Obra toda']];
  openDlg('Relatórios',`<label>Tipo<select id="xT"><option value="fvs" ${pre==='fvs1'?'selected':''}>FVS — ficha de verificação por ambiente</option><option value="fvsb">FVS em branco — para imprimir e levar a campo</option><option value="mensal">Relatório mensal da fiscalização</option><option value="fotos">Relatório fotográfico</option><option value="nc">Relatório de não conformidades</option><option value="xls">Planilha FVS (Excel, modelo GBMAR)</option></select></label>
   <label>Abrangência<select id="xA">${sc.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</select></label>
   <div id="xOpt"></div>`,`<button class="btn" id="xc">Cancelar</button><button class="btn pri" id="xok">Gerar</button>`);
  const opt=()=>{const t=$('xT').value;$('xA').disabled=t==='xls';$('xOpt').innerHTML=t==='xls'?'<p class="meta" style="margin:0">Gera o arquivo .xlsx com uma aba FVS por casa, Não Conformidades, Lista de NC e Painel, já com os resultados do mapa.</p>':t==='fvs'?`<label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="xF" checked> Incluir anexo de fotos</label>`
    :t==='mensal'?'<p class="meta" style="margin:0">Na próxima tela você escolhe o mês. Junta avanço, NCs, medições, diários, segurança, aditivos e fotos.</p>'
    :t==='fvsb'?'<p class="meta" style="margin:0">Gera a ficha sem resultados, com quadros C / NC / NA e espaço para observação, para preencher à caneta. Depois, lance no mapa.</p>'
    :t==='fotos'?`<label>Fotos<select id="xQ"><option value="">Todas</option><option value="nc">Só NC (antes e depois)</option><option value="it">Só fotos de itens (sem gerais)</option></select></label><div class="ad" style="margin:0"><label>De<input type="date" id="xDe"></label><label>Até<input type="date" id="xAte"></label></div>`
    :`<label>Situação<select id="xS"><option value="">Todas</option><option value="Aberta">Só abertas</option><option value="late">Só vencidas</option><option value="Resolvida">Só resolvidas</option></select></label><label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="xF" checked> Incluir fotos antes/depois</label>`};
  $('xT').onchange=opt;opt();$('xc').onclick=closeDlg;
  $('xok').onclick=()=>{const t=$('xT').value,a=$('xA').value;const secs=a==='amb'?[byId[sel]]:a==='planta'?SECTORS.filter(s=>s.v===view):SECTORS;
    const o={fotos:$('xF')?.checked,q:$('xQ')?.value,de:$('xDe')?.value,ate:$('xAte')?.value,st:$('xS')?.value};closeDlg();
    if(t==='xls'){exportFVS();return}if(t==='mensal'){openMensal();return}if(t==='fvs')repFVS(secs,o);else if(t==='fvsb')repFVS(secs,{branco:true});else if(t==='fotos')repFotos(secs,o);else repNC(secs,o)}}
let REPCAP=null;
function showRep(title,html,orient){if(REPCAP){REPCAP.push({title,html,orient:orient||'portrait'});return}$('rept').textContent=title;$('repbody').innerHTML=html;$('rep').hidden=false;
  let st=$('pgsz');if(!st){st=document.createElement('style');st.id='pgsz';document.head.appendChild(st)}
  const q=t=>'"'+String(t).replace(/["\\]/g,'').replace(/\s+/g,' ')+'"';
  st.textContent=`@page{size:A4 ${orient};margin:9mm 9mm 13mm;
    @bottom-left{content:${q((O.tituloCurto||'Obra')+' · '+title)};font:7.5pt Arial,sans-serif;color:#667}
    @bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Arial,sans-serif;color:#667}}`;
  $('rep').scrollTop=0}
$('repclose').onclick=()=>{$('rep').hidden=true;$('repbody').innerHTML=''};$('repprint').onclick=()=>window.print();
const RLOGO='<svg viewBox="0 0 64 64" width="26" height="26"><g fill="#fff"><rect x="20.5" y="7" width="8.5" height="26"/><rect x="31" y="2.5" width="9.5" height="30"/><rect x="42" y="11" width="7" height="22"/></g><rect x="22.4" y="10" width="2.2" height="2.6" fill="#1F3864"/><rect x="22.4" y="15" width="2.2" height="2.6" fill="#1F3864"/><rect x="22.4" y="20" width="2.2" height="2.6" fill="#1F3864"/><rect x="25.4" y="10" width="2.2" height="2.6" fill="#1F3864"/><rect x="25.4" y="15" width="2.2" height="2.6" fill="#1F3864"/><rect x="25.4" y="20" width="2.2" height="2.6" fill="#1F3864"/><rect x="33" y="6" width="2.2" height="2.6" fill="#1F3864"/><rect x="33" y="11" width="2.2" height="2.6" fill="#1F3864"/><rect x="33" y="16" width="2.2" height="2.6" fill="#1F3864"/><rect x="33" y="21" width="2.2" height="2.6" fill="#1F3864"/><rect x="36.2" y="6" width="2.2" height="2.6" fill="#1F3864"/><rect x="36.2" y="11" width="2.2" height="2.6" fill="#1F3864"/><rect x="36.2" y="16" width="2.2" height="2.6" fill="#1F3864"/><rect x="36.2" y="21" width="2.2" height="2.6" fill="#1F3864"/><rect x="43" y="14" width="2.2" height="2.6" fill="#1F3864"/><rect x="43" y="19" width="2.2" height="2.6" fill="#1F3864"/><g fill="#fff"><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(0.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(36.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(72.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(108.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(144.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(180.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(216.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(252.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(288.0 32 41)"/><rect x="29.40" y="18.90" width="5.2" height="6.6" rx="1.2" transform="rotate(324.0 32 41)"/></g><circle cx="32" cy="41" r="15" fill="none" stroke="#fff" stroke-width="5.5"/><path d="M14.5 38.5C14.5 26 22.5 18.5 32 18.5S49.5 26 49.5 38.5Z" fill="#F28C28" stroke="#1F3864" stroke-width="1.6" stroke-linejoin="round"/><path d="M29.2 19.2h5.6v19.3h-5.6z" fill="#FFB15C"/><path d="M8.5 38.2h47.5c2 0 2.6 1.2 2.2 2.6-.4 1.4-1.6 2.2-3.4 2.2H12.2c-2.4 0-4.2-1.2-4.4-2.8-.1-1.2.2-2 .7-2z" fill="#F28C28" stroke="#1F3864" stroke-width="1.6" stroke-linejoin="round"/></svg>';
const chip=st=>`<span class="rchip r${st||'P'}">${st||'—'}</span>`;
const nf=n=>String(n).replace('.',',');
// cabeçalho padrão: título, subtítulo, código do documento e campos
// capa padrão dos relatórios
function capaPage(title,sub,code,rows,idx,orient,force){if(REPCAP&&!force)return '';const u=capaUrl();
  return `<div class="paper${orient==='landscape'?'':' p'} rcov"><div class="rcv-top"><span class="rl">${RLOGO}</span><div><b>Fiscalização de obras</b><small>${esc((O.etiquetas||[]).slice(-1)[0]||'')}</small></div><div class="rcv-code"><span>Documento</span><b>${esc(code)}</b></div></div>
   <div class="rcv-ph${u?'':' none'}">${u?`<img src="${esc(u)}" alt="">`:`<span>${esc(O.tituloCurto||O.titulo)}</span>`}</div>
   <div class="rcv-t"><small>${esc(O.titulo)}</small><h1>${esc(title)}</h1>${sub?`<div class="rcv-s">${sub}</div>`:''}</div>
   <div class="rcv-info">${(rows||[]).map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
   ${idx&&idx.length?`<div class="rcv-idx"><b>Conteúdo</b><ol>${idx.map(x=>`<li>${x}</li>`).join('')}</ol></div>`:''}
   <div class="rcv-foot"><span>Emitido por ${esc(ME||'—')} em ${fmt(Date.now())}</span><span>Mapa da Obra</span></div></div>`}
function repHead(title,sub,code,fields){
  return `<div class="rh"><div class="rb"><span class="rl">${RLOGO}</span><div><b>Fiscalização de obras</b><small>${esc((O.etiquetas||[]).slice(-1)[0]||'')}</small></div></div>
   <div class="rt0"><h1>${esc(title)}</h1>${sub?`<div class="rs">${sub}</div>`:''}</div>
   <div class="rc"><div><span>Documento</span><b>${esc(code)}</b></div><div><span>Emissão</span>${fmt(Date.now())}</div><div><span>Emitido por</span>${esc(ME||'—')}</div></div></div>
   <div class="rbar"></div>
   <div class="rinfo"><div class="w2"><span>Obra</span>${esc(O.titulo)}</div>${fields.map(([k,v,w])=>`<div${w?' class="w2"':''}><span>${k}</span>${v}</div>`).join('')}</div>`}
const kpis=L=>`<div class="rk">${L.map(([n,v,c])=>`<div class="${c||''}"><b>${v}</b>${n}</div>`).join('')}</div>`;
const stack=x=>{const t=x.t||1,w=n=>(n/t*100).toFixed(2)+'%';return `<div class="rsb"><i class="c" style="width:${w(x.c)}"></i><i class="na" style="width:${w(x.na)}"></i><i class="nc" style="width:${w(x.nc)}"></i></div>`};
// assinatura só entra na página se for mesmo uma imagem gravada pelo app
const sigSrc=i=>/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(i||'')?i:'';
const sigBox=(img,role,name,date)=>`<div class="rsig"><div class="im">${sigSrc(img)?`<img src="${sigSrc(img)}" alt="">`:''}</div><div class="ln"></div><b>${esc(name||'Nome:')}</b><span>${esc(role)}${date?' · '+esc(date):''}</span></div>`;
const fvsNo=s=>'FVS-'+String(SECTORS.indexOf(s)+1).padStart(2,'0');
const lastAt=s=>Math.max(0,...Object.values(LIB).filter(r=>r.s===s.id&&r.st).map(r=>r.at));

function repFVS(secs,o){const B=!!o.branco;
  const html=secs.map((s,si)=>{const I=info(s),R=B?null:REC[s.id],ph=photosOf(s.id).slice().sort((a,b)=>a.at-b.at),no=fvsNo(s);
    const opn=B?[]:ncList().filter(n=>n.setor===s.id&&ncIsOpen(n));
    if(B){const rowsB=svcsOf(s).map(v=>`<tr class="sv"><td colspan="6"><span>${ixOf(v)}. ${esc(v.n.toUpperCase())}</span></td></tr>`+v.itens.map((it,k)=>`<tr><td class="cd">${ixOf(v)}.${k+1}</td><td class="et">${esc(it.et)}</td><td><b>${esc(it.n)}</b><div class="cr">${esc(it.c)}</div></td><td class="cv">${esc(it.m)}</td><td class="ce"><span class="bx">C</span><span class="bx">NC</span><span class="bx">NA</span></td><td class="bl"></td></tr>`).join('')).join('');
      return `${si?'<div class="pg"></div>':''}${repHead('Recebimento do acabamento final',`Ficha de verificação de serviço · <b>${esc(s.n)}</b> · <b>EM BRANCO</b>`,no,
       [['Local',esc(s.n)],['Planta',esc(viewName(s.v))],[s.m?'Extensão':'Área',s.m?nf(s.m)+' m':s.a?nf(s.a)+' m²':'—'],['Data da vistoria','____/____/________'],['Fiscal',''],['Empreiteira','']])}
     <div class="rnote" style="margin-top:0">Marque com X: <b>C</b> conforme · <b>NC</b> não conforme (descreva na observação e fotografe) · <b>NA</b> não se aplica. Depois, lance os resultados e as fotos no Mapa da Obra.</div>
     <table class="rt fvs fvsb"><thead><tr><th style="width:4.5%">Item</th><th style="width:8%">Etapa</th><th style="width:31%">O que verificar · critério de aceitação</th><th style="width:19%">Como verificar</th><th style="width:12%">Resultado</th><th>Observação / nº da foto</th></tr></thead><tbody>${rowsB}</tbody></table>
     <div class="rnote">Só receber o serviço quando todos os itens estiverem C ou NA e não houver NC aberta. Critérios a validar com projetos, caderno de encargos e normas (NBR 9050, 13753/13755, 15575, Corpo de Bombeiros).</div>
     <div class="rsigs">${sigBox(null,'Fiscal','','')}${sigBox(null,'Responsável da empreiteira','','')}</div>`}
    const status=I.p?['EM AVALIAÇÃO','stE']:opn.length||I.nc?['BLOQUEADO','stB']:['LIBERADO','stL'];
    const rows=svcsOf(s).map(v=>{const x=svcStat(s,v);
      return `<tr class="sv"><td colspan="6"><span>${ixOf(v)}. ${esc(v.n.toUpperCase())}</span><em>${x.c} C · ${x.nc} NC · ${x.na} NA · ${x.p} pendente${x.p===1?'':'s'}</em></td></tr>`+
      v.itens.map((it,k)=>{const r=rec(s.id,v.id,it.id),cd=`${ixOf(v)}.${k+1}`,fs=ph.filter(c=>c.v===v.id&&c.i===it.id).length;
        return `<tr class="${r.st==='NC'?'isnc':''}"><td class="cd">${cd}</td><td class="et">${esc(it.et)}</td><td><b>${esc(it.n)}</b><div class="cr">${esc(it.c)}</div></td><td class="cv">${esc(it.m)}</td><td class="ce">${chip(r.st)}</td>
          <td>${esc(r.obs||'')}${fs?`<div class="rf">📷 ${fs} foto${fs>1?'s':''} · F-${no.slice(4)}-${cd}</div>`:''}${r.st&&r.at?`<div class="rw">${esc(r.by||'')} · ${fmt(r.at)}</div>`:''}</td></tr>`}).join('')}).join('');
    const ncT=opn.length?`<div class="rsec">Não conformidades abertas neste ambiente</div><table class="rt"><thead><tr><th style="width:8%">Nº</th><th style="width:22%">Item</th><th>Descrição</th><th style="width:22%">Ação exigida</th><th style="width:13%">Responsável</th><th style="width:9%">Prazo</th></tr></thead><tbody>${opn.map(n=>`<tr><td><b>${ncNum(n)}</b></td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao)}</td><td>${esc(n.acao)}</td><td>${esc(n.responsavel)}</td><td class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</td></tr>`).join('')}</tbody></table>`:'';
    const anexo=o.fotos&&ph.length?`<div class="pg"></div>${repHead('Anexo fotográfico',`${no} · ${esc(s.n)}`,no+'-A',[['Local',esc(s.n)],['Fotos',ph.length]])}
      <div class="rg g3">${ph.map(c=>`<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>${c.v?'F-'+no.slice(4)+'-'+code(c.v,c.i):'Geral'}</b>${c.fase?` <span class="rchip ${c.fase==='antes'?'rNC':'rC'}">${c.fase==='antes'?'NC · antes':'Correção'}</span>`:''}<div>${esc(label(c.v,c.i))}</div>${c.t?`<div class="tx">${esc(c.t)}</div>`:''}<div class="rw">${fmt(c.at)} · ${esc(c.by||'')}</div>${gpsTxt(c)}</figcaption></figure>`).join('')}</div>`:'';
    const la=lastAt(s);
    return `${si?'<div class="pg"></div>':''}${repHead('Recebimento do acabamento final',`Ficha de verificação de serviço · <b>${esc(s.n)}</b>`,no,
       [['Local',esc(s.n)],['Planta',esc(viewName(s.v))],[s.m?'Extensão':'Área',s.m?nf(s.m)+' m':s.a?nf(s.a)+' m²':'—'],['Última verificação',la?fmt(la):'—'],['Recebimento',R?fmtD(R.data):'Não recebido'],['Situação',SIT[I.sit][0]]])}
     <div class="rsum">${kpis([['Itens',I.c+I.nc+I.na+I.p],['Conforme',I.c,'kc'],['Não conforme',I.nc,'knc'],['Não se aplica',I.na,'kna'],['Pendentes',I.p,'kp'],['Índice C/(C+NC)',I.c+I.nc?Math.round(I.c/(I.c+I.nc)*100)+'%':'—']])}
       <div class="rst ${status[1]}"><span>Status</span><b>${status[0]}</b></div></div>
     ${stack(I)}
     <table class="rt fvs"><thead><tr><th style="width:4.5%">Item</th><th style="width:8%">Etapa</th><th style="width:33%">O que verificar · critério de aceitação</th><th style="width:20%">Como verificar</th><th style="width:7%">Result.</th><th>Observação</th></tr></thead><tbody>${rows}</tbody></table>
     ${ncT}
     <div class="rnote">Só receber o serviço com STATUS = LIBERADO. Item marcado NC permanece registrado; a correção é registrada na NC correspondente. Critérios a validar com projetos, caderno de encargos e normas (NBR 9050, 13753/13755, 15575, Corpo de Bombeiros).</div>
     <div class="rsigs">${sigBox(R&&R.fiscal_assinatura,'Fiscal',R?R.fiscal_nome:'',R?fmtD(R.data):'')}${sigBox(R&&R.emp_assinatura,'Responsável da empreiteira',R?R.emp_nome:'',R?fmtD(R.data):'')}</div>${anexo}`}).join('');
  showRep((B?'FVS em branco':'FVS')+(secs.length>1?` — ${secs.length} ambientes`:' — '+fvsNo(secs[0])+' — '+secs[0].n),(secs.length>1?capaPage(B?'Fichas de verificação em branco':'Fichas de verificação de serviço (FVS)','Recebimento do acabamento final','FVS-'+today().replace(/-/g,''),[['Ambientes',secs.length],['Plantas',[...new Set(secs.map(x=>viewName(x.v)))].length],['Data',fmtD(today())]],secs.slice(0,14).map(x=>`${fvsNo(x)} — ${esc(x.n)}`).concat(secs.length>14?[`e mais ${secs.length-14} ambientes`]:[]),'landscape'):'')+`<div class="paper">${html}</div>`,'landscape')}

function repFotos(secs,o){const de=o.de?new Date(o.de+'T00:00').getTime():0,ate=o.ate?new Date(o.ate+'T23:59:59').getTime():Infinity;let n=0,tot=0;
  const fig=c=>{n++;return `<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>Foto ${String(n).padStart(2,'0')}</b>${c.v?` · ${esc(code(c.v,c.i))}`:''}${c.fase?` <span class="rchip ${c.fase==='antes'?'rNC':'rC'}">${c.fase==='antes'?'NC · antes':'Correção · depois'}</span>`:''}
    <div>${esc(label(c.v,c.i).replace(/^[\d.]+ /,''))}</div>${c.t?`<div class="tx">${esc(c.t)}</div>`:''}<div class="rw">${fmt(c.at)} · ${esc(c.by||'')}</div>${gpsTxt(c)}</figcaption></figure>`};
  const blocks=secs.map(s=>{let ph=photosOf(s.id).filter(x=>x.at>=de&&x.at<=ate).sort((a,b)=>a.at-b.at);if(o.q==='nc')ph=ph.filter(x=>x.fase);if(o.q==='it')ph=ph.filter(x=>x.v);
    if(!ph.length)return'';tot+=ph.length;const used=new Set();let out='';
    for(const c of ph){if(used.has(c))continue;used.add(c);
      if(c.fase==='antes'){const d=ph.find(x=>!used.has(x)&&x.fase==='depois'&&x.v===c.v&&x.i===c.i&&x.at>=c.at);
        if(d){used.add(d);out+=`<div class="rpair"><div class="rph">Antes e depois · ${esc(label(c.v,c.i))}</div><div class="rg g2">${fig(c)}${fig(d)}</div></div>`;continue}}
      out+=`<div class="rg g2 one">${fig(c)}</div>`}
    return `<div class="rsec">${esc(s.n)} <em>${esc(viewName(s.v))} · ${ph.length} foto${ph.length>1?'s':''}</em></div><div class="rflow">${out}</div>`}).filter(Boolean);
  const per=`${o.de?fmtD(o.de):'início'} a ${o.ate?fmtD(o.ate):'hoje'}`;
  showRep('Relatório fotográfico',capaPage('Relatório fotográfico',secs.length===1?esc(secs[0].n):`${blocks.length} ambiente${blocks.length===1?'':'s'} com fotos`,'RF-'+today().replace(/-/g,''),[['Período',per],['Fotos',tot],['Ambientes',blocks.length]],null,'portrait')+`<div class="paper p">${repHead('Relatório fotográfico',secs.length===1?esc(secs[0].n):`${blocks.length} ambiente${blocks.length===1?'':'s'} com fotos`,'RF-'+today().replace(/-/g,''),
     [['Abrangência',secs.length===1?esc(secs[0].n):secs.length+' ambientes'],['Período',per],['Filtro',o.q==='nc'?'Só NC (antes e depois)':o.q==='it'?'Só fotos de itens':'Todas as fotos'],['Total de fotos',tot]])}
     ${blocks.join('')||'<p class="rempty">Nenhuma foto no período/filtro escolhido.</p>'}</div>`,'portrait')}

function repNC(secs,o){const ids=new Set(secs.map(s=>s.id));
  let L=ncList().filter(n=>ids.has(n.setor)).sort((a,b)=>a.aberta_em-b.aberta_em);
  if(o.st==='late')L=L.filter(ncLate);else if(o.st==='Aberta')L=L.filter(ncIsOpen);else if(o.st)L=L.filter(n=>n.status===o.st);
  const ab=L.filter(n=>ncIsOpen(n)),rs=L.filter(n=>n.status==='Resolvida'),lt=L.filter(ncLate);
  const med=rs.length?Math.round(rs.reduce((a,n)=>a+ncDays(n),0)/rs.length):null;
  const pics=n=>{const ph=photosOf(n.setor).filter(c=>c.v===n.servico&&c.i===n.item);
    return[ph.find(c=>c.fase==='antes'&&c.at>=n.aberta_em-60000)||ph.find(c=>c.fase==='antes')||ph.find(c=>!c.fase),ph.find(c=>c.fase==='depois'&&(!n.resolvida_em||c.at>=n.aberta_em))]};
  const stc=n=>n.status==='Resolvida'?'<span class="rchip rC">Resolvida</span>':n.status==='Corrigida'?'<span class="rchip rE">Aguardando reverificação</span>':ncLate(n)?'<span class="rchip rNC">Vencida</span>':'<span class="rchip rE">Aberta</span>';
  const rows=L.map(n=>`<tr><td><b>${ncNum(n)}</b></td><td>${fmtD(new Date(n.aberta_em).toISOString())}</td><td><b>${esc(byId[n.setor].n)}</b><div class="rw">${esc(viewName(byId[n.setor].v))}</div></td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao)}</td><td>${esc(n.acao)||'—'}</td><td>${esc(n.responsavel)||'—'}</td><td class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</td><td>${stc(n)}</td><td style="text-align:center">${ncDays(n)}</td><td style="text-align:right">${ncIsOpen(n)&&ncValor(n)?brl(ncValor(n)):'—'}</td></tr>`).join('');
  const cards=o.fotos&&L.length?`<div class="pg"></div><div class="rsec">Fichas das não conformidades</div>`+L.map(n=>{const[a,d]=pics(n),s=byId[n.setor];
    const ph=(c,t)=>`<figure><div class="ri">${c?`<img src="${esc(photoUrl(c.f))}" alt="">`:`<span class="nof">sem foto</span>`}</div><figcaption><b>${t}</b>${c?` · ${fmt(c.at)}`:''}</figcaption></figure>`;
    const V=VIEWS.find(v=>v.id===s.v),mini=n.px!=null?`<div class="rmini"><svg viewBox="${n.px-140} ${n.py-90} 280 180" preserveAspectRatio="xMidYMid slice"><image href="${V.img}" x="${V.b[0]}" y="${V.b[1]}" width="${V.b[2]}" height="${V.b[3]}" preserveAspectRatio="none"/>${s.p?`<polygon points="${s.p}" fill="rgba(198,40,40,.08)" stroke="#c62828" stroke-width="1.6"/>`:''}<g transform="translate(${n.px} ${n.py}) scale(.8)">${pushpin(false)}</g></svg><span>Local na planta</span></div>`:'';
    return `<div class="rcard"><div class="rch"><b>${ncNum(n)}</b><span>${esc(s.n)} · ${esc(viewName(s.v))}</span>${stc(n)}</div>
      <div class="rcb"><dl><dt>Item</dt><dd>${esc(label(n.servico,n.item))}</dd><dt>Descrição</dt><dd>${esc(n.descricao)||'—'}</dd><dt>Ação exigida</dt><dd>${esc(n.acao)||'—'}</dd>
        <dt>Responsável</dt><dd>${esc(n.responsavel)||'—'}</dd><dt>Aberta em</dt><dd>${fmt(n.aberta_em)} · ${esc(n.por||'')}</dd><dt>Prazo</dt><dd class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</dd>
        <dt>Resolvida em</dt><dd>${n.resolvida_em?fmt(n.resolvida_em):'—'}</dd><dt>Reverificação</dt><dd>${fmtD(n.reverificacao)||'—'}</dd><dt>Dias</dt><dd>${ncDays(n)}${ncIsOpen(n)?' em aberto':' para resolver'}</dd></dl>
        <div class="rg ${mini?'g3':'g2'}">${mini}${ph(a,'Antes (NC)')}${ph(d,'Depois (correção)')}</div></div></div>`}).join(''):'';
  showRep('Relatório de não conformidades',capaPage('Relatório de não conformidades',secs.length===1?esc(secs[0].n):secs.length+' ambientes','RNC-'+today().replace(/-/g,''),[['NCs no relatório',L.length],['Abertas',ab.length],['Vencidas',lt.length],['Resolvidas',rs.length]],null,'landscape')+`<div class="paper">${repHead('Relatório de não conformidades',secs.length===1?esc(secs[0].n):secs.length+' ambientes','RNC-'+today().replace(/-/g,''),
     [['Abrangência',secs.length===1?esc(secs[0].n):secs.length+' ambientes'],['Filtro',o.st==='late'?'Só vencidas':o.st?'Só '+o.st.toLowerCase()+'s':'Todas'],['Situação em',fmtD(today())]])}
    <div class="rsum">${kpis([['NCs no relatório',L.length],['Abertas',ab.length,'kp'],['Vencidas',lt.length,'knc'],['Resolvidas',rs.length,'kc'],['Tempo médio p/ resolver',med==null?'—':med+' d'],...(window.LICIT?[['Valor retido',brl(retTotal(ab)),'knc']]:[])])}</div>
    <table class="rt"><thead><tr><th style="width:6%">Nº</th><th style="width:7%">Aberta</th><th style="width:12%">Ambiente</th><th style="width:15%">Item</th><th>Descrição</th><th style="width:15%">Ação exigida</th><th style="width:10%">Responsável</th><th style="width:7%">Prazo</th><th style="width:7%">Status</th><th style="width:4%">Dias</th><th style="width:8%">Retido</th></tr></thead>
    <tbody>${rows||'<tr><td colspan="11" class="rempty">Nenhuma NC encontrada.</td></tr>'}</tbody></table>${cards}</div>`,'landscape')}

// =====================================================================
//  Painel: evolução + quadro Serviço × Ambiente
// =====================================================================
function renderPainel(){renderSection()}
function svcMatrix(vid){const rows=SECTORS.filter(s=>s.v===vid);
  return `<div class="mx"><table><thead><tr><th>Ambiente</th>${SVC.map(v=>`<th title="${esc(v.n)}">${ixOf(v)}<br>${esc(v.n.split(/[ (]/)[0])}</th>`).join('')}<th>Total</th></tr></thead><tbody>
   ${rows.map(s=>{const I=info(s);return `<tr><td><b>${esc(s.n)}</b>${REC[s.id]?' <span class="tag">recebido</span>':''}</td>${SVC.map(v=>{if(!svcsOf(s).includes(v))return '<td class="meta">—</td>';const x=svcStat(s,v);
     return `<td><button class="cell${x.st===''?' e':''}" data-cell="${s.id}|${v.id}" style="${x.st?`background:${COL[x.st]}`:''}" title="${esc(v.n)}: ${STN[x.st]}">${x.nc?x.nc+' NC':x.pct+'%'}</button></td>`}).join('')}<td><b>${I.pct}%</b></td></tr>`}).join('')}
   </tbody></table></div>`}
function drawEvo(){const box=$('evo');if(!box)return;const s=box.querySelector('svg');
  const tot=SECTORS.reduce((a,x)=>a+info(x).t,0);const rows=Object.values(LIB).filter(r=>r.st==='C'||r.st==='NA').sort((a,b)=>a.at-b.at),pts=rows.map(r=>r.at);
  const draw=()=>{if(!s||!s.isConnected)return;const W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=44,pr=14,pt=22,pb=26;
    if(!pts.length){box.innerHTML='<div class="empty2"><span class="ei">📈</span><b>A curva começa no primeiro item liberado</b><span>Cada item marcado C ou NA no mapa faz o gráfico subir. Use o Modo vistoria para avançar mais rápido.</span></div>';return}
    const day=864e5,byDay={};pts.forEach(t=>{const k=Math.floor(t/day);byDay[k]=(byDay[k]||0)+1});const big=Math.max(...Object.values(byDay)),nd=Object.keys(byDay).length;
    if(nd<4||big/pts.length>=.8){const nBM=rows.filter(r=>/^BM/.test(r.by||'')).length,nV=pts.length-nBM,pBM=nBM/tot*100,pV=nV/tot*100,f=v=>v.toFixed(1).replace('.',',');
      box.classList.add('evo0');box.innerHTML=`<div class="evob"><b>${f(pts.length/tot*100)}%</b><span>dos ${tot.toLocaleString('pt-BR')} itens do mapa liberados (C ou NA)</span></div>
       <div class="evobar">${pBM?`<i style="width:${pBM}%;background:#7aa7e0" title="pelo BM"></i>`:''}${pV?`<i style="width:${pV}%;background:#1F3864" title="por vistoria"></i>`:''}</div>
       <div class="evoleg">${nV?`<span><i style="background:#1F3864"></i>${nV} por vistoria (${f(pV)}%)</span>`:''}${nBM?`<span><i style="background:#7aa7e0"></i>${nBM} pelo BM (${f(pBM)}%)</span>`:''}<span><i style="background:#e6eaf0"></i>${tot-pts.length} pendentes</span></div>
       <p class="meta">A curva no tempo aparece quando houver liberações em pelo menos 4 dias diferentes. Por enquanto ${nd===1?'todas foram lançadas no mesmo dia':'quase todas foram lançadas no mesmo dia'}, então uma curva só mostraria um degrau.</p>`;return}
    const ini=CFG.inicio?new Date(CFG.inicio+'T00:00').getTime():null;
    const t0=Math.min(ini||Infinity,pts[0]-day),t1=Math.max(Date.now(),pts[pts.length-1])+day*2;const X=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr),Y=v=>pt+(1-v)*(H-pt-pb);
    let d=`M${X(t0)},${Y(0)}`;pts.forEach((t,i)=>{d+=` L${X(t)},${Y(i/tot)} L${X(t)},${Y((i+1)/tot)}`});const tEnd=Math.max(Date.now(),pts[pts.length-1]);d+=` L${X(tEnd)},${Y(pts.length/tot)}`;
    const gy=[0,.25,.5,.75,1].map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e6ea"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#5d6674">${v*100}%</text>`).join('');
    // eixo X: meses quando o período é longo, dias (sem repetir) quando é curto
    const M=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'],ticks=[];
    if(t1-t0>75*day){const a=new Date(t0);let y=a.getFullYear(),m=a.getMonth()+1;for(;;){if(m>11){m=0;y++}const t=new Date(y,m,1).getTime();if(t>t1)break;ticks.push([t,M[m]+'/'+String(y).slice(2)]);m++}}
    else{let last='';const n=W<520?3:6;for(let i=0;i<=n;i++){const t=t0+(t1-t0)*i/n,dd=new Date(t),l=pad(dd.getDate())+'/'+pad(dd.getMonth()+1);if(l!==last)ticks.push([t,l]);last=l}}
    const every=Math.max(1,Math.ceil(ticks.length/(W<520?4:9))),gx=ticks.filter((_,i)=>i%every===0).map(([t,l])=>`<line x1="${X(t)}" x2="${X(t)}" y1="${H-pb}" y2="${H-pb+4}" stroke="#c7ccd3"/><text x="${X(t)}" y="${H-8}" text-anchor="middle" font-size="11" fill="#5d6674">${l}</text>`).join('');
    // marca os saltos grandes (lançamentos em lote, ex.: pelo BM)
    const grp={};rows.forEach((r,i)=>{const k=new Date(r.at).toDateString();(grp[k]=grp[k]||{t:r.at,n:0,i0:i,by:{}}).n++;grp[k].by[r.by||'']=(grp[k].by[r.by||'']||0)+1});
    const jumps=Object.values(grp).filter(g=>g.n/tot>=.03).map(g=>{const who=Object.entries(g.by).sort((a,b)=>b[1]-a[1])[0][0],x=X(g.t),lab=/^BM/.test(who)?'pelo '+who:g.n+' itens';
      return `<text x="${x-6}" y="${Y((g.i0+g.n/2)/tot)+4}" text-anchor="end" font-size="11" fill="#6b7686">${esc(lab)}</text>`}).join('');
    const hoje=`<line x1="${X(Date.now())}" x2="${X(Date.now())}" y1="${pt}" y2="${H-pb}" stroke="#9aa3ad" stroke-dasharray="3 3"/><text x="${X(Date.now())-4}" y="${pt-8}" text-anchor="end" font-size="10.5" fill="#6b7686">hoje</text>`;
    s.innerHTML=gy+gx+hoje+`<path d="${d} L${X(tEnd)},${Y(0)} Z" fill="#1F386418"/><path d="${d}" fill="none" stroke="#1F3864" stroke-width="2"/>${jumps}<circle cx="${X(tEnd)}" cy="${Y(pts.length/tot)}" r="4" fill="#1F3864"/><text x="${Math.min(X(tEnd),W-pr-4)}" y="${Y(pts.length/tot)-8}" text-anchor="end" font-size="12" font-weight="700" fill="#1F3864">${(pts.length/tot*100).toFixed(1).replace('.',',')}%</text>`};
  draw();if(!drawEvo.ro){drawEvo.ro=new ResizeObserver(()=>{const b=$('evo');if(b)drawEvo()});}drawEvo.ro.disconnect();drawEvo.ro.observe(box);
  const nt=$('evoNote');if(nt&&box.classList.contains('evo0'))nt.textContent='';else if(nt){const bm=rows.filter(r=>/^BM/.test(r.by||'')).length;nt.textContent=bm?`${bm} dos ${pts.length} itens liberados foram marcados com base no BM (medição), na data em que foram lançados no site, e não na data em que o serviço foi executado.`:''}}
function setTab(t){if(t==='painel')t='inicio';if(!SECS.some(x=>x.id===t))t='inicio';tab=t;$('main').hidden=t!=='mapa';$('painel').hidden=t==='mapa';document.body.dataset.sec=t;
  try{localStorage.setItem('sec_'+OID,t)}catch(e){}renderNav();renderAll();if(t!=='mapa')window.scrollTo(0,0)}

// =====================================================================
//  Eventos
// =====================================================================
$('vMapa').onclick=()=>setTab('mapa');$('vPainel').onclick=()=>setTab('painel');
$('pl').addEventListener('change',e=>{view=e.target.value;vb=null;renderAll()});
$('tabs').addEventListener('click',e=>{if(e.target.closest('#arB')){e.stopPropagation();AROPEN=!AROPEN;renderBar();if(AROPEN){const c=document.querySelector('.ari2.on');c&&c.focus()}return}const b=e.target.closest('[data-v]');if(!b)return;AROPEN=false;if(b.dataset.v!==view){view=b.dataset.v;vb=null;if(tab!=='mapa'&&!APP)setTab('mapa')}renderAll()});
document.addEventListener('click',e=>{if(AROPEN&&!e.target.closest('#tabs')){AROPEN=false;renderBar()}});
const MORE=()=>$('bMore').parentNode;function moreSet(o){MORE().classList.toggle('on',o);$('bMore').setAttribute('aria-expanded',o)}
$('bMore').addEventListener('click',e=>{e.stopPropagation();moreSet(!MORE().classList.contains('on'))});
$('morePop').addEventListener('click',()=>moreSet(false));
document.addEventListener('click',e=>{if(!e.target.closest('.more'))moreSet(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&MORE().classList.contains('on')){moreSet(false);$('bMore').focus()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&AROPEN){AROPEN=false;renderBar();$('arB')&&$('arB').focus()}});
$('mode').addEventListener('change',e=>{mode=e.target.value;renderAll()});
$('filt').addEventListener('change',e=>{filt=e.target.value;renderAll()});
$('fchips').addEventListener('click',e=>{const b=e.target.closest('[data-fk]');if(!b)return;const k=b.dataset.fk;filt=filt===k&&k?'':k;$('filt').value=filt;renderAll()});
$('bLote').onclick=openLote;$('bDoc').onclick=()=>openDocs();$('bRes').onclick=()=>openResumo();$('bVis').onclick=$('bVis2').onclick=()=>openVisDlg();$('bRel').onclick=()=>openRelDlg();
$('painel').addEventListener('click',e=>{const c=e.target.closest('[data-cell]');if(!c)return;const[s,v]=c.dataset.cell.split('|');if(!APP)setTab('mapa');select(s,false);open.add(v);if(APP)setAt('amb');renderSide()});
$('left').addEventListener('click',e=>{
  const t=e.target.closest('[data-nct]');if(t){ncTab=t.dataset.nct;renderLeft();return}
  const n=e.target.closest('[data-nc]');if(n){const[s,v,i]=n.dataset.nc.split('|');goItem(s,v,i);return}
  const b=e.target.closest('.setl [data-id]');if(b)select(b.dataset.id,true)});
function goItem(s,v,i){select(s,false);open.add(v);if(APP)setAt('amb');renderSide();
  const el=$('it-'+v+'-'+i);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash')}}
function select(id,scroll){if(PN.r){PN.r=false;applyPN()}if(id!==sel){draft={t:'',v:'',i:''};cmOpen=false;pf='';pAll=false;open=new Set()}sel=id;const s=byId[id];if(s.v!==view){view=s.v;vb=null}renderAll();
  try{history.replaceState(null,'','#'+id)}catch(e){}
  if(APP){if(scroll)setAt('amb');return}
  if(scroll)(matchMedia('(max-width:900px)').matches?$('side'):document.body).scrollIntoView({behavior:'smooth'})}
const SEQOK=new Set();
function seqPend(sid,vid){const s=byId[sid],L=svcsOf(s),k=L.findIndex(x=>x.id===vid);return L.slice(0,k).map(v=>[v,svcStat(s,v)]).filter(([v,x])=>x.p||x.nc)}
function seqAsk(sid,vid,iid,pend,root){const s=byId[sid],v=svcById[vid];
  openDlg('Serviço anterior ainda não liberado',`<p style="margin:0">Você está liberando <b>${esc(code(vid,iid))} ${esc(itemOf(vid,iid).n)}</b> (${esc(v.n)}) em <b>${esc(s.n)}</b>, mas ${pend.length>1?'estes serviços vêm antes na sequência e ainda não estão liberados':'este serviço vem antes na sequência e ainda não está liberado'}:</p>
   <ul class="seql">${pend.map(([w,x])=>`<li><b>${ixOf(w)}. ${esc(w.n)}</b> — ${x.p?`${x.p} pendente${x.p>1?'s':''}`:''}${x.p&&x.nc?' · ':''}${x.nc?`<span style="color:var(--nc)">${x.nc} em NC</span>`:''}</li>`).join('')}</ul>
   <p class="meta" style="margin:0">Liberar fora de ordem pode esconder um serviço que vai ser refeito ou danificado depois (ex.: pintar antes de fechar o forro).</p>
   <label class="ck"><input type="checkbox" id="sqA"> ${root.id==='vis'?'Não avisar de novo nesta vistoria':'Não avisar de novo neste ambiente (até fechar o site)'}</label>`,
   `<button class="btn" id="sqG">Ver ${esc(pend[0][0].n)}</button><button class="btn" id="sqN">Cancelar</button><button class="btn pri" id="sqY">Liberar mesmo assim</button>`);
  $('sqN').onclick=closeDlg;
  $('sqG').onclick=()=>{closeDlg();if(root.id==='vis')return;open.add(pend[0][0].id);renderSide();const f=pend[0][1].first;const el=f&&$('it-'+pend[0][0].id+'-'+f.id);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash')}};
  $('sqY').onclick=()=>{if($('sqA').checked){if(root.id==='vis'&&VI)VI.noseq=true;else SEQOK.add(sid)}closeDlg();setStatus(sid,vid,iid,'C')}}
function itemClick(e){const root=e.currentTarget;
  if(e.target.closest('[data-back]')){setAt('mapa');return}
  const b=e.target.closest('.seg button');if(b){const it=b.closest('.it'),v=it.dataset.v,i=it.dataset.i;
    const before=rec(sel,v,i).st,hadNC=!!ncOpen(sel,v,i);
    // abre a câmera já no toque (precisa ser no mesmo clique)
    const willNC=b.dataset.st==='NC'&&before!=='NC'&&!hadNC,willFix=b.dataset.st==='C'&&hadNC;
    if(b.dataset.st==='C'&&before!=='C'&&!hadNC&&!SEQOK.has(sel)&&!(root.id==='vis'&&VI&&VI.noseq)){const pend=seqPend(sel,v);
      if(pend.length){seqAsk(sel,v,i,pend,root);return}}
    if(touch&&(willNC||willFix))capture({s:sel,v,i,fase:willNC?'antes':'depois'},true);
    setStatus(sel,v,i,b.dataset.st);
    if((APP||root.id==='vis')&&(b.dataset.st==='C'||b.dataset.st==='NA')&&rec(sel,v,i).st===b.dataset.st&&!willFix){const its=svcById[v].itens,k=its.findIndex(x=>x.id===i);
      const nx=its.slice(k+1).find(x=>!rec(sel,v,x.id).st);if(nx)setTimeout(()=>{const el=root.querySelector(`.it[data-v="${v}"][data-i="${nx.id}"]`);if(el){el.scrollIntoView({behavior:'smooth',block:'center'});el.classList.add('flash')}},120)}
    return}
  const tg=e.target.closest('[data-tog]');if(tg){const v=tg.dataset.tog;open.has(v)?open.delete(v):open.add(v);renderSide();return}
  const na=e.target.closest('[data-allna]');if(na){if(!armBtn(na,'Toque de novo para marcar todos os pendentes como NA'))return;allNA(sel,na.dataset.allna);return}
  const cam=e.target.closest('[data-cam]');if(cam){const[v,i,f]=cam.dataset.cam.split('|');capture({s:sel,v,i,fase:f||(ncOpen(sel,v,i)?'antes':null)},true);return}
  const rp=e.target.closest('[data-rep]');if(rp){repFVS([byId[sel]],{fotos:true});return}
  if(e.target.id==='recnew'){openRec();return}
  if(e.target.id==='recdel'){const x=e.target;if(x.dataset.arm){delete REC[sel];send({t:'delete',tb:'recebimentos',col:'setor',id:sel});renderAll()}else{x.dataset.arm=1;x.textContent='Confirmar: desfazer recebimento'}return}
  if(e.target.id==='cmopen'){cmOpen=true;renderSide();$('ctx')&&$('ctx').focus();return}
  if(e.target.id==='send')sendComment();
  if(e.target.id==='addf'){capture({s:sel,v:draft.v||null,i:draft.i||null,fase:null},false);return}
  const pfb=e.target.closest('[data-pf]');if(pfb){pf=pfb.dataset.pf;pAll=false;renderSide();$('fotos').scrollIntoView({behavior:'smooth'});return}
  if(e.target.id==='pall'){pAll=true;renderSide();return}
  const pk=e.target.closest('[data-ncpick]');if(pk){pickStart(pk.dataset.ncpick);return}
  const nfx=e.target.closest('[data-ncfix]');if(nfx){ncFixDlg(nfx.dataset.ncfix);return}
  const nav=e.target.closest('[data-ncav]');if(nav){ncAvisoDlg(nav.dataset.ncav);return}
  const nno=e.target.closest('[data-ncno]');if(nno){ncRefuseDlg(nno.dataset.ncno);return}
  const nok=e.target.closest('[data-ncok]');if(nok){const[v,i]=nok.dataset.ncok.split('|');setStatus(sel,v,i,'C');return}
  const tl=e.target.closest('[data-tl]');if(tl){openTimeline(sel);return}
  if(e.target.closest('[data-hist]')){openHist(sel);return}
  const sk=e.target.closest('[data-ncsee]');if(sk){const n=NCS[sk.dataset.ncsee];if(n){if(APP)setAt('mapa');const r=svg.getBoundingClientRect(),w=VIEWS.find(v=>v.id===view).b[2]/4,h=w*r.height/Math.max(1,r.width);vb=[n.px-w/2,n.py-h/2,w,h];renderMap()}return}
  const rd=e.target.closest('[data-rd]');if(rd){openRenders(sel,+rd.dataset.rd);return}
  if(e.target.closest('[data-go3d]')){window.V3D&&V3D.enter(sel);return}
  const th=e.target.closest('[data-lb]');if(th){const inGal=!!th.closest('.gal');const list=photosOf(sel).filter(c=>!inGal||pfMatch(c));
    LB={list,i:Math.max(0,list.findIndex(c=>c.id===th.dataset.lb))};showLB()}}
function itemChange(e){
  if(e.target.matches('[data-obs]')){const it=e.target.closest('.it');setObs(sel,it.dataset.v,it.dataset.i,e.target.value.trim())}
  if(e.target.matches('input[data-nc]'))setNC(e.target.dataset.id,e.target.dataset.nc,e.target.value.trim());
  if(e.target.id==='pf'){pf=e.target.value;pAll=false;renderSide()}
  if(e.target.id==='csvc'){[draft.v,draft.i]=e.target.value.split('|')}}
for(const r of ['side','vis']){$(r).addEventListener('click',itemClick);$(r).addEventListener('change',itemChange)}
$('side').addEventListener('input',e=>{if(e.target.id==='ctx')draft.t=e.target.value});

// ---------- mover / aproximar ----------
const svg=$('map');const ptrs=new Map();let moved=0,last=null,pinch=null;
function toSvg(cx,cy){const r=svg.getBoundingClientRect();const sc=Math.max(vb[2]/r.width,vb[3]/r.height);
  const ox=(r.width*sc-vb[2])/2,oy=(r.height*sc-vb[3])/2;return[vb[0]-ox+(cx-r.left)*sc,vb[1]-oy+(cy-r.top)*sc,sc]}
// mantém a planta na tela: o arraste para logo depois da borda da planta (margem de 8%)
function clampVb(){const V=VIEWS.find(v=>v.id===view),r=svg.getBoundingClientRect();if(!vb||!r.width||!r.height)return;
  const sc=Math.max(vb[2]/r.width,vb[3]/r.height),W=r.width*sc,H=r.height*sc,ox=(W-vb[2])/2,oy=(H-vb[3])/2,m=Math.max(V.b[2],V.b[3])*0.08;
  const x0=V.b[0]-m,x1=V.b[0]+V.b[2]+m,y0=V.b[1]-m,y1=V.b[1]+V.b[3]+m;
  const fx=x=>W>=x1-x0?Math.min(Math.max(x,x1-W),x0):Math.min(Math.max(x,x0),x1-W),fy=y=>H>=y1-y0?Math.min(Math.max(y,y1-H),y0):Math.min(Math.max(y,y0),y1-H);
  vb[0]=fx(vb[0]-ox)+ox;vb[1]=fy(vb[1]-oy)+oy}
function zoomAt(cx,cy,f){const[x,y]=toSvg(cx,cy);const V=VIEWS.find(v=>v.id===view);
  const nw=Math.min(Math.max(vb[2]*f,V.b[2]/30),V.b[2]*1.6);f=nw/vb[2];
  vb=[x-(x-vb[0])*f,y-(y-vb[1])*f,vb[2]*f,vb[3]*f];clampVb();svg.setAttribute('viewBox',vb.join(' '))}
svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,e.deltaY>0?1.15:1/1.15)},{passive:false});
svg.addEventListener('pointerdown',e=>{ptrs.set(e.pointerId,[e.clientX,e.clientY]);svg.setPointerCapture(e.pointerId);moved=0;last=[e.clientX,e.clientY];
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}svg.classList.add('drag')});
svg.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;ptrs.set(e.pointerId,[e.clientX,e.clientY]);
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,pinch/d);moved+=10}pinch=d;return}
  const[,,sc]=toSvg(0,0);const dx=e.clientX-last[0],dy=e.clientY-last[1];moved+=Math.abs(dx)+Math.abs(dy);last=[e.clientX,e.clientY];
  vb[0]-=dx*sc;vb[1]-=dy*sc;clampVb();svg.setAttribute('viewBox',vb.join(' '))});
function up(e){ptrs.delete(e.pointerId);if(ptrs.size<2)pinch=null;if(!ptrs.size)svg.classList.remove('drag');
  if(e.type==='pointerup'&&moved<6&&!ptrs.size){
    if(PICK){const[x,y]=toSvg(e.clientX,e.clientY);pickDone(x,y);return}
    const t=document.elementFromPoint(e.clientX,e.clientY),pin=t&&t.closest&&t.closest('[data-ncpin]');if(pin){const[a,b,c]=pin.dataset.ncpin.split('|');goItem(a,b,c);return}
    const lk=t&&t.closest&&t.closest('[data-lk]');if(lk){view=lk.dataset.lk;vb=null;renderAll();return}
    const id=t&&t.dataset&&t.dataset.id;if(id)select(id,false)}}
let PICK=null;
function pickStart(id){const n=NCS[id];if(!n||!canWrite)return;PICK={id};const s=byId[n.setor];if(s.v!==view){view=s.v;vb=null}
  if(APP)setAt('mapa');else if(tab!=='mapa')setTab('mapa');renderMap();
  $('pickbar').hidden=false;$('pickt').textContent=`${ncNum(n)} · toque no ponto exato do problema em ${s.n}`;document.body.classList.add('picking')}
function pickEnd(){PICK=null;$('pickbar').hidden=true;document.body.classList.remove('picking')}
function pickDone(x,y){const n=NCS[PICK.id];pickEnd();if(!n)return;n.px=Math.round(x*10)/10;n.py=Math.round(y*10)/10;
  send({t:'update',tb:'ncs',id:n.id,patch:{px:n.px,py:n.py,em:Date.now()}});renderAll();
  banner(`Local da ${ncNum(n)} marcado na planta.`);setTimeout(()=>{if(/marcado na planta/.test($('banner').textContent))banner('')},4000)}
$('pickx').onclick=pickEnd;
svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',up);
$('zin').onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1/1.4)};
$('zout').onclick=()=>{const r=svg.getBoundingClientRect();zoomAt(r.left+r.width/2,r.top+r.height/2,1.4)};
$('map').addEventListener('selectstart',e=>e.preventDefault());
$('zfit').onclick=()=>{vb=null;renderMap()};
// ---------- ocultar/mostrar painéis ----------
const MN=$('main');let PN={};try{PN=JSON.parse(localStorage.getItem('paineis')||'{}')||{}}catch(e){}
function applyPN(){MN.classList.toggle('hl',!!PN.l);MN.classList.toggle('hr',!!PN.r);
  $('togL').setAttribute('aria-label',PN.l?'Mostrar painel de não conformidades':'Ocultar painel de não conformidades');
  $('togR').setAttribute('aria-label',PN.r?'Mostrar ficha do ambiente':'Ocultar ficha do ambiente');try{localStorage.setItem('paineis',JSON.stringify(PN))}catch(e){}}
$('togL').onclick=()=>{PN.l=!PN.l;applyPN()};$('togR').onclick=()=>{PN.r=!PN.r;applyPN()};applyPN();

// =====================================================================
//  Login
// =====================================================================
async function setUser(session){
  const email=session?.user?.email||null;const was=canWrite;canWrite=false;ME='';
  ROLE='';EMPRESA='';
  if(email){let data=null,error=null;
    if(HASOBRA)({data,error}=await sb.from('obra_membros').select('nome,papel,empresa').eq('obra',OID).eq('email',email.toLowerCase()).maybeSingle());
    else{({data,error}=await sb.from('membros').select('nome,papel,empresa').eq('email',email.toLowerCase()).maybeSingle());
      if(error){({data}=await sb.from('membros').select('nome').eq('email',email.toLowerCase()).maybeSingle())}}
    const mk='memb_'+OID+'_'+email.toLowerCase();
    if(error||(!data&&!navigator.onLine)){if(isNet(error)||!navigator.onLine){try{data=JSON.parse(localStorage.getItem(mk)||'null')}catch(e){}if(data)banner('Sem internet: você continua conectado como '+(data.nome||email)+'. O que fizer fica guardado e é enviado quando a conexão voltar.')}}
    else if(data){try{localStorage.setItem(mk,JSON.stringify(data))}catch(e){}}
    if(data){ROLE=data.papel||'fiscal';EMPRESA=data.empresa||'';canWrite=ROLE==='fiscal'||ROLE==='admin';ME=data.nome||email;if(/não está cadastrado/.test($('banner').textContent))banner('')}else{ME=email;banner('Seu e-mail ('+email+') ainda não está cadastrado na equipe. Peça acesso ao responsável.')}}
  if(email&&O.fonte==='db'&&O.semAcesso&&!sessionStorage.getItem('rl_'+OID)){sessionStorage.setItem('rl_'+OID,'1');location.reload();return}
  $('authtxt').textContent=email?ME+(isEmp()?' · empreiteira':ROLE==='chefia'?' · consulta':''):'Somente leitura';
  if(ROLE==='chefia'){let sv='';try{sv=localStorage.getItem('sec_'+OID)||''}catch(e){}if(!sv||sv==='inicio'){if(APP){PSEC='resumo';if(typeof setAt==='function')setAt('painel')}else setTab('resumo')}}document.body.classList.toggle('emp',isEmp());document.body.classList.toggle('memb',!!ROLE);
  $('login').hidden=!!email;$('logout').hidden=!email;$('defsenha').hidden=!email;$('loginbox').hidden=true;
  if(loaded&&was!==canWrite)load();if(loaded)loadAdt();renderAll();if(ROLE)setTimeout(()=>tour(false),900);if(ROLE&&!isEmp())loadSec().then(()=>{renderBell();if(sel&&(APP||tab==='mapa'))renderSide()});else renderBell()}
(async()=>{
  try{const r=await sb.from('obras').select('id').limit(1);HASOBRA=!r.error||isNet(r.error)}catch(e){HASOBRA=isNet(e)}
  const fromLink=/type=(magiclink|recovery|signup|invite)/.test(location.hash);$('auth').hidden=false;
  sb.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT'||ev==='PASSWORD_RECOVERY')setUser(s);if(ev==='PASSWORD_RECOVERY')$('senhabox').hidden=false});
  const {data:{session}}=await sb.auth.getSession();await setUser(session);
  if(session&&fromLink){$('senhabox').hidden=false;try{history.replaceState(null,'',location.pathname)}catch(e){}}
  await flush();await load();loadCfg();realtime();needLicit().then(ok=>{if(ok){ABCC=null;renderAll()}});loadAdt();obCount();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){load();flush()}});
  $('login').onclick=()=>{$('loginbox').hidden=!$('loginbox').hidden;$('email').focus()};
  $('logout').onclick=()=>{$('senhabox').hidden=true;sb.auth.signOut()};
  $('defsenha').onclick=()=>{$('senhabox').hidden=!$('senhabox').hidden;$('nova').focus()};
  $('loginbox').onsubmit=async e=>{e.preventDefault();const em=$('email').value.trim(),pw=$('senha').value;
    if(!pw){$('loginmsg').textContent='Digite a senha, ou use o botão de receber link por e-mail.';return}
    $('loginmsg').textContent='Entrando…';const {error}=await sb.auth.signInWithPassword({email:em,password:pw});
    $('loginmsg').textContent=error?(/invalid/i.test(error.message)?'E-mail ou senha incorretos. Se ainda não criou senha, use o botão de receber link.':'Não foi possível entrar: '+error.message):''};
  $('link').onclick=async()=>{const em=$('email').value.trim();if(!em){$('loginmsg').textContent='Digite seu e-mail primeiro.';return}
    $('link').disabled=true;const {error}=await sb.auth.signInWithOtp({email:em,options:{emailRedirectTo:location.href.split('#')[0]}});
    $('loginmsg').textContent=error?(/rate limit/i.test(error.message)?'Limite de e-mails atingido. Aguarde cerca de 1 hora e peça um único link.':'Não foi possível enviar: '+error.message):'Link enviado para '+em+'. Abra o e-mail neste mesmo aparelho e clique uma única vez.';
    setTimeout(()=>$('link').disabled=false,60000)};
  $('senhabox').onsubmit=async e=>{e.preventDefault();const {error}=await sb.auth.updateUser({password:$('nova').value});
    $('senhamsg').textContent=error?'Não foi possível salvar: '+error.message:'Senha salva! Da próxima vez entre com e-mail e senha.';
    if(!error){$('nova').value='';setTimeout(()=>$('senhabox').hidden=true,3000)}};
})().catch(e=>{console.error(e);banner('Erro ao conectar ao banco de dados.')});

// ---------- app instalável ----------
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
let instEv=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e});
addEventListener('appinstalled',()=>{$('inst').hidden=true});
{let seen=false;try{seen=!!localStorage.getItem('inst_visto')}catch(e){}$('inst').hidden=standalone()||seen;
  if(!$('inst').hidden){try{localStorage.setItem('inst_visto','1')}catch(e){}setTimeout(()=>{$('inst').hidden=true},12000)}}
$('inst').onclick=async()=>{
  if(instEv){instEv.prompt();const r=await instEv.userChoice;instEv=null;if(r.outcome==='accepted')$('inst').hidden=true;return}
  const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  const inapp=/FBAN|FBAV|Instagram|WhatsApp|Line\/|; wv\)|GSA\//.test(ua),and=/Android/.test(ua),safari=ios&&!/CriOS|FxiOS|EdgiOS/.test(ua);
  const url=location.href.split('#')[0];
  let body;
  if(inapp)body=`<p style="margin:0">Você abriu o link dentro de outro aplicativo (WhatsApp, Instagram, e-mail…), que não permite instalar.</p><ol class="steps"><li>Toque nos <b>três pontinhos</b> ou no ícone de compartilhar desse aplicativo.</li><li>Escolha <b>Abrir no navegador</b> (${ios?'Safari':'Chrome'}).</li><li>Lá, toque de novo em <b>Instalar app</b>.</li></ol>`;
  else if(ios&&!safari)body=`<p style="margin:0">No iPhone, só o <b>Safari</b> instala apps de sites.</p><ol class="steps"><li>Copie o endereço: <b>${esc(url)}</b> <button class="lnk" id="cpy">copiar</button></li><li>Abra o <b>Safari</b> e cole o endereço.</li><li>Toque em <b>Compartilhar</b> (quadrado com seta ↑) → <b>Adicionar à Tela de Início</b> → <b>Adicionar</b>.</li></ol>`;
  else if(ios)body=`<ol class="steps"><li>Toque no botão <b>Compartilhar</b> (quadrado com seta ↑) na barra do Safari.</li><li>Role a lista e toque em <b>Adicionar à Tela de Início</b>.</li><li>Toque em <b>Adicionar</b>. O ícone azul do Mapa da Obra aparece na tela inicial.</li></ol>`;
  else if(and)body=`<ol class="steps"><li>Toque nos <b>três pontinhos ⋮</b> no canto superior direito do Chrome.</li><li>Toque em <b>Instalar app</b> (ou <b>Adicionar à tela inicial</b>).</li><li>Confirme em <b>Instalar</b>.</li></ol><p class="meta" style="margin:0">Se não aparecer a opção, atualize o Chrome pela Play Store e abra o site de novo.</p>`;
  else body=`<ol class="steps"><li>No Chrome ou Edge, clique no ícone de instalar na barra de endereço (um monitor com seta ↓), à direita do endereço.</li><li>Ou abra o menu ⋮ → <b>Transmitir, salvar e compartilhar</b> → <b>Instalar página como app</b>.</li></ol>`;
  openDlg('Instalar o Mapa da Obra',body,'<button class="btn pri" id="instok">Entendi</button>');$('instok').onclick=closeDlg;
  const c=$('cpy');if(c)c.onclick=()=>{navigator.clipboard.writeText(url).then(()=>c.textContent='copiado!',()=>{})}};
if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg=>{const chk=()=>reg.update().catch(()=>{});setInterval(chk,20*60*1000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)chk()})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had)showUpd()})}
// busca geral: ambientes/frentes, NCs, pranchas e plantas
const nrm=t=>String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function gqRun(){const q=nrm($('gq').value.trim()),box=$('gqr');if(q.length<2){box.hidden=true;return}const ws=q.split(/\s+/),hit=t=>{const x=nrm(t);return ws.every(w=>x.includes(w))};const R=[];
  VIEWS.forEach(v=>{if(hit(v.n))R.push({t:'Planta',n:v.n,go:()=>{view=v.id;vb=null;APP?setAt('mapa'):setTab('mapa')}})});
  SECTORS.forEach(x=>{if(hit(x.n+' '+(x.r||'')+' '+x.id))R.push({t:x.m?'Trecho':'Ambiente',n:x.n,d:viewName(x.v)+(x.m?` · ${nf(x.m)} m`:''),go:()=>{if(!APP)setTab('mapa');select(x.id,false);if(APP)setAt('amb')}})});
  ncList().forEach(n=>{if(hit(ncNum(n)+' '+(n.descricao||'')+' '+(byId[n.setor]?.n||'')))R.push({t:'NC',n:ncNum(n)+' — '+(byId[n.setor]?.n||''),d:(n.descricao||'')+' · '+n.status,go:()=>{if(!APP)setTab('mapa');goItem(n.setor,n.servico,n.item)}})});
  (PRJ||[]).forEach(p=>{if(!p.obsoleta&&hit((p.codigo||'')+' '+p.titulo))R.push({t:'Prancha',n:(p.codigo?p.codigo+' — ':'')+p.titulo,d:p.disciplina+(p.revisao?' · '+p.revisao:''),go:()=>p.arquivo&&openDoc(p.arquivo)})});
  gqRun.R=R.slice(0,14);box.innerHTML=gqRun.R.length?gqRun.R.map((r,i)=>`<button data-gi="${i}" class="${i?'':'on'}"><span class="gt">${r.t}</span><span><b>${esc(r.n)}</b>${r.d?`<small>${esc(r.d)}</small>`:''}</span></button>`).join(''):'<div class="gnone">Nada encontrado.</div>';box.hidden=false}
function gqGo(i){const r=(gqRun.R||[])[i];if(!r)return;$('gqr').hidden=true;$('gq').value='';$('gq').blur();r.go()}
if($('gq')){$('gq').addEventListener('input',()=>{clearTimeout(gqRun.t);gqRun.t=setTimeout(gqRun,120)});$('gq').addEventListener('focus',()=>{if(!PRJ&&ROLE&&typeof loadSec==='function')loadSec();gqRun()});
  $('gq').addEventListener('keydown',e=>{const bs=[...$('gqr').querySelectorAll('button')];let k=bs.findIndex(b=>b.classList.contains('on'));
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!bs.length)return;bs[k]?.classList.remove('on');k=(k+(e.key==='ArrowDown'?1:-1)+bs.length)%bs.length;bs[k].classList.add('on');bs[k].scrollIntoView({block:'nearest'})}
    else if(e.key==='Enter'){e.preventDefault();gqGo(k<0?0:+bs[k].dataset.gi)}else if(e.key==='Escape'){$('gqr').hidden=true;$('gq').blur()}});
  $('gqr').addEventListener('mousedown',e=>{const b=e.target.closest('[data-gi]');if(b){e.preventDefault();gqGo(+b.dataset.gi)}});
  document.addEventListener('click',e=>{if(!e.target.closest('.gsrch'))$('gqr').hidden=true})}
// ---------- ajuda rápida (primeiro acesso de cada pessoa; reabre pelo menu "Ajuda") ----------
function tour(force){const key='tour1_'+(ME||'').toLowerCase();if(!force&&navigator.webdriver&&!/tour=1/.test(location.search))return;try{if(!force&&localStorage.getItem(key))return}catch(e){}
  if(!force&&(!$('dlg').hidden||!$('rep').hidden))return;
  const emp=isEmp(),pill=(c,t)=>`<span class="tpill" style="background:${c}">${t}</span>`,ph=(ico,txt)=>`<div class="tph"><span>${ico}</span>${txt}</div>`;
  const P=[
   ['Bem-vindo ao Mapa da Obra',`<p>Aqui fica tudo da fiscalização: a planta da obra, o que já foi conferido, as fotos, as não conformidades (NC), o diário e a medição.</p>
     <p>${emp?'Como <b>empreiteira</b>, você vê o mapa, recebe as NCs e envia a foto de cada correção.':'Como <b>fiscal</b>, você confere cada serviço no local e libera, ou abre uma NC.'}</p><p class="meta">São só 5 telas. Dá para rever depois em <b>Ajuda</b>, no menu.</p>`],
   ['1. O mapa mostra a situação de cada ambiente',`<p>Cada ambiente, ou trecho de rede, é pintado conforme o andamento:</p>
     <div class="tleg">${pill('var(--ini)','Não iniciado')}${pill('var(--pend)','Em andamento')}${pill('var(--c)','Liberado')}${pill('var(--nc)','Com NC')}${pill('#1F3864','Recebido')}</div>
     <p>Toque num ambiente para abrir a ficha. Use os dedos (ou a roda do mouse) para aproximar. O botão <b>Área</b> troca de planta.</p>`],
   ['2. Conferir: C, NC ou NA',`<p>A ficha lista os serviços na ordem de execução. Cada item tem o critério de aceitação e três botões:</p>
     <div class="tleg">${pill('var(--c)','C')} conforme ${pill('var(--nc)','NC')} não conforme ${pill('var(--na)','NA')} não se aplica</div>
     <p>${emp?'Você vê o resultado que o fiscal marcou em cada item.':'Marque <b>C</b> só depois de verificar no local, como o critério manda. Pré-requisitos vêm primeiro: se o anterior estiver pendente, o site avisa.'}</p>`],
   ['3. Foto de tudo que importa',`${ph('📷','Toque na <b>câmera</b> ao lado do item. A foto fica com data, hora e localização.')}
     <p>${emp?'Na correção de uma NC, a foto do <b>depois</b> é obrigatória: é ela que o fiscal confere.':'Fotografe o item conferido e, numa NC, o problema (<b>antes</b>). A empreiteira envia o <b>depois</b>.'}</p><p class="meta">Sem internet? Pode continuar: tudo fica guardado no celular e é enviado quando o sinal voltar.</p>`],
   ['4. Não conformidade (NC)',emp?`<p>Quando o fiscal marca <b>NC</b>, você recebe a NC com a descrição, a ação exigida e o <b>prazo</b>.</p><ol class="tst"><li>Abra a NC (no Início, em "Para corrigir").</li><li>Corrija no local.</li><li>Envie a foto da correção e toque em <b>Enviar correção</b>.</li></ol><p>O fiscal confere e resolve, ou devolve com o motivo.</p>`
     :`<p>Ao marcar <b>NC</b>, descreva o problema, a ação exigida, o responsável e o prazo. A NC aparece em vermelho no mapa e no Início.</p><ol class="tst"><li>A empreiteira corrige e envia a foto.</li><li>Você confere no local.</li><li><b>Conferi no local</b> resolve. <b>Recusar</b> devolve com o motivo.</li></ol><p class="meta">Enquanto a NC estiver aberta, o valor do serviço fica retido na medição.</p>`],
   ['5. Onde fica cada coisa',`<ul class="tst"><li><b>Início:</b> o que precisa da sua atenção hoje.</li><li><b>Busca</b> (no topo): digite um ambiente, PV, NC ou prancha.</li>${emp?'':'<li><b>Diário de obra:</b> o RDO do dia. <b>Financeiro:</b> medição. <b>Aditivos:</b> pedidos e prazos.</li><li><b>Qualidade e NCs:</b> relatórios, termo de recebimento e o pacote para o processo (SEI).</li>'}<li><b>Projetos:</b> as pranchas da obra.</li><li><b>📘 Como fazer</b> (dentro de cada serviço): passo a passo, como deve ficar e fotos de exemplo. Palavras sublinhadas têm explicação: é só tocar.</li><li><b>Modo treinamento</b> (no menu): pratique à vontade, nada é salvo.</li></ul><p>Pronto! Bom trabalho.</p>`]];
  let i=0;const draw=()=>{const [t,b]=P[i];
    openDlg(esc(t),`<div class="tbody">${b}</div><div class="tdots">${P.map((_,k)=>`<i class="${k===i?'on':''}"></i>`).join('')}</div>`,
     `${i<P.length-1?'<button class="btn" id="tSk">Pular</button>':''}<span class="sp"></span>${i?'<button class="btn" id="tPr">‹ Anterior</button>':''}<button class="btn pri" id="tNx">${i<P.length-1?'Próximo ›':'Começar'}</button>`);$('dbox').classList.add('tourbox');
    const done=()=>{try{localStorage.setItem(key,'1')}catch(e){}$('dbox').classList.remove('tourbox');closeDlg()};
    if($('tSk'))$('tSk').onclick=done;if($('tPr'))$('tPr').onclick=()=>{i--;draw()};$('tNx').onclick=()=>{if(i<P.length-1){i++;draw()}else done()};$('dx').onclick=done};
  draw()}
window.tour=tour;
function showUpd(){if($('updbar'))return;const d=document.createElement('div');d.id='updbar';d.innerHTML='<span>Nova versão do Mapa da Obra disponível.</span><button class="btn pri sm" id="updGo">Atualizar agora</button>';document.body.appendChild(d);$('updGo').onclick=()=>location.reload()}
window.showUpd=showUpd;

// ---------- várias obras ----------
function openObras(){openDlg('Escolher obra',`<div class="obl">${OBRAS.map(o=>`<a class="obi${o.id===OID?' cur':''}" href="?obra=${o.id}" data-obra="${o.id}"><b>${esc(o.n)}</b><span>${esc(o.d||'')}</span>${o.id===OID?'<em>aberta</em>':''}</a>`).join('')}</div>`,`<button class="btn" id="obFx">Fechar</button>`);
  $("obFx").onclick=closeDlg;$("dbox").querySelectorAll('[data-obra]').forEach(a=>a.onclick=()=>{try{localStorage.setItem('obra',a.dataset.obra)}catch(e){}})}
$('obrasw').hidden=OBRAS.length<2;$('obrasw').onclick=openObras;
// vista 3D: só baixa o módulo (e o three.js) nas obras que têm modelo 3D
if(O.modelo3d)setTimeout(()=>{const s3=document.createElement('script');s3.type='module';s3.src='vista3d.js'+(APPV?'?v='+APPV:'');document.body.appendChild(s3)},0);
// ponte para a vista 3D (vista3d.js)
window.MAPA={O,SECTORS,byId,colorOf,info,SIT,COL,passFilter,esc,get sel(){return sel},get app(){return APP},
  select:id=>{select(id,false)},openAmb:()=>{if(APP)setAt('amb');else if(PN.r){PN.r=false;applyPN()}},openRenders};
// =====================================================================
//  Documentos da fiscalização: RDO, boletim de medição, termos de recebimento
// =====================================================================
const ORC=O.orcamento||null,LOCAIS=(ORC&&ORC.locais)||[];
const LOCV=LOCAIS.filter(l=>l.views&&l.views.length);
const locSecs=l=>l?SECTORS.filter(s=>l.views.includes(s.v)):SECTORS;
const r2=x=>Math.round(x*100)/100;
const nfm=(x,d=2)=>x==null||isNaN(x)?'—':Number(x).toLocaleString('pt-BR',{minimumFractionDigits:0,maximumFractionDigits:d});
const pctF=x=>x==null?'—':Math.round(x*100)+'%';
async function dbList(tb,order){try{const {data,error}=await qO(sb.from(tb).select('*'),tb).order(order||'em');if(error)throw error;return data||[]}
  catch(e){console.error(e);banner(/relation|does not exist|schema cache/i.test(e.message||'')?'Recurso ainda não ativado no banco. Avise o responsável.':'Não foi possível carregar: sem internet ou sem permissão.');return null}}
function signRow(cvId,clrId){const cv=$(cvId),p=sigPad(cv);cv.addEventListener('pointerdown',()=>cv.classList.add('drawn'));$(clrId).onclick=()=>{p.clear();cv.classList.remove('drawn')};return p}
const hasDocs=()=>!!ROLE;

// ---------- central de documentos ----------
function openDocs(){
  const card=(id,ic,t,d)=>`<button class="doccard" id="${id}"><span class="dic">${ic}</span><b>${t}</b><span>${d}</span></button>`;
  openDlg('Documentos da fiscalização',`<div class="docs">
   ${card('dRdo','📒','Diário de obra (RDO)','Clima, efetivo, atividades e ocorrências do dia, com as liberações e fotos do mapa.')}
   ${card('dMed','📐','Boletim de medição','Quantidade do orçamento apta a medir: só o que tem FVS liberada.')}
   ${card('dTer','📝','Termo de recebimento','Provisório ou definitivo, por casa ou obra toda, com as pendências.')}
   ${card('dAdt','⚖️','Aditivos e alterações','Simule acréscimos, supressões e itens novos, com os limites do art. 125 e o desconto do art. 128.')}
   ${card('dXls','📊','Planilha FVS (Excel)','Exporta as FVS no modelo GBMAR, já preenchidas com os resultados do mapa.')}
  </div>${canWrite?'':'<p class="meta" style="margin:0">Só o fiscal cria e altera estes documentos. Você pode consultar e imprimir.</p>'}`,`<button class="btn" id="dClose">Fechar</button>`);
  $('dClose').onclick=closeDlg;$('dRdo').onclick=()=>openRdo();$('dMed').onclick=()=>openMed();$('dTer').onclick=()=>openTermo();$('dAdt').onclick=()=>openAdt();$('dXls').onclick=()=>{closeDlg();exportFVS()}}

// ---------- RDO ----------
const CLIMA=['Bom','Nublado','Chuvoso','Impraticável'];
const FUNCOES=['Engenheiro','Encarregado','Pedreiro','Servente','Pintor','Gesseiro','Eletricista','Encanador','Carpinteiro','Serralheiro','Montador','Outros'];
function rdoAuto(day){const d0=new Date(day+'T00:00').getTime(),d1=d0+864e5,inD=t=>t>=d0&&t<d1,L=[];
  const rec=Object.values(LIB).filter(r=>r.st&&inD(r.at)&&byId[r.s]);const by={};
  rec.forEach(r=>{const k=r.v+'|'+r.st;(by[k]=by[k]||new Set()).add(byId[r.s].n)});
  SVC.forEach(v=>['C','NA','NC'].forEach(st=>{const a=by[v.id+'|'+st];if(a)L.push(`• ${v.n}: ${st==='C'?'itens liberados':st==='NA'?'itens marcados não se aplica':'não conformidades'} em ${[...a].slice(0,8).join(', ')}${a.size>8?` e mais ${a.size-8}`:''}.`)}));
  const all=ncList(),ab=all.filter(n=>inD(n.aberta_em)),rs=all.filter(n=>n.status==='Resolvida'&&inD(n.resolvida_em)),cf=all.filter(n=>n.corrigida_em&&inD(n.corrigida_em));
  if(ab.length)L.push(`• ${ab.length} NC aberta${ab.length>1?'s':''}: ${ab.slice(0,6).map(n=>ncNum(n)+' '+byId[n.setor].n).join('; ')}.`);
  if(cf.length)L.push(`• ${cf.length} NC informada${cf.length>1?'s':''} como corrigida${cf.length>1?'s':''} pela empreiteira.`);
  if(rs.length)L.push(`• ${rs.length} NC resolvida${rs.length>1?'s':''} após reverificação.`);
  const rc=Object.values(REC).filter(r=>r.data===day&&byId[r.setor]);if(rc.length)L.push(`• Recebido${rc.length>1?'s':''}: ${rc.map(r=>byId[r.setor].n).join(', ')}.`);
  // fotos e anotações do dia, por serviço e ambiente
  const fd=CMS.filter(c=>(c.f||c.k==='nota')&&inD(c.at)&&byId[c.s]),fb={};fd.forEach(c=>{const k=c.v?svcName(c.v):'Vistoria geral';(fb[k]=fb[k]||{f:0,n:0,a:new Set()});c.f?fb[k].f++:fb[k].n++;fb[k].a.add(byId[c.s].n)});
  Object.entries(fb).forEach(([k,x])=>L.push(`• ${k}: ${[x.f?`${x.f} foto${x.f>1?'s':''}`:'',x.n?`${x.n} anotaç${x.n>1?'ões':'ão'}`:''].filter(Boolean).join(' e ')} em ${[...x.a].slice(0,6).join(', ')}${x.a.size>6?` e mais ${x.a.size-6}`:''}.`));
  if(L.length)return 'Registrado no mapa neste dia:\n'+L.join('\n');
  // nada registrado no dia: sugere as frentes em andamento (serviço da vez em cada área) para o fiscal completar
  const fr={};SECTORS.forEach(s=>{const I=info(s);if(!I.et||I.sit==='lib'||I.sit==='rec')return;const k=I.et.n,a=viewName(s.v);(fr[k]=fr[k]||new Set()).add(a)});
  const F=Object.entries(fr).slice(0,8);
  return F.length?`Nenhuma verificação registrada no mapa neste dia. Frentes que estão na vez pelo mapa (confira e ajuste ao que foi executado):\n${F.map(([k,a])=>`• ${k} — ${[...a].join(', ')}`).join('\n')}`:'Nenhuma verificação registrada no mapa neste dia.'}
// equipamentos do diário (obras de infraestrutura): quantidade e horas por máquina, gravados no texto do RDO
function eqParse(t){const m={};let resto=[];(t||'').split(/;\s*/).forEach(x=>{const r=x.match(/^(.+?):\s*(\d+)\s*un(?:\s*·\s*([\d,.]+)\s*h)?$/);if(r)m[r[1].trim()]={n:+r[2],h:r[3]?r[3].replace(',','.'):''};else if(x.trim())resto.push(x.trim())});return{m,resto:resto.join('; ')}}
function eqGrid(t,dis){const {m,resto}=eqParse(t);const ls=[...O.equipamentos,...Object.keys(m).filter(k=>!O.equipamentos.includes(k))];
  return `<fieldset class="eqf"><legend>Equipamentos na obra</legend><table class="dt eqt"><thead><tr><th>Equipamento</th><th>Qtd.</th><th>Horas trabalhadas</th></tr></thead><tbody>${ls.map(e=>`<tr><td>${esc(e)}</td><td><input type="number" min="0" inputmode="numeric" data-eqn="${esc(e)}" value="${m[e]?.n||''}" ${dis}></td><td><input type="number" min="0" step="0.5" inputmode="decimal" data-eqh="${esc(e)}" value="${m[e]?.h||''}" ${dis}></td></tr>`).join('')}</tbody></table>
   <label>Outros equipamentos<input type="text" id="rdEqO" value="${esc(resto)}" placeholder="Ex.: gerador, bomba submersível" ${dis}></label></fieldset>`}
function eqText(){const out=[];$('dbox').querySelectorAll('[data-eqn]').forEach(i=>{const n=+i.value;if(n>0){const h=$('dbox').querySelector(`[data-eqh="${CSS.escape(i.dataset.eqn)}"]`).value;out.push(`${i.dataset.eqn}: ${n} un${h?` · ${String(h).replace('.',',')} h`:''}`)}});
  const o=$('rdEqO').value.trim();if(o)out.push(o);return out.join('; ')}
// ---------- RDO: tempo do dia (Open-Meteo) e segurança do trabalho ----------
async function rdoClima(day){try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${OBRA_LL[0]}&longitude=${OBRA_LL[1]}&hourly=precipitation,weather_code,cloud_cover&timezone=America%2FRecife&start_date=${day}&end_date=${day}`);const w=await r.json();if(!w.hourly)return null;
    const H=w.hourly,per=(a,b)=>{let mm=0,cc=0,n=0,code=0;H.time.forEach((t,i)=>{const h=+t.slice(11,13);if(h>=a&&h<b){mm+=H.precipitation[i]||0;cc+=H.cloud_cover[i]||0;n++;code=Math.max(code,H.weather_code[i]||0)}});mm=Math.round(mm*10)/10;
      return{v:mm>=1||code>=61?'Chuvoso':(n&&cc/n>=60)||code>=3?'Nublado':'Bom',mm}};
    const m=per(7,12),t=per(12,17);return{m:m.v,t:t.v,mm:{m:m.mm?String(m.mm).replace('.',','):'',t:t.mm?String(t.mm).replace('.',','):''}}}catch(e){return null}}
const SEG=[['epi','Uso de EPI','capacete, botina, luvas, óculos e protetor auricular'],['alt','Trabalho em altura','andaime/escada travados, guarda-corpo, cinto e linha de vida'],['sin','Sinalização e isolamento','áreas de risco isoladas e sinalizadas'],['ele','Instalações elétricas provisórias','quadros fechados, cabos protegidos, sem emendas expostas'],['org','Ordem e limpeza','circulação livre, entulho recolhido, material empilhado'],['maq','Máquinas e ferramentas','em bom estado e com proteções'],['ext','Extintor e primeiros socorros','acessíveis e dentro da validade']];
const SEGST={ok:['OK','#1a7f37'],nok:['Não conforme','#b42318'],na:['NA','#6b7280']};
function segHtml(sg,dis){const I=(sg&&sg.itens)||{};
  return `<fieldset class="segf"><legend>🦺 Segurança do trabalho</legend><p class="meta" style="margin:0 0 6px">Marque como estava no dia. Item "Não conforme" pede observação e, de preferência, foto.</p>
   ${SEG.map(([k,n,d])=>{const x=I[k]||{};return `<div class="segi" data-seg="${k}"><div class="segn"><b>${n}</b><small>${d}</small></div><div class="seg segb" role="group" aria-label="${n}">${Object.entries(SEGST).map(([v,[l]])=>`<button type="button" data-sv="${v}" ${x.st===v?`data-on="${v}"`:''} aria-pressed="${x.st===v}" ${dis}>${v==='nok'?'Não':l}</button>`).join('')}</div>
     <div class="segx" ${x.st==='nok'?'':'hidden'}><input type="text" data-so placeholder="O que estava errado e o que foi feito" value="${esc(x.obs||'')}" ${dis}>${dis?'':`<button type="button" class="btn sm" data-sf>📷 ${x.foto?'Trocar foto':'Foto'}</button>`}${x.foto?`<img class="segph" src="${esc(photoUrl(x.foto))}" alt="" data-sp="${esc(x.foto)}">`:''}</div></div>`}).join('')}</fieldset>`}
function segWire(){const box=$('dbox');box.querySelectorAll('.segi').forEach(r=>{
  r.querySelectorAll('[data-sv]').forEach(b=>b.onclick=()=>{const on=b.dataset.on;r.querySelectorAll('[data-sv]').forEach(x=>{x.removeAttribute('data-on');x.setAttribute('aria-pressed','false')});if(!on){b.dataset.on=b.dataset.sv;b.setAttribute('aria-pressed','true')}r.querySelector('.segx').hidden=r.querySelector('[data-sv][data-on="nok"]')==null});
  const f=r.querySelector('[data-sf]');if(f)f.onclick=()=>pickImg(async blob=>{if(TREINO){toast('Modo treinamento: a foto não foi enviada.');return}const path=`${OID}/seg/${$('rdD').value||today()}-${r.dataset.seg}-${uuid().slice(0,8)}.jpg`;toast('Enviando a foto…');
    const up=await sb.storage.from('fotos').upload(path,blob,{contentType:'image/jpeg'});if(up.error){toast('Não foi possível enviar a foto: '+up.error.message);return}
    let im=r.querySelector('.segph');if(!im){im=document.createElement('img');im.className='segph';r.querySelector('.segx').appendChild(im)}im.src=photoUrl(path);im.dataset.sp=path;f.textContent='📷 Trocar foto';toast('Foto anexada.')})})}
function segData(){const o={};$('dbox').querySelectorAll('.segi').forEach(r=>{const b=r.querySelector('[data-sv][data-on]');if(!b)return;const x={st:b.dataset.sv};if(x.st==='nok'){x.obs=r.querySelector('[data-so]').value.trim();const im=r.querySelector('.segph');if(im&&im.dataset.sp)x.foto=im.dataset.sp}o[r.dataset.seg]=x});return Object.keys(o).length?{itens:o}:null}
const segNok=r=>Object.entries((r&&r.seguranca&&r.seguranca.itens)||{}).filter(([k,x])=>x.st==='nok').map(([k,x])=>({k,n:(SEG.find(s=>s[0]===k)||[k,k])[1],...x}));
function pickImg(cb,max){const i=document.createElement('input');i.type='file';i.accept='image/*';i.onchange=async()=>{const f=i.files[0];if(!f)return;try{let bm;try{bm=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){bm=await new Promise((r,j)=>{const im=new Image();im.onload=()=>r(im);im.onerror=j;im.src=URL.createObjectURL(f)})}
  const k=Math.min(1,(max||1600)/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);cb(await new Promise(r=>cv.toBlob(r,'image/jpeg',.84)))}catch(e){toast('Não foi possível ler a imagem.')}};i.click()}
async function delRdo(id,btn){if(!canWrite)return;if(!confirmDel(btn))return;const r=(RDOS||[]).find(x=>x.id===id);
  if(!await dbDel('rdo',id))return;if(RDOS)RDOS=RDOS.filter(x=>x.id!==id);if(renderFin.c&&renderFin.c.r)renderFin.c.r=renderFin.c.r.filter(x=>x.id!==id);
  closeDlg();renderSection();toast(`RDO nº ${String(r?.numero||0).padStart(3,'0')}${r?' de '+fmtD(r.data):''} excluído.`)}
function rdoCache(r){if(TREINO)return;if(RDOS){const i=RDOS.findIndex(x=>x.id===r.id);if(i>=0)RDOS[i]=r;else RDOS.push(r)}if(renderFin.c&&renderFin.c.r){const i=renderFin.c.r.findIndex(x=>x.id===r.id);if(i>=0)renderFin.c.r[i]=r;else renderFin.c.r.push(r)}}
const rdoOk=r=>!!(r&&(r.fiscal_nome||'').trim()&&r.fiscal_assinatura&&(r.emp_nome||'').trim()&&r.emp_assinatura);
const rdoFalta=r=>[!(r.fiscal_nome||'').trim()&&'nome do fiscal',!r.fiscal_assinatura&&'assinatura do fiscal',!(r.emp_nome||'').trim()&&'nome da empreiteira',!r.emp_assinatura&&'assinatura da empreiteira'].filter(Boolean);
async function openRdo(day){day=day||today();const list=await dbList('rdo','data');if(!list)return;
  const cur=list.find(r=>r.data===day)||null,ef=Object.fromEntries((cur?.efetivo||[]).map(e=>[e.f,e.n]));
  const num=cur?.numero||(list.reduce((m,r)=>Math.max(m,r.numero||0),0)+1),dis=canWrite?'':'disabled',prevRdo=list.filter(r=>r.data<day).sort((a,b)=>b.data.localeCompare(a.data))[0]||null;
  const sel=(id,v)=>`<select id="${id}" ${dis}>${CLIMA.map(c=>`<option ${c===(v||'Bom')?'selected':''}>${c}</option>`).join('')}</select>`;
  openDlg(`Diário de obra — RDO nº ${String(num).padStart(3,'0')}`,`
   <div class="ad" style="margin:0"><label>Data<input type="date" id="rdD" value="${day}" max="${today()}"></label><label>Abrir RDO anterior<select id="rdL"><option value="">—</option>${list.slice().reverse().map(r=>`<option value="${r.data}" ${r.data===day?'selected':''}>Nº ${String(r.numero||0).padStart(3,'0')} · ${fmtD(r.data)}</option>`).join('')}</select></label></div>
   <div class="ad" style="margin:0"><label>Tempo pela manhã${sel('rdCm',cur?.clima_manha)}</label><label>Tempo pela tarde${sel('rdCt',cur?.clima_tarde)}</label></div>
   ${canWrite&&!cur?`<div class="rdq"><span class="meta" id="rdWx">⏳ Buscando o tempo do dia…</span>${prevRdo?`<button class="btn sm" type="button" id="rdRep">↺ Repetir efetivo e equipamentos do RDO nº ${String(prevRdo.numero||0).padStart(3,'0')}</button>`:''}</div>`:''}
   <label class="ck"><input type="checkbox" id="rdP" ${cur&&cur.praticavel===false?'':'checked'} ${dis}> Dia praticável (houve trabalho)</label>
   <fieldset><legend>Efetivo no canteiro</legend><div class="efg">${FUNCOES.map(f=>`<label>${f}<input type="number" min="0" inputmode="numeric" data-ef="${f}" value="${ef[f]??''}" ${dis}></label>`).join('')}</div><div class="meta" id="rdTot"></div></fieldset>
   <div id="rdEqW">${O.equipamentos?eqGrid(cur?.equipamentos||'',dis):`<label>Equipamentos<input type="text" id="rdEq" value="${esc(cur?.equipamentos||'')}" placeholder="Ex.: andaime, betoneira, plataforma" ${dis}></label>`}</div>
   <label>Atividades executadas <button class="lnk" id="rdAuto" type="button" ${dis}>preencher com o mapa</button><span class="dw"><textarea id="rdA" rows="6" placeholder="O que foi executado hoje. Use “preencher com o mapa” para puxar as verificações, fotos e NCs do dia." ${dis}>${esc(cur?cur.atividades:(x=>/^Registrado/.test(x)?x:'')(rdoAuto(day)))}</textarea>${canWrite?mic():''}</span></label>
   <label>Ocorrências<span class="dw"><textarea id="rdO" rows="3" placeholder="Paralisações, acidentes, falta de material, interferências…" ${dis}>${esc(cur?.ocorrencias||'')}</textarea>${canWrite?mic():''}</span></label>
   ${segHtml(cur?.seguranca,dis)}
   <label>Visitas e comunicações<span class="dw"><input type="text" id="rdV" value="${esc(cur?.visitas||'')}" ${dis}>${canWrite?mic():''}</span></label>
   ${canWrite?`<fieldset><legend>Fiscal</legend><label>Nome<input type="text" id="rdFn" value="${esc(cur?.fiscal_nome||ME)}"></label>${cur?.fiscal_assinatura?`<img class="sigimg" src="${sigSrc(cur.fiscal_assinatura)}" alt="Assinatura salva"><div class="meta">Assinatura salva. Assine de novo abaixo para trocar.</div>`:''}<canvas class="sig" id="rdFs"></canvas><button class="lnk" id="rdFc" type="button">limpar</button></fieldset>
   <fieldset><legend>Responsável da empreiteira</legend><label>Nome<input type="text" id="rdEn" value="${esc(cur?.emp_nome||'')}"></label>${cur?.emp_assinatura?`<img class="sigimg" src="${sigSrc(cur.emp_assinatura)}" alt="Assinatura salva">`:''}<canvas class="sig" id="rdEs"></canvas><button class="lnk" id="rdEc" type="button">limpar</button></fieldset>`:''}`,
   `${canWrite&&cur?'<button class="btn del" id="rdX">Excluir</button>':''}<span class="meta" id="rdM" style="flex:1"></span><button class="btn" id="rdC">Fechar</button>${rdoOk(cur)?'<button class="btn" id="rdPr">Imprimir</button>':''}${canWrite?'<button class="btn" id="rdR">Salvar rascunho</button><button class="btn pri" id="rdS">Salvar e gerar</button>':''}`);
  if(cur&&!rdoOk(cur))$('rdM').textContent='Rascunho: o RDO só é gerado com os dois nomes e as duas assinaturas.';
  const tot=()=>{let n=0;$('dbox').querySelectorAll('[data-ef]').forEach(i=>n+=+i.value||0);$('rdTot').textContent=`Total: ${n} pessoa${n===1?'':'s'}`};tot();$('dbox').addEventListener('input',e=>{if(e.target.dataset.ef!=null)tot()});
  $('rdC').onclick=closeDlg;$('rdD').onchange=e=>openRdo(e.target.value||today());$('rdL').onchange=e=>{if(e.target.value)openRdo(e.target.value)};
  if($('rdAuto'))$('rdAuto').onclick=()=>{const t=rdoAuto($('rdD').value||day),cur0=$('rdA').value.trim();$('rdA').value=cur0&&!cur0.startsWith('Registrado no mapa')&&!cur0.startsWith('Nenhuma')?cur0+'\n\n'+t:t;toast(/^Registrado/.test(t)?'Atividades do mapa colocadas no texto. Complete com o que mais foi feito.':'Não há verificações no mapa neste dia: coloquei as frentes da vez para você ajustar.')};
  if($('rdPr'))$('rdPr').onclick=()=>{closeDlg();repRdo(cur)};
  if($('rdX'))$('rdX').onclick=()=>delRdo(cur.id,$('rdX'));
  if(!canWrite)return;const pf=signRow('rdFs','rdFc'),pe=signRow('rdEs','rdEc');segWire();
  if(!cur){rdoClima(day).then(c=>{if(!$('rdWx'))return;if(!c){$('rdWx').textContent='Tempo do dia indisponível (sem internet): preencha manualmente.';return}
      if(!$('rdCm').dataset.mexeu)$('rdCm').value=c.m;if(!$('rdCt').dataset.mexeu)$('rdCt').value=c.t;$('rdWx').innerHTML=`🌤 Tempo preenchido pela previsão: manhã <b>${c.m}</b>${c.mm.m?` (${c.mm.m} mm)`:''}, tarde <b>${c.t}</b>${c.mm.t?` (${c.mm.t} mm)`:''}. Confira e ajuste se o que vocês viram for diferente.`});
    ['rdCm','rdCt'].forEach(id=>$(id).addEventListener('change',()=>$(id).dataset.mexeu=1));
    if($('rdRep'))$('rdRep').onclick=()=>{const ef=Object.fromEntries((prevRdo.efetivo||[]).map(e=>[e.f,e.n]));$('dbox').querySelectorAll('[data-ef]').forEach(i=>i.value=ef[i.dataset.ef]??'');tot();
      if(prevRdo.equipamentos!=null){if(O.equipamentos)$('rdEqW').innerHTML=eqGrid(prevRdo.equipamentos||'','');else if($('rdEq'))$('rdEq').value=prevRdo.equipamentos||''}toast('Efetivo e equipamentos copiados do RDO anterior. Ajuste o que mudou.')}}
  const build=()=>{const d=$('rdD').value||day;
    return {id:cur?.id||uuid(),numero:num,data:d,clima_manha:$('rdCm').value,clima_tarde:$('rdCt').value,praticavel:$('rdP').checked,
      efetivo:[...$('dbox').querySelectorAll('[data-ef]')].filter(i=>+i.value>0).map(i=>({f:i.dataset.ef,n:+i.value})),equipamentos:O.equipamentos?eqText():$('rdEq').value.trim(),
      atividades:$('rdA').value.trim(),ocorrencias:$('rdO').value.trim(),visitas:$('rdV').value.trim(),seguranca:segData(),fiscal_nome:$('rdFn').value.trim(),
      fiscal_assinatura:pf.data()||cur?.fiscal_assinatura||null,emp_nome:$('rdEn').value.trim(),emp_assinatura:pe.data()||cur?.emp_assinatura||null,por:ME,em:Date.now()}};
  $('rdR').onclick=()=>{const r=build();send({t:'upsert',tb:'rdo',rows:[r]});rdoCache(r);closeDlg();banner(`RDO nº ${String(num).padStart(3,'0')} salvo como rascunho. Falta: ${rdoFalta(r).join(', ')||'nada'}.`)};
  $('rdS').onclick=()=>{const r=build(),f=rdoFalta(r);
    if(f.length){$('rdM').innerHTML=`<b style="color:var(--bad,#b42318)">Para gerar o RDO falta: ${f.join(', ')}.</b> Use "Salvar rascunho" para guardar sem gerar.`;return}
    send({t:'upsert',tb:'rdo',rows:[r]});rdoCache(r);closeDlg();repRdo(r)}}
function segRep(r){const I=(r.seguranca&&r.seguranca.itens)||{};if(!Object.keys(I).length)return '';const nk=segNok(r);
  return `<div class="rsec">Segurança do trabalho${nk.length?` — <span style="color:#b42318">${nk.length} item(ns) não conforme(s)</span>`:''}</div><table class="rt"><tbody>${SEG.map(([k,n])=>{const x=I[k];if(!x)return '';const [l,c]=SEGST[x.st]||['—','#555'];return `<tr><td style="width:34%"><b>${n}</b></td><td style="width:14%;color:${c};font-weight:700">${l}</td><td>${esc(x.obs||'')}</td></tr>`}).join('')}</tbody></table>
   ${nk.some(x=>x.foto)?`<div class="rg g3">${nk.filter(x=>x.foto).map(x=>`<figure><div class="ri"><img src="${esc(photoUrl(x.foto))}" alt=""></div><figcaption><b>${esc(x.n)}</b><div>${esc(x.obs||'')}</div></figcaption></figure>`).join('')}</div>`:''}`}
function repRdo(r){const d0=new Date(r.data+'T00:00').getTime(),ph=CMS.filter(c=>c.f&&photoUrl(c.f)&&c.at>=d0&&c.at<d0+864e5&&byId[c.s]).sort((a,b)=>a.at-b.at).slice(0,9);
  const tot=(r.efetivo||[]).reduce((a,e)=>a+e.n,0),no='RDO-'+String(r.numero||0).padStart(3,'0');
  const blk=(t,x)=>`<div class="rsec">${t}</div><div class="rtxt">${x?esc(x).replace(/\n/g,'<br>'):'<span class="rw">Nada registrado.</span>'}</div>`;
  showRep('Diário de obra '+no,`<div class="paper p">${repHead('Relatório diário de obra (RDO)',`${no} · ${fmtD(r.data)} · ${new Date(r.data+'T12:00').toLocaleDateString('pt-BR',{weekday:'long'})}`,no,
     [['Data',fmtD(r.data)],['Tempo — manhã',esc(r.clima_manha||'—')],['Tempo — tarde',esc(r.clima_tarde||'—')],['Condição',r.praticavel===false?'Impraticável':'Praticável'],['Orçamento / contrato',esc(ORC?.fonte||'—'),1],['Efetivo total',tot+' pessoa'+(tot===1?'':'s')]])}
   <div class="rsec">Efetivo</div><table class="rt"><thead><tr>${(r.efetivo||[]).map(e=>`<th>${esc(e.f)}</th>`).join('')||'<th>—</th>'}<th>Total</th></tr></thead><tbody><tr>${(r.efetivo||[]).map(e=>`<td style="text-align:center">${e.n}</td>`).join('')||'<td>Sem efetivo informado</td>'}<td style="text-align:center"><b>${tot}</b></td></tr></tbody></table>
   ${r.equipamentos?blk('Equipamentos',r.equipamentos):''}${blk('Atividades executadas',r.atividades)}${blk('Ocorrências',r.ocorrencias)}${segRep(r)}${r.visitas?blk('Visitas e comunicações',r.visitas):''}
   ${ph.length?`<div class="rsec">Fotos do dia (${ph.length})</div><div class="rg g3">${ph.map(c=>`<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>${esc(byId[c.s].n)}</b><div>${esc(label(c.v,c.i))}</div><div class="rw">${fmt(c.at)} · ${esc(c.by||'')}</div>${gpsTxt(c)}</figcaption></figure>`).join('')}</div>`:''}
   <div class="rsigs">${sigBox(r.fiscal_assinatura,'Fiscal',r.fiscal_nome,fmtD(r.data))}${sigBox(r.emp_assinatura,'Responsável da empreiteira',r.emp_nome,fmtD(r.data))}</div></div>`,'portrait')}

// ---------- boletim de medição (planilha de licitação, em R$) ----------
const HASLIC=OID==='gbm'||!!O.licitacao;
const APPV=(document.querySelector('script[src*="app.js"]')?.src.split('?v=')[1])||'';
async function needLicit(){if(window.LICIT)return true;if(!HASLIC)return false;try{await loadJs((O.licitacaoArq||'licitacao.js')+(APPV?'?v='+APPV:''));return !!window.LICIT}catch(e){banner('Não foi possível carregar a planilha de licitação (licitacao.js).');return false}}
const brl=x=>x==null||isNaN(x)?'—':Number(x).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const LV=O.lv||{casa01:['casa01'],casa02:['casa02t','casa02p1'],casa03:['casa03'],geral:null,areaexterna:['externa']};
// avanço financeiro (boletins de medição) por local e serviço do mapa
function medBM(){if(!window.LICIT||!ROLE||!MEDS||!MEDS.length)return null;const key=MEDS.length+'|'+MEDS.reduce((a,m)=>a+(m.em||0),0)+'|'+(ADT||[]).length;if(medBM.k===key)return medBM.v;
  const IT=itensAtuais(),I=Object.fromEntries(IT.map(x=>[x[0],x])),R={},S={};
  IT.forEach(x=>{if(!x[9])return;const k=x[8]+'|'+x[9];(R[k]=R[k]||{c:0,m:0}).c+=x[7];(S[x[9]]=S[x[9]]||{c:0,m:0}).c+=x[7]});
  MEDS.forEach(m=>(m.linhas||[]).forEach(l=>{const x=I[l.k];if(!x||!x[9])return;const v=(+l.med||0)*x[6];R[x[8]+'|'+x[9]].m+=v;S[x[9]].m+=v}));
  medBM.k=key;return medBM.v={loc:R,svc:S}}
function pctOf(loc,app,cache){const k=loc+'|'+app;if(k in cache)return cache[k];const v=svcById[app];if(!v)return cache[k]=null;
  const vs=LV[loc],secs=SECTORS.filter(s=>(!vs||vs.includes(s.v))&&svcsOf(s).includes(v));let A=0,ok=0;
  const sz=s=>s.m>0?s.m:s.a,wa=secs.filter(s=>sz(s)>0),mean=wa.length?wa.reduce((t,s)=>t+sz(s),0)/wa.length:1,w=s=>sz(s)>0?sz(s):mean;
  for(const s of secs){const st=svcStat(s,v);if(st.st==='NA')continue;A+=w(s);if(st.st==='C'&&!ncList().some(n=>n.setor===s.id&&n.servico===v.id&&ncIsOpen(n)))ok+=w(s)}
  return cache[k]=A?ok/A:null}
function medRows(prev){const ant={},cache={};(prev||[]).forEach(m=>(m.linhas||[]).forEach(l=>{if(/^\d+(\.\d+)+$/.test(l.k))ant[l.k]=(ant[l.k]||0)+(+l.med||0)}));
  return itensAtuais().map(([it,cod,b,d,u,q,pu,tot,loc,app])=>{const pct=app?pctOf(loc,app,cache):null,apto=pct==null?null:q*pct,a=r2(ant[it]||0);
    let sug=pct==null?0:Math.max(0,apto-a);sug=/^un/i.test(u)?Math.floor(sug+1e-9):r2(sug);return{it,cod,d,u,q,pu,tot,loc,app,pct,apto:apto==null?null:r2(apto),ant:a,med:sug}})}
const macroOf=it=>it.split('.')[0],subOf=it=>it.split('.').slice(0,2).join('.');
async function openMed(){if(!await needLicit())return;const prev=await dbList('medicoes','numero');if(!prev)return;
  const num=prev.reduce((m,r)=>Math.max(m,r.numero||0),0)+1,R=medRows(prev),dis=canWrite?'':'disabled',last=prev[prev.length-1];let flt='fvs';
  const tbody=()=>{const sh=R.filter(x=>flt==='all'||(flt==='fvs'?x.app:flt==='med'?(x.med>0||x.ant>0):true));let html='',cm='',cs='';
    for(const x of sh){const m=macroOf(x.it),s=subOf(x.it);if(m!==cm){cm=m;html+=`<tr class="sv"><td colspan="9">${m}. ${esc(LICIT.grupos[m]||'')}</td></tr>`}
      if(s!==cs&&s!==m){cs=s;html+=`<tr class="sg"><td colspan="9">${s} ${esc(LICIT.grupos[s]||'')}</td></tr>`}
      html+=`<tr class="${x.app?'':'nofvs'}"><td>${x.it}</td><td title="${esc(x.d)}">${esc(x.d.length>80?x.d.slice(0,78)+'…':x.d)}</td><td>${esc(x.u)}</td><td class="n">${nfm(x.q)}</td><td class="n">${brl(x.pu)}</td><td class="n">${x.pct==null?'<span class="meta">sem FVS</span>':pctF(x.pct)}</td><td class="n">${nfm(x.ant)}</td>
        <td><input type="number" step="0.01" min="0" data-mk="${x.it}" value="${x.med||''}" ${dis} aria-label="Medir agora: item ${x.it}"></td><td class="n" data-mv="${x.it}">${brl(x.med*x.pu)}</td></tr>`}
    return html||'<tr><td colspan="9" class="meta">Nenhum item neste filtro.</td></tr>'};
  const totals=()=>{let ant=0,bm=0;R.forEach(x=>{ant+=x.ant*x.pu;bm+=(+x.med||0)*x.pu});const T=R.reduce((t,x)=>t+x.tot,0);
    $('mTot').innerHTML=[['Contrato',brl(T)],['Medido antes',brl(ant)],['Este boletim',brl(bm),'b'],['Acumulado',brl(ant+bm)],['Saldo',brl(T-ant-bm)],['Executado',(T?((ant+bm)/T*100).toFixed(1).replace('.',','):'0')+'%'],['Retido por NC',brl(retTotal()),'r']].map(([a,b,c])=>`<div class="${c||''}"><span>${a}</span><b>${b}</b></div>`).join('')};
  openDlg(`Boletim de medição nº ${String(num).padStart(2,'0')}`,`<p class="meta" style="margin:0">Itens da planilha de licitação (${esc(LICIT.fonte)}, BDI ${esc(LICIT.bdi)}). <b>Liberado</b> = parte da área dos ambientes em que o serviço está liberado no mapa (todos os itens C/NA e sem NC aberta); <b>Medir agora</b> já vem com o liberado menos o medido antes. Itens <span class="meta">sem FVS</span> (administração, estrutura, instalações embutidas, área externa…) ficam zerados para você preencher.</p>
   <div class="mtot" id="mTot"></div>
   <div class="ad" style="margin:0"><label>Período — de<input type="date" id="mI" value="${last?.fim||CFG.inicio||''}" ${dis}></label><label>até<input type="date" id="mF" value="${today()}" ${dis}></label><label>Mostrar<select id="mFl"><option value="fvs">Itens com FVS no mapa (${R.filter(x=>x.app).length})</option><option value="med">Itens com medição</option><option value="all">Todos os itens (${R.length})</option></select></label></div>
   <div class="medw"><table class="medt"><thead><tr><th>Item</th><th>Descrição</th><th>Un</th><th>Contrato</th><th>Preço c/ BDI</th><th>Liberado</th><th>Medido antes</th><th>Medir agora</th><th>Valor</th></tr></thead><tbody id="mB">${tbody()}</tbody></table></div>
   <label>Observação<input type="text" id="mO" ${dis}></label>
   ${prev.length?`<div class="meta">Boletins anteriores: ${prev.map(m=>`<button class="lnk" data-bm="${m.id}">nº ${String(m.numero).padStart(2,'0')} (${fmtD(m.data)})</button>`).join(' · ')}</div>`:''}`,
   `<span class="meta" id="mM" style="flex:1"></span><button class="btn" id="mC">Fechar</button><button class="btn" id="mV">Ver prévia</button>${canWrite?'<button class="btn pri" id="mS">Fechar boletim</button>':''}`,true);
  totals();
  $('mFl').onchange=e=>{flt=e.target.value;$('mB').innerHTML=tbody()};
  $('mB').addEventListener('input',e=>{const k=e.target.dataset.mk;if(!k)return;const x=R.find(r=>r.it===k);x.med=r2(+e.target.value||0);const c=$('mB').querySelector(`[data-mv="${k}"]`);if(c)c.textContent=brl(x.med*x.pu);totals()});
  const doc=()=>({id:uuid(),numero:num,data:today(),ini:$('mI').value||null,fim:$('mF').value||today(),obs:$('mO').value.trim(),por:ME,em:Date.now(),
    linhas:R.filter(x=>x.med>0).map(x=>({k:x.it,q:x.q,pu:x.pu,med:x.med,pct:x.pct==null?null:Math.round(x.pct*1000)/1000}))});
  $('mC').onclick=closeDlg;$('mV').onclick=()=>{const d=doc();closeDlg();repMed(d,prev,true)};
  $('dbox').querySelectorAll('[data-bm]').forEach(b=>b.onclick=()=>{const m=prev.find(x=>x.id===b.dataset.bm);closeDlg();repMed(m,prev.filter(x=>x.numero<m.numero))});
  if($('mS'))$('mS').onclick=()=>{const d=doc();if(!d.linhas.length){$('mM').textContent='Nenhum item com quantidade neste boletim.';return}
    const over=R.filter(x=>x.med>0&&x.ant+x.med>x.q+0.005);if(over.length&&!$('mS').dataset.arm){$('mS').dataset.arm=1;$('mS').textContent='Confirmar mesmo assim';$('mM').textContent=`${over.length} item(ns) passam da quantidade do contrato.`;return}
    send({t:'upsert',tb:'medicoes',rows:[d]});renderCron.c=null;closeDlg();repMed(d,prev)}}
function repMed(m,prev,draft){const no='BM-'+String(m.numero).padStart(2,'0'),ant={},IT=itensAtuais(),I=Object.fromEntries(IT.map(x=>[x[0],x]));
  (prev||[]).filter(p=>p.numero<m.numero||draft).forEach(p=>(p.linhas||[]).forEach(l=>{if(I[l.k])ant[l.k]=(ant[l.k]||0)+(+l.med||0)}));
  const cur=Object.fromEntries((m.linhas||[]).filter(l=>I[l.k]).map(l=>[l.k,l]));
  const mac={};IT.forEach(([it,,,,,q,pu,tot])=>{const k=macroOf(it),a=(ant[it]||0)*pu,b=(cur[it]?.med||0)*pu;mac[k]=mac[k]||{tot:0,ant:0,bm:0};mac[k].tot+=tot;mac[k].ant+=a;mac[k].bm+=b});
  const T=IT.reduce((t,x)=>t+x[7],0),SA=Object.values(mac).reduce((s,x)=>s+x.ant,0),SB=Object.values(mac).reduce((s,x)=>s+x.bm,0);
  const resumo=Object.keys(mac).sort((a,b)=>a-b).map(k=>{const x=mac[k],ac=x.ant+x.bm;return `<tr><td>${k}</td><td>${esc(LICIT.grupos[k]||(/^N/.test(k)?'Itens novos (aditivos)':''))}</td><td class="n">${brl(x.tot)}</td><td class="n">${brl(x.ant)}</td><td class="n"><b>${brl(x.bm)}</b></td><td class="n">${brl(ac)}</td><td class="n">${x.tot?(ac/x.tot*100).toFixed(1).replace('.',','):'0'}%</td><td class="n">${brl(x.tot-ac)}</td></tr>`}).join('');
  let det='',cm='';IT.forEach(([it,cod,b,d,u,q,pu])=>{const md=cur[it]?.med||0,a=ant[it]||0;if(!md&&!a)return;const k=macroOf(it);if(k!==cm){cm=k;det+=`<tr class="sv"><td colspan="10"><span>${k}. ${esc(LICIT.grupos[k]||'')}</span></td></tr>`}
    det+=`<tr><td>${it}</td><td>${esc(cod)}</td><td>${esc(d.length>110?d.slice(0,108)+'…':d)}</td><td>${esc(u)}</td><td class="n">${nfm(q)}</td><td class="n">${brl(pu)}</td><td class="n">${nfm(a)}</td><td class="n"><b>${nfm(md)}</b></td><td class="n"><b>${brl(md*pu)}</b></td><td class="n">${nfm(r2(q-a-md))}</td></tr>`});
  showRep((draft?'Prévia do ':'')+'Boletim de medição '+no,`<div class="paper">${draft?'<div class="rdraft">PRÉVIA — boletim ainda não fechado</div>':''}${repHead('Boletim de medição',`${no} · período ${m.ini?fmtD(m.ini):'início'} a ${fmtD(m.fim)}`,no,
     [['Contrato / proposta',esc(LICIT.fonte),1],['Bancos',esc(LICIT.bancos)],['BDI',esc(LICIT.bdi)]])}
   <div class="rsum">${kpis([['Valor do contrato',brl(T)],['Medido antes',brl(SA)],['Este boletim',brl(SB),'kc'],['Acumulado',brl(SA+SB)],['Saldo',brl(T-SA-SB)],['Executado',(T?((SA+SB)/T*100).toFixed(1).replace('.',','):'0')+'%'],['Retido por NC',brl(retTotal()),'knc']])}</div>
   <div class="rsec">Resumo por etapa</div><table class="rt med"><thead><tr><th style="width:4%">Item</th><th>Etapa</th><th>Contrato</th><th>Medido antes</th><th>Este boletim</th><th>Acumulado</th><th>%</th><th>Saldo</th></tr></thead><tbody>${resumo}<tr class="sv"><td colspan="2"><span>TOTAL</span></td><td class="n">${brl(T)}</td><td class="n">${brl(SA)}</td><td class="n">${brl(SB)}</td><td class="n">${brl(SA+SB)}</td><td class="n">${T?((SA+SB)/T*100).toFixed(1).replace('.',','):'0'}%</td><td class="n">${brl(T-SA-SB)}</td></tr></tbody></table>
   <div class="rsec">Itens medidos</div><table class="rt med"><thead><tr><th style="width:6%">Item</th><th style="width:7%">Código</th><th>Descrição</th><th style="width:4%">Un</th><th>Contrato</th><th>Preço c/ BDI</th><th>Medido antes</th><th>Este boletim</th><th>Valor</th><th>Saldo</th></tr></thead><tbody>${det||'<tr><td colspan="10" class="rempty">Nenhum item medido.</td></tr>'}</tbody></table>
   ${m.obs?`<div class="rtxt"><b>Observação:</b> ${esc(m.obs)}</div>`:''}
   <div class="rnote">Quantidades sugeridas pelo mapa: quantidade do contrato × parte da área dos ambientes em que o serviço está liberado (todos os itens C ou NA e nenhuma NC aberta). Itens sem FVS no mapa foram informados pelo fiscal. Conferir no local antes de aprovar.</div>
   <div class="rsigs">${sigBox(null,'Fiscal','')}${sigBox(null,'Responsável da empreiteira','')}</div></div>`,'landscape')}
// =====================================================================
//  Contrato atualizado (aditivos), valor retido por NC, curva ABC,
//  quantidades pela planta e equipe necessária
// =====================================================================
let ADT=[];
async function loadAdt(){if(!ROLE)return;try{const {data,error}=await qO(sb.from('aditivos').select('*'),'aditivos').order('numero');if(!error&&data){ADT=data;if(tab==='painel'||AT==='painel')renderPainel()}}catch(e){}}
const adtAprov=()=>ADT.filter(a=>a.status==='aprovado').sort((a,b)=>(a.numero||0)-(b.numero||0));
// itens do contrato com as quantidades atualizadas pelos aditivos aprovados (+ itens novos)
function itensAtuais(list){list=list||adtAprov();const dq={},nov=[];
  list.forEach(a=>(a.linhas||[]).forEach(l=>{if(l.novo)nov.push([l.k,l.cod||'',l.banco||'',l.d||'',l.u||'',+l.dq||0,+l.pu||0,r2((+l.dq||0)*(+l.pu||0)),l.loc||'geral',l.app||null,[]]);else dq[l.k]=(dq[l.k]||0)+(+l.dq||0)}));
  return LICIT.itens.map(x=>{const d=dq[x[0]];if(!d)return x;const q=r2(x[5]+d);return [x[0],x[1],x[2],x[3],x[4],q,x[6],r2(q*x[6]),x[8],x[9],x[10]]}).concat(nov)}
function adtResumo(list){const T0=LICIT.total;let acr=0,sup=0,dias=0;
  // prorrogação: um mesmo aditivo (mesmo nº) pode estar na planilha de itens e no pedido de aditivo — conta uma vez só; pedido conta quando Aprovado ou Enviado
  const dm={};let dsn=0;const addD=(n,d)=>{d=+d||0;if(!d)return;if(n==null||n==='')dsn+=d;else dm[n]=Math.max(dm[n]||0,d)};
  (list||adtAprov()).forEach(a=>{addD(a.numero,a.dias);(a.linhas||[]).forEach(l=>{const v=(+l.dq||0)*(+l.pu||0);if(v>0)acr+=v;else sup-=v})});
  (typeof ADC!=='undefined'&&ADC?ADC:[]).filter(x=>x.tipo==='prazo'&&(x.status==='Aprovado'||x.status==='Enviado')).forEach(x=>addD(x.numero,x.dias_aprovados??x.dias_solicitados));
  dias=dsn+Object.values(dm).reduce((t,d)=>t+d,0);
  const lim=+(CFG.limite_acrescimo||25);return{T0,acr:r2(acr),sup:r2(sup),dias,lim,TA:r2(T0+acr-sup),pa:acr/T0,ps:sup/T0}}
// ---------- valor retido por NC ----------
// uma retenção por ambiente e serviço: o valor fica na NC aberta mais antiga daquele serviço no ambiente
function ncRetPrim(n){const L=ncList().filter(x=>ncIsOpen(x)&&x.setor===n.setor&&x.servico===n.servico).sort((a,b)=>a.aberta_em-b.aberta_em||String(a.id).localeCompare(String(b.id)));return L[0]||n}
function ncValor(n){if(ncIsOpen(n)){const p=ncRetPrim(n);if(p!==n)return 0}return ncValorBase(n)}
function ncValorBase(n){if(!window.LICIT)return null;const s=byId[n.setor],v=svcById[n.servico];if(!s||!v)return null;const loc=locDe(s,v.id);
  const its=itensAtuais().filter(x=>x[9]===v.id&&(x[8]===loc||(x[8]==='geral'&&v.id==='limpeza')));if(!its.length)return 0;
  const vs=its.some(x=>x[8]==='geral')?null:LV[loc],secs=SECTORS.filter(x=>(!vs||vs.includes(x.v))&&svcsOf(x).includes(v));
  const sz=x=>x.m>0?x.m:x.a,wa=secs.filter(x=>sz(x)>0),mean=wa.length?wa.reduce((t,x)=>t+sz(x),0)/wa.length:1,w=x=>sz(x)>0?sz(x):mean,W=secs.reduce((t,x)=>t+w(x),0)||1;
  return r2(its.reduce((t,x)=>t+x[7],0)*w(s)/W)}
const retTxt=n=>{const v=ncValor(n);if(v)return `<span class="ret" title="Valor do serviço neste ambiente, retido até a correção de todas as NCs dele">💰 ${brl(v)} retidos</span>`;const p=ncIsOpen(n)&&window.LICIT?ncRetPrim(n):n;return p!==n?`<span class="ret ret0" title="O valor deste serviço no ambiente já está retido na outra NC">💰 já retido na ${ncNum(p)}</span>`:''};
function retTotal(L){let t=0;(L||ncList().filter(ncIsOpen)).forEach(n=>t+=ncValor(n)||0);return r2(t)}
// ---------- curva ABC ----------
function abc(){const L=itensAtuais().filter(x=>x[7]>0).slice().sort((a,b)=>b[7]-a[7]),T=L.reduce((t,x)=>t+x[7],0)||1;let ac=0;const cls={};
  const out=L.map(x=>{const before=ac/T;ac+=x[7];const c=before<0.8?'A':(before<0.95?'B':'C');cls[x[0]]=c;return{x,p:ac/T,c}});return{out,cls,T}}
let ABCC=null;const abcOf=it=>{if(!window.LICIT)return '';if(!ABCC)ABCC=abc().cls;return ABCC[it]||''};
// ---------- quantidades: orçamento × planta ----------
function plantaQ(){if(!O.orcamento)return[];const R=[];
  const grupos=[['piso','Piso interno',/^(PISO CERÂMICO|GRANILITE)$/i],['forro','Forro',/^FORRO/i],
    ['ext_piso','Cobograma (pisograma)',/^PISOGRAMA$/i,/cobograma|estacionamento em/i],['ext_piso','Intertravado',/^INTERTRAVADO$/i,/intertravado/i],['ext_grama','Grama (jardins)',/^GRAMA$/i,/^jardim/i]];
  for(const loc of O.orcamento.locais){if(!loc.views||!loc.views.length)continue;
    for(const [sv,nome,re,fs] of grupos){const L=loc.linhas.filter(x=>re.test(x.n)&&x.u==='m²');if(!L.length)continue;const orc=L.reduce((t,x)=>t+x.q,0);
      const v=svcById[sv];const secs=SECTORS.filter(s=>loc.views.includes(s.v)&&s.a>0&&(fs?fs.test(s.n):(svcsOf(s).includes(v)&&svcStat(s,v).st!=='NA'&&!/espelho d/i.test(s.n))));
      const pl=secs.reduce((t,s)=>t+s.a,0);if(pl)R.push({loc:loc.n,nome,orc:r2(orc),pl:r2(pl),dif:pl?(orc-pl)/pl:null,secs:secs.map(s=>s.n)})}}
  return R}
// ---------- equipe necessária × efetivo do RDO ----------
function equipe(rdoUlt,medPrev){const G=LICIT.funcoes,ini=CFG.inicio;if(!ini)return null;const day=today(),d=(new Date(day+'T12:00')-new Date(ini+'T12:00'))/864e5;
  const fim={};LICIT.cron.lin.forEach(([it,n,tot,p])=>{let last=0;p.forEach((x,k)=>{if(x>0)last=k+1});fim[it]=last*30});
  const extra=adtResumo().dias;Object.keys(fim).forEach(k=>fim[k]+=extra);
  const med={};(medPrev||[]).forEach(m=>(m.linhas||[]).forEach(l=>med[l.k]=(med[l.k]||0)+(+l.med||0)));const cache={};
  const need=G.map(()=>0),rest=G.map(()=>0),late=G.map(()=>0);
  itensAtuais().forEach(x=>{const mo=x[10]||[];if(!mo.length)return;const k=macroOf(x[0]);let feito=med[x[0]]||0;
    if(!feito&&x[9]){const p=pctOf(x[8],x[9],cache);if(p)feito=x[5]*p}
    const falta=Math.max(0,x[5]-feito);if(!falta)return;const dias=Math.max(0,(fim[k]||180)-d),hd=dias*(22/30)*8;
    mo.forEach(([g,c])=>{const hh=falta*c;rest[g]+=hh;if(hd>0)need[g]+=hh/hd;else late[g]+=hh})});
  const ef={};(rdoUlt?.efetivo||[]).forEach(e=>ef[e.f]=(ef[e.f]||0)+e.n);
  return G.map((g,i)=>({g,hh:Math.round(rest[i]),need:need[i],late:Math.round(late[i]),ef:ef[g]||0})).filter(r=>r.hh>0||r.ef>0)}
let EQDIAS=null;
function eqHtml(EQ,C,R){const fim=contractEnd(),dF=fim?dDays(fim):null,ult=C.r.length?C.r[C.r.length-1]:null,semEf=ult&&!(ult.efetivo||[]).length;
  const lateH=EQ.reduce((t,r)=>t+r.late,0),allH=EQ.reduce((t,r)=>t+r.hh,0);
  const dias=EQDIAS||(dF!=null&&dF>=15?dF:30),hdR=dias*(22/30)*8;
  const rows=EQ.map(r=>{const n=Math.max(0,Math.ceil(r.need+(r.late?r.late/hdR:0)-0.05)),dif=r.ef-n;return{...r,n,dif}}).sort((a,b)=>b.hh-a.hh);
  const tN=rows.reduce((t,r)=>t+r.n,0),tE=rows.reduce((t,r)=>t+r.ef,0),tD=tE-tN;
  const badge=r=>r.dif>=0?`<span class="eqb ok">✓ suficiente</span>`:`<span class="eqb bad">faltam ${-r.dif}</span>`;
  const k=(v,l,cl,sub)=>`<div class="dk ${cl||''}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  return `<div class="dks">${k(nfm(allH,0)+' h','de mão de obra a executar','',`${rows.length} funções`)}${k(tN,'pessoas necessárias',tD<0?'zbad':'zok',lateH?`para terminar em ${dias} dias`:'no prazo de cada etapa do cronograma')}${k(tE,'pessoas no último RDO',semEf?'zwarn':'',ult?fmtD(ult.data)+(semEf?' · efetivo não informado':''):'nenhum RDO')}${k(tD>=0?'+'+tD:tD,tD>=0?'folga':'déficit de pessoas',tD<0?'zbad':'zok')}</div>
   ${lateH?`<div class="eqal">⚠ <span><b>${nfm(lateH,0)} h já estão fora do cronograma da licitação</b>${fim?` (término previsto ${fmtD(fim)}${R.dias?`, com ${R.dias} dias de prorrogação`:''})`:''}. A equipe abaixo é a necessária para concluir tudo em <b>${dias} dias</b>.</span></div>`:''}
   ${lateH?'':`<p class="meta" style="margin:0 0 10px">Equipe calculada pelo prazo de cada etapa no cronograma da licitação${fim?`, até ${fmtD(fim)}`:''}${R.dias?` (com ${R.dias} dias de prorrogação)`:''}.</p>`}
   ${!lateH?'':`<div class="eqopt"><label>Terminar em <input type="text" inputmode="numeric" class="int" id="eqD" value="${dias}"> dias</label><span class="meta">${dias*22/30|0} dias úteis · 8 h por dia</span></div>`}
   <div class="tw"><table class="dt eqt"><thead><tr><th>Função</th><th class="num">Horas que faltam</th><th class="num">Necessário</th><th class="num">No RDO</th><th class="num">Situação</th></tr></thead><tbody>
   ${rows.map(r=>`<tr><td><b>${esc(r.g)}</b>${r.late&&lateH<allH?`<small class="eql">${nfm(r.late,0)} h atrasadas</small>`:''}</td><td class="num">${nfm(r.hh,0)} h</td><td class="num"><b>${r.n}</b> ${r.n===1?'pessoa':'pessoas'}</td><td class="num">${r.ef}</td><td class="num">${badge(r)}</td></tr>`).join('')}
   <tr class="eqtot"><td>Total</td><td class="num">${nfm(allH,0)} h</td><td class="num">${tN} pessoas</td><td class="num">${tE}</td><td class="num">${badge({dif:tD})}</td></tr></tbody></table></div>
   <p class="meta">Horas = composições da licitação × quantidade ainda não medida nem liberada no mapa. Mão de obra direta (1º nível): argamassas e concreto feitos na obra podem exigir mais horas.${semEf?' O último RDO está sem efetivo: preencha o efetivo no Diário de obra para comparar.':''}</p>`}
document.addEventListener('change',e=>{if(e.target.id==='eqD'){const v=parseInt(e.target.value,10);EQDIAS=v>0?v:null;renderFin().then(()=>{applyFt();cardify($('finBox'))})}});
async function renderFin(){const box=$('finBox');if(!box)return;if(!await needLicit()){box.innerHTML='';return}ABCC=null;
  if(ROLE&&(!renderFin.c||Date.now()-renderFin.t>60000)){const [m,r]=await Promise.all([dbList('medicoes','numero'),dbList('rdo','data')]);renderFin.c={m:m||[],r:r||[]};renderFin.t=Date.now()}
  const C=renderFin.c||{m:[],r:[]},A=abc(),R=adtResumo(),PQ=plantaQ(),EQ=ROLE?equipe(C.r[C.r.length-1],C.m):null,cache={};
  const nA=A.out.filter(o=>o.c==='A').length,vA=A.out.filter(o=>o.c==='A').reduce((t,o)=>t+o.x[7],0);
  const ret=retTotal(),retN=ncList().filter(ncIsOpen).length;
  const pc=x=>(x*100).toFixed(1).replace('.',',')+'%',bar=(v,l)=>`<div class="gbar"><i style="width:${Math.min(100,v/l*100)}%;background:${v>=l?'var(--nc)':v>=0.8*l?'#e0a800':'var(--c)'}"></i><b style="left:${Math.min(100,80)}%"></b></div>`;
  box.innerHTML=`
   <div class="pgrid">

   <section class="pcard" data-ft="ret"><h2>Valor retido por NC</h2><div class="mtot"><div><span>NCs abertas</span><b>${retN}</b></div><div><span>Valor retido</span><b style="color:var(--nc)">${brl(ret)}</b></div></div>
     ${retN?`<table class="cront"><thead><tr><th>Responsável</th><th>NCs</th><th>Retido</th></tr></thead><tbody>${Object.entries(ncList().filter(ncIsOpen).reduce((o,n)=>{const k=n.responsavel||'Sem responsável';o[k]=o[k]||[0,0];o[k][0]++;o[k][1]+=ncValor(n)||0;return o},{})).sort((a,b)=>b[1][1]-a[1][1]).map(([k,[c,v]])=>`<tr><td>${esc(k)}</td><td>${c}</td><td class="n">${brl(v)}</td></tr>`).join('')}</tbody></table>`:'<p class="meta">Nenhuma NC aberta.</p>'}
     <p class="meta">Valor do serviço (itens da licitação) no ambiente da NC, proporcional à área. Fica fora da medição até a correção.</p></section>
   </div>
   <section class="pcard" data-ft="abc"><h2>Curva ABC — onde está o dinheiro</h2><p class="meta"><b>${nA}</b> itens (de ${A.out.length}) somam <b>${pc(vA/A.T)}</b> do contrato (${brl(vA)}): são a classe A, para fiscalizar com mais rigor.</p>
     <div class="mx"><table class="cront"><thead><tr><th>#</th><th>Item</th><th>Descrição</th><th>Local</th><th>Total</th><th>% acum.</th><th>FVS no mapa</th></tr></thead><tbody>
     ${A.out.filter(o=>o.c==='A').map((o,i)=>{const x=o.x,p=x[9]?pctOf(x[8],x[9],cache):null;return `<tr><td>${i+1}</td><td><b>${x[0]}</b></td><td>${esc(x[3].length>90?x[3].slice(0,88)+'…':x[3])}</td><td>${esc({casa01:'Casa 01',casa02:'Casa 02',casa03:'Casa 03',areaexterna:'Área externa',geral:'Geral'}[x[8]]||'')}</td><td class="n">${brl(x[7])}</td><td class="n">${pc(o.p)}</td><td>${x[9]?`${esc(svcName(x[9]))} · ${p==null?'—':Math.round(p*100)+'% liberado'}`:'<span class="meta">sem FVS</span>'}</td></tr>`}).join('')}</tbody></table></div></section>
   <details class="pcard fold" data-ft="qtd" open ${PQ.length?'':'hidden'}><summary><h2>Quantidades: orçamento × planta</h2><span class="meta">abrir</span></summary><p class="meta">Soma das áreas dos ambientes do mapa (área do selo do projeto) comparada com a quantidade orçada. Ambientes marcados NA no serviço saem da soma. Diferença acima de 5% merece conferência; acima de 15% pode indicar erro de quantitativo e motivo de aditivo ou supressão.</p>
     <div class="mx"><table class="cront"><thead><tr><th>Local</th><th>Serviço</th><th>Orçado (m²)</th><th>Planta (m²)</th><th>Diferença</th><th>Ambientes somados</th></tr></thead><tbody>
     ${PQ.map(r=>{const a=r.dif==null?null:Math.abs(r.dif),cl=a==null?'':a>0.15?'neg':a>0.05?'warn':'pos';return `<tr><td>${esc(r.loc)}</td><td>${esc(r.nome)}</td><td class="n">${nfm(r.orc)}</td><td class="n">${nfm(r.pl)}</td><td class="n ${cl}">${r.dif==null?'—':(r.dif>0?'+':'')+(r.dif*100).toFixed(1).replace('.',',')+'%'}</td><td><small>${r.secs.length} ambiente${r.secs.length===1?'':'s'}: ${esc(r.secs.slice(0,6).join(', '))}${r.secs.length>6?'…':''}</small></td></tr>`}).join('')}</tbody></table></div></details>
   ${ROLE?`<details class="pcard fold" data-ft="qtd" open><summary><h2>Equipe necessária × efetivo do último RDO</h2><span class="meta">abrir</span></summary>${!CFG.inicio?'<p class="meta">Informe a data de início da obra (no quadro do cronograma) para calcular.</p>':!EQ||!EQ.length||!itensAtuais().some(x=>(x[10]||[]).length)?'<p class="meta">A planilha desta obra não traz as composições de mão de obra, então não dá para calcular a equipe necessária. O efetivo e os equipamentos de cada dia ficam no Diário de obra.</p>':`
     ${eqHtml(EQ,C,R)}
`}</details>`:''}`;
  }

// ---------- aditivos ----------
async function openAdt(){if(!await needLicit())return;const L=await dbList('aditivos','numero');if(!L)return;ADT=L;
  const R=adtResumo(),pc=x=>(x*100).toFixed(1).replace('.',',')+'%';
  openDlg('Aditivos e alterações do contrato',`<div class="mtot">${[['Valor inicial',brl(R.T0)],['Acréscimos aprovados',brl(R.acr)+' · '+pc(R.pa)],['Supressões aprovadas',brl(R.sup)+' · '+pc(R.ps)],['Valor atualizado',brl(R.TA)],['Prazo',`${LICIT.cron.per.length*30} + ${R.dias} dias`]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
   <div class="ad" style="margin:0"><label>Limite para acréscimos<select id="aLim" ${canWrite?'':'disabled'}><option value="25" ${R.lim==25?'selected':''}>25% — obras e serviços</option><option value="50" ${R.lim==50?'selected':''}>50% — reforma de edifício</option></select></label>
     <label>Orçamento de referência da Administração (R$)<input type="number" step="0.01" id="aRef" value="${esc(CFG.valor_referencia||'')}" placeholder="valor global do orçamento-base" ${canWrite?'':'disabled'}></label></div>
   <p class="meta" style="margin:0">${CFG.valor_referencia?`Desconto global da proposta: <b>${pc(1-LICIT.total/+CFG.valor_referencia)}</b> — usado para o preço de itens novos (art. 127) e para conferir que o desconto não diminui (art. 128).`:'Informe o valor do orçamento-base para calcular o desconto da proposta (arts. 127 e 128).'} Confirme com o jurídico se esta obra é "reforma de edifício" para usar 50%.</p>
   <div class="adl">${L.length?L.map(a=>`<div class="adi ${a.status}"><b>${a.status==='aprovado'?'Aditivo nº '+(a.numero||'—'):'Rascunho'}${a.data?' · '+fmtD(a.data):''}</b><span>${esc(a.tipo||'')}${a.dias?` · +${a.dias} dias`:''} · ${(a.linhas||[]).length} item(ns)</span><span class="meta">${esc((a.justificativa||'').slice(0,120))}</span><div><button class="btn" data-ae="${a.id}">${a.status==='aprovado'||!canWrite?'Ver':'Editar'}</button><button class="btn" data-ap="${a.id}">Imprimir</button></div></div>`).join(''):emp('📝','Nenhum aditivo de itens lançado','Clique em "+ Lançar itens de um aditivo" para escolher os itens da planilha que aumentam ou diminuem e ver o efeito no contrato antes de aprovar.',canWrite?'<button class="btn pri" data-adtn="1">+ Lançar itens de um aditivo</button>':'')}</div>`,
   `<button class="btn" id="aC">Fechar</button>${canWrite?'<button class="btn pri" id="aN">+ Lançar itens de um aditivo</button>':''}`,true);
  $('aC').onclick=closeDlg;
  const saveCfg=(k,v)=>{CFG[k]=v;send({t:'upsert',tb:'config',rows:[{k,v,por:ME,em:Date.now()}]})};
  if(canWrite){$('aLim').onchange=e=>{saveCfg('limite_acrescimo',+e.target.value);openAdt()};$('aRef').onchange=e=>{saveCfg('valor_referencia',+e.target.value||null);openAdt()};$('aN').onclick=()=>editAdt(null);$('dbox').querySelectorAll('[data-adtn]').forEach(b=>b.onclick=()=>editAdt(null))}
  $('dbox').querySelectorAll('[data-ae]').forEach(b=>b.onclick=()=>editAdt(ADT.find(a=>a.id===b.dataset.ae)));
  $('dbox').querySelectorAll('[data-ap]').forEach(b=>b.onclick=()=>{closeDlg();repAdt(ADT.find(a=>a.id===b.dataset.ap))})}
async function adtSug(){const med=await dbList('medicoes','numero')||[];const acc={};med.forEach(m=>(m.linhas||[]).forEach(l=>acc[l.k]=(acc[l.k]||0)+(+l.med||0)));
  return itensAtuais().filter(x=>acc[x[0]]>x[5]+0.005).map(x=>({k:x[0],d:x[3],u:x[4],q:x[5],med:r2(acc[x[0]]),dq:r2(acc[x[0]]-x[5])}))}
// abre os itens do aditivo ligado a um pedido (mesmo nº); se não existir, cria o rascunho já preenchido
async function adcItens(x){if(!x){openAdt();return}if(!await needLicit())return;const L=await dbList('aditivos','numero');if(!L)return;ADT=L;
  const f=L.find(a=>x.numero!=null&&a.numero===x.numero);if(f){editAdt(f);return}
  if(!canWrite){openAdt();return}
  editAdt({id:uuid(),status:'rascunho',numero:x.numero??null,data:null,tipo:x.tipo==='prazo'?'Prazo':'Quantitativo',justificativa:x.objeto||'',dias:x.tipo==='prazo'?Math.round(+(x.dias_aprovados??x.dias_solicitados)||0):0,linhas:[],obs:''},true)}
function editAdt(a,novo){const ro=!canWrite||(a&&a.status==='aprovado');a=a?JSON.parse(JSON.stringify(a)):{id:uuid(),status:'rascunho',numero:null,data:null,tipo:'Quantitativo',justificativa:'',dias:0,linhas:[],obs:''};
  const I=Object.fromEntries(itensAtuais(adtAprov().filter(x=>x.id!==a.id)).map(x=>[x[0],x])),d0=CFG.valor_referencia?1-LICIT.total/+CFG.valor_referencia:null,dis=ro?'disabled':'';
  const sim=()=>{const R0=adtResumo(adtAprov().filter(x=>x.id!==a.id)),R1=adtResumo(adtAprov().filter(x=>x.id!==a.id).concat([a])),pc=x=>(x*100).toFixed(2).replace('.',',')+'%';
    let ac=0,su=0;a.linhas.forEach(l=>{const v=(+l.dq||0)*(+l.pu||0);if(v>0)ac+=v;else su-=v});
    // art. 128: desconto depois do aditivo (precisa do preço de referência de cada linha)
    let art='';if(d0!=null&&a.linhas.length){const falta=a.linhas.filter(l=>!(+l.pu_ref>0));if(falta.length)art=`<span class="meta">Para conferir o art. 128, informe o preço de referência de ${falta.length} linha(s).</span>`;
      else{const ref0=+CFG.valor_referencia,refPrev=adtAprov().filter(x=>x.id!==a.id).reduce((t,x)=>t+(x.linhas||[]).reduce((u,l)=>u+(+l.dq||0)*(+l.pu_ref>0?+l.pu_ref:(+l.pu||0)/(1-d0)),0),0),refA=ref0+refPrev+a.linhas.reduce((t,l)=>t+(+l.dq||0)*(+l.pu_ref),0),conA=R0.TA+ac-su,d1=1-conA/refA,p3=x=>(x*100).toFixed(3).replace('.',',')+'%';
        art=d1+1e-9>=d0?`<span class="okk">✓ Desconto mantido: ${p3(d1)} (proposta: ${p3(d0)})</span>`:`<span style="color:var(--nc);font-weight:700">✗ Desconto global cai de ${p3(d0)} para ${p3(d1)} (${brl((d0-d1)*refA)} a favor da contratada) — vedado pelo art. 128. Revise os preços ou compense com itens de maior desconto.</span>`}}
    $('aSim').innerHTML=`<div class="mtot">${[['Este aditivo',`+${brl(ac)} / −${brl(su)}`],['Acréscimos acumulados',`${brl(R1.acr)} · ${pc(R1.pa)}`],['Supressões acumuladas',`${brl(R1.sup)} · ${pc(R1.ps)}`],['Valor atualizado',brl(R1.TA)]].map(([x,y])=>`<div><span>${x}</span><b>${y}</b></div>`).join('')}</div>
      <div class="glim"><span>Acréscimos ${pc(R1.pa)} de ${R1.lim}%${R1.pa*100>R1.lim?' — <b style="color:var(--nc)">ACIMA DO LIMITE</b>':R1.pa*100>=0.8*R1.lim?' — perto do limite':''}</span><div class="gbar"><i style="width:${Math.min(100,R1.pa*100/R1.lim*100)}%;background:${R1.pa*100>R1.lim?'var(--nc)':R1.pa*100>=0.8*R1.lim?'#e0a800':'var(--c)'}"></i></div>
      <span>Supressões ${pc(R1.ps)} de 25%${R1.ps>0.25?' — <b style="color:var(--nc)">ACIMA DO LIMITE</b>':''}</span><div class="gbar"><i style="width:${Math.min(100,R1.ps*400)}%;background:${R1.ps>0.25?'var(--nc)':R1.ps>=0.2?'#e0a800':'var(--c)'}"></i></div></div>${art}`};
  const rows=()=>a.linhas.map((l,i)=>{const x=I[l.k];const q0=l.novo?0:(x?x[5]:0);return `<tr data-row="${i}"><td>${l.novo?'<b>novo</b>':esc(l.k)}</td><td>${l.novo?`<input data-l="${i}" data-f="d" value="${esc(l.d)}" ${dis} placeholder="descrição">`:esc((x?x[3]:l.d||'').slice(0,90))}</td><td>${l.novo?`<input data-l="${i}" data-f="u" value="${esc(l.u)}" style="width:50px" ${dis}>`:esc(l.u)}</td>
    <td class="n">${nfm(q0)}</td><td><input type="number" step="0.01" data-l="${i}" data-f="dq" value="${l.dq}" style="width:90px" ${dis}></td><td class="n" data-c="qf">${nfm(r2(q0+(+l.dq||0)))}</td>
    <td>${l.novo?`<input type="number" step="0.01" data-l="${i}" data-f="pu" value="${l.pu||''}" style="width:90px" ${dis}>`:brl(l.pu)}</td><td><input type="number" step="0.01" data-l="${i}" data-f="pu_ref" value="${l.pu_ref||''}" style="width:90px" placeholder="ref." ${dis}></td>
    <td class="n" data-c="val">${brl((+l.dq||0)*(+l.pu||0))}</td><td>${ro?'':`<button class="lnk" data-rm="${i}">remover</button>`}</td></tr>`}).join('')||'<tr><td colspan="10" class="meta">Nenhuma linha. Busque um item da planilha abaixo ou inclua um item novo.</td></tr>';
  openDlg(a.status==='aprovado'?`Aditivo nº ${a.numero}`:'Aditivo — rascunho (simulação)',`<div class="ad" style="margin:0"><label>Nº do aditivo<input type="number" id="eN" value="${a.numero||''}" ${dis}></label><label>Data da assinatura<input type="date" id="eD" value="${a.data||''}" ${dis}></label><label>Tipo<select id="eT" ${dis}>${['Quantitativo','Prazo','Quantitativo e prazo','Qualitativo'].map(t=>`<option ${t===a.tipo?'selected':''}>${t}</option>`).join('')}</select></label><label>Prorrogação (dias)<input type="number" id="eP" value="${a.dias||0}" min="0" ${dis}></label></div>
   <label>Justificativa técnica<span class="dw"><textarea id="eJ" rows="3" ${dis} placeholder="Motivo da alteração (fato superveniente, erro de quantitativo, exigência do órgão…)">${esc(a.justificativa)}</textarea>${ro?'':mic()}</span></label>
   <div id="aSim"></div>
   <div class="medw"><table class="medt"><thead><tr><th>Item</th><th>Descrição</th><th>Un</th><th>Qtd atual</th><th>+ / −</th><th>Qtd final</th><th>Preço c/ BDI</th><th>Preço ref.</th><th>Valor</th><th></th></tr></thead><tbody id="eB">${rows()}</tbody></table></div>
   ${ro?'':`<div class="ad" style="margin:0"><label>Buscar item da planilha (código, item ou descrição)<input type="search" id="eS" placeholder="ex.: 7.11.3, porcelanato, 87879"></label><label>&nbsp;<span style="display:flex;gap:8px"><button class="btn" id="eNew" type="button">+ Item novo</button><button class="btn" id="eSug" type="button">Sugestões do mapa</button></span></label></div><div id="eR" class="eres"></div>`}
   <p class="meta" style="margin:0">Preço de item novo: preço de referência (SINAPI ou mercado, com BDI) × (1 − desconto da proposta), art. 127. Use "Preço ref." de cada linha para conferir o art. 128. Rascunhos não contam nos limites até serem aprovados.</p>`,
   `<span class="meta" id="eM" style="flex:1"></span><button class="btn" id="eC">Fechar</button>${a.status==='aprovado'?`<button class="btn" id="ePr">Imprimir</button>`:''}${ro?'':`<button class="btn" id="eDel">${ADT.some(x=>x.id===a.id)?'Excluir rascunho':'Descartar'}</button><button class="btn" id="eSv">Salvar rascunho</button><button class="btn pri" id="eAp">Aprovar (assinado)</button>`}`,true);
  const re=()=>{$('eB').innerHTML=rows();sim()};sim();$('eC').onclick=closeDlg;if($('ePr'))$('ePr').onclick=()=>{closeDlg();repAdt(a)};if(ro)return;
  const upd=e=>{const i=e.target.dataset.l,f=e.target.dataset.f;if(i==null)return;const l=a.linhas[+i];l[f]=['dq','pu','pu_ref'].includes(f)?r2(+e.target.value||0):e.target.value;
    if(l.novo&&f==='pu_ref'&&d0!=null&&!l.puManual){l.pu=r2(l.pu_ref*(1-d0));const pi=$('eB').querySelector(`[data-l="${i}"][data-f="pu"]`);if(pi)pi.value=l.pu}if(l.novo&&f==='pu')l.puManual=1;
    const tr=$('eB').querySelector(`tr[data-row="${i}"]`),x=I[l.k],q0=l.novo?0:(x?x[5]:0);if(tr){tr.querySelector('[data-c="qf"]').textContent=nfm(r2(q0+(+l.dq||0)));tr.querySelector('[data-c="val"]').textContent=brl((+l.dq||0)*(+l.pu||0))}sim()};
  $('eB').addEventListener('input',upd);$('eB').addEventListener('change',upd);
  $('eB').addEventListener('click',e=>{const b=e.target.closest('[data-rm]');if(b){a.linhas.splice(+b.dataset.rm,1);re()}});
  const addIt=x=>{if(a.linhas.some(l=>l.k===x[0]))return;a.linhas.push({k:x[0],cod:x[1],banco:x[2],d:x[3],u:x[4],pu:x[6],pu_ref:null,dq:0,loc:x[8],app:x[9]});re()};
  $('eS').oninput=e=>{const q=e.target.value.trim().toLowerCase();if(q.length<2){$('eR').innerHTML='';return}
    const R=Object.values(I).filter(x=>x[0].startsWith(q)||x[1].toLowerCase().includes(q)||x[3].toLowerCase().includes(q)).slice(0,30);
    $('eR').innerHTML=R.map(x=>`<button class="eri" data-add="${x[0]}"><b>${x[0]}</b> ${esc(x[3].slice(0,100))} <span class="meta">${esc(x[4])} · ${nfm(x[5])} · ${brl(x[6])}</span></button>`).join('')||'<span class="meta">Nada encontrado.</span>';
    $('eR').querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>addIt(I[b.dataset.add]))};
  $('eNew').onclick=()=>{const n=a.linhas.filter(l=>l.novo).length+1;a.linhas.push({k:`N${a.numero||'x'}.${n}`,novo:1,cod:'',banco:'',d:'',u:'un',pu:0,pu_ref:null,dq:1,loc:'geral',app:null});re()};
  $('eSug').onclick=async()=>{const S=await adtSug();$('eR').innerHTML=S.length?'<p class="meta">Itens com medição acima da quantidade do contrato:</p>'+S.map(s=>`<button class="eri" data-sg="${s.k}"><b>${s.k}</b> ${esc(s.d.slice(0,90))} <span class="meta">contrato ${nfm(s.q)} · medido ${nfm(s.med)} · +${nfm(s.dq)} ${esc(s.u)}</span></button>`).join(''):'<p class="meta">Nenhum item medido acima do contrato. Veja também o quadro "Quantidades: orçamento × planta" no Painel.</p>';
    $('eR').querySelectorAll('[data-sg]').forEach(b=>b.onclick=()=>{const s=S.find(x=>x.k===b.dataset.sg);addIt(I[s.k]);const l=a.linhas.find(x=>x.k===s.k);if(l){l.dq=s.dq;re()}})};
  const collect=()=>{a.numero=+$('eN').value||null;a.data=$('eD').value||null;a.tipo=$('eT').value;a.dias=+$('eP').value||0;a.justificativa=$('eJ').value.trim();a.linhas=a.linhas.filter(l=>+l.dq||l.novo);a.por=ME;a.em=Date.now();return a};
  $('eSv').onclick=()=>{collect();a.status='rascunho';send({t:'upsert',tb:'aditivos',rows:[a]});ADT=ADT.filter(x=>x.id!==a.id).concat([a]);$('eM').textContent='Rascunho salvo.'};
  $('eDel').onclick=()=>{const b=$('eDel');if(!b.dataset.arm){b.dataset.arm=1;b.textContent='Confirmar';return}if(ADT.some(x=>x.id===a.id))send({t:'delete',tb:'aditivos',id:a.id});ADT=ADT.filter(x=>x.id!==a.id);closeDlg();openAdt()};
  $('eAp').onclick=()=>{collect();if(!a.numero||!a.data){$('eM').textContent='Informe o nº e a data de assinatura.';return}if(!a.justificativa){$('eM').textContent='Escreva a justificativa.';return}
    const R1=adtResumo(adtAprov().filter(x=>x.id!==a.id).concat([a]));const over=R1.pa*100>R1.lim+1e-9||R1.ps>0.25+1e-9;
    if(over&&!$('eAp').dataset.arm){$('eAp').dataset.arm=1;$('eAp').textContent='Aprovar acima do limite?';$('eM').textContent='Os limites do art. 125 seriam ultrapassados. Confirme só com amparo jurídico.';return}
    a.status='aprovado';send({t:'upsert',tb:'aditivos',rows:[a]});ADT=ADT.filter(x=>x.id!==a.id).concat([a]);ABCC=null;closeDlg();repAdt(a)}}
function art128(a){if(!CFG.valor_referencia||!(a.linhas||[]).length)return null;const d0=1-LICIT.total/+CFG.valor_referencia,falta=a.linhas.filter(l=>!(+l.pu_ref>0)).length;if(falta)return{falta};
  const others=adtAprov().filter(x=>x.id!==a.id&&(x.numero||0)<(a.numero||1e9)),R0=adtResumo(others),ref0=+CFG.valor_referencia;
  const refPrev=others.reduce((t,x)=>t+(x.linhas||[]).reduce((u,l)=>u+(+l.dq||0)*(+l.pu_ref>0?+l.pu_ref:(+l.pu||0)/(1-d0)),0),0);
  let ac=0,su=0;a.linhas.forEach(l=>{const v=(+l.dq||0)*(+l.pu||0);if(v>0)ac+=v;else su-=v});
  const refA=ref0+refPrev+a.linhas.reduce((t,l)=>t+(+l.dq||0)*(+l.pu_ref),0),d1=1-(R0.TA+ac-su)/refA;return{d0,d1,ok:d1+1e-9>=d0,refA}}
function repAdt(a){const prev=adtAprov().filter(x=>x.id!==a.id&&(x.numero||0)<(a.numero||1e9)),I=Object.fromEntries(itensAtuais(prev).map(x=>[x[0],x]));
  const R0=adtResumo(prev),R1=adtResumo(prev.concat(a.status==='aprovado'?[a]:[a])),pc=x=>(x*100).toFixed(2).replace('.',',')+'%',no=a.status==='aprovado'?'TA-'+String(a.numero).padStart(2,'0'):'RASCUNHO';
  let ac=0,su=0;const rows=(a.linhas||[]).map(l=>{const x=I[l.k],q0=l.novo?0:(x?x[5]:0),v=(+l.dq||0)*(+l.pu||0);if(v>0)ac+=v;else su-=v;
    return `<tr><td>${l.novo?'<b>Novo</b>':esc(l.k)}</td><td>${esc(l.banco||'')} ${esc(l.cod||'')}</td><td>${esc(l.novo?l.d:(x?x[3]:l.d))}</td><td>${esc(l.u)}</td><td class="n">${brl(l.pu)}</td><td class="n">${nfm(q0)}</td><td class="n">${l.dq>0?nfm(l.dq):''}</td><td class="n">${l.dq<0?nfm(-l.dq):''}</td><td class="n">${nfm(r2(q0+(+l.dq||0)))}</td><td class="n">${v>0?brl(v):''}</td><td class="n">${v<0?brl(-v):''}</td></tr>`}).join('');
  showRep((a.status==='aprovado'?'Termo aditivo ':'Simulação de aditivo ')+no,`<div class="paper">${a.status!=='aprovado'?'<div class="rdraft">SIMULAÇÃO — aditivo ainda não aprovado</div>':''}${repHead('Planilha de alteração contratual',`${a.status==='aprovado'?'Aditivo nº '+a.numero+' · '+fmtD(a.data):'Rascunho'} · ${esc(a.tipo||'')}`,no,
     [['Contrato / proposta',esc(LICIT.fonte),1],['Valor inicial',brl(R0.T0)],['Prorrogação',(a.dias||0)+' dias']])}
   <div class="rsum">${kpis([['Acréscimo neste aditivo',brl(ac),'kc'],['Supressão neste aditivo',brl(su),'knc'],['Acréscimos acumulados',pc(R1.pa)],['Supressões acumuladas',pc(R1.ps)],['Valor atualizado',brl(R1.TA)]])}</div>
   <table class="rt med"><thead><tr><th style="width:6%">Item</th><th style="width:9%">Código</th><th>Descrição</th><th style="width:4%">Un</th><th>Preço c/ BDI</th><th>Qtd atual</th><th>Acréscimo</th><th>Supressão</th><th>Qtd final</th><th>Valor acrescido</th><th>Valor suprimido</th></tr></thead><tbody>${rows||'<tr><td colspan="11" class="rempty">Sem alteração de quantidades.</td></tr>'}</tbody></table>
   <div class="rsec">Limites legais (art. 125 da Lei 14.133/2021)</div>
   <table class="rt"><thead><tr><th></th><th>Antes deste aditivo</th><th>Depois</th><th>Limite</th><th>Situação</th></tr></thead><tbody>
    <tr><td>Acréscimos</td><td class="n">${brl(R0.acr)} · ${pc(R0.pa)}</td><td class="n">${brl(R1.acr)} · ${pc(R1.pa)}</td><td class="n">${R1.lim}%</td><td>${R1.pa*100>R1.lim?'<b style="color:#9C0006">ACIMA</b>':'Dentro'}</td></tr>
    <tr><td>Supressões</td><td class="n">${brl(R0.sup)} · ${pc(R0.ps)}</td><td class="n">${brl(R1.sup)} · ${pc(R1.ps)}</td><td class="n">25%</td><td>${R1.ps>0.25?'<b style="color:#9C0006">ACIMA</b>':'Dentro'}</td></tr></tbody></table>
   ${(()=>{const t=art128(a),p3=x=>(x*100).toFixed(3).replace('.',',')+'%';if(!t)return '';return `<div class="rsec">Desconto global (art. 128)</div><div class="rtxt">${t.falta?`Não conferido: faltam preços de referência em ${t.falta} linha(s).`:t.ok?`Desconto mantido: ${p3(t.d1)} depois do aditivo (proposta: ${p3(t.d0)}).`:`<b style="color:#9C0006">Desconto reduzido de ${p3(t.d0)} para ${p3(t.d1)} — vedado pelo art. 128.</b>`}</div>`})()}
   ${a.justificativa?`<div class="rsec">Justificativa técnica</div><div class="rtxt">${esc(a.justificativa).replace(/\n/g,'<br>')}</div>`:''}
   <div class="rnote">Percentuais sobre o valor inicial do contrato, somando acréscimos e supressões separadamente, sem compensação entre eles. Itens novos com preço pelo critério do art. 127; o desconto global da proposta não pode ser reduzido por aditamentos (art. 128). Documento de apoio à fiscalização: a formalização do termo aditivo segue o rito do órgão.</div>
   <div class="rsigs">${sigBox(null,'Fiscal do contrato','')}${sigBox(null,'Gestor do contrato','')}${sigBox(null,'Representante da contratada','')}</div></div>`,'landscape')}

// ---------- cronograma da licitação × realizado (Painel) ----------
let CFG={};
function capaUrl(){return CFG.capa?photoUrl(CFG.capa):''}
async function pickCapa(){if(!canWrite)return;const i=document.createElement('input');i.type='file';i.accept='image/*';
  i.onchange=async()=>{const f=i.files[0];if(!f)return;if(TREINO){toast('Modo treinamento: nada foi salvo.');return}toast('Enviando a foto de capa…');
    try{let bm;try{bm=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){bm=await new Promise((r,j)=>{const im=new Image();im.onload=()=>r(im);im.onerror=j;im.src=URL.createObjectURL(f)})}
      const k=Math.min(1,1800/Math.max(bm.width,bm.height)),cv=document.createElement('canvas');cv.width=Math.round(bm.width*k);cv.height=Math.round(bm.height*k);cv.getContext('2d').drawImage(bm,0,0,cv.width,cv.height);
      const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.84)),path=`${OID}/capa-${uuid().slice(0,8)}.jpg`;const up=await sb.storage.from('fotos').upload(path,blob,{contentType:'image/jpeg'});if(up.error)throw up.error;
      CFG.capa=path;send({t:'upsert',tb:'config',rows:[{k:'capa',v:path,por:ME,em:Date.now()}]});renderSection();toast('Foto de capa atualizada.')}catch(e){toast('Não foi possível enviar a foto: '+(e.message||e))}};i.click()}
function capaFig(){const u=capaUrl();return u?`<div class="rcapa"><img src="${esc(u)}" alt=""></div>`:''}
async function loadCfg(){try{const {data}=await qO(sb.from('config').select('*'),'config');if(data){CFG=Object.fromEntries(data.map(r=>[r.k,r.v]));if(CFG.capa&&(APP?PSEC:tab)==='inicio')renderSection()}}catch(e){}}
function cronPrev(ini,day){const L=LICIT.cron,d=(new Date(day+'T12:00')-new Date(ini+'T12:00'))/864e5,per=d/30;
  return L.lin.map(([it,n,tot,p])=>{let f=0;for(let k=0;k<p.length;k++){if(per>=k+1)f+=p[k];else if(per>k)f+=p[k]*(per-k)}return{it,n,tot,f:Math.max(0,Math.min(1,f))}})}
async function renderCron(){const box=$('cronBox');if(!box)return;if(!await needLicit()){box.innerHTML='<p class="meta">Planilha de licitação indisponível.</p>';return}
  const ini=CFG.inicio||'',T=LICIT.total,day=today();
  if(ROLE&&(!renderCron.c||Date.now()-renderCron.t>60000)){renderCron.c=await dbList('medicoes','numero')||[];renderCron.t=Date.now()}const med=ROLE?(renderCron.c||[]):[];const I=Object.fromEntries(itensAtuais().map(x=>[x[0],x]));
  const medMac={};let medTot=0;const pts=[];med.forEach(m=>{let s=0;(m.linhas||[]).forEach(l=>{const x=I[l.k];if(!x)return;const v=l.med*x[6];s+=v;const k=macroOf(l.k);medMac[k]=(medMac[k]||0)+v});medTot+=s;pts.push([m.fim||m.data,medTot])});
  const cache={};let lib=0;const libMac={};itensAtuais().forEach(([it,,,,,q,pu,tot,loc,app])=>{if(!app)return;const p=pctOf(loc,app,cache)||0;lib+=tot*p;libMac[macroOf(it)]=(libMac[macroOf(it)]||0)+tot*p});
  const P=ini?cronPrev(ini,day):null,prevTot=P?P.reduce((s,x)=>s+x.tot*x.f,0):null;
  const TERM=contractEnd(),origEnd=ini?addDays(ini,LICIT.cron.per.length*30):null,temAdt=!!(TERM&&origEnd&&TERM>origEnd);
  const lastMed=pts.length?pts[pts.length-1]:null,mesesRest=TERM?Math.max(0,(new Date(TERM+'T12:00')-new Date((lastMed&&lastMed[0]>day?lastMed[0]:day)+'T12:00'))/864e5/30.4):0;
  const ritmo=temAdt&&ROLE&&mesesRest>0?(T-medTot)/mesesRest:null;
  box.innerHTML=`<div class="cronh"><label>Início da obra (ordem de serviço)<input type="date" id="cIni" value="${esc(ini)}" ${canWrite?'':'disabled'}></label>
     <div class="mtot">${[['Contrato',brl(T)],[temAdt?'Previsto até hoje (cronograma original)':'Previsto até hoje',P?brl(prevTot)+` (${(prevTot/T*100).toFixed(1).replace('.',',')}%)`:'informe o início'],...(ritmo!=null?[['Ritmo para concluir até '+fmtD(TERM),brl(ritmo)+`/mês (${(ritmo/T*100).toFixed(1).replace('.',',')}%)`]]:[]),['Medido (boletins)',ROLE?brl(medTot)+` (${(medTot/T*100).toFixed(1).replace('.',',')}%)`:'só para a equipe'],['Liberado no mapa',brl(lib)+` (${(lib/T*100).toFixed(1).replace('.',',')}%)`]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div></div>
   <div class="fig" id="cronFig"><svg></svg></div>
   <p class="meta">Linha azul: curva prevista no cronograma da licitação (${LICIT.cron.per.length} períodos de 30 dias).${temAdt?` Linha laranja tracejada: ritmo necessário para chegar a 100% no novo término do aditivo (${fmtD(TERM)}), a partir da última medição.`:''} Degraus verdes: valor medido nos boletins fechados. Ponto laranja: valor dos itens com FVS liberada no mapa hoje (só os itens ligados a um serviço do mapa).</p>
   <div class="mx"><table class="cront"><thead><tr><th>Etapa</th><th>Contrato</th><th>Previsto até hoje</th><th>Medido</th><th>Liberado no mapa</th><th>Medido − previsto</th></tr></thead><tbody>
   ${LICIT.cron.lin.map(([it,n,tot])=>{const pf=P?P.find(x=>x.it===it).f*tot:null,mv=medMac[it]||0,lv=libMac[it]||0,dv=pf==null?null:mv-pf;
     return `<tr><td><b>${it}.</b> ${esc(n)}</td><td class="n">${brl(tot)}</td><td class="n">${pf==null?'—':brl(pf)+` <small>${(pf/tot*100).toFixed(0)}%</small>`}</td><td class="n">${ROLE?brl(mv)+` <small>${(mv/tot*100).toFixed(0)}%</small>`:'—'}</td><td class="n">${lv?brl(lv)+` <small>${(lv/tot*100).toFixed(0)}%</small>`:'—'}</td><td class="n ${dv!=null&&ROLE?(dv<-0.005*tot?'neg':'pos'):''}">${dv==null||!ROLE?'—':brl(dv)}</td></tr>`}).join('')}</tbody></table></div>`;
  const ci=$('cIni');if(ci&&canWrite)ci.onchange=()=>{CFG.inicio=ci.value||null;send({t:'upsert',tb:'config',rows:[{k:'inicio',v:ci.value||null,por:ME,em:Date.now()}]});renderCron()};
  const s=$('cronFig').querySelector('svg'),W=s.clientWidth||600,H=s.clientHeight||300;if(!s.clientWidth)return;if(!ini){s.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="#5d6674" font-size="14">Informe a data de início da obra para ver a curva prevista.</text>`;return}
  const nPer=LICIT.cron.per.length,dTerm=temAdt?(new Date(TERM+'T12:00')-new Date(ini+'T12:00'))/864e5:0,dEnd=Math.max(nPer*30,dTerm+4,(new Date(day+'T12:00')-new Date(ini+'T12:00'))/864e5+5),pl=50,pr=14,pt=12,pb=28,X=d=>pl+d/dEnd*(W-pl-pr),Y=v=>pt+(1-v)*(H-pt-pb);
  const dOf=s=>(new Date(s+'T12:00')-new Date(ini+'T12:00'))/864e5;
  let cv=[[0,0]];for(let k=1;k<=nPer;k++)cv.push([k*30,LICIT.cron.lin.reduce((a,[it,n,tot,p])=>a+tot*p.slice(0,k).reduce((x,y)=>x+y,0),0)/T]);
  const prevPath='M'+cv.map(([d,v])=>X(d)+','+Y(v)).join(' L');
  let mp='';if(pts.length){mp=`M${X(0)},${Y(0)}`;let lastV=0;pts.forEach(([dt,v])=>{const d=Math.max(0,dOf(dt));mp+=` L${X(d)},${Y(lastV/T)} L${X(d)},${Y(v/T)}`;lastV=v});mp+=` L${X(Math.max(0,dOf(day)))},${Y(lastV/T)}`}
  const tD=Math.max(0,dOf(day)),gy=[0,.25,.5,.75,1].map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e6ea"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#5d6674">${v*100}%</text>`).join('');
  const gx=[...Array(Math.ceil(dEnd/30)+1)].map((_,k)=>k*30).filter(d=>d<=dEnd).map(d=>`<text x="${X(d)}" y="${H-8}" text-anchor="middle" font-size="11" fill="#5d6674">${d} d</text>`).join('');
  s.innerHTML=gy+gx+`<line x1="${X(tD)}" x2="${X(tD)}" y1="${pt}" y2="${H-pb}" stroke="#9aa3ad" stroke-dasharray="4 3"/><text x="${X(tD)+4}" y="${pt+10}" font-size="11" fill="#5d6674">hoje</text>
    <path d="${prevPath}" fill="none" stroke="#1F3864" stroke-width="2.2"/>${cv.map(([d,v])=>`<circle cx="${X(d)}" cy="${Y(v)}" r="3" fill="#1F3864"/>`).join('')}
    ${temAdt?(()=>{const d0=lastMed?Math.max(0,dOf(lastMed[0])):nPer*30,v0=lastMed?lastMed[1]/T:0;return `<line x1="${X(dTerm)}" x2="${X(dTerm)}" y1="${pt}" y2="${H-pb}" stroke="#f28c28" stroke-dasharray="2 3"/><text x="${X(dTerm)-6}" y="${pt+26}" text-anchor="end" font-size="11" font-weight="700" fill="#b35f00">novo término ${fmtD(TERM).slice(0,5)}</text>
      <line x1="${X(nPer*30)}" x2="${X(nPer*30)}" y1="${Y(1)}" y2="${H-pb}" stroke="#1F3864" stroke-opacity=".35" stroke-dasharray="2 3"/><text x="${X(nPer*30)+4}" y="${Y(1)+12}" font-size="10.5" fill="#5d6674">fim original</text>
      <path d="M${X(d0)},${Y(v0)} L${X(dTerm)},${Y(1)}" fill="none" stroke="#f28c28" stroke-width="2.2" stroke-dasharray="7 5"/><circle cx="${X(dTerm)}" cy="${Y(1)}" r="4" fill="#f28c28"/>`})():''}
    ${mp?`<path d="${mp}" fill="none" stroke="#2e7d32" stroke-width="2.4"/>`:''}<circle cx="${X(tD)}" cy="${Y(lib/T)}" r="5" fill="#f09a00" stroke="#fff" stroke-width="1.5"><title>Liberado no mapa: ${brl(lib)}</title></circle>`}

// ---------- previsão de conclusão (Previsto × Medido × Projeção) ----------
let PVM='acum';
const MES3=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function renderPrev(){const box=$('prevBox');if(!box)return;if(!window.LICIT||!CFG.inicio||!ROLE){box.innerHTML=emp('📈','Previsão indisponível',!CFG.inicio?'Informe a data de início da obra no Cronograma.':'Entre com sua conta da equipe.');return}
  const ini=CFG.inicio,T=LICIT.total,day=today(),D=d=>(new Date(String(d).slice(0,10)+'T12:00')-new Date(ini+'T12:00'))/864e5,dd=n=>addDays(ini,n);
  const nPer=LICIT.cron.per.length,cvp=[0];for(let k=1;k<=nPer;k++)cvp.push(LICIT.cron.lin.reduce((a,[it,n,tot,p])=>a+tot*p.slice(0,k).reduce((x,y)=>x+y,0),0));
  const prevAt=d=>{if(d<=0)return 0;const k=Math.min(nPer,Math.floor(d/30));if(k>=nPer)return cvp[nPer];return cvp[k]+(cvp[k+1]-cvp[k])*((d-k*30)/30)};
  const I=Object.fromEntries(itensAtuais().map(x=>[x[0],x]));let acc=0;const meds=(MEDS||[]).slice().sort((a,b)=>String(a.fim||a.data).localeCompare(String(b.fim||b.data)));
  const mp=meds.map(m=>{let s=0;(m.linhas||[]).forEach(l=>{const x=I[l.k];if(x)s+=l.med*x[6]});acc+=s;const d=D(m.fim||m.data),d0=m.ini?Math.max(0,D(m.ini)):d;return{d,d0,dt:String(m.fim||m.data).slice(0,10),v:acc,m:s,n:m.numero,lote:d-d0>45}});
  const TERM=contractEnd(),dTerm=TERM?D(TERM):null,last=mp[mp.length-1]||null;
  // ritmo: média desde o início da obra até a última medição
  const rate=last&&last.d>0?last.v/last.d:0,dProj=rate>0?last.d+(T-last.v)/rate:null,proj=dProj!=null?dd(Math.round(dProj)):null;
  const needRate=last&&dTerm&&dTerm>last.d?(T-last.v)/(dTerm-last.d):null;
  const dMax=Math.max(dTerm||nPer*30,D(day))+12;
  // meses
  const m0=new Date(ini+'T12:00');const months=[];{let y=m0.getFullYear(),m=m0.getMonth();for(;;){const s=`${y}-${pad(m+1)}-01`,ds=Math.max(0,D(s));if(ds>dMax)break;const e=new Date(y,m+1,1),de=D(`${e.getFullYear()}-${pad(e.getMonth()+1)}-01`);months.push({y,m,ds,de,lab:MES3[m]+'/'+String(y).slice(2)});m++;if(m>11){m=0;y++}}}
  const curAt=d=>{let v=0;mp.forEach(p=>{if(p.d<=d)v=p.v});return v},projAt=d=>!last||d<=last.d?null:Math.min(T,last.v+rate*(Math.min(d,dTerm??d)-last.d)),needAt=d=>!needRate||d<=last.d?null:Math.min(T,last.v+needRate*(Math.min(d,dTerm)-last.d));
  months.forEach(M=>{M.prevAc=prevAt(M.de);M.prevMes=prevAt(M.de)-prevAt(M.ds);M.medAc=M.ds<=(last?last.d:-1)?curAt(M.de):null;M.medMes=mp.reduce((a,p)=>{if(p.lote){const o=Math.max(0,Math.min(M.de,p.d)-Math.max(M.ds,p.d0));return a+p.m*o/(p.d-p.d0)}return a+(p.d>=M.ds&&p.d<M.de?p.m:0)},0);
    M.projAc=M.ds<(dTerm??Infinity)?projAt(M.de):null;M.projMes=M.projAc!=null?M.projAc-Math.max(last.v,projAt(M.ds)??last.v):null;M.needAc=M.ds<(dTerm??0)?needAt(M.de):null;M.needMes=M.needAc!=null?M.needAc-Math.max(last.v,needAt(M.ds)??last.v):null});
  const projTerm=dTerm&&last?projAt(dTerm):null;
  const k=(v,l,cl,sub)=>`<div class="dk ${cl||''}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`,mf=d=>{const x=new Date(d+'T12:00');return MES3[x.getMonth()]+'/'+x.getFullYear()};
  const atraso=proj&&TERM?Math.round((new Date(proj+'T12:00')-new Date(TERM+'T12:00'))/864e5/30.4):null;
  box.innerHTML=`<div class="dks">${k(last?brl(last.v).replace(/,\d\d$/,''):'—','medido até a última medição',``,last?`${(last.v/T*100).toFixed(1).replace('.',',')}% · BM nº ${last.n} (${fmtD(last.dt)})`:'')}
     ${k(rate?brl(rate*30.4).replace(/,\d\d$/,'')+'/mês':'—','ritmo médio até agora','','desde o início da obra')}
     ${k(proj?mf(proj):'—','conclusão prevista no ritmo atual',atraso==null?'':atraso>0?'zbad':'zok',atraso==null?'':atraso>0?`${atraso} ${atraso===1?'mês':'meses'} depois do prazo`:'dentro do prazo')}
     ${k(TERM?fmtD(TERM):'—','prazo contratual','',needRate?`exige ${brl(needRate*30.4).replace(/,\d\d$/,'')}/mês`:'')}</div>
   <div class="pvh"><div class="pvseg" role="group"><button data-pvm="acum" aria-pressed="${PVM==='acum'}">Acumulado</button><button data-pvm="mes" aria-pressed="${PVM==='mes'}">Mensal</button></div>
    <div class="pvleg"><span><i style="background:#1a9e5f"></i>Medido</span><span><i class="dash" style="border-color:#f28c28"></i>Projeção no ritmo atual</span>${needRate?'<span><i class="dash" style="border-color:#1d4f91"></i>Necessário para concluir no prazo</span>':''}${TERM?'<span><i class="vl" style="border-color:#b42318"></i>Fim do aditivo</span>':''}</div></div>
   <div class="pvfig" id="pvFig"><svg></svg><div class="pvtip" id="pvTip" hidden></div></div>
   <p class="meta">${mp.some(p=>p.lote)?`Trecho verde pontilhado: o BM nº ${mp.filter(p=>p.lote).map(p=>p.n).join(', ')} reúne vários meses de medição lançados juntos, por isso não mostra a evolução mês a mês (no modo Mensal ele aparece dividido igualmente pelos meses do período). `:''}Linha laranja: o que se mede até o fim do prazo mantendo o ritmo médio desde o início da obra (${rate?brl(rate*30.4)+' por mês':'—'}). Linha azul: o necessário para chegar a 100% no fim do aditivo. É uma estimativa: muda a cada boletim. ${needRate?`Para concluir em ${fmtD(TERM)}, seria preciso medir ${brl(needRate*30.4)} por mês, ${(needRate/rate).toFixed(1).replace('.',',')} vezes o ritmo atual.`:''}</p>`;
  box.querySelectorAll('[data-pvm]').forEach(b=>b.onclick=()=>{PVM=b.dataset.pvm;renderPrev()});
  const s=$('pvFig').querySelector('svg'),W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=58,pr=16,pt=14,pb=30;
  const X=d=>pl+d/dMax*(W-pl-pr),acum=PVM==='acum';
  const vmax=acum?T*1.05:Math.max(1,...months.map(M=>Math.max(M.medMes||0,M.projMes||0,M.needMes||0)))*1.15,Y=v=>pt+(1-v/vmax)*(H-pt-pb);
  const fmtV=v=>v>=1e6?(v/1e6).toFixed(v>=1e7?0:1).replace('.',',')+' mi':v>=1e3?Math.round(v/1e3)+' mil':Math.round(v)+'';
  const tk=(()=>{const r=vmax/4,e=Math.pow(10,Math.floor(Math.log10(r))),st=[1,2,2.5,5,10].map(m=>m*e).find(m=>m>=r);const o=[];for(let v=0;v<=vmax+1e-6;v+=st)o.push(v);return o})();
  const gy=tk.map(v=>{return `<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e6eaf0"/><text x="${pl-8}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#6b7686">${fmtV(v)}</text>`}).join('');
  const step=Math.max(1,Math.ceil(months.length/14)),gx=months.map((M,i)=>i%step||X((M.ds+M.de)/2)>W-pr-12?'':`<text x="${X((M.ds+M.de)/2)}" y="${H-9}" text-anchor="middle" font-size="11" fill="#6b7686">${M.lab}</text>`).join('');
  const tD=D(day),vl=(d,c,t,y)=>{const r=X(d)>W-110;return `<line x1="${X(d)}" x2="${X(d)}" y1="${pt}" y2="${H-pb}" stroke="${c}" stroke-dasharray="4 4"/><text x="${X(d)+(r?-4:4)}" y="${y}" text-anchor="${r?'end':'start'}" font-size="11" font-weight="600" fill="${c}">${t}</text>`};
  let body='';
  if(acum){body+=`<line x1="${pl}" x2="${W-pr}" y1="${Y(T)}" y2="${Y(T)}" stroke="#1F3864" stroke-opacity=".5" stroke-dasharray="2 3"/><text x="${pl+6}" y="${Y(T)-6}" font-size="11" fill="#5d6674">valor do contrato ${brl(T).replace(/,\d\d$/,'')}</text>`;
    if(mp.length){let px=0,pv=0;mp.forEach(p=>{const x0=p.lote?Math.max(px,p.d0):px;
      if(p.lote){body+=`<path d="M${X(px)},${Y(pv)} L${X(p.d)},${Y(p.v)}" fill="none" stroke="#1a9e5f" stroke-width="2" stroke-dasharray="3 4" stroke-opacity=".8"/>`;
        const xm=X((px+p.d)/2),ym=Y((pv+p.v)/2);body+=`<text x="${xm}" y="${ym-6}" text-anchor="middle" font-size="11" fill="#1a7a4c" transform="rotate(${-Math.atan2(Y(pv)-Y(p.v),X(p.d)-X(px))*180/Math.PI} ${xm} ${ym})">BM nº ${p.n}: ${p.d-p.d0>200?'várias medições somadas':'período longo'}</text>`}
      else body+=`<path d="M${X(px)},${Y(pv)} L${X(p.d)},${Y(p.v)}" fill="none" stroke="#1a9e5f" stroke-width="2.6"/>`;px=p.d;pv=p.v});
     body+=mp.map(p=>`<circle cx="${X(p.d)}" cy="${Y(p.v)}" r="3.5" fill="#1a9e5f"/>`).join('')}
    if(needRate)body+=`<path d="M${X(last.d)},${Y(last.v)} L${X(dTerm)},${Y(T)}" fill="none" stroke="#1d4f91" stroke-width="2.2" stroke-dasharray="8 6"/><circle cx="${X(dTerm)}" cy="${Y(T)}" r="5" fill="#1d4f91" stroke="#fff" stroke-width="2"/><text x="${X(dTerm)-8}" y="${Y(T)+22}" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4f91">necessário: ${fmtV(needRate*30.4)}/mês</text>`;
    if(dProj&&dTerm&&dProj<=dTerm){body+=`<path d="M${X(last.d)},${Y(last.v)} L${X(dProj)},${Y(T)}" fill="none" stroke="#f28c28" stroke-width="2.4" stroke-dasharray="8 6"/><circle cx="${X(dProj)}" cy="${Y(T)}" r="5" fill="#f28c28" stroke="#fff" stroke-width="2"/>`}
    else if(projTerm!=null){body+=`<path d="M${X(last.d)},${Y(last.v)} L${X(dTerm)},${Y(projTerm)}" fill="none" stroke="#f28c28" stroke-width="2.4" stroke-dasharray="8 6"/><circle cx="${X(dTerm)}" cy="${Y(projTerm)}" r="5" fill="#f28c28" stroke="#fff" stroke-width="2"/><text x="${X(dTerm)-8}" y="${Y(projTerm)+18}" text-anchor="end" font-size="11.5" font-weight="700" fill="#b35f00">no ritmo atual: ${fmtV(projTerm)} (${(projTerm/T*100).toFixed(0)}%) em ${fmtD(TERM)}</text>`}}
  else{const bw=Math.max(4,(X(30)-X(0))/3.2);months.forEach(M=>{const cx=X((M.ds+M.de)/2);
    if(M.medMes>0)body+=`<rect x="${cx-bw/2}" y="${Y(M.medMes)}" width="${bw}" height="${Y(0)-Y(M.medMes)}" rx="2" fill="#1a9e5f"/>`;
    if(M.needMes>0)body+=`<rect x="${cx-bw/2-1}" y="${Y(M.needMes)}" width="${bw/2}" height="${Y(0)-Y(M.needMes)}" rx="2" fill="none" stroke="#1d4f91" stroke-width="1.5" stroke-dasharray="3 2"/>`;
    if(M.projMes>0)body+=`<rect x="${cx+1}" y="${Y(M.projMes)}" width="${bw/2}" height="${Y(0)-Y(M.projMes)}" rx="2" fill="#f28c28" fill-opacity=".25" stroke="#f28c28" stroke-width="1.5" stroke-dasharray="3 2"/>`})}
  s.innerHTML=gy+gx+body+(TERM?vl(dTerm,'#b42318','fim do aditivo '+fmtD(TERM),pt+10):'')+vl(tD,'#6b7686','hoje',pt+10)+`<line id="pvCur" x1="0" x2="0" y1="${pt}" y2="${H-pb}" stroke="#1F3864" stroke-opacity=".35" hidden/>`;
  const tip=$('pvTip'),cur=s.querySelector('#pvCur');
  s.onmousemove=e=>{const r=s.getBoundingClientRect(),x=e.clientX-r.left,d=(x-pl)/(W-pl-pr)*dMax;const M=months.find(M=>d>=M.ds&&d<M.de);if(!M){tip.hidden=true;cur.setAttribute('hidden','');return}
    cur.removeAttribute('hidden');cur.setAttribute('x1',X((M.ds+M.de)/2));cur.setAttribute('x2',X((M.ds+M.de)/2));
    const L=acum?[['Medido',M.medAc,'#1a9e5f'],['Ritmo atual',M.projAc,'#f28c28'],['Necessário',M.needAc,'#1d4f91']]:[['Medido',M.medMes||null,'#1a9e5f'],['Ritmo atual',M.projMes,'#f28c28'],['Necessário',M.needMes,'#1d4f91']];
    tip.innerHTML=`<b>${M.lab} ${acum?'(acumulado)':'(no mês)'}</b>${L.filter(x=>x[1]!=null&&(acum||x[1]>0)).map(([n,v,c])=>`<div><i style="background:${c}"></i>${n}: <b>${brl(v)}</b>${acum?` <small>${(v/T*100).toFixed(1).replace('.',',')}%</small>`:''}</div>`).join('')||'<div class="meta">sem valores</div>'}`;
    tip.hidden=false;const tw=tip.offsetWidth;tip.style.left=Math.min(Math.max(4,x+14),W-tw-4)+'px';tip.style.top='8px'};
  s.onmouseleave=()=>{tip.hidden=true;cur.setAttribute('hidden','')}}

addEventListener('resize',()=>{clearTimeout(renderCron.rt);renderCron.rt=setTimeout(()=>{if($('cronFig'))renderCron();if($('prevBox'))renderPrev()},250)});
// ---------- termos de recebimento ----------
async function openTermo(){const prev=await dbList('termos','em');if(!prev)return;const dis=canWrite?'':'disabled';
  openDlg('Termo de recebimento',`<div class="ad" style="margin:0"><label>Tipo<select id="tT" ${dis}><option value="provisorio">Provisório (fiscal)</option><option value="definitivo">Definitivo (servidor ou comissão)</option></select></label>
     <label>Abrangência<select id="tL" ${dis}>${LOCV.map(l=>`<option value="${l.id}">${esc(l.n)}</option>`).join('')}<option value="*">Obra toda</option></select></label></div>
   <div class="ad" style="margin:0"><label>Data<input type="date" id="tD" value="${today()}" ${dis}></label><label>Contrato nº<input type="text" id="tCt" ${dis}></label></div>
   <label>Contratada (empresa)<input type="text" id="tCo" value="${esc(EMPRESA||'')}" ${dis}></label>
   <div id="tRes" class="vinfo"></div>
   <label id="tPzW">Prazo para a contratada corrigir as pendências<input type="date" id="tPz" ${dis}></label>
   <fieldset id="tCmW" hidden><legend>Servidor ou comissão designada</legend>${[1,2,3].map(i=>`<div class="ad" style="margin:0 0 6px"><label>Nome ${i}<input type="text" data-cn="${i}" ${dis}></label><label>Cargo / matrícula<input type="text" data-cc="${i}" ${dis}></label></div>`).join('')}</fieldset>
   <label>Observação<span class="dw"><textarea id="tO" rows="2" ${dis}></textarea>${canWrite?mic():''}</span></label>
   ${canWrite?`<fieldset><legend>Fiscal</legend><label>Nome<input type="text" id="tFn" value="${esc(ME)}"></label><canvas class="sig" id="tFs"></canvas><button class="lnk" id="tFc" type="button">limpar</button></fieldset>
   <fieldset><legend>Representante da contratada</legend><label>Nome<input type="text" id="tEn"></label><canvas class="sig" id="tEs"></canvas><button class="lnk" id="tEc" type="button">limpar</button></fieldset>`:''}
   ${prev.length?`<div class="meta">Termos emitidos: ${prev.map(t=>`<button class="lnk" data-tm="${t.id}">${t.tipo==='definitivo'?'TRD':'TRP'}-${String(t.numero).padStart(2,'0')} ${esc(t.local)} (${fmtD(t.data)})</button>`).join(' · ')}</div>`:''}
   <p class="meta" style="margin:0">Modelo com base no art. 140 da Lei 14.133/2021. Prazos e métodos de recebimento seguem o contrato e o regulamento do órgão (art. 140, § 3º).</p>`,
   `<span class="meta" id="tM" style="flex:1"></span><button class="btn" id="tC">Fechar</button><button class="btn" id="tV">Ver prévia</button>${canWrite?'<button class="btn pri" id="tS">Emitir termo</button>':''}`);
  const upd=()=>{const def=$('tT').value==='definitivo',R=termoResumo($('tL').value);$('tPzW').hidden=def;$('tCmW').hidden=!def;
    $('tRes').innerHTML=`<b>${R.amb}</b> ambientes · <b>${R.lib}</b> liberados (${R.rec} recebidos) · itens: ${R.c} C, ${R.nc} NC, ${R.na} NA, ${R.p} pendentes · <b style="color:${R.pend.length?'var(--nc)':'var(--c)'}">${R.pend.length} pendência${R.pend.length===1?'':'s'}</b>${def&&R.pend.length?'<br><span style="color:var(--nc)">Recebimento definitivo com pendências: corrija antes ou registre a justificativa na observação.</span>':''}`};
  ['tT','tL'].forEach(i=>$(i).onchange=upd);upd();
  $('tC').onclick=closeDlg;$('dbox').querySelectorAll('[data-tm]').forEach(b=>b.onclick=()=>{closeDlg();repTermo(prev.find(t=>t.id===b.dataset.tm))});
  const pf=canWrite&&signRow('tFs','tFc'),pe=canWrite&&signRow('tEs','tEc');
  const doc=()=>{const tipo=$('tT').value,lid=$('tL').value,R=termoResumo(lid);
    return{id:uuid(),tipo,numero:prev.filter(t=>t.tipo===tipo).reduce((m,t)=>Math.max(m,t.numero||0),0)+1,local:lid==='*'?'Obra toda':LOCV.find(l=>l.id===lid).n,data:$('tD').value||today(),
      contrato:$('tCt').value.trim(),contratada:$('tCo').value.trim(),prazo_corr:tipo==='provisorio'?($('tPz').value||null):null,
      comissao:[1,2,3].map(i=>({n:$('dbox').querySelector(`[data-cn="${i}"]`).value.trim(),c:$('dbox').querySelector(`[data-cc="${i}"]`).value.trim()})).filter(x=>x.n),
      pendencias:R.pend,resumo:{amb:R.amb,lib:R.lib,rec:R.rec,c:R.c,nc:R.nc,na:R.na,p:R.p,lista:R.lista},obs:$('tO').value.trim(),
      fiscal_nome:$('tFn')?.value.trim()||ME,fiscal_assinatura:pf?pf.data():null,emp_nome:$('tEn')?.value.trim()||'',emp_assinatura:pe?pe.data():null,por:ME,em:Date.now()}};
  $('tV').onclick=()=>{const d=doc();closeDlg();repTermo(d,true)};
  if($('tS'))$('tS').onclick=()=>{const d=doc();if(d.tipo==='provisorio'&&d.pendencias.length&&!d.prazo_corr){$('tM').textContent='Informe o prazo para corrigir as pendências.';return}
    if(d.tipo==='definitivo'&&!d.comissao.length){$('tM').textContent='Informe o servidor ou a comissão designada.';return}
    send({t:'upsert',tb:'termos',rows:[d]});closeDlg();repTermo(d)}}
function termoResumo(lid){const secs=lid==='*'?SECTORS:locSecs(LOCV.find(l=>l.id===lid));let c=0,nc=0,na=0,p=0,lib=0,rec=0;const pend=[],lista=[];
  for(const s of secs){const I=info(s);c+=I.c;nc+=I.nc;na+=I.na;p+=I.p;if(I.sit==='lib'||I.sit==='rec')lib++;if(I.sit==='rec')rec++;
    lista.push({n:s.n,v:viewName(s.v),sit:SIT[I.sit][0],pct:I.pct});
    ncList().filter(n=>n.setor===s.id&&ncIsOpen(n)).forEach(n=>pend.push({t:'NC',cod:ncNum(n),amb:s.n,item:label(n.servico,n.item),d:n.descricao||'',acao:n.acao||'',st:n.status}));
    const pv=svcsOf(s).map(v=>[v,svcStat(s,v)]).filter(([v,x])=>x.p);if(pv.length){const n=pv.reduce((a,[v,x])=>a+x.p,0);pend.push({t:'Pendente',cod:'',amb:s.n,item:pv.length===svcsOf(s).length?'Todos os serviços':pv.map(([v])=>ixOf(v)+'. '+v.n).join('; '),d:`${n} item(ns) ainda não verificado(s)`,acao:'',st:''})}}
  return{amb:secs.length,lib,rec,c,nc,na,p,pend,lista}}
function repTermo(t,draft){const def=t.tipo==='definitivo',no=(def?'TRD-':'TRP-')+String(t.numero).padStart(2,'0'),R=t.resumo||{},P=t.pendencias||[];
  const txt=def?`Aos ${fmtD(t.data)}, ${t.comissao&&t.comissao.length>1?'a comissão designada':'o servidor designado'} pela autoridade competente, abaixo identificado${t.comissao&&t.comissao.length>1?'a':''}, RECEBE DEFINITIVAMENTE os serviços de acabamento final de <b>${esc(t.local)}</b>${t.contrato?`, objeto do contrato nº ${esc(t.contrato)}`:''}${t.contratada?`, executados por <b>${esc(t.contratada)}</b>`:''}, nos termos do art. 140, inciso I, alínea "b", da Lei nº 14.133/2021, por comprovado o atendimento das exigências contratuais, conforme as fichas de verificação de serviço (FVS) e os registros fotográficos do sistema de fiscalização.`
    :`Aos ${fmtD(t.data)}, o fiscal responsável pelo acompanhamento e fiscalização do contrato${t.contrato?` nº ${esc(t.contrato)}`:''} RECEBE PROVISORIAMENTE os serviços de acabamento final de <b>${esc(t.local)}</b>${t.contratada?`, executados por <b>${esc(t.contratada)}</b>`:''}, nos termos do art. 140, inciso I, alínea "a", da Lei nº 14.133/2021, verificado o cumprimento das exigências de caráter técnico conforme as fichas de verificação de serviço (FVS) e os registros fotográficos do sistema de fiscalização.${P.length?` Ficam registradas as ${P.length} pendências relacionadas abaixo, que a contratada deverá corrigir${t.prazo_corr?` até <b>${fmtD(t.prazo_corr)}</b>`:''}, sob pena de não ser emitido o recebimento definitivo.`:' Não foram identificadas pendências.'}`;
  showRep((draft?'Prévia — ':'')+(def?'Termo de recebimento definitivo ':'Termo de recebimento provisório ')+no,`<div class="paper p">${draft?'<div class="rdraft">PRÉVIA — termo ainda não emitido</div>':''}${repHead(def?'Termo de recebimento definitivo':'Termo de recebimento provisório',esc(t.local)+' · '+fmtD(t.data),no,
     [['Abrangência',esc(t.local)],['Data',fmtD(t.data)],['Contrato',esc(t.contrato||'—')],['Contratada',esc(t.contratada||'—')],['Orçamento',esc(ORC?.fonte||'—'),1]])}
   <div class="rtxt just">${txt}</div>
   <div class="rsum">${kpis([['Ambientes',R.amb],['Liberados',R.lib,'kc'],['Recebidos',R.rec],['Itens C',R.c,'kc'],['Itens NC',R.nc,'knc'],['Pendentes',R.p,'kp']])}</div>
   ${P.length?`<div class="rsec">Pendências (${P.length})</div><table class="rt"><thead><tr><th style="width:9%">Tipo</th><th style="width:9%">Nº</th><th style="width:16%">Ambiente</th><th style="width:24%">Item / serviço</th><th>Descrição</th><th style="width:18%">Ação exigida</th></tr></thead><tbody>${P.map(x=>`<tr><td>${x.t==='NC'?`<span class="rchip rNC">NC</span>${x.st==='Corrigida'?' <span class="rw">a reverificar</span>':''}`:'<span class="rchip rE">Pendente</span>'}</td><td>${esc(x.cod)}</td><td>${esc(x.amb)}</td><td>${esc(x.item)}</td><td>${esc(x.d)}</td><td>${esc(x.acao)}</td></tr>`).join('')}</tbody></table>`:''}
   ${R.lista&&R.lista.length?`<div class="rsec">Situação dos ambientes</div><table class="rt"><thead><tr><th>Ambiente</th><th style="width:20%">Planta</th><th style="width:22%">Situação</th><th style="width:10%">Liberado</th></tr></thead><tbody>${R.lista.map(a=>`<tr><td>${esc(a.n)}</td><td>${esc(a.v)}</td><td>${esc(a.sit)}</td><td style="text-align:center">${a.pct}%</td></tr>`).join('')}</tbody></table>`:''}
   ${t.obs?`<div class="rtxt"><b>Observação:</b> ${esc(t.obs)}</div>`:''}
   <div class="rnote">Este recebimento não exclui a responsabilidade civil pela solidez e segurança da obra nem a responsabilidade ético-profissional pela perfeita execução do contrato, nos limites da lei e do contrato.</div>
   <div class="rsigs">${def?(t.comissao||[]).map(c=>sigBox(null,c.c||'Comissão de recebimento',c.n,'')).join('')||sigBox(null,'Servidor / comissão designada',''):sigBox(t.fiscal_assinatura,'Fiscal do contrato',t.fiscal_nome,fmtD(t.data))}${sigBox(t.emp_assinatura,'Representante da contratada',t.emp_nome,fmtD(t.data))}</div></div>`,'portrait')}

// =====================================================================
//  Linha do tempo das fotos do ambiente (com comparação antes × depois)
// =====================================================================
let TL=null;
function openTimeline(sid){const s=byId[sid];if(!s)return;TL={sid,pick:[],f:''};renderTL()}
function renderTL(){const s=byId[TL.sid],all=photosOf(s.id).slice().sort((a,b)=>a.at-b.at);
  const sv=[...new Set(all.map(c=>c.v||''))];const L=all.filter(c=>!TL.f||(TL.f==='-'?!c.v:c.v===TL.f));
  const days={};L.forEach(c=>{const d=new Date(c.fem&&Math.abs(c.fem-c.at)>9e5?c.fem:c.at),k=d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());(days[k]=days[k]||[]).push(c)});
  const ks=Object.keys(days).sort(),first=ks[0];
  const body=all.length?`<div class="tlf"><label>Serviço<select id="tlS"><option value="">Todos (${all.length})</option>${sv.map(v=>`<option value="${v||'-'}" ${TL.f===(v||'-')?'selected':''}>${v?ixOf(svcById[v])+'. '+esc(svcName(v)):'Ambiente em geral'} (${all.filter(c=>(c.v||'')===v).length})</option>`).join('')}</select></label>
     <span class="meta">Toque em 2 fotos para comparar.</span><button class="btn pri" id="tlCmp" ${TL.pick.length===2?'':'disabled'}>Comparar (${TL.pick.length}/2)</button></div>
    <div class="tl">${ks.map(k=>{const d=new Date(k+'T12:00'),dd=Math.round((d-new Date(first+'T12:00'))/864e5);
      return `<section><header><b>${fmtD(k)}</b><span>${d.toLocaleDateString('pt-BR',{weekday:'short'})} · dia ${dd+1} · ${days[k].length} foto${days[k].length>1?'s':''}</span></header><div class="tlg">${days[k].map(c=>{const i=TL.pick.indexOf(c.id);
        return `<button class="tlp${i>=0?' on':''}" data-tlp="${esc(c.id)}" aria-pressed="${i>=0}"><img src="${esc(photoUrl(c.f))}" alt="" loading="lazy">${i>=0?`<i>${i?'B':'A'}</i>`:''}<span>${c.fase?(c.fase==='antes'?'<em class="a">NC</em>':'<em class="d">Correção</em>'):''}${esc(c.v?code(c.v,c.i)+' '+(c.i&&itemOf(c.v,c.i)?itemOf(c.v,c.i).n:svcName(c.v)):'Geral')}</span></button>`}).join('')}</div></section>`}).join('')}</div>`
    :'<p class="meta" style="margin:0">Nenhuma foto neste ambiente ainda.</p>';
  openDlg('Linha do tempo — '+esc(s.n),body,`<button class="btn" id="tlX">Fechar</button>`,true);
  $('tlX').onclick=()=>{TL=null;closeDlg()};if(!all.length)return;
  $('tlS').onchange=e=>{TL.f=e.target.value;renderTL()};
  $('dbox').querySelectorAll('[data-tlp]').forEach(b=>b.onclick=()=>{const id=b.dataset.tlp,i=TL.pick.indexOf(id);if(i>=0)TL.pick.splice(i,1);else{TL.pick.push(id);if(TL.pick.length>2)TL.pick.shift()}const sc=$('dbox').scrollTop;renderTL();$('dbox').scrollTop=sc});
  $('tlCmp').onclick=()=>compareTL()}
function compareTL(){const P=TL.pick.map(id=>CMS.find(c=>c.id===id)).filter(Boolean).sort((a,b)=>a.at-b.at);if(P.length<2)return;const[a,b]=P;
  const cap=c=>`<b>${fmt(c.at)}</b> · ${esc(label(c.v,c.i))}${c.fase?` · ${c.fase==='antes'?'NC':'correção'}`:''}${c.t?` — ${esc(c.t)}`:''}`;
  openDlg('Comparar fotos',`<div class="cmpw" id="cmpw"><img src="${esc(photoUrl(a.f))}" alt="Foto mais antiga"><div class="cmpb" id="cmpb"><img src="${esc(photoUrl(b.f))}" alt="Foto mais recente"></div><div class="cmpl" id="cmpl"></div><span class="cmpt l">Antes</span><span class="cmpt r">Depois</span></div>
    <input type="range" id="cmpr" min="0" max="100" value="50" aria-label="Deslize para comparar">
    <div class="cmpc"><div><span class="cmpt l">Antes</span> ${cap(a)}</div><div><span class="cmpt r">Depois</span> ${cap(b)}</div><div class="meta">${Math.max(0,Math.round((b.at-a.at)/864e5))} dia(s) entre as fotos.</div></div>`,
    `<button class="btn" id="cmpS">Lado a lado</button><button class="btn" id="cmpBk">Voltar</button><button class="btn pri" id="cmpX">Fechar</button>`,true);
  const set=v=>{$('cmpb').style.clipPath=`inset(0 0 0 ${v}%)`;$('cmpl').style.left=v+'%'};set(50);$('cmpr').oninput=e=>set(e.target.value);
  $('cmpS').onclick=()=>{$('cmpw').classList.toggle('side');$('cmpS').textContent=$('cmpw').classList.contains('side')?'Deslizar':'Lado a lado'};
  $('cmpBk').onclick=()=>renderTL();$('cmpX').onclick=()=>{TL=null;closeDlg()}}

// =====================================================================
//  Exportar a planilha FVS (modelo GBMAR) com os resultados do mapa
// =====================================================================
const LIBS={xl:'https://cdn.jsdelivr.net/npm/exceljs@4.4.0/dist/exceljs.min.js',zip:'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js'};
const loadJs=u=>new Promise((res,rej)=>{if(document.querySelector(`script[src="${u}"]`)&&(window.ExcelJS||window.JSZip)){res();return}const s=document.createElement('script');s.src=u;s.onload=res;s.onerror=()=>rej(new Error('Não foi possível baixar '+u.split('/npm/')[1]));document.head.appendChild(s)});
const qUp=u=>({'m²':'M²','m':'M','un':'UN'}[u]||u.toUpperCase());
const qTxt=(loc,vid)=>{const L=loc.linhas.filter(x=>x.app===vid);return L.length?L.map(x=>`${x.n.toUpperCase()} ${nfm(x.q)} ${qUp(x.u)}`).join(' + '):'SEM QUANTIDADE NO ORÇAMENTO DESTE LOCAL'};
const xq=t=>String(t).replace(/"/g,'""');
async function exportFVS(){if(!LOCV.length){banner('Esta obra não tem locais do orçamento cadastrados.');return}
  banner('Gerando a planilha FVS… pode levar alguns segundos.');
  try{if(!window.ExcelJS)await loadJs(LIBS.xl);if(!window.JSZip)await loadJs(LIBS.zip);
    const buf=await buildFVS();const blob=new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`${(O.tituloCurto||'Obra').replace(/[^\w]+/g,'_')}_FVS_Acabamento_Final_${today()}.xlsx`;document.body.appendChild(a);a.click();
    setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);banner('Planilha FVS baixada. Abra no Excel 365 para a aba "Lista de NC" calcular sozinha.');setTimeout(()=>{if(/Planilha FVS baixada/.test($('banner').textContent))banner('')},8000)}
  catch(e){console.error(e);banner('Não foi possível gerar a planilha: '+(e.message||e))}}
async function buildFVS(){
  const wb=new ExcelJS.Workbook();wb.creator=ME||'Mapa da Obra';wb.calcProperties.fullCalcOnLoad=true;
  const AZ='1F3864',ROT='D9E1F2',AM='FFF2CC',GR='A6A6A6';
  const fill=c=>({type:'pattern',pattern:'solid',fgColor:{argb:'FF'+c}});
  const bd={top:{style:'thin',color:{argb:'FF'+GR}},left:{style:'thin',color:{argb:'FF'+GR}},bottom:{style:'thin',color:{argb:'FF'+GR}},right:{style:'thin',color:{argb:'FF'+GR}}};
  const AL={horizontal:'center',vertical:'middle',wrapText:true};
  const put=(ws,ref,val,o={})=>{const c=ws.getCell(ref);c.value=val;c.font={name:'Arial',size:o.sz||10,bold:!!o.b,color:o.fc?{argb:'FF'+o.fc}:undefined,underline:o.u||undefined};c.alignment=o.al||AL;if(o.f)c.fill=fill(o.f);if(o.bd!==false)c.border=bd;if(o.nf)c.numFmt=o.nf;return c};
  const mput=(ws,rng,val,o)=>{ws.mergeCells(rng);put(ws,rng.split(':')[0],val,o);if(o&&o.bd!==false){const[a,b]=rng.split(':');const c0=a.charCodeAt(0),c1=b.charCodeAt(0),r=+a.slice(1);for(let c=c0;c<=c1;c++)ws.getCell(String.fromCharCode(c)+r).border=bd}};
  const hgt=(t,w)=>Math.ceil(String(t||'').length/(w*1.15))||1;
  const cfStatus=(ws,ref)=>ws.addConditionalFormatting({ref,rules:[
    {type:'containsText',operator:'containsText',text:'LIBERADO',priority:1,style:{fill:fill('C6EFCE'),font:{color:{argb:'FF006100'},bold:true}}},
    {type:'containsText',operator:'containsText',text:'BLOQUEADO',priority:2,style:{fill:fill('FFC7CE'),font:{color:{argb:'FF9C0006'},bold:true}}},
    {type:'containsText',operator:'containsText',text:'EM AVALIAÇÃO',priority:3,style:{fill:fill('FFEB9C'),font:{color:{argb:'FF9C5700'},bold:true}}}]});
  const sUse=wb.addWorksheet('Como usar'),sPan=wb.addWorksheet('Painel');
  const VO=Object.fromEntries(VIEWS.map((v,i)=>[v.id,i]));
  const xd=s=>{const[y,m,d]=String(s).slice(0,10).split('-');return new Date(Date.UTC(+y,m-1,+d))};
  const lastDay=secs=>{const t=Math.max(0,...Object.values(LIB).filter(r=>r.st&&secs.some(s=>s.id===r.s)).map(r=>r.at));if(!t)return null;const d=new Date(t);return new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate()))};
  const FV=[];
  LOCV.forEach((loc,li)=>{const nn=String(li+1).padStart(2,'0'),nm=`FVS-${nn} ${loc.n}`,ws=wb.addWorksheet(nm),S=`'${nm}'!`;
    const secs=locSecs(loc).slice().sort((a,b)=>VO[a.v]-VO[b.v]||Math.round(a.y/110)-Math.round(b.y/110)||a.x-b.x);
    ws.columns=[7,13,30,42,30,11,11,26,30].map(w=>({width:w}));
    mput(ws,'A1:H1',`FVS-${nn} — RECEBIMENTO DO ACABAMENTO FINAL — ${loc.n.toUpperCase()}`,{f:AZ,fc:'FFFFFF',b:true,sz:13,bd:false});ws.getRow(1).height=28;
    const H=[['Obra',ORC.obraNome||O.titulo,0,'Nº FVS','FVS-'+nn,0],['Cliente',ORC.cliente||'',0,'Data da vistoria',lastDay(secs),1],['Empreiteira',EMPRESA||'',1,'Fiscal',ME||'',1],
      ['Orçamento / contrato',ORC.fonte||'',0,'Responsável da empreiteira','',1],['Local',loc.views.map(viewName).join(' + '),0,'Projeto / revisão',(O.etiquetas||[]).find(x=>/Prancha/i.test(x))||'',1]];
    H.forEach(([l1,v1,y1,l2,v2,y2],k)=>{const r=k+2;mput(ws,`A${r}:B${r}`,l1,{f:ROT,b:true});mput(ws,`C${r}:E${r}`,v1,{f:y1?AM:null});put(ws,'F'+r,l2,{f:ROT,b:true});mput(ws,`G${r}:H${r}`,v2,{f:y2?AM:null,nf:k===1?'dd/mm/yyyy':undefined});ws.getRow(r).height=30});
    ['Item','Etapa','O que verificar','Critério de aceitação','Como verificar','Resultado','Nº foto','Observação','Link da foto (cole o endereço)'].forEach((t,k)=>put(ws,String.fromCharCode(65+k)+8,t,{f:AZ,fc:'FFFFFF',b:true}));ws.getRow(8).height=30;
    let r=9;const items=[];
    for(const s of secs)for(const v of svcsOf(s)){
      mput(ws,`A${r}:H${r}`,`SERVIÇO ${ixOf(v)} — ${v.n.toUpperCase()} — ${s.n.toUpperCase()} — ${qTxt(loc,v.id)}`,{f:AZ,fc:'FFFFFF',b:true,sz:10.5});ws.getRow(r).height=34;r++;
      v.itens.forEach((it,k)=>{const rc=rec(s.id,v.id,it.id),cd=`${ixOf(v)}.${k+1}`,ph=photosOf(s.id).filter(c=>c.v===v.id&&c.i===it.id);const url=ph.length?photoUrl(ph[0].f):'';
        const crit=it.id==='qtd'?`Quantidade executada igual à do orçamento para este local: ${qTxt(loc,v.id)}`:it.c;
        put(ws,'A'+r,cd);put(ws,'B'+r,it.et,{b:it.et==='Entrega'});put(ws,'C'+r,it.n);put(ws,'D'+r,crit);put(ws,'E'+r,it.m);
        const cf=put(ws,'F'+r,rc.st||null,{f:AM,b:true});cf.dataValidation={type:'list',allowBlank:true,formulae:['"C,NC,NA"']};
        put(ws,'G'+r,{formula:`IF($I${r}="","",HYPERLINK($I${r},"F-${nn}-"&$A${r}))`},{fc:'0563C1',u:true});put(ws,'H'+r,rc.obs||null,{f:AM});
        put(ws,'I'+r,url||null,{f:AM,sz:8,al:{horizontal:'left',vertical:'middle',wrapText:false}});
        ws.getRow(r).height=Math.max(30,13*Math.max(hgt(it.n,30),hgt(crit,42),hgt(it.m,30),hgt(rc.obs,26))+6);
        const nc=ncList().find(n=>n.setor===s.id&&n.servico===v.id&&n.item===it.id&&ncIsOpen(n));
        items.push({r,cd,amb:s.n,sv:v.n,nc,dep:nc?(photosOf(s.id).find(c=>c.v===v.id&&c.i===it.id&&c.fase==='depois'&&c.at>=nc.aberta_em)):null});r++})}
    const end=r-1;ws.addConditionalFormatting({ref:`F9:F${end}`,rules:[
      {type:'cellIs',operator:'equal',formulae:['"C"'],priority:1,style:{fill:fill('C6EFCE'),font:{color:{argb:'FF006100'},bold:true}}},
      {type:'cellIs',operator:'equal',formulae:['"NC"'],priority:2,style:{fill:fill('FFC7CE'),font:{color:{argb:'FF9C0006'},bold:true}}},
      {type:'cellIs',operator:'equal',formulae:['"NA"'],priority:3,style:{fill:fill('D9D9D9'),font:{color:{argb:'FF595959'},bold:true}}}]});
    r++;const ft={};const foot=[['Itens',`COUNTA(B9:B${end})`,'itens'],['C',`COUNTIF(F9:F${end},"C")`,'c'],['NC',`COUNTIF(F9:F${end},"NC")`,'nc'],['NA',`COUNTIF(F9:F${end},"NA")`,'na']];
    foot.forEach(([l,f,k])=>{mput(ws,`A${r}:B${r}`,l,{f:ROT,b:true});put(ws,'C'+r,{formula:f},{b:true});ft[k]='C'+r;r++});
    mput(ws,`A${r}:B${r}`,'Pendentes',{f:ROT,b:true});put(ws,'C'+r,{formula:`${ft.itens}-${ft.c}-${ft.nc}-${ft.na}`},{b:true});ft.pend='C'+r;r++;
    mput(ws,`A${r}:B${r}`,'Índice C/(C+NC)',{f:ROT,b:true});put(ws,'C'+r,{formula:`IF((${ft.c}+${ft.nc})=0,"",${ft.c}/(${ft.c}+${ft.nc}))`},{b:true,nf:'0%'});ft.idx='C'+r;r++;
    mput(ws,`A${r}:B${r}`,'STATUS',{f:ROT,b:true});put(ws,'C'+r,{formula:`IF(${ft.pend}>0,"EM AVALIAÇÃO",IF(${ft.nc}-COUNTIFS('Não Conformidades'!$C:$C,"FVS-${nn} / *",'Não Conformidades'!$K:$K,"Resolvida")>0,"BLOQUEADO — corrigir NCs","LIBERADO"))`},{b:true});ft.st='C'+r;
    cfStatus(ws,ft.st);mput(ws,`D${r}:H${r}`,'Só receber o serviço com STATUS = LIBERADO. Item marcado NC continua NC nesta FVS; a correção é registrada na aba Não Conformidades.',{fc:'C00000',b:true,bd:false});ws.getRow(r).height=30;r+=2;
    mput(ws,`A${r}:D${r}`,'Fiscal (nome / assinatura / data)',{f:ROT,b:true});mput(ws,`E${r}:H${r}`,'Empreiteira (nome / assinatura / data)',{f:ROT,b:true});r++;
    for(let k=0;k<2;k++){mput(ws,`A${r}:D${r}`,null,{f:AM});mput(ws,`E${r}:H${r}`,null,{f:AM});ws.getRow(r).height=30;r++}
    ws.views=[{state:'frozen',ySplit:8,activeCell:'A9'}];
    ws.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,printArea:`A1:H${r-1}`,printTitlesRow:'8:8',margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.3,footer:0.3}};
    FV.push({loc,nn,nm,S,ws,items,end,ft,secs})});
  // --- Não Conformidades ---
  const sNC=wb.addWorksheet('Não Conformidades'),HD=['Nº NC','Data','FVS / item','Descrição do problema','Foto (antes)','Ação exigida','Responsável','Prazo','Data da reverificação','Foto (depois)','Status','Dias em aberto'],WD=[13,12,34,40,13,30,18,12,14,16,12,10];
  sNC.columns=WD.map(w=>({width:w}));
  mput(sNC,'A1:L1','Colunas A–E automáticas (vêm da FVS). Preencher F–J e marcar Status = Resolvida depois da reverificação. NÃO trocar o item de NC para C na FVS. Para ver só as NCs, use a aba "Lista de NC".',{f:AM,fc:'C00000',b:true});sNC.getRow(1).height=34;
  HD.forEach((t,k)=>put(sNC,String.fromCharCode(65+k)+2,t,{f:AZ,fc:'FFFFFF',b:true}));sNC.getRow(2).height=30;
  let x=3;for(const F of FV)for(const it of F.items){const S=F.S,r=it.r,amb=xq(it.amb);
    put(sNC,'A'+x,{formula:`IF(${S}$F$${r}="NC","NC-${F.nn}-"&${S}$A$${r}&" · ${amb}","")`});
    put(sNC,'B'+x,{formula:`IF(A${x}="","",IF(${S}$G$3="","",${S}$G$3))`},{nf:'dd/mm/yyyy'});
    put(sNC,'C'+x,{formula:`IF(A${x}="","","FVS-${F.nn} / "&${S}$A$${r}&" — ${amb} — ${xq(it.sv)}")`});
    put(sNC,'D'+x,{formula:`IF(A${x}="","",${S}$C$${r}&IF(${S}$H$${r}="",""," — "&${S}$H$${r}))`});
    put(sNC,'E'+x,{formula:`IF(A${x}="","",IF(${S}$I$${r}="","SEM FOTO",HYPERLINK(${S}$I$${r},"F-${F.nn}-"&${S}$A$${r})))`},{fc:'0563C1'});
    const n=it.nc;put(sNC,'F'+x,n?n.acao||null:null);put(sNC,'G'+x,n?n.responsavel||null:null);put(sNC,'H'+x,n&&n.prazo?xd(n.prazo):null,{nf:'dd/mm/yyyy'});
    put(sNC,'I'+x,null,{nf:'dd/mm/yyyy'});put(sNC,'J'+x,it.dep?photoUrl(it.dep.f):null,{sz:8,al:{horizontal:'left',vertical:'middle',wrapText:false}});
    const k=put(sNC,'K'+x,{formula:`IF(A${x}="","","Aberta")`},{b:true});k.dataValidation={type:'list',allowBlank:true,formulae:['"Aberta,Resolvida"']};
    put(sNC,'L'+x,{formula:`IF(B${x}="","",IF(K${x}="Resolvida",IF(I${x}="","",I${x}-B${x}),TODAY()-B${x}))`});x++}
  const NE=x-1;
  sNC.addConditionalFormatting({ref:`A3:E${NE}`,rules:[{type:'expression',formulae:['$A3<>""'],priority:1,style:{fill:fill('F2F2F2'),border:bd}}]});
  sNC.addConditionalFormatting({ref:`F3:J${NE}`,rules:[{type:'expression',formulae:['$A3<>""'],priority:2,style:{fill:fill(AM),border:bd}}]});
  sNC.addConditionalFormatting({ref:`E3:E${NE}`,rules:[{type:'cellIs',operator:'equal',formulae:['"SEM FOTO"'],priority:3,style:{font:{color:{argb:'FF9C0006'},bold:true}}}]});
  sNC.addConditionalFormatting({ref:`K3:K${NE}`,rules:[{type:'cellIs',operator:'equal',formulae:['"Aberta"'],priority:4,style:{fill:fill('FFC7CE'),font:{color:{argb:'FF9C0006'}}}},{type:'cellIs',operator:'equal',formulae:['"Resolvida"'],priority:5,style:{fill:fill('C6EFCE'),font:{color:{argb:'FF006100'}}}}]});
  sNC.autoFilter=`A2:L${NE}`;sNC.views=[{state:'frozen',ySplit:2,activeCell:'A3'}];
  sNC.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:'2:2',margins:{left:0.4,right:0.4,top:0.5,bottom:0.5,header:0.3,footer:0.3}};
  // --- Lista de NC (FILTRO dinâmico injetado depois) ---
  const sL=wb.addWorksheet('Lista de NC');sL.columns=WD.map(w=>({width:w}));
  mput(sL,'A1:L1','Aba só para consulta — atualiza sozinha. Não digite aqui: para tratar a NC, use a aba Não Conformidades.',{f:AM,fc:'C00000',b:true});sL.getRow(1).height=30;
  HD.forEach((t,k)=>{const L=String.fromCharCode(65+k);put(sL,L+2,{formula:`'Não Conformidades'!${L}2`,result:t},{f:AZ,fc:'FFFFFF',b:true})});sL.getRow(2).height=30;
  for(let r=3;r<=NE;r++){['B','H','I'].forEach(L=>sL.getCell(L+r).numFmt='dd/mm/yyyy');'ABCDEFGHIJKL'.split('').forEach(L=>{const c=sL.getCell(L+r);c.font={name:'Arial',size:10};c.alignment=AL})}
  sL.getCell('A3').value='__FILTRO__';
  sL.addConditionalFormatting({ref:`A3:L${NE}`,rules:[{type:'expression',formulae:['AND($A3<>"",$A3<>"Nenhuma NC registrada")'],priority:1,style:{border:bd}}]});
  sL.addConditionalFormatting({ref:`K3:K${NE}`,rules:[{type:'cellIs',operator:'equal',formulae:['"Aberta"'],priority:2,style:{fill:fill('FFC7CE'),font:{color:{argb:'FF9C0006'}}}},{type:'cellIs',operator:'equal',formulae:['"Resolvida"'],priority:3,style:{fill:fill('C6EFCE'),font:{color:{argb:'FF006100'}}}}]});
  sL.views=[{state:'frozen',ySplit:2,activeCell:'A3'}];sL.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0,printTitlesRow:'2:2'};
  // --- Painel ---
  const P=sPan;P.columns=[20,60,13,10,10,13,10,10,26,16].map(w=>({width:w}));
  mput(P,'A1:J1',`PAINEL DE RECEBIMENTO — ACABAMENTO FINAL — ${(O.tituloCurto||'').toUpperCase()}`,{f:AZ,fc:'FFFFFF',b:true,sz:13,bd:false});P.getRow(1).height=28;
  put(P,'A2','Obra',{f:ROT,b:true});mput(P,'B2:E2',ORC.obraNome||O.titulo,{});put(P,'F2','Cliente',{f:ROT,b:true});mput(P,'G2:H2',ORC.cliente||'',{});put(P,'I2','Orçamento',{f:ROT,b:true});put(P,'J2',ORC.fonte||'',{sz:8});P.getRow(2).height=40;
  ['FVS / Local','Serviços conferidos','Itens','C','NC','Pendentes','Fotos','Índice','Status','Recebimento'].forEach((t,k)=>put(P,String.fromCharCode(65+k)+3,t,{f:AZ,fc:'FFFFFF',b:true}));
  let pr=4;FV.forEach(F=>{const S=F.S,svs=[...new Set(F.secs.flatMap(s=>svcsOf(s).map(v=>v.id)))].sort((a,b)=>ixOf(svcById[a])-ixOf(svcById[b])).map(id=>ixOf(svcById[id])+'. '+svcName(id));
    put(P,'A'+pr,{formula:`HYPERLINK("#'${F.nm}'!A1","${F.nm}")`},{fc:'0563C1',u:true});put(P,'B'+pr,svs.join('; '));
    put(P,'C'+pr,{formula:S+F.ft.itens});put(P,'D'+pr,{formula:S+F.ft.c});put(P,'E'+pr,{formula:S+F.ft.nc});put(P,'F'+pr,{formula:S+F.ft.pend});
    put(P,'G'+pr,{formula:`COUNTA(${S}I9:I${F.end})`});put(P,'H'+pr,{formula:S+F.ft.idx},{nf:'0%'});put(P,'I'+pr,{formula:S+F.ft.st},{b:true});
    put(P,'J'+pr,{formula:`IF(LEFT(I${pr},8)="LIBERADO","Pode receber","Não receber")`},{b:true});P.getRow(pr).height=45;pr++});
  const pl=pr-1;cfStatus(P,`I4:I${pl}`);
  P.addConditionalFormatting({ref:`J4:J${pl}`,rules:[{type:'cellIs',operator:'equal',formulae:['"Pode receber"'],priority:9,style:{fill:fill('C6EFCE'),font:{color:{argb:'FF006100'},bold:true}}},{type:'cellIs',operator:'equal',formulae:['"Não receber"'],priority:10,style:{fill:fill('FFC7CE'),font:{color:{argb:'FF9C0006'},bold:true}}}]});
  pr++;[['Locais liberados',`COUNTIF(I4:I${pl},"LIBERADO")&" de ${FV.length}"`],['NCs abertas',`COUNTIF('Não Conformidades'!K3:K${NE},"Aberta")`],['Itens sem foto',`SUM(C4:C${pl})-SUM(G4:G${pl})`]].forEach(([l,f])=>{put(P,'A'+pr,l,{f:ROT,b:true});put(P,'B'+pr,{formula:f},{b:true});pr++});
  pr++;mput(P,`A${pr}:J${pr}`,'QUADRO SERVIÇO × LOCAL',{f:AZ,fc:'FFFFFF',b:true});pr++;
  put(P,'A'+pr,'Nº',{f:ROT,b:true});put(P,'B'+pr,'Serviço',{f:ROT,b:true});FV.forEach((F,k)=>put(P,String.fromCharCode(67+k)+pr,F.nm,{f:ROT,b:true}));pr++;const q0=pr;
  SVC.forEach(v=>{const n=ixOf(v);put(P,'A'+pr,n);put(P,'B'+pr,v.n);
    FV.forEach((F,k)=>{const col=String.fromCharCode(67+k),has=F.secs.some(s=>svcsOf(s).includes(v)),S=F.S,A=`${S}$A$9:$A$${F.end}`,Fr=`${S}$F$9:$F$${F.end}`;
      put(P,col+pr,has?{formula:`IF(COUNTIF(${A},"${n}.*")-COUNTIFS(${A},"${n}.*",${Fr},"C")-COUNTIFS(${A},"${n}.*",${Fr},"NC")-COUNTIFS(${A},"${n}.*",${Fr},"NA")>0,"EM AVALIAÇÃO",IF(COUNTIFS(${A},"${n}.*",${Fr},"NC")-COUNTIFS('Não Conformidades'!$C:$C,"FVS-${F.nn} / ${n}.*",'Não Conformidades'!$K:$K,"Resolvida")>0,"BLOQUEADO","LIBERADO"))`}:'—',{b:true})});pr++});
  cfStatus(P,`C${q0}:${String.fromCharCode(66+FV.length)}${pr-1}`);
  pr++;mput(P,`A${pr}:J${pr}`,'SERVIÇOS DO ORÇAMENTO DEIXADOS FORA DO CHECKLIST DO MAPA',{f:AZ,fc:'FFFFFF',b:true});pr++;
  const fora={};LOCAIS.forEach(l=>l.linhas.filter(x=>!x.app).forEach(x=>{const k=x.s+'. '+x.sn;(fora[k]=fora[k]||[]).push(`${l.n}: ${x.n} ${nfm(x.q)} ${x.u}`)}));
  Object.keys(fora).sort((a,b)=>parseInt(a)-parseInt(b)).forEach(k=>{put(P,'A'+pr,k,{f:ROT,b:true});mput(P,`B${pr}:J${pr}`,fora[k].join(' · ')+' — sem FVS no mapa; conferir pela planilha FVS do orçamento.',{al:{horizontal:'left',vertical:'middle',wrapText:true}});P.getRow(pr).height=Math.max(30,13*hgt(fora[k].join(' · '),150)+8);pr++});
  put(P,'A'+pr,'Fora por natureza',{f:ROT,b:true});mput(P,`B${pr}:J${pr}`,'Administração, canteiro e provisórios, demolições, estrutura, alvenaria, chapisco/emboço, contrapiso, impermeabilização (entra como pré-requisito) e instalações embutidas.',{al:{horizontal:'left',vertical:'middle',wrapText:true}});P.getRow(pr).height=30;pr++;
  const naoOrc=[];FV.forEach(F=>{const ids=[...new Set(F.secs.flatMap(s=>svcsOf(s).map(v=>v.id)))];ids.filter(id=>!F.loc.linhas.some(x=>x.app===id)).forEach(id=>naoOrc.push(`${F.loc.n}: ${svcName(id)}`))});
  if(naoOrc.length){put(P,'A'+pr,'Itens não orçados',{f:ROT,b:true});mput(P,`B${pr}:J${pr}`,naoOrc.join(' · ')+' — serviço verificado no mapa sem quantidade no orçamento deste local.',{al:{horizontal:'left',vertical:'middle',wrapText:true}});P.getRow(pr).height=40;pr++}
  P.views=[{state:'frozen',ySplit:3}];P.pageSetup={paperSize:9,orientation:'landscape',fitToPage:true,fitToWidth:1,fitToHeight:0};
  // --- Como usar ---
  const U=sUse;U.columns=[{width:26},{width:110}];mput(U,'A1:B1','COMO USAR — FVS DE RECEBIMENTO DO ACABAMENTO FINAL',{f:AZ,fc:'FFFFFF',b:true,sz:13,bd:false});U.getRow(1).height=28;
  [['Para que serve','Ficha de verificação de serviço (FVS) para receber o acabamento final de cada local da obra. Mostra o que verificar, o critério de aceitação e como verificar; registra o resultado, a foto e as não conformidades até a correção.'],
   ['Organização',`Uma aba FVS por local (${FV.map(F=>F.nm).join(', ')}). Dentro de cada aba, os serviços aparecem por ambiente, com a mesma numeração em todas as abas (serviço ${ixOf(svcById.pint)||7} = Pintura em qualquer local). Gerada pelo Mapa da Obra em ${fmt(Date.now())} com os resultados registrados no mapa.`],
   ['1. Cabeçalho','Preencha os campos amarelos: empreiteira, data da vistoria, fiscal, responsável da empreiteira e projeto/revisão.'],
   ['2. Resultado','Na coluna Resultado escolha C (conforme), NC (não conforme) ou NA (não se aplica). As cores mudam sozinhas: C verde, NC vermelho, NA cinza.'],
   ['3. Foto','Cole só o endereço (link) da foto na coluna "Link da foto". O código F-nn-item é gerado sozinho na coluna Nº foto. Padrão do arquivo: GBMAR_F-nn-item_AAAAMMDD.jpg (ex.: GBMAR_F-01-7.6_20261209.jpg), com placa ou legenda indicando FVS, item e data; uma foto geral e uma de detalhe com régua ou trena. Nunca apagar foto de NC.'],
   ['4. Não conformidades','Item marcado NC vai sozinho para a aba Não Conformidades (e para a Lista de NC). Preencha ação exigida, responsável, prazo, data da reverificação e foto depois. Depois de conferir no local, mude o Status para Resolvida. O item continua NC na FVS: a correção é registrada só na aba Não Conformidades.'],
   ['5. Status','No rodapé de cada FVS: EM AVALIAÇÃO enquanto houver item sem resultado; BLOQUEADO se houver NC não resolvida; LIBERADO nos demais casos. Só receber o serviço com STATUS = LIBERADO.'],
   ['Lista de NC','Aba só de consulta, atualizada sozinha por fórmula (FILTRO). Exige Excel 365 ou 2021. Não digite nela.'],
   ['Regra de limpeza','Todo serviço termina com "Acabamento limpo e alinhado": sem respingos, resíduos, etiquetas ou películas, com juntas e arremates retos.'],
   ['Cores','Azul-escuro: títulos e faixas de serviço. Azul-claro: rótulos. Amarelo: campos para preencher. Verde: C / LIBERADO. Vermelho: NC / BLOQUEADO. Cinza: NA. Amarelo-escuro: EM AVALIAÇÃO.'],
   ['Impressão','A4 paisagem, ajustada à largura, repetindo a linha de títulos. A coluna Link da foto fica fora da área de impressão.'],
   ['Atenção','Validar os critérios com os projetos, o caderno de encargos e as normas: NBR 9050 (acessibilidade), NBR 13753/13755 (revestimentos cerâmicos), NBR 15575 (desempenho) e normas do Corpo de Bombeiros.']].forEach(([a,b],k)=>{const r=k+2;put(U,'A'+r,a,{f:ROT,b:true});put(U,'B'+r,b,{al:{horizontal:'left',vertical:'middle',wrapText:true}});U.getRow(r).height=Math.max(30,13*hgt(b,110)+8)});
  // --- grava e injeta o FILTRO como matriz dinâmica ---
  const buf=await wb.xlsx.writeBuffer(),zip=await JSZip.loadAsync(buf);
  const wbx=await zip.file('xl/workbook.xml').async('string'),rels=await zip.file('xl/_rels/workbook.xml.rels').async('string');
  const rid=(wbx.match(/<sheet [^>]*name="Lista de NC"[^>]*r:id="([^"]+)"/)||wbx.match(/<sheet [^>]*r:id="([^"]+)"[^>]*name="Lista de NC"/))[1];
  const tgt=rels.match(new RegExp(`<Relationship[^>]*Id="${rid}"[^>]*Target="([^"]+)"`))?.[1]||rels.match(new RegExp(`<Relationship[^>]*Target="([^"]+)"[^>]*Id="${rid}"`))[1];
  const path='xl/'+tgt.replace(/^\/?xl\//,'').replace(/^\//,'');let sx=await zip.file(path).async('string');
  const fx=`_xlfn.LET(_xlpm.d,'Não Conformidades'!$A$3:$L$${NE},_xlpm.f,_xlfn._xlws.FILTER(_xlpm.d,INDEX(_xlpm.d,,1)&lt;&gt;"","Nenhuma NC registrada"),IF(_xlpm.f="","",_xlpm.f))`;
  sx=sx.replace(/<c r="A3"([^>]*?)(?:\/>|>[\s\S]*?<\/c>)/,(m,at)=>{const st=(at.match(/ s="\d+"/)||[''])[0];return `<c r="A3"${st} cm="1"><f t="array" ref="A3:L3">${fx}</f><v></v></c>`});
  zip.file(path,sx);
  zip.file('xl/metadata.xml','<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<metadata xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:xda="http://schemas.microsoft.com/office/spreadsheetml/2017/dynamicarray"><metadataTypes count="1"><metadataType name="XLDAPR" minSupportedVersion="120000" copy="1" pasteAll="1" pasteValues="1" merge="1" splitFirst="1" rowColShift="1" clearFormats="1" clearComments="1" assign="1" coerce="1" cellMeta="1"/></metadataTypes><futureMetadata name="XLDAPR" count="1"><bk><extLst><ext uri="{bdbb8cdc-fa1e-496e-a857-3c3f30c029c3}"><xda:dynamicArrayProperties fDynamic="1" fCollapsed="0"/></ext></extLst></bk></futureMetadata><cellMetadata count="1"><bk><rc t="1" v="0"/></bk></cellMetadata></metadata>');
  let ct=await zip.file('[Content_Types].xml').async('string');if(!/metadata\.xml/.test(ct))ct=ct.replace('</Types>','<Override PartName="/xl/metadata.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheetMetadata+xml"/></Types>');zip.file('[Content_Types].xml',ct);
  if(!/sheetMetadata/.test(rels))zip.file('xl/_rels/workbook.xml.rels',rels.replace('</Relationships>','<Relationship Id="rIdMeta1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sheetMetadata" Target="metadata.xml"/></Relationships>'));
  let w2=wbx;if(/<calcPr/.test(w2)){if(!/fullCalcOnLoad/.test(w2))w2=w2.replace('<calcPr','<calcPr fullCalcOnLoad="1"')}else w2=w2.replace('</workbook>','<calcPr calcId="191029" fullCalcOnLoad="1"/></workbook>');zip.file('xl/workbook.xml',w2);
  return zip.generateAsync({type:'arraybuffer',compression:'DEFLATE'})}
window.__exportFVS=exportFVS;

// =====================================================================
//  Painel com menu lateral: Início, Mapa, Qualidade, Financeiro, Projetos,
//  Diário, Prazos e alertas, Ensaios e laudos, Comunicações, Documentos, Equipe
// =====================================================================
const IC={layers:'M12 3 2 8l10 5 10-5-10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',sun:'M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0-5v2m0 16v2M4.2 4.2l1.4 1.4m12.8 12.8 1.4 1.4M2 12h2m16 0h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4',chart:'M4 20V11m6 9V5m6 15v-7m5 7H3',cap:'M2 9l10-5 10 5-10 5-10-5Zm4 2v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6',help:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01',down:'M12 3v12m0 0-5-5m5 5 5-5M5 21h14',scale:'M12 3v18M8 21h8M5 7h14M5 7l-3 6a3 3 0 0 0 6 0L5 7Zm14 0-3 6a3 3 0 0 0 6 0l-3-6Z',home:'M3 11 12 4l9 7v9h-6v-6H9v6H3z',map:'M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2Zm0 0v14m6-12v14',check:'M9 12l2 2 4-4M5 3h14v18H5z',money:'M3 6h18v12H3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M6 9v.01M18 15v.01',
 doc:'M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8',book:'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-5a3 3 0 0 0-3 3',cal:'M4 5h16v16H4zM4 10h16M9 3v4M15 3v4M8 14h3v3H8z',
 flask:'M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4A1.5 1.5 0 0 0 20 19l-6-10V3M7 15h10',mail:'M3 5h18v14H3zM3 6l9 7 9-7',folder:'M3 6h6l2 2h10v11H3z',clock:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 7v5l3 2',gear:'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1',people:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M2 21a7 7 0 0 1 14 0M17 11a3 3 0 1 0 0-6M22 20a5 5 0 0 0-4-5'};
const SECS=[
 {id:'inicio',n:'Início',ic:'home',g:'Visão geral'},
 {id:'mapa',n:'Mapa',ic:'map',g:'Visão geral'},
 {id:'resumo',n:'Resumo da obra',ic:'chart',g:'Visão geral',m:1},
 {id:'compar',n:'Comparativo de obras',ic:'layers',g:'Visão geral',m:1},
 {id:'qualidade',n:'Qualidade e NCs',ic:'check',g:'Acompanhamento'},
 {id:'diario',n:'Diário de obra',ic:'book',g:'Acompanhamento',m:1},
 {id:'financeiro',n:'Financeiro',ic:'money',g:'Contrato',m:1},
 {id:'aditivos',n:'Aditivos',ic:'scale',g:'Contrato',m:1},
 {id:'prazos',n:'Prazos e alertas',ic:'cal',g:'Contrato',m:1},
 {id:'comunic',n:'Comunicações',ic:'mail',g:'Contrato',m:1},
 {id:'projetos',n:'Projetos',ic:'doc',g:'Técnico',m:1},
 {id:'ensaios',n:'Ensaios e laudos',ic:'flask',g:'Técnico',m:1},
 {id:'historico',n:'Histórico',ic:'clock',g:'Técnico',m:1},
 {id:'cadastro',n:'Cadastro da obra',ic:'gear',g:'',m:1},
 {id:'equipe',n:'Equipe e acessos',ic:'people',g:'',m:1}];
const ico=k=>`<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="${IC[k]}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
let ADC=null,PRJ=null,ENS=null,COM=null,PRZ=null,MEDS=null,RDOS=null,MEMB=null,SQLFALTA=false,SECLOAD=null,PSEC='inicio';
const dDays=d=>d?Math.round((new Date(String(d).slice(0,10)+'T12:00')-new Date(today()+'T12:00'))/864e5):null;
const addDays=(d,n)=>{const x=new Date(d+'T12:00');x.setDate(x.getDate()+Math.round(n));return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
const isMissing=e=>/relation|does not exist|schema cache|Could not find/i.test(e&&e.message||'');
async function qList(tb,order,asc){if(!ROLE)return[];try{let q=qO(sb.from(tb).select('*'),tb);const {data,error}=await q.order(order||'em',{ascending:asc!==false});if(error)throw error;return data||[]}
  catch(e){if(isMissing(e))SQLFALTA=true;else console.error(e);return[]}}
async function loadSec(force){if(SECLOAD&&!force)return SECLOAD;
  SECLOAD=(async()=>{SQLFALTA=false;[PRJ,ENS,COM,PRZ,MEDS,RDOS]=await Promise.all([qList('projetos','data',false),qList('ensaios','data',false),qList('comunicacoes','numero',false),qList('prazos','data'),qList('medicoes','numero'),qList('rdo','data',false)]);ADC=await qList('aditivos_ctrl','data_solicitacao',false);adcAviso();{const db=PRJ||[];PRJ=[...(O.projetos||[]).filter(f=>!db.some(r=>r.codigo&&r.codigo===f.codigo)),...db]}})();
  return SECLOAD}
async function dbSave(tb,row,isNew){if(TREINO){banner('Modo treinamento: nada foi salvo.');return true}try{const r=isNew?await sb.from(tb).insert(row):await sb.from(tb).update(row).eq('id',row.id);if(r.error)throw r.error;return true}
  catch(e){banner(isMissing(e)?'Esta seção ainda não foi ativada no banco: rode o arquivo SQL-painel-secoes.sql no Supabase.':'Não foi possível salvar: '+(e.message||'sem internet'));return false}}
async function dbDel(tb,id){if(TREINO){banner('Modo treinamento: nada foi excluído.');return true}try{const r=await sb.from(tb).delete().eq('id',id);if(r.error)throw r.error;return true}catch(e){banner('Não foi possível excluir: '+(e.message||''));return false}}
async function upDoc(file,folder){if(TREINO){banner('Modo treinamento: o arquivo não foi enviado.');return null}const nm=file.name.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^\w.\-]+/g,'_').slice(-80);const path=`${OID}/${folder}/${uuid().slice(0,8)}-${nm}`;
  const {error}=await sb.storage.from('docs').upload(path,file,{contentType:file.type||'application/octet-stream',upsert:false});if(error){banner('Falha no envio do arquivo: '+error.message);return null}return path}
async function openDoc(path){if(/^site\//.test(path)){window.open(path.slice(5),'_blank');return}const w=window.open('about:blank','_blank');try{const {data,error}=await sb.storage.from('docs').createSignedUrl(path,3600);if(error)throw error;if(w)w.location=data.signedUrl;else location.href=data.signedUrl}
  catch(e){if(w)w.close();banner('Não foi possível abrir o arquivo: '+(e.message||''))}}
const fileBtn=p=>p?`<button class="btn sm" data-doc="${esc(p)}">📄 Abrir</button>`:'<span class="meta">—</span>';
const sqlWarn=()=>SQLFALTA?`<div class="pcard warn"><b>Seção ainda não ativada no banco.</b> Rode o arquivo <code>SQL-painel-secoes.sql</code> no SQL Editor do Supabase (uma vez só) para liberar Projetos, Ensaios, Comunicações e Prazos.</div>`:'';
const needLogin=()=>`<div class="pcard"><h2>Entre para ver esta seção</h2><p class="meta">Esta parte do painel é só para a equipe da obra (fiscais e empreiteira). Use o botão Entrar no topo.</p></div>`;
const shead=(t,d,act)=>`<div class="shead"><div><h2>${t}</h2>${d?`<p class="meta">${d}</p>`:''}</div>${act?`<div class="sact">${act}</div>`:''}</div>`;

// ---------- menu lateral ----------
// ---------- sino de avisos ----------
function goTo(go){const[k,v]=String(go).split(/:(.*)/);$('bellPop').hidden=true;
  if(k==='sec'){APP?(PSEC=v,setAt('painel')):setTab(v)}else if(k==='nc'){const[a,b,c]=v.split('|');if(APP)setAt('mapa');else setTab('mapa');goItem(a,b,c)}else if(k==='prz'){editPrazo((PRZ||[]).find(x=>x.id===v))}else if(k==='adc'){editAdc((ADC||[]).find(x=>x.id===v))}else if(k==='rm'){openMensal()}}
function bellItems(){const L=[];if(!ROLE)return L;
  if(!isEmp())ncList().filter(n=>n.status==='Corrigida').forEach(n=>L.push({ic:'🔧',t:`${ncNum(n)} corrigida pela empreiteira — conferir no local`,s:byId[n.setor].n+' · '+label(n.servico,n.item),go:`nc:${n.setor}|${n.servico}|${n.item}`,o:-1}));
  if(isEmp())ncList().filter(n=>n.status==='Aberta').forEach(n=>L.push({ic:ncLate(n)?'⛔':'⚠️',t:`${ncNum(n)} — corrigir`,s:byId[n.setor].n+(n.prazo?' · prazo '+fmtD(n.prazo):''),go:`nc:${n.setor}|${n.servico}|${n.item}`,o:0,late:ncLate(n)}));
  else if(SECLOAD&&ADC!==null)agenda().forEach(a=>{const d=dDays(a.d);if(d<=(a.aviso||7))L.push({ic:d<0?'⛔':d===0?'⏰':'📅',t:a.t,s:d<0?`venceu há ${-d} dia${-d>1?'s':''} · ${fmtD(a.d)}`:d===0?'vence hoje':`faltam ${d} dia${d>1?'s':''} · ${fmtD(a.d)}`,go:a.go,o:d,late:d<0})});
  return L.sort((a,b)=>a.o-b.o)}
function renderBell(){const b=$('bell');if(!b)return;b.hidden=!ROLE;if(!ROLE)return;const L=bellItems(),n=L.length;$('bellN').hidden=!n;$('bellN').textContent=n>99?'99+':n;
  b.classList.toggle('hot',L.some(x=>x.late||x.o<0));b.setAttribute('aria-label',n?`Avisos: ${n}`:'Avisos');if(!$('bellPop').hidden)bellPop()}
function bellPop(){const L=bellItems(),p=$('bellPop');
  p.innerHTML=`<div class="bph"><b>Avisos</b><span>${L.length?L.length+' pendente'+(L.length>1?'s':''):''}</span></div>${L.length?`<ul>${L.map(x=>`<li><button data-bgo="${esc(x.go)}" class="${x.late?'late':''}"><span class="bi">${x.ic}</span><span class="bt"><b>${esc(x.t)}</b><small>${esc(x.s||'')}</small></span></button></li>`).join('')}</ul>`:`<div class="bempty">🔔<b>Nenhum aviso agora</b><span>Prazos, NCs vencidas e correções para conferir aparecem aqui.</span></div>`}`;p.hidden=false}
$('bell').addEventListener('click',e=>{e.stopPropagation();const p=$('bellPop');if(!p.hidden){p.hidden=true;return}bellPop();if(ROLE&&!isEmp())loadSec().then(()=>{renderBell();if(!p.hidden)bellPop()})});
$('bellPop').addEventListener('click',e=>{const b=e.target.closest('[data-bgo]');if(b)goTo(b.dataset.bgo)});
document.addEventListener('click',e=>{if(!e.target.closest('#bellPop,#bell'))$('bellPop').hidden=true});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('bellPop').hidden=true});
function sol(on){document.body.classList.toggle('sol',on);try{localStorage.setItem('sol',on?'1':'')}catch(e){}renderNav();if(typeof buildMais==='function'&&APP)buildMais()}
try{if(localStorage.getItem('sol'))document.body.classList.add('sol')}catch(e){}
function renderNav(){renderBell();const n=$('snav');if(!n)return;const ab=ncList().filter(ncIsOpen).length,al=APP?0:alertCount();
  let g=null,h='';
  for(const x of SECS.filter(x=>x.g)){if(x.g!==g){g=x.g;h+=`<div class="sng">${g}</div>`}
    const b=x.id==='qualidade'&&ab?`<span class="snb">${ab}</span>`:x.id==='prazos'&&al?`<span class="snb w">${al}</span>`:'';
    h+=`<button class="sni" data-sec="${x.id}" aria-current="${tab===x.id}" title="${x.n}">${ico(x.ic)}<span>${x.n}</span>${b}</button>`}
  $('snavList').innerHTML=h;
  $('snavFoot').innerHTML=SECS.filter(x=>!x.g&&(x.id!=='cadastro'||isAdm())).map(e=>`<button class="sni" data-sec="${e.id}" aria-current="${tab===e.id}" title="${e.n}">${ico(e.ic)}<span>${e.n}</span></button>`).join('');$('snavFoot').insertAdjacentHTML('beforeend',`<button class="sni" id="snSol" aria-pressed="${document.body.classList.contains('sol')}" title="Mais contraste e letras maiores, para ler no sol">${ico('sun')}<span>Modo sol${document.body.classList.contains('sol')?' (ligado)':''}</span></button><button class="sni" id="snTr" title="Praticar sem salvar nada">${ico('cap')}<span>Modo treinamento</span></button>`);if(ROLE)$('snavFoot').insertAdjacentHTML('beforeend',`<button class="sni" id="snHelp" title="Ajuda rápida">${ico('help')}<span>Ajuda</span></button>`);if(!standalone())$('snavFoot').insertAdjacentHTML('beforeend',`<button class="sni" id="snInst" title="Instalar o app">${ico('down')}<span>Instalar o app</span></button>`);
  $('snObra').innerHTML=`<span class="sno-l">Obra</span><b>${esc(O.tituloCurto||O.titulo)}</b>${OBRAS.length>1?'<span class="sno-c">▾</span>':''}`}
document.addEventListener('click',e=>{if(e.target.closest('#snInst')){$('inst').click();return}if(e.target.closest('#snHelp')){tour(true);return}if(e.target.closest('#snTr')){treino(!TREINO);return}if(e.target.closest('#snSol,#mSol')){sol(!document.body.classList.contains('sol'));return}const b=e.target.closest('button[data-sec],a[data-sec]');if(b){if(APP){PSEC=b.dataset.sec;if(PSEC==='mapa'){setAt('mapa');return}setAt('painel');return}setTab(b.dataset.sec);document.body.classList.remove('navopen');return}
  const d=e.target.closest('[data-doc]');if(d){openDoc(d.dataset.doc);return}});
$('snObra').onclick=()=>{if(OBRAS.length>1)openObras();else setTab('inicio')};
$('snTog').onclick=()=>{const c=document.body.classList.toggle('navmini');try{localStorage.setItem('navmini',c?'1':'')}catch(e){}};
try{if(localStorage.getItem('navmini'))document.body.classList.add('navmini')}catch(e){}

// ---------- roteador ----------
async function renderSection(){const box=$('pBody');if(!box)return;const t=APP?PSEC:tab;document.body.dataset.sec=t;
  const chips=APP?`<div class="secchips">${SECS.filter(x=>x.id!=='mapa'&&(x.id!=='cadastro'||isAdm())).map(x=>`<button data-sec="${x.id}" aria-pressed="${t===x.id}">${x.n}</button>`).join('')}</div>`:'';
  const S=SECS.find(x=>x.id===t)||SECS[0];
  if(S.m&&!ROLE){box.innerHTML=chips+needLogin();return}
  const f={compar:secCompar,resumo:secResumo,inicio:secInicio,qualidade:secQual,financeiro:secFin,projetos:secPrj,aditivos:secAdt,diario:secDiario,prazos:secPrazos,ensaios:secEns,comunic:secCom,docs:secDocs,equipe:secEquipe,historico:secHist,cadastro:secCad}[S.id]||secInicio;
  const seq=(renderSection.n=(renderSection.n||0)+1);
  if(ROLE&&!['qualidade','inicio'].includes(S.id)&&!SECLOAD){box.innerHTML=chips+'<div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div>'}
  if(ROLE)await loadSec();if(seq!==renderSection.n)return;
  box.innerHTML=chips+f();cardify(box);groupActs(box);box.classList.remove('secin');void box.offsetWidth;box.classList.add('secin');afterSec(S.id)}
function groupActs(root){root.querySelectorAll('.shead .sact').forEach(a=>{const B=[...a.children].filter(x=>x.matches('button,a'));if(B.length<=2)return;
  const keep=B.find(x=>x.classList.contains('pri'))||B[B.length-1],rest=B.filter(x=>x!==keep);
  const w=document.createElement('div');w.className='more2';w.innerHTML=`<button class="btn" type="button" aria-haspopup="true" aria-expanded="false">Mais ações <span aria-hidden="true">▾</span></button><div class="more2pop" role="menu" hidden></div>`;
  const pop=w.querySelector('.more2pop');rest.forEach(x=>{x.classList.remove('sm');x.setAttribute('role','menuitem');pop.appendChild(x)});a.insertBefore(w,keep);
  const t=w.firstElementChild;t.onclick=e=>{e.stopPropagation();const o=pop.hidden;document.querySelectorAll('.more2pop').forEach(p=>{p.hidden=true;p.previousElementSibling.setAttribute('aria-expanded','false')});pop.hidden=!o;t.setAttribute('aria-expanded',String(o))};
  pop.addEventListener('click',()=>{pop.hidden=true;t.setAttribute('aria-expanded','false')})})}
document.addEventListener('click',e=>{if(!e.target.closest('.more2'))document.querySelectorAll('.more2pop').forEach(p=>{p.hidden=true;p.previousElementSibling&&p.previousElementSibling.setAttribute('aria-expanded','false')})});
function cardify(root){if(!root)return;root.querySelectorAll('table.dt,table.cront').forEach(t=>{const h=[...t.querySelectorAll('thead th')].map(x=>x.textContent.trim());if(!h.length)return;t.classList.add('cdz');
  t.querySelectorAll('tbody tr').forEach(tr=>{let i=0;[...tr.children].forEach(td=>{if(!td.hasAttribute('data-l'))td.setAttribute('data-l',h[i]||'');i+=+(td.getAttribute('colspan')||1)})})})}
function afterSec(id){if(id==='inicio'){drawEvo();renderNav()}
  if(id==='financeiro'){applyFt();if($('cronBox'))renderCron();if($('prevBox'))needLicit().then(()=>renderPrev());if($('finBox'))renderFin().then(()=>{applyFt();cardify($('finBox'))})}
  if(id==='aditivos')renderAdtLim();
  if(id==='diario')loadWeather()}
function refreshSec(){SECLOAD=null;renderSection();renderNav()}

// ---------- agenda (prazos e alertas) ----------
function contractEnd(){const T=(typeof ADC!=='undefined'&&ADC?ADC:[]).filter(x=>x.tipo==='prazo'&&(x.status==='Aprovado'||x.status==='Enviado')&&x.novo_termino).map(x=>String(x.novo_termino).slice(0,10)).sort().pop();if(T)return T;
  const ini=CFG.inicio;if(!ini||!window.LICIT||!LICIT.cron)return null;const R=typeof adtResumo==='function'?adtResumo(ADT.filter(a=>a.status==='aprovado')):{dias:0};return addDays(ini,LICIT.cron.per.length*30+(R.dias||0))}
function agenda(){const L=[];const add=(d,t,k,go,extra)=>{if(d)L.push({d:String(d).slice(0,10),t,k,go,...(extra||{})})};
  {const n=new Date();if(ROLE&&!isEmp()&&n.getDate()<=7){const p=new Date(n.getFullYear(),n.getMonth()-1,1);add(addDays(today(),7-n.getDate()),`Gerar o relatório mensal de ${MESES[p.getMonth()]}`,'Relatório','rm:',{aviso:7})}}
  ncList().filter(n=>ncIsOpen(n)&&n.prazo).forEach(n=>add(n.prazo,`${ncNum(n)} — prazo de correção · ${byId[n.setor].n}`,'NC',`nc:${n.setor}|${n.servico}|${n.item}`));
  (COM||[]).filter(c=>c.status==='Aberta'&&c.prazo).forEach(c=>add(c.prazo,`${c.tipo} nº ${c.numero} — prazo de resposta · ${c.assunto}`,'Comunicação','sec:comunic'));
  (ENS||[]).filter(x=>x.validade).forEach(x=>add(x.validade,`Validade: ${x.tipo}${x.local?' · '+x.local:''}`,'Ensaio/laudo','sec:ensaios'));
  (PRZ||[]).filter(x=>!x.feito).forEach(x=>add(x.data,x.titulo,x.tipo||'Prazo','prz:'+x.id,{man:x}));
  (ADC||[]).filter(adcAberto).forEach(x=>{if(x.prazo_envio)add(x.prazo_envio,`${adcNome(x)} — prazo limite para envio${x.objeto?' · '+x.objeto:''}`,'Aditivo','adc:'+x.id,{aviso:x.aviso_dias||7})});
  const fim=contractEnd();if(fim)add(fim,'Término do prazo contratual (com aditivos aprovados)','Contrato','sec:financeiro');
  if(CFG.inicio){const n=Math.floor(Math.max(0,dDays(CFG.inicio)*-1)/30)+1;add(addDays(CFG.inicio,n*30),`Medição nº ${n} (fim do ${n}º período de 30 dias)`,'Medição','sec:financeiro')}
  return L.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0)}
function alertCount(){return agenda().filter(a=>{const d=dDays(a.d);return d<=(a.aviso||7)}).length}
function agRow(a){const d=dDays(a.d),cls=d<0?'late':d<=(a.aviso||7)?'soon':'';const w=d<0?`venceu há ${-d} dia${d===-1?'':'s'}`:d===0?'hoje':`em ${d} dia${d===1?'':'s'}`;
  return `<li class="ag ${cls}"><button data-go="${esc(a.go)}"><span class="agd"><b>${fmtD(a.d).slice(0,5)}</b><small>${w}</small></span><span class="agt"><span class="agk">${esc(a.k)}</span>${esc(a.t)}</span></button>${a.man&&canWrite?`<button class="btn sm" data-przok="${a.man.id}" title="Marcar como feito">✓ Feito</button>`:''}</li>`}
$('painel').addEventListener('click',async e=>{const g=e.target.closest('[data-go]');
  if(g){const[k,v]=g.dataset.go.split(/:(.*)/);if(k==='sec'){APP?(PSEC=v,setAt('painel')):setTab(v)}else if(k==='nc'){const[a,b,c]=v.split('|');if(!APP)setTab('mapa');goItem(a,b,c)}else if(k==='prz'){editPrazo((PRZ||[]).find(x=>x.id===v))}else if(k==='view'){view=v;vb=null;APP?setAt('mapa'):setTab('mapa')}else if(k==='amb'&&byId[v]){if(!APP)setTab('mapa');select(v,false);if(APP)setAt('amb')}else if(k==='adc'){editAdc((ADC||[]).find(x=>x.id===v))}else if(k==='rm'){openMensal()}return}
  const ok=e.target.closest('[data-przok]');if(ok){const x=(PRZ||[]).find(r=>r.id===ok.dataset.przok);if(x&&await dbSave('prazos',{id:x.id,feito:true,por:ME,em:Date.now()}))refreshSec();return}
  const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act,id=a.dataset.id;
  if(k==='prjMig'){migPrj(a);return}
  if(k==='pkg'){openPkg();return}if(k==='hTile'){HOPEN=HOPEN===id?null:id;renderSection();return}if(k==='adcN'){editAdc(null);return}if(k==='rdoX'){delRdo(a.dataset.id,a);return}if(k==='adcItens'){adcItens((ADC||[]).find(x=>x.id===a.dataset.id));return}if(k==='adcE'){editAdc((ADC||[]).find(x=>x.id===a.dataset.id));return}
  ({rel:()=>openRelDlg(),vis:()=>openVisDlg(),lote:()=>openLote(),res:()=>openResumo(),rdo:()=>openRdo(id||undefined),rdoP:()=>{const r=(RDOS||[]).find(x=>x.id===id);if(!r)return;if(rdoOk(r))repRdo(r);else{banner(`Este RDO ainda não pode ser gerado. Falta: ${rdoFalta(r).join(', ')}.`);openRdo(r.data)}},
    med:()=>openMed(),adt:()=>openAdt(),ter:()=>openTermo(),xls:()=>exportFVS(),prj:()=>editPrj(null),prjR:()=>editPrj((PRJ||[]).find(x=>x.id===id),true),prjE:()=>editPrj((PRJ||[]).find(x=>x.id===id)),
    ens:()=>editEns(null),ensE:()=>editEns((ENS||[]).find(x=>x.id===id)),com:()=>editCom(null),comE:()=>editCom((COM||[]).find(x=>x.id===id)),comR:()=>respCom((COM||[]).find(x=>x.id===id)),comP:()=>repCom((COM||[]).find(x=>x.id===id)),
    prz:()=>editPrazo(null),obs:()=>{PRJOBS=!PRJOBS;renderSection()},lb:()=>{const L=galList();LB={list:L,i:Math.max(0,L.findIndex(c=>c.id===id))};showLB()},qv:()=>{QV=id;renderSection()},nct:()=>{QNC=id;renderSection()},ftab:()=>{FTAB=id;applyFt();if(id==='cron'&&$('cronFig')){renderCron();renderPrev()}},rmen:()=>openMensal(),cmpR:()=>{CMP=null;renderSection()},capa:()=>pickCapa(),desP:()=>repDesemp(),reaj:()=>editReaj(),reajP:()=>repReaj(),resP:()=>repResumo(),prjd:()=>{PRJD=id;renderSection()}}[k]||(()=>{}))()});
$('painel').addEventListener('change',e=>{if(e.target.id==='qvSel'){QV=e.target.value;renderSection()}if(e.target.id==='prjQ'){PRJQ=e.target.value;renderSection()}});

// ---------- desempenho da empreiteira ----------
function desemp(){const all=ncList(),D=864e5,fixAt=n=>n.corrigida_em||n.resolvida_em||null;
  const days=n=>{const f=fixAt(n);return f?(f-n.aberta_em)/D:null};
  const inPrazo=n=>{if(!n.prazo)return null;const f=fixAt(n),lim=new Date(n.prazo+'T23:59:59').getTime();if(f)return f<=lim;return Date.now()<=lim?null:false};
  const grp={};all.forEach(n=>{const k=n.setor+'|'+n.servico+'|'+n.item;(grp[k]=grp[k]||[]).push(n)});
  const reinc=Object.values(grp).filter(g=>g.length>1);
  const stat=L=>{const d=L.map(days).filter(x=>x!=null),p=L.map(inPrazo).filter(x=>x!=null);
    return{n:L.length,ab:L.filter(ncIsOpen).length,late:L.filter(n=>ncIsOpen(n)&&ncLate(n)).length,med:d.length?d.reduce((a,b)=>a+b,0)/d.length:null,
      prazo:p.length?p.filter(Boolean).length/p.length:null,rec:L.reduce((a,n)=>a+(n.recusas||0),0),nrec:L.filter(n=>n.recusas>0).length}};
  const ncItems=new Set(Object.keys(grp));let ver=0,first=0;
  SECTORS.forEach(s=>svcsOf(s).forEach(v=>v.itens.forEach(it=>{const r=rec(s.id,v.id,it.id);if(!r.st)return;ver++;if(r.st!=='NC'&&!ncItems.has(s.id+'|'+v.id+'|'+it.id))first++})));
  const sv=SVC.map(v=>{const L=all.filter(n=>n.servico===v.id);let t=0,ok=0;SECTORS.forEach(s=>{if(!svcsOf(s).includes(v))return;v.itens.forEach(it=>{const r=rec(s.id,v.id,it.id);if(!r.st)return;t++;if(r.st!=='NC'&&!grp[s.id+'|'+v.id+'|'+it.id])ok++})});
    return{v,...stat(L),t,first:t?ok/t:null,reinc:reinc.filter(g=>g[0].servico===v.id).length}}).filter(x=>x.n||x.t);
  return{G:stat(all),ver,first:ver?first/ver:null,reinc,sv}}
const pc=x=>x==null?'—':Math.round(x*100)+'%',dd=x=>x==null?'—':(x<1?'< 1':x.toFixed(1).replace('.',','))+' dia'+(x>=2?'s':'');
function desempHtml(print){const d=desemp(),G=d.G;
  const k=(v,l,cl,sub)=>`<div class="dk ${cl||''}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  const tone=(x,a,b)=>x==null?'':x>=a?'zok':x>=b?'zwarn':'zbad';
  const rows=d.sv.sort((a,b)=>b.n-a.n||ixOf(a.v)-ixOf(b.v)).map(x=>`<tr><td>${ixOf(x.v)}. ${esc(x.v.n)}</td><td class="num">${x.t}</td><td class="num"><b class="${tone(x.first,.9,.75)}">${pc(x.first)}</b></td><td class="num">${x.n||'—'}</td><td class="num">${x.ab?`<b class="zbad">${x.ab}</b>`:'—'}</td><td class="num">${dd(x.med)}</td><td class="num">${pc(x.prazo)}</td><td class="num">${x.rec||'—'}</td><td class="num">${x.reinc||'—'}</td></tr>`).join('');
  return `<div class="dks">${k(pc(d.first),'aprovado na 1ª vistoria',tone(d.first,.9,.75),`${d.ver} itens verificados`)}${k(G.n,'NCs registradas','',`${G.ab} aberta${G.ab===1?'':'s'}${G.late?` · ${G.late} vencida${G.late>1?'s':''}`:''}`)}
    ${k(dd(G.med),'tempo médio de correção','')}${k(pc(G.prazo),'corrigidas no prazo',tone(G.prazo,.9,.7))}${k(G.rec,'correções recusadas',G.rec?'zwarn':'',G.nrec?`em ${G.nrec} NC${G.nrec>1?'s':''}`:'')}${k(d.reinc.length,'itens reincidentes',d.reinc.length?'zwarn':'','2 ou mais NCs no mesmo item')}</div>
   ${rows?`<div class="tw"><table class="dt dtd"><thead><tr><th>Serviço</th><th class="num">Itens verif.</th><th class="num">1ª vistoria</th><th class="num">NCs</th><th class="num">Abertas</th><th class="num">Tempo médio</th><th class="num">No prazo</th><th class="num">Recusas</th><th class="num">Reincid.</th></tr></thead><tbody>${rows}</tbody></table></div>`:'<p class="meta">Ainda não há itens verificados.</p>'}
   <p class="meta">1ª vistoria = itens aceitos (C ou NA) sem nenhuma NC registrada. Tempo de correção = da abertura da NC até a empreiteira informar a correção (ou o fiscal resolver). No prazo = corrigidas até a data-limite da NC; NCs abertas com prazo vencido contam como fora do prazo.</p>`}
function repDesemp(){showRep('Desempenho da empreiteira',`<div class="paper">${repHead('Desempenho da empreiteira','Qualidade na entrega e atendimento às não conformidades','DES-'+today().replace(/-/g,''),[['Data',fmtD(today())],['Ambientes',SECTORS.length],['Empreiteira',esc(EMPRESA&&isEmp()?EMPRESA:(CFG.empreiteira||'—'))]])}${desempHtml(true)}</div>`,'landscape')}

// ---------- reajuste ----------
const IDX=['INCC-DI (FGV)','INCC-M (FGV)','IPCA (IBGE)','SINAPI (índice da construção)','Outro'];
const mAdd=(m,n)=>{const [y,mm]=m.split('-').map(Number),d=new Date(y,mm-1+n,1);return `${d.getFullYear()}-${pad(d.getMonth()+1)}`};
const mFmt=m=>m?m.split('-').reverse().join('/'):'—';
function reajCalc(R){R=R||CFG.reajuste||{};const i0=+R.i0,i1=+R.i1;if(!R.base||!(i0>0)||!(i1>0))return null;
  const aniv=R.aniv||mAdd(R.base,12),f=i1/i0-1;
  let contrato=null,medAntes=null;if(window.LICIT){contrato=adtResumo().TA;medAntes=(MEDS||[]).filter(m=>(m.fim||m.data||'')<aniv+'-01').reduce((a,m)=>a+(+m.valor||(m.linhas||[]).reduce((x,l)=>x+(+l.med||0)*(+l.pu||0),0)),0)}
  const saldo=R.valor!=null&&R.valor!==''?+R.valor:contrato!=null?contrato-medAntes:null;
  return{...R,aniv,f,contrato,medAntes,saldo,val:saldo!=null?saldo*f:null}}
function reajHtml(){const x=reajCalc(),R=CFG.reajuste||{};
  if(!x)return `<p class="meta">Informe o índice da data-base e o do mês de aniversário para calcular o reajuste (R = V × (I₁ − I₀) / I₀).</p>${canWrite?'<button class="btn pri" data-act="reaj">Configurar reajuste</button>':''}`;
  const hoje=today().slice(0,7),ok=hoje>=x.aniv;
  return `<div class="dks">${`<div class="dk"><b>${(x.f*100).toFixed(2).replace('.',',')}%</b><span>variação do índice</span><small>${esc(x.indice||'')}</small></div>`}<div class="dk"><b>${mFmt(x.aniv)}</b><span>aniversário do contrato</span><small>${ok?'já pode ser pedido':'ainda não completou 12 meses'}</small></div><div class="dk"><b>${brl(x.saldo)}</b><span>valor a reajustar</span><small>${R.valor!=null&&R.valor!==''?'informado manualmente':'saldo após o aniversário'}</small></div><div class="dk zok"><b>${brl(x.val)}</b><span>reajuste estimado</span></div></div>
   <table class="dt"><tbody><tr><td>Data-base do orçamento</td><td>${mFmt(x.base)}</td><td>Índice I₀</td><td class="num">${nf(x.i0)}</td></tr><tr><td>Mês do reajuste</td><td>${mFmt(x.aniv)}</td><td>Índice I₁</td><td class="num">${nf(x.i1)}</td></tr>
   ${x.contrato!=null?`<tr><td>Contrato atualizado</td><td>${brl(x.contrato)}</td><td>Medido antes do aniversário</td><td class="num">${brl(x.medAntes)}</td></tr>`:''}</tbody></table>
   <p class="meta">Cálculo: R = V × (I₁ − I₀) / I₀. Confira os números do índice na publicação oficial (FGV ou IBGE) e a cláusula de reajuste do contrato antes de usar no processo.</p>
   <div class="sact" style="margin-top:8px">${canWrite?'<button class="btn" data-act="reaj">Alterar dados</button>':''}<button class="btn" data-act="reajP">Imprimir memória de cálculo</button></div>`}
function editReaj(){const R=CFG.reajuste||{};const base=R.base||(CFG.data_base||'');
  openDlg('Reajuste do contrato',`<label>Índice do contrato<select id="rjI">${IDX.map(i=>`<option ${i===(R.indice||IDX[0])?'selected':''}>${i}</option>`).join('')}</select></label>
   <div class="ad" style="margin:0"><label>Data-base do orçamento<input type="month" id="rjB" value="${esc(base)}"></label><label>Índice I₀ (da data-base)<input type="number" step="any" id="rjI0" value="${esc(R.i0??'')}" inputmode="decimal"></label></div>
   <div class="ad" style="margin:0"><label>Mês do reajuste (aniversário)<input type="month" id="rjA" value="${esc(R.aniv||'')}"></label><label>Índice I₁ (do aniversário)<input type="number" step="any" id="rjI1" value="${esc(R.i1??'')}" inputmode="decimal"></label></div>
   <label>Valor a reajustar (R$) — deixe vazio para usar o saldo após o aniversário<input type="number" step="0.01" id="rjV" value="${esc(R.valor??'')}"></label>
   <p class="meta" style="margin:0">Se o mês do reajuste ficar vazio, uso a data-base + 12 meses. Os índices são os números publicados (ex.: INCC-DI de março/2026 = 1.234,567 → digite 1234.567).</p>`,
   `<span class="meta" id="rjM" style="flex:1"></span><button class="btn" id="rjC">Cancelar</button><button class="btn pri" id="rjS">Salvar</button>`);
  $('rjC').onclick=closeDlg;
  $('rjS').onclick=()=>{const v={indice:$('rjI').value,base:$('rjB').value,i0:$('rjI0').value===''?null:+$('rjI0').value,aniv:$('rjA').value||null,i1:$('rjI1').value===''?null:+$('rjI1').value,valor:$('rjV').value===''?null:+$('rjV').value};
    if(!v.base){$('rjM').textContent='Informe a data-base.';return}CFG.reajuste=v;send({t:'upsert',tb:'config',rows:[{k:'reajuste',v,por:ME,em:Date.now()}]});closeDlg();renderSection()}}
function repReaj(){const x=reajCalc();if(!x)return;
  showRep('Memória de cálculo do reajuste',`<div class="paper p">${repHead('Memória de cálculo do reajuste',esc(x.indice||''),'RJ-'+String(x.aniv).replace('-',''),[['Data-base',mFmt(x.base)],['Aniversário',mFmt(x.aniv)],['Índice',esc(x.indice||'')]])}
   <table class="rt"><tbody><tr><td>Índice da data-base (I₀)</td><td class="n">${nf(x.i0)}</td></tr><tr><td>Índice do aniversário (I₁)</td><td class="n">${nf(x.i1)}</td></tr><tr><td>Variação (I₁ − I₀) / I₀</td><td class="n"><b>${(x.f*100).toFixed(4).replace('.',',')}%</b></td></tr>
   ${x.contrato!=null?`<tr><td>Contrato atualizado (com aditivos)</td><td class="n">${brl(x.contrato)}</td></tr><tr><td>Medido antes do aniversário</td><td class="n">${brl(x.medAntes)}</td></tr>`:''}<tr><td>Valor a reajustar (V)</td><td class="n">${brl(x.saldo)}</td></tr><tr><td><b>Reajuste R = V × (I₁ − I₀) / I₀</b></td><td class="n"><b>${brl(x.val)}</b></td></tr></tbody></table>
   <div class="rnote">Valores estimados a partir dos índices informados e das medições registradas. Conferir com a publicação oficial do índice e a cláusula de reajuste do contrato.</div>
   <div class="rsigs">${sigBox(null,'Fiscal','')}${sigBox(null,'Gestor do contrato','')}</div></div>`,'portrait')}

// ---------- resumo para a chefia ----------
function secResumo(){const ab=ncList().filter(ncIsOpen),late=ab.filter(ncLate);let t=0,ok=0,lib=0;SECTORS.forEach(s=>{const I=info(s);t+=I.t;ok+=I.c+I.na;if(I.sit==='lib'||I.sit==='rec')lib++});
  const pct=t?Math.round(ok/t*100):0,fim=contractEnd(),dF=fim?dDays(fim):null,R=window.LICIT?adtResumo():null;
  const med=(MEDS||[]).reduce((a,m)=>a+(+m.valor||(m.linhas||[]).reduce((x,l)=>x+(+l.med||0)*(+l.pu||0),0)),0);
  const rj=reajCalc(),adc=(ADC||[]).filter(adcAberto),d=desemp(),rdo=(RDOS||[]).slice().sort((a,b)=>b.data.localeCompare(a.data))[0];
  const ag=agenda().filter(a=>{const x=dDays(a.d);return x<=15}).slice(0,8);
  const k=(v,l,cl,sub)=>`<div class="dk ${cl||''}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  const att=[...late.map(n=>`${ncNum(n)} vencida — ${esc(byId[n.setor].n)} · ${esc(label(n.servico,n.item))}`),...adc.map(x=>`${esc(adcNome(x))} em andamento${x.prazo_envio?' · enviar até '+fmtD(x.prazo_envio):''}`),...(dF!=null&&dF<0?[`Prazo contratual vencido há ${-dF} dias`]:dF!=null&&dF<=30?[`Prazo contratual termina em ${dF} dias`]:[])];
  const body=`<div class="pcard"><h2>Andamento</h2><div class="dks">${k(pct+'%','itens liberados','',`${ok} de ${t}`)}${k(`${lib}/${SECTORS.length}`,SECTORS.some(x=>x.m)?'frentes liberadas':'ambientes liberados')}${k(ab.length,'NCs abertas',ab.length?(late.length?'zbad':'zwarn'):'zok',late.length?`${late.length} vencida${late.length>1?'s':''}`:'')}${k(pc(d.first),'aprovado na 1ª vistoria',d.first==null?'':d.first>=.9?'zok':d.first>=.75?'zwarn':'zbad')}</div></div>
   ${R?`<div class="pcard"><h2>Contrato</h2><div class="dks">${k(brl(R.TA),'valor atualizado','',R.acr||R.sup?`original ${brl(R.T0)}`:'')}${k(brl(med),'medido',``,R.TA?Math.round(med/R.TA*100)+'% do contrato':'')}${k(brl(R.TA-med),'saldo')}${k((R.pa*100).toFixed(1).replace('.',',')+'%','acréscimos (limite '+R.lim+'%)',R.pa*100>R.lim*.8?'zwarn':'')}${rj?k(brl(rj.val),'reajuste estimado','',`aniversário ${mFmt(rj.aniv)}`):''}</div></div>`:''}
   <div class="pcard"><h2>Prazo</h2><div class="dks">${k(CFG.inicio?fmtD(CFG.inicio):'—','início')}${k(fim?fmtD(fim):'—','término previsto','',R&&R.dias?`inclui ${R.dias} dias de aditivo`:'')}${k(dF==null?'—':dF<0?`${-dF} dias`:`${dF} dias`,dF!=null&&dF<0?'de atraso':'restantes',dF==null?'':dF<0?'zbad':dF<=30?'zwarn':'zok')}${k(rdo?fmtD(rdo.data):'—','último RDO','',rdo?`efetivo ${(rdo.efetivo||[]).reduce((a,e)=>a+e.n,0)} pessoas`:'')}</div></div>
   <div class="pgrid"><div class="pcard"><h2>Pontos de atenção</h2>${att.length?`<ul class="att">${att.slice(0,10).map(x=>`<li>${x}</li>`).join('')}</ul>`:'<p class="meta">Nada pendente que mereça atenção agora.</p>'}</div>
    <div class="pcard"><h2>Próximos 15 dias</h2>${ag.length?`<ul class="att">${ag.map(a=>{const x=dDays(a.d);return `<li><b>${fmtD(a.d)}</b> ${esc(a.t)} <span class="meta">${x<0?`(vencido há ${-x} d)`:x===0?'(hoje)':`(em ${x} d)`}</span></li>`}).join('')}</ul>`:'<p class="meta">Nenhum prazo nos próximos 15 dias.</p>'}</div></div>
   <div class="pcard"><h2>Desempenho da empreiteira</h2>${desempHtml()}</div>`;
  secResumo.last=body;
  return shead('Resumo da obra','Visão geral da obra em uma página: andamento, contrato, prazo, pontos de atenção e desempenho da empreiteira.',`<button class="btn" data-act="rmen">📅 Relatório mensal</button><button class="btn pri" data-act="resP">Imprimir resumo</button>`)+(ROLE==='chefia'?'<div class="pcard chefnote"><b>Acesso de consulta.</b> Você vê tudo da obra, mas não altera nada.</div>':'')+body}
function repResumo(){secResumo();showRep('Resumo da obra',`<div class="paper">${repHead('Resumo da obra',fmtD(today()),'RES-'+today().replace(/-/g,''),[['Data',fmtD(today())],['Ambientes',SECTORS.length],['NCs abertas',ncList().filter(ncIsOpen).length]])}${capaFig()}<div class="resp">${secResumo.last}</div></div>`,'landscape')}

// ---------- relatório mensal ----------
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const ymNome=ym=>{const [y,m]=ym.split('-');return MESES[+m-1]+' de '+y};
function medVal(m){return +m.valor||(m.linhas||[]).reduce((x,l)=>x+(+l.med||0)*(+l.pu||0),0)}
async function openMensal(){if(!ROLE){toast('Entre com sua conta para gerar o relatório mensal.');return}await loadSec();
  const d=new Date(),prev=new Date(d.getFullYear(),d.getMonth()-1,1),def=d.getDate()<=10?`${prev.getFullYear()}-${pad(prev.getMonth()+1)}`:today().slice(0,7);
  openDlg('Relatório mensal',`<p class="meta" style="margin:0">Junta o mês num documento só: avanço, NCs, medições, diários, segurança, aditivos, desempenho da empreiteira e fotos. No final, use <b>Imprimir / salvar PDF</b>.</p>
   <label>Mês<input type="month" id="rmM" value="${def}" max="${today().slice(0,7)}"></label><label class="ck"><input type="checkbox" id="rmF" checked> Incluir fotos do mês (até 12)</label>`,
   `<button class="btn" id="rmC">Cancelar</button><button class="btn pri" id="rmOk">Gerar</button>`);
  $('rmC').onclick=closeDlg;$('rmOk').onclick=()=>{const ym=$('rmM').value;if(!ym){toast('Escolha o mês.');return}const f=$('rmF').checked;closeDlg();repMensal(ym,f)}}
function repMensal(ym,fotos){const [y,m]=ym.split('-').map(Number),t0=new Date(y,m-1,1).getTime(),t1=new Date(y,m,1).getTime(),d0=`${ym}-01`,d1=`${m===12?y+1:y}-${pad(m===12?1:m+1)}-01`;
  const inM=t=>t>=t0&&t<t1,inD=d=>d&&d>=d0&&d<d1;
  let t=0,ok=0,lib=0,libM=0;SECTORS.forEach(s=>{const I=info(s);t+=I.t;ok+=I.c+I.na;if(I.sit==='lib'||I.sit==='rec')lib++});
  Object.values(LIB).forEach(r=>{if((r.st==='C'||r.st==='NA')&&inM(r.at))libM++});
  const all=ncList(),nAb=all.filter(n=>inM(n.aberta_em)),nRes=all.filter(n=>n.status==='Resolvida'&&inM(n.resolvida_em)),nOpen=all.filter(ncIsOpen),nLate=nOpen.filter(ncLate);
  const meds=(MEDS||[]).filter(x=>inD(x.fim||x.data)),medM=meds.reduce((a,x)=>a+medVal(x),0),medAc=(MEDS||[]).filter(x=>(x.fim||x.data||'')<d1).reduce((a,x)=>a+medVal(x),0),R=window.LICIT?adtResumo():null;
  const rd=(RDOS||[]).filter(r=>inD(r.data)).sort((a,b)=>a.data.localeCompare(b.data)),efe=r=>(r.efetivo||[]).reduce((a,e)=>a+(+e.n||0),0);
  const imp=rd.filter(r=>r.praticavel===false).length,chuva=rd.filter(r=>/Chuv/.test(r.clima_manha||'')||/Chuv/.test(r.clima_tarde||'')).length,efM=rd.length?Math.round(rd.reduce((a,r)=>a+efe(r),0)/rd.length):0;
  const segL=rd.flatMap(r=>segNok(r).map(x=>({...x,data:r.data}))),semAss=rd.filter(r=>!rdoOk(r)).length;
  const adc=(ADC||[]).filter(x=>inD(x.data_solicitacao)||inD(x.data_aprovacao)||inD(x.data_envio)||adcAberto(x));
  const ph=fotos?(()=>{const L=CMS.filter(c=>c.f&&photoUrl(c.f)&&inM(c.at)&&byId[c.s]);const a=L.filter(c=>c.fase),b=L.filter(c=>!c.fase);return [...a,...b].slice(0,12)})():[];
  const k=(v,l,cl,sub)=>`<div class="dk ${cl||''}"><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  const no='RM-'+ym.replace('-','');
  const idxM=['Resumo do mês','Avanço por área e medições','Não conformidades','Diários de obra',...(segL.length?['Segurança do trabalho']:[]),...(adc.length?['Aditivos']:[]),'Desempenho da empreiteira',...(ph.length?['Fotos do mês']:[])];
  const html=capaPage('Relatório mensal da fiscalização',ymNome(ym),no,[['Período',`${fmtD(d0)} a ${fmtD(new Date(t1-864e5).toISOString().slice(0,10))}`],['Processo',esc(CFG.processo||'—')],['Avanço acumulado',(t?Math.round(ok/t*100):0)+'%'],['NCs abertas hoje',nOpen.length]],idxM,'portrait')+`<div class="paper p">${repHead('Relatório mensal da fiscalização',ymNome(ym),no,[['Período',`${fmtD(d0)} a ${fmtD(new Date(t1-864e5).toISOString().slice(0,10))}`],['Processo',esc(CFG.processo||'—')],[SECTORS.some(x=>x.m)?'Frentes':'Ambientes',SECTORS.length],['Emitido em',fmtD(today())]])}
   <div class="resp">
   <div class="pcard"><h2>Resumo do mês</h2><div class="dks">${k((t?Math.round(ok/t*100):0)+'%','avanço acumulado (itens liberados)','',`${ok} de ${t} itens`)}${k(libM,'itens liberados no mês','zok')}${k(`${lib}/${SECTORS.length}`,SECTORS.some(x=>x.m)?'frentes liberadas':'ambientes liberados')}
     ${k(nAb.length,'NCs abertas no mês',nAb.length?'zwarn':'',`${nRes.length} resolvida${nRes.length===1?'':'s'} no mês`)}${k(nOpen.length,'NCs abertas hoje',nLate.length?'zbad':'',nLate.length?`${nLate.length} vencida${nLate.length>1?'s':''}`:'')}
     ${R?k(brl(medM),'medido no mês','',`acumulado ${brl(medAc)} (${R.TA?Math.round(medAc/R.TA*100):0}%)`):''}${k(rd.length,'diários (RDO) no mês','',`${imp} impraticável(is) · ${chuva} com chuva`)}${k(efM,'efetivo médio por dia')}${k(segL.length,'itens de segurança não conformes',segL.length?'zbad':'zok')}</div></div>
   <div class="pgrid"><div class="pcard"><h2>Avanço por área</h2><table class="rt"><tbody>${VIEWS.map(v=>{const st=viewStat(v.id);return `<tr><td>${esc(v.n)}</td><td class="n" style="width:18%"><b>${st.pct}%</b></td><td class="n" style="width:18%">${st.nc?`<span style="color:#b42318">${st.nc} NC</span>`:'—'}</td></tr>`}).join('')}</tbody></table></div>
    <div class="pcard"><h2>Medições do mês</h2>${meds.length?`<table class="rt"><tbody>${meds.map(x=>`<tr><td>Boletim nº ${x.numero??'—'}</td><td>${x.ini?fmtD(x.ini)+' a ':''}${fmtD(x.fim||x.data)}</td><td class="n"><b>${brl(medVal(x))}</b></td></tr>`).join('')}</tbody></table>`:'<p class="meta">Nenhum boletim fechado no mês.</p>'}</div></div>
   <div class="pcard"><h2>Não conformidades abertas no mês (${nAb.length})</h2>${nAb.length?`<table class="rt"><thead><tr><th>Nº</th><th>Ambiente</th><th>Item</th><th>Descrição</th><th>Prazo</th><th>Situação</th></tr></thead><tbody>${nAb.sort((a,b)=>a.aberta_em-b.aberta_em).map(n=>`<tr><td><b>${ncNum(n)}</b></td><td>${esc(byId[n.setor].n)}</td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao||'')}</td><td>${fmtD(n.prazo)||'—'}</td><td>${esc(n.status)}${n.status==='Resolvida'?' em '+fmtD(new Date(n.resolvida_em).toISOString().slice(0,10)):''}</td></tr>`).join('')}</tbody></table>`:'<p class="meta">Nenhuma NC aberta no mês.</p>'}</div>
   <div class="pcard"><h2>Diários de obra (${rd.length})${semAss?` <small style="color:#b26a00;font-weight:600">· ${semAss} sem todas as assinaturas</small>`:''}</h2>${rd.length?`<table class="rt"><thead><tr><th>Nº</th><th>Data</th><th>Tempo</th><th>Efetivo</th><th>Segurança</th><th>Ocorrências</th></tr></thead><tbody>${rd.map(r=>{const nk=segNok(r).length;return `<tr><td>${String(r.numero||0).padStart(3,'0')}</td><td>${fmtD(r.data)}</td><td>${esc(r.clima_manha||'—')} / ${esc(r.clima_tarde||'—')}${r.praticavel===false?' · <b>impraticável</b>':''}</td><td class="n">${efe(r)}</td><td>${r.seguranca?(nk?`<span style="color:#b42318;font-weight:700">${nk} não conforme(s)</span>`:'<span style="color:#1a7f37">OK</span>'):'—'}</td><td>${esc((r.ocorrencias||'').slice(0,140))}${(r.ocorrencias||'').length>140?'…':''}</td></tr>`}).join('')}</tbody></table>`:'<p class="meta">Nenhum RDO registrado no mês.</p>'}</div>
   ${segL.length?`<div class="pcard"><h2>Segurança do trabalho — itens não conformes</h2><table class="rt"><thead><tr><th>Data</th><th>Item</th><th>Observação</th></tr></thead><tbody>${segL.map(x=>`<tr><td>${fmtD(x.data)}</td><td><b>${esc(x.n)}</b></td><td>${esc(x.obs||'')}</td></tr>`).join('')}</tbody></table></div>`:''}
   ${adc.length?`<div class="pcard"><h2>Aditivos</h2><table class="rt"><thead><tr><th>Aditivo</th><th>Objeto</th><th>Solicitado</th><th>Aprovado</th><th>Status</th></tr></thead><tbody>${adc.map(x=>`<tr><td>${esc(adcNome(x))}</td><td>${esc(x.objeto||'')}</td><td>${x.tipo==='custo'?brl(x.valor_solicitado):(x.dias_solicitados??'—')+' dias'}</td><td>${x.tipo==='custo'?brl(x.valor_aprovado):(x.dias_aprovados??'—')+' dias'}</td><td>${esc(x.status)}</td></tr>`).join('')}</tbody></table></div>`:''}
   <div class="pcard"><h2>Desempenho da empreiteira (acumulado)</h2>${desempHtml(true)}</div>
   ${ph.length?`<div class="pcard"><h2>Fotos do mês (${ph.length})</h2><div class="rg g3">${ph.map(c=>`<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>${esc(byId[c.s].n)}</b>${c.fase?` <span class="rchip ${c.fase==='antes'?'rNC':'rC'}">${c.fase==='antes'?'NC':'Correção'}</span>`:''}<div>${esc(label(c.v,c.i))}</div><div class="rw">${fmt(c.at)}</div></figcaption></figure>`).join('')}</div></div>`:''}
   </div>
   <div class="rsigs">${sigBox(null,'Fiscal do contrato',ME||'')}${sigBox(null,'Gestor / chefia','')}</div></div>`;
  showRep('Relatório mensal — '+ymNome(ym),html,'portrait')}

// ---------- comparativo entre obras ----------
let CMP=null;
async function loadCmp(){const out=[];for(const o of OBRAS){const r={o,res:obRes(o.id),err:false};
  try{const [nc,me,rd,ad,cf]=await Promise.all([sb.from('ncs').select('status,prazo,aberta_em').eq('obra',o.id),sb.from('medicoes').select('valor,linhas,fim,data').eq('obra',o.id),sb.from('rdo').select('data,efetivo,seguranca').eq('obra',o.id).order('data',{ascending:false}).limit(1),sb.from('aditivos_ctrl').select('status,tipo,novo_termino').eq('obra',o.id),sb.from('config').select('k,v').eq('obra',o.id)]);
    if(nc.error)throw nc.error;const N=nc.data||[],open=N.filter(n=>n.status!=='Resolvida');r.nc=open.length;r.late=open.filter(n=>n.status==='Aberta'&&n.prazo&&n.prazo<today()).length;
    r.med=(me.data||[]).reduce((a,m)=>a+medVal(m),0);r.rdo=(rd.data||[])[0]||null;r.adc=(ad.data||[]).filter(x=>!['Aprovado','Enviado','Indeferido','Cancelado','Arquivado'].includes(x.status)).length;r.term=(ad.data||[]).filter(x=>x.tipo==='prazo'&&(x.status==='Aprovado'||x.status==='Enviado')&&x.novo_termino).map(x=>String(x.novo_termino).slice(0,10)).sort().pop()||null;
    const C=Object.fromEntries((cf.data||[]).map(x=>[x.k,x.v]));r.inicio=C.inicio||null}catch(e){r.err=true}out.push(r)}
  CMP=out;if((APP?PSEC:tab)==='compar')renderSection()}
function secCompar(){if(!CMP){loadCmp();return shead('Comparativo de obras')+'<div class="skel"><i></i><i></i></div>'}
  const k=(v,l,cl)=>`<div class="cmk ${cl||''}"><b>${v}</b><span>${l}</span></div>`;
  const cards=CMP.map(r=>{const s=r.res,pct=s?s.pct:null,fim=r.o.id===OID?(contractEnd()||(s&&s.fim)):(r.term||(s&&s.fim)),dF=fim?dDays(fim):null,cur=r.o.id===OID;
    return `<div class="cmc${cur?' cur':''}"><div class="cmh">${ring(pct||0,70)}<div><b>${esc(r.o.n)}</b><small>${esc(r.o.d||'')}</small>${cur?'<em>obra aberta agora</em>':''}</div></div>
     ${r.err?'<p class="meta">Sem acesso aos dados desta obra.</p>':`<div class="cmks">${k(s?`${s.lib}/${s.n}`:'—','liberados')}${k(r.nc,'NCs abertas',r.late?'zbad':r.nc?'zwarn':'zok')}${k(r.late,'NCs vencidas',r.late?'zbad':'')}
       ${k(s&&s.tot?Math.round(r.med/s.tot*100)+'%':brl(r.med).replace(/,\d\d$/,''),s&&s.tot?'medido':'medido (R$)')}${k(dF==null?'—':dF<0?`${-dF} d`:`${dF} d`,dF!=null&&dF<0?'de atraso':'até o término',dF==null?'':dF<0?'zbad':dF<=30?'zwarn':'')}${k(r.adc,'aditivos em andamento',r.adc?'zwarn':'')}</div>
       <div class="cmf"><span class="meta">Último RDO: ${r.rdo?fmtD(r.rdo.data)+` · efetivo ${(r.rdo.efetivo||[]).reduce((a,e)=>a+(+e.n||0),0)}`:'nenhum'}</span>${cur?'':`<a class="btn sm" href="?obra=${encodeURIComponent(r.o.id)}">Abrir obra ›</a>`}</div>
       <p class="meta cmn">${s?`Avanço e prazo atualizados ao abrir a obra neste aparelho em ${fmt(s.at)}.`:'Abra esta obra uma vez neste aparelho para mostrar o avanço e o prazo.'}</p>`}</div>`}).join('');
  const rows=CMP.filter(r=>!r.err);
  return shead('Comparativo de obras','As obras lado a lado: avanço, NCs, medição, prazo e aditivos.',`<button class="btn" data-act="cmpR">Atualizar</button>`)+
   `<div class="cmg">${cards}</div>
   ${rows.length>1?`<div class="pcard"><h2>Tabela comparativa</h2><div class="tw"><table class="dt"><thead><tr><th>Indicador</th>${rows.map(r=>`<th>${esc(r.o.n)}</th>`).join('')}</tr></thead><tbody>
    ${[['Avanço (itens liberados)',r=>r.res?r.res.pct+'%':'—'],['Ambientes / frentes liberados',r=>r.res?`${r.res.lib} de ${r.res.n}`:'—'],['NCs abertas',r=>r.nc],['NCs vencidas',r=>r.late?`<b style="color:#b42318">${r.late}</b>`:'0'],['Valor do contrato',r=>r.res&&r.res.tot?brl(r.res.tot):'—'],['Medido',r=>brl(r.med)+(r.res&&r.res.tot?` (${Math.round(r.med/r.res.tot*100)}%)`:'')],['Término previsto',r=>{const f=r.o.id===OID?(contractEnd()||(r.res&&r.res.fim)):(r.term||(r.res&&r.res.fim));return f?fmtD(f):'—'}],['Início',r=>r.inicio?fmtD(r.inicio):'—'],['Aditivos em andamento',r=>r.adc],['Último RDO',r=>r.rdo?fmtD(r.rdo.data):'—']].map(([n,f])=>`<tr><td><b>${n}</b></td>${rows.map(r=>`<td>${f(r)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`:''}`}

// ---------- Início ----------
const obRes=id=>{try{return JSON.parse(localStorage.getItem('res_'+id)||'null')}catch(e){return null}};
async function ncOutras(){if(!ROLE||!HASOBRA)return;for(const o of OBRAS.filter(o=>o.id!==OID)){const el=document.querySelector(`[data-ncobra="${o.id}"]`);if(!el)continue;
  try{const {count,error}=await sb.from('ncs').select('id',{count:'exact',head:true}).eq('obra',o.id).neq('status','Resolvida');if(!error&&count!=null){el.textContent=count;el.parentElement.classList.toggle('bad',count>0)}}catch(e){}}}
// cartão "para você": o que cada perfil precisa fazer agora
function paraVoce(){if(!ROLE)return'';const all=ncList(),ab=all.filter(ncIsOpen);
  const row=n=>`<li><button data-go="nc:${esc(n.setor)}|${esc(n.servico)}|${esc(n.item)}"><span><b>${ncNum(n)}</b> ${esc(byId[n.setor]?.n||'')}<small>${esc(n.descricao||'')}</small></span><span class="pvz ${ncLate(n)?'late':''}">${n.prazo?(ncLate(n)?'venceu '+fmtD(n.prazo):'até '+fmtD(n.prazo)):'sem prazo'}</span></button></li>`;
  const byPr=(a,b)=>(a.prazo||'9999').localeCompare(b.prazo||'9999');
  if(isEmp()){const L=ab.filter(n=>n.status!=='Corrigida').sort(byPr),C=ab.filter(n=>n.status==='Corrigida');
    return `<div class="pcard pv"><h2>Para corrigir (${L.length})</h2><p class="meta">Não conformidades abertas para a sua equipe, das mais urgentes para as menos. Abra, corrija no local e envie a foto da correção.</p>${L.length?`<ul class="pvl">${L.slice(0,10).map(row).join('')}</ul>`:'<p class="meta">Nenhuma NC aberta. 👍</p>'}${C.length?`<p class="meta">${C.length} correção(ões) enviada(s), aguardando a conferência do fiscal.</p>`:''}</div>`}
  const C=ab.filter(n=>n.status==='Corrigida'),V=ab.filter(n=>n.status!=='Corrigida'&&ncLate(n)).sort(byPr);
  const and=SECTORS.filter(x=>info(x).sit==='and').sort((a,b)=>info(b).pct-info(a).pct).slice(0,6);
  const ag=agenda().filter(a=>dDays(a.d)<=2);
  return `<div class="pcard pv"><h2>Para vistoriar hoje</h2><div class="pvg">
    <div><h3>Correções para conferir (${C.length})</h3>${C.length?`<ul class="pvl">${C.slice(0,6).map(row).join('')}</ul>`:'<p class="meta">Nada para conferir.</p>'}</div>
    <div><h3>NCs vencidas (${V.length})</h3>${V.length?`<ul class="pvl">${V.slice(0,6).map(row).join('')}</ul>`:'<p class="meta">Nenhuma NC vencida.</p>'}</div>
    <div><h3>Frentes em andamento</h3>${and.length?`<ul class="pvl">${and.map(x=>`<li><button data-go="amb:${esc(x.id)}"><span><b>${esc(x.n)}</b><small>${esc(viewName(x.v))}${info(x).et?' · '+esc(info(x).et.n):''}</small></span></button></li>`).join('')}</ul>`:'<p class="meta">Nenhuma frente em andamento.</p>'}</div>
    <div><h3>Prazos até depois de amanhã</h3>${ag.length?`<ul class="agl">${ag.map(agRow).join('')}</ul>`:'<p class="meta">Nenhum prazo até depois de amanhã.</p>'}<button class="lnk" data-go="sec:prazos">Ver agenda completa ›</button></div></div></div>`}
// ---------- controle de aditivos (solicitação → aprovação → envio) ----------
const ADST=['Solicitado','Aprovado','Enviado','Indeferido'];
const adcAberto=x=>x.status!=='Enviado'&&x.status!=='Indeferido';
const adcNome=x=>`Aditivo de ${x.tipo==='custo'?'custo':'prazo'}${x.numero?' nº '+x.numero:''}`;
function adcFalta(x){if(!adcAberto(x)||!x.prazo_envio)return null;return dDays(x.prazo_envio)}
function adcAviso(){renderBell();return;if(adcAviso.feito||!ROLE||isEmp())return;const L=(ADC||[]).filter(x=>{const d=adcFalta(x);return d!=null&&d<=(x.aviso_dias||7)});if(!L.length)return;adcAviso.feito=1;
  const x=L.sort((a,b)=>a.prazo_envio.localeCompare(b.prazo_envio))[0],d=adcFalta(x);
  banner(`⚠ ${adcNome(x)}: ${d<0?`prazo para envio venceu há ${-d} dia(s)`:d===0?'o prazo para envio termina hoje':`faltam ${d} dia(s) para o prazo de envio`} (${fmtD(x.prazo_envio)})${L.length>1?` · mais ${L.length-1} aditivo(s) perto do prazo`:''}.`)}
function adcAlerta(){if(!ROLE)return'';const perto=(ADC||[]).filter(x=>{const d=adcFalta(x);return d!=null&&d<=(x.aviso_dias||7)});if(!perto.length)return'';
  return `<div class="adal adi"><span>⚠ <b>${perto.length} aditivo${perto.length>1?'s':''}</b> perto do prazo limite para envio: ${perto.map(x=>`${esc(adcNome(x))} (${fmtD(x.prazo_envio)})`).join(', ')}.</span><button class="btn sm" data-go="sec:aditivos">Ver aditivos ›</button></div>`}
// seção Aditivos: pedidos (custo e prazo), limites legais e os aditivos de itens do contrato
function secAdt(){const act=(canWrite?'<button class="btn pri" data-act="adcN">+ Novo pedido de aditivo</button>':'')+(HASLIC?'<button class="btn" data-act="adt">Aditivos de itens (planilha)</button>':'');
  return shead('Aditivos','Pedidos de aditivo de custo e de prazo, com o prazo limite para envio, e os limites legais do contrato.',act)+sqlWarn()+adcCard()+(HASLIC?'<div id="adtLim"><p class="meta">Carregando limites…</p></div>':'')}
async function renderAdtLim(){const box=$('adtLim');if(!box)return;if(!await needLicit()){box.innerHTML='';return}const R=adtResumo();
  const pc=x=>(x*100).toFixed(1).replace('.',',')+'%',bar=(v,l)=>`<div class="gbar"><i style="width:${Math.min(100,v/l*100)}%;background:${v>=l?'var(--nc)':v>=0.8*l?'#e0a800':'var(--c)'}"></i><b style="left:${Math.min(100,80)}%"></b></div>`;
  const pedC=(ADC||[]).filter(x=>x.tipo==='custo'&&(x.status==='Aprovado'||x.status==='Enviado')).reduce((t,x)=>t+(+(x.valor_aprovado??x.valor_solicitado)||0),0);
  box.innerHTML=`<section class="pcard"><h2>Limites legais (Lei 14.133)</h2>
     <div class="mtot">${[['Valor inicial',brl(R.T0)],['Acréscimos em itens',brl(R.acr)+' · '+pc(R.pa)],['Supressões em itens',brl(R.sup)+' · '+pc(R.ps)],['Valor atualizado',brl(R.TA)],['Prorrogação total',R.dias+' dias']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
     <div class="glim"><span>Acréscimos: ${pc(R.pa)} de ${R.lim}%</span>${bar(R.pa*100,R.lim)}<span>Supressões: ${pc(R.ps)} de 25%</span>${bar(R.ps*100,25)}</div>
     ${pedC&&Math.abs(pedC-(R.acr-R.sup))>1?`<p class="adal">Pedidos de custo aprovados somam <b>${brl(pedC)}</b>, mas os itens lançados somam <b>${brl(R.acr-R.sup)}</b>. Use “lançar itens” no pedido para detalhar o que muda na planilha.</p>`:''}
     <p class="meta">Art. 125: até 25% do valor inicial atualizado (reforma de edifício: até 50% para acréscimos). Acréscimos e supressões são somados separadamente, sem compensação. Os percentuais saem dos itens lançados na planilha do aditivo; a prorrogação soma os aditivos de itens e os pedidos de prazo aprovados.</p></section>`}
function adcCard(){if(!ROLE)return'';const L=(ADC||[]).slice().sort((a,b)=>(adcAberto(b)-adcAberto(a))||String(a.prazo_envio||'9').localeCompare(String(b.prazo_envio||'9')));
  const ab=L.filter(adcAberto),perto=ab.filter(x=>{const d=adcFalta(x);return d!=null&&d<=(x.aviso_dias||7)});
  const vS=L.filter(x=>x.tipo==='custo'&&x.status!=='Indeferido').reduce((t,x)=>t+(+x.valor_solicitado||0),0),vA=L.filter(x=>x.tipo==='custo'&&(x.status==='Aprovado'||x.status==='Enviado')).reduce((t,x)=>t+(+(x.valor_aprovado??x.valor_solicitado)||0),0);
  const dA=L.filter(x=>x.tipo==='prazo'&&(x.status==='Aprovado'||x.status==='Enviado')).reduce((t,x)=>t+(+(x.dias_aprovados??x.dias_solicitados)||0),0);
  const falta=x=>{const d=adcFalta(x);if(d==null)return x.status==='Enviado'?`<span class="tag tok">enviado${x.data_envio?' '+fmtD(x.data_envio):''}</span>`:'<span class="meta">—</span>';
    const cl=d<0?'late':d<=(x.aviso_dias||7)?'soon':'';return `<b>${fmtD(x.prazo_envio)}</b><div class="adf ${cl}">${d<0?`venceu há ${-d} dia${d===-1?'':'s'}`:d===0?'termina hoje':`faltam ${d} dia${d===1?'':'s'}`}</div>`};
  return `<div class="pcard adc"><div class="adh"><h2>Pedidos de aditivo</h2></div>
   ${perto.length?`<div class="adal">⚠ <b>${perto.length} aditivo${perto.length>1?'s':''}</b> perto do prazo limite para envio: ${perto.map(x=>`${esc(adcNome(x))} (${fmtD(x.prazo_envio)})`).join(', ')}.</div>`:''}
   <div class="mtot"><div><span>Em andamento</span><b>${ab.length}</b></div><div><span>Custo solicitado</span><b>${brl(vS)}</b></div><div><span>Custo aprovado</span><b>${brl(vA)}</b></div><div><span>Prazo aprovado</span><b>${dA} dias</b></div></div>
   ${L.length?`<div class="tw"><table class="dt adt"><thead><tr><th>Aditivo</th><th>Tipo</th><th>Solicitação</th><th>Solicitado</th><th>Aprovação</th><th>Aprovado</th><th>Prazo p/ envio</th><th>Status</th></tr></thead><tbody>${L.map(x=>`<tr class="rowlink ${adcAberto(x)?'':'obs'}" data-act="adcE" data-id="${x.id}"><td><b>${esc(x.numero?'Nº '+x.numero:'—')}</b>${x.objeto?`<div class="meta">${esc(x.objeto)}</div>`:''}</td><td><span class="adk ${esc(x.tipo)}">${x.tipo==='custo'?'Custo':'Prazo'}</span></td><td>${fmtD(x.data_solicitacao)||'—'}</td><td>${x.tipo==='custo'?brl(x.valor_solicitado):(x.dias_solicitados!=null?x.dias_solicitados+' dias':'—')}</td><td>${fmtD(x.data_aprovacao)||'—'}</td><td>${x.tipo==='custo'?(x.valor_aprovado!=null?brl(x.valor_aprovado):'—'):(x.dias_aprovados!=null?x.dias_aprovados+' dias':'—')+(x.novo_termino?`<div class="meta">término ${fmtD(x.novo_termino)}</div>`:'')}</td><td>${falta(x)}</td><td><span class="ads ${esc(String(x.status||'').toLowerCase())}">${esc(x.status)}</span>${x.tipo==='custo'&&(x.status==='Aprovado'||x.status==='Enviado')&&canWrite&&HASLIC?`<div><button class="lnk" data-act="adcItens" data-id="${x.id}">lançar itens ›</button></div>`:''}</td></tr>`).join('')}</tbody></table></div>`
     :`${emp('⚖️','Nenhum aditivo registrado','Acompanhe a solicitação, a aprovação e o prazo limite para envio de cada aditivo.',canWrite?'<button class="btn pri" data-act="adcN">+ Novo aditivo</button>':'')}`}
   <p class="meta">O aviso aparece aqui, no Início, em Prazos e alertas e no topo do painel alguns dias antes do prazo limite para envio (padrão: 7 dias; dá para mudar em cada aditivo). Os dias aprovados nos aditivos de prazo já entram no término do contrato.</p></div>`}
function editAdc(x){if(!canWrite){return}const b=x||{tipo:'custo',status:'Solicitado',aviso_dias:7,numero:((ADC||[]).reduce((m,r)=>Math.max(m,r.numero||0),0)+1)};
  const f=(id,lab,type,val,extra)=>type==='money'?`<label ${extra||''}>${lab}<span class="moneyw"><i>R$</i><input type="text" inputmode="decimal" class="money" id="${id}" value="${esc(moneyFmt(val))}" placeholder="0,00" autocomplete="off"></span></label>`
    :type==='int'?`<label ${extra||''}>${lab}<input type="text" inputmode="numeric" pattern="[0-9]*" class="int" id="${id}" value="${esc(val==null||val===''?'':String(Math.round(+val)))}" autocomplete="off"></label>`
    :`<label ${extra||''}>${lab}<input type="${type}" id="${id}" value="${esc(val??'')}"></label>`;
  openDlg(x?'Editar aditivo':'Novo aditivo',`<div class="fgrid">
    <label>Tipo<select id="adT"><option value="custo" ${b.tipo==='custo'?'selected':''}>Custo (valor)</option><option value="prazo" ${b.tipo==='prazo'?'selected':''}>Prazo (dias)</option></select></label>
    ${f('adN','Número do aditivo','int',b.numero)}
    <label class="w2">Objeto / motivo<input type="text" id="adO" value="${esc(b.objeto||'')}" placeholder="Ex.: acréscimo de rede de esgoto no PIT-02"></label>
    ${f('adDs','Data da solicitação','date',b.data_solicitacao)}
    <span class="adc-c">${f('adVs','Valor solicitado','money',b.valor_solicitado)}</span><span class="adc-p">${f('adPs','Dias solicitados','int',b.dias_solicitados)}</span>
    ${f('adDa','Data da aprovação','date',b.data_aprovacao)}
    <span class="adc-c">${f('adVa','Valor aprovado','money',b.valor_aprovado)}</span><span class="adc-p">${f('adPa','Dias aprovados','int',b.dias_aprovados)}</span>
    <span class="adc-p">${f('adNt','Novo término da execução (do termo aditivo)','date',b.novo_termino)}</span><span class="adc-p">${f('adNv','Nova vigência do contrato até','date',b.nova_vigencia)}</span>
    ${f('adPe','Prazo limite para envio','date',b.prazo_envio)}
    ${f('adAv','Avisar com quantos dias de antecedência','int',b.aviso_dias??7)}
    <label>Status<select id="adS">${ADST.map(t=>`<option ${t===b.status?'selected':''}>${t}</option>`).join('')}</select></label>
    ${f('adDe','Data do envio','date',b.data_envio)}
    <label class="w2">Observação<input type="text" id="adX" value="${esc(b.obs||'')}"></label></div>
    <p class="meta">Este quadro acompanha o andamento do pedido. Os itens e quantidades que mudam o contrato continuam em Financeiro › Aditivos e alterações.</p>`,
   `${x?'<button class="btn del" id="adDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="adC">Cancelar</button><button class="btn pri" id="adOk">Salvar</button>`);
  const tg=()=>{const c=$('adT').value==='custo';$('dbox').querySelectorAll('.adc-c').forEach(e=>e.hidden=!c);$('dbox').querySelectorAll('.adc-p').forEach(e=>e.hidden=c)};$('adT').onchange=tg;tg();
  $('adS').onchange=()=>{if($('adS').value==='Enviado'&&!$('adDe').value)$('adDe').value=today();if($('adS').value==='Aprovado'&&!$('adDa').value)$('adDa').value=today()};
  $('adC').onclick=closeDlg;if($('adDel'))$('adDel').onclick=async()=>{if(!confirmDel($('adDel')))return;if(await dbDel('aditivos_ctrl',x.id)){closeDlg();refreshSec()}};
  $('adOk').onclick=async()=>{const t=$('adT').value,num=v=>{v=String(v).replace(/\D/g,'');return v===''?null:parseInt(v,10)},mon=id=>moneyParse($(id).value),ds=$('adDs').value;if(!ds){banner('Informe a data da solicitação.');return}
    const row={tipo:t,numero:num($('adN').value),objeto:$('adO').value.trim(),data_solicitacao:ds,valor_solicitado:t==='custo'?mon('adVs'):null,dias_solicitados:t==='prazo'?num($('adPs').value):null,
      data_aprovacao:$('adDa').value||null,valor_aprovado:t==='custo'?mon('adVa'):null,dias_aprovados:t==='prazo'?num($('adPa').value):null,novo_termino:t==='prazo'?($('adNt').value||null):null,nova_vigencia:t==='prazo'?($('adNv').value||null):null,prazo_envio:$('adPe').value||null,aviso_dias:num($('adAv').value)??7,
      status:$('adS').value,data_envio:$('adDe').value||null,obs:$('adX').value.trim(),por:ME,em:Date.now(),obra:OID};
    if(await dbSave('aditivos_ctrl',x?{...row,id:x.id}:{...row,id:uuid()},!x)){closeDlg();refreshSec()}}}
let HOPEN=null;
function ring(p,sz){const r=42,c=2*Math.PI*r;return `<svg viewBox="0 0 100 100" width="${sz||120}" height="${sz||120}" class="ring" role="img" aria-label="${p}%"><circle cx="50" cy="50" r="${r}" class="rt"/><circle cx="50" cy="50" r="${r}" class="rv" stroke-dasharray="${(c*p/100).toFixed(1)} ${c.toFixed(1)}" transform="rotate(-90 50 50)"/><text x="50" y="54" text-anchor="middle">${p}%</text></svg>`}
// blocos "o que fazer agora": número grande; o detalhe abre ao tocar
function hTiles(){if(!ROLE)return'';const all=ncList(),ab=all.filter(ncIsOpen),byPr=(a,b)=>(a.prazo||'9999').localeCompare(b.prazo||'9999');
  const row=n=>`<li><button data-go="nc:${esc(n.setor)}|${esc(n.servico)}|${esc(n.item)}"><span><b>${ncNum(n)}</b> ${esc(byId[n.setor]?.n||'')}<small>${esc(n.descricao||'')}</small></span><span class="pvz ${ncLate(n)?'late':''}">${n.prazo?(ncLate(n)?'venceu '+fmtD(n.prazo):'até '+fmtD(n.prazo)):'sem prazo'}</span></button></li>`;
  let T;
  if(isEmp()){const L=ab.filter(n=>n.status!=='Corrigida').sort(byPr),C=ab.filter(n=>n.status==='Corrigida');
    T=[['cor','🛠️','Para corrigir',L.length,L.some(ncLate)?'bad':'',L.length?`<ul class="pvl">${L.map(row).join('')}</ul>`:''],
       ['env','⏳','Aguardando o fiscal',C.length,'',C.length?`<ul class="pvl">${C.map(row).join('')}</ul>`:'']]}
  else{const C=ab.filter(n=>n.status==='Corrigida'),V=ab.filter(n=>n.status!=='Corrigida'&&ncLate(n)).sort(byPr),and=SECTORS.filter(x=>info(x).sit==='and').sort((a,b)=>info(b).pct-info(a).pct),ag=agenda().filter(a=>dDays(a.d)<=7);
    T=[['conf','✅','Correções para conferir',C.length,C.length?'warn':'',C.length?`<ul class="pvl">${C.map(row).join('')}</ul>`:''],
       ['venc','⏰','NCs vencidas',V.length,V.length?'bad':'',V.length?`<ul class="pvl">${V.map(row).join('')}</ul>`:''],
       ['and','🚧','Frentes em andamento',and.length,'',and.length?`<ul class="pvl">${and.slice(0,12).map(x=>`<li><button data-go="amb:${esc(x.id)}"><span><b>${esc(x.n)}</b><small>${esc(viewName(x.v))}${info(x).et?' · próximo: '+esc(info(x).et.n):''}</small></span><span class="pvz">${info(x).pct}%</span></button></li>`).join('')}</ul>`:''],
       ['prz','📅','Prazos em 7 dias',ag.length,ag.some(a=>dDays(a.d)<0)?'bad':ag.length?'warn':'',`${ag.length?`<ul class="agl">${ag.map(agRow).join('')}</ul>`:''}<button class="lnk" data-go="sec:prazos">Ver agenda completa ›</button>`]]}
  if(HOPEN&&!T.some(t=>t[0]===HOPEN&&t[3]))HOPEN=null;const op=T.find(t=>t[0]===HOPEN);
  return `<div class="htiles">${T.map(([k,ic,n,v,cl])=>`<button class="htile ${cl} ${HOPEN===k?'on':''}" data-act="hTile" data-id="${k}" ${v?'':'disabled'}><span class="hti">${ic}</span><b>${v}</b><span>${n}</span></button>`).join('')}</div>${op?`<div class="pcard hdet">${op[5]}</div>`:''}`}
function metros(){const L=SECTORS.filter(x=>x.m>0);if(!L.length)return'';
  const rows=SVC.map(v=>{let t=0,ok=0,nc=0;L.forEach(x=>{if(!svcsOf(x).includes(v))return;const st=svcStat(x,v);if(st.st==='NA')return;t+=x.m;if(st.st==='C')ok+=x.m;else if(st.nc)nc+=x.m});return{v,t,ok,nc}}).filter(r=>r.t);
  const f=n=>Math.round(n).toLocaleString('pt-BR');
  return `<div class="pcard"><h2>Redes e frentes lineares</h2><ul class="hbars">${rows.map(r=>{const p=Math.round(r.ok/r.t*100);return `<li><span class="hbn">${esc(r.v.n)}</span><span class="hbv"><b>${f(r.ok)}</b> / ${f(r.t)} m</span><span class="hbb"><i style="width:${(r.ok/r.t*100).toFixed(1)}%"></i>${r.nc?`<i class="nc" style="width:${(r.nc/r.t*100).toFixed(1)}%"></i>`:''}</span></li>`}).join('')}</ul></div>`}
function prox7(){if(!ROLE||isEmp())return '';const L=agenda().filter(a=>{const d=dDays(a.d);return d<=7}).slice(0,8);
  return `<div class="pcard"><h2>📅 Próximos 7 dias${L.length?` <span class="count${L.some(a=>dDays(a.d)<0)?' bad':''}">${L.length}</span>`:''} <button class="btn sm" data-go="sec:prazos" style="float:right">Ver agenda ›</button></h2>${L.length?`<ul class="p7">${L.map(a=>{const d=dDays(a.d),c=d<0?'late':d<=2?'soon':'';return `<li class="${c}"><button data-go="${esc(a.go)}"><span class="p7d"><b>${fmtD(a.d).slice(0,5)}</b><small>${d<0?`venceu há ${-d} d`:d===0?'hoje':d===1?'amanhã':`em ${d} d`}</small></span><span class="p7t"><em>${esc(a.k)}</em>${esc(a.t)}</span></button></li>`}).join('')}</ul>`:emp('✅','Nada vencendo nos próximos 7 dias','')}</div>`}
function secInicio(){const ab=ncList().filter(ncIsOpen);let lib=0;SECTORS.forEach(s=>{const i=info(s);if(i.sit==='lib'||i.sit==='rec')lib++});
  let t=0,ok=0;SECTORS.forEach(s=>{const I=info(s);t+=I.t;ok+=I.c+I.na});const pct=t?Math.round(ok/t*100):0,fim=contractEnd();
  const med=(MEDS||[]).reduce((a,m)=>a+(+m.valor||(m.linhas||[]).reduce((x,l)=>x+(+l.med||0)*(+l.pu||0),0)),0);
  try{localStorage.setItem('res_'+OID,JSON.stringify({pct,lib,n:SECTORS.length,nc:ab.length,fim:fim||null,tot:window.LICIT?adtResumo().TA:null,at:Date.now()}))}catch(e){}
  setTimeout(ncOutras,0);
  const dF=fim?dDays(fim):null,late=ab.filter(ncLate).length;
  const stat=(ic,v,l,sub,cl)=>`<div class="hst ${cl||''}"><span class="hsi">${ic}</span><b>${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  const cu=capaUrl(),hero=`<div class="hhero${cu?' hcapa':''}"${cu?` style="--capa:url('${esc(cu)}')"`:''}>${canWrite&&!APP?`<button class="hcapab" data-act="capa" title="${cu?'Trocar':'Colocar'} a foto de capa da obra">📷 ${cu?'Trocar foto':'Foto de capa'}</button>`:''}<div class="hh-ring">${ring(pct,132)}<span>dos itens<br>liberados</span></div>
    <div class="hh-main"><span class="hh-k">${esc((O.etiquetas||[])[0]||'Obra')}</span><h2>${esc(O.tituloCurto||O.titulo)}</h2>
     <div class="hh-stats">${stat('🏠',`${lib}<em>/${SECTORS.length}</em>`,SECTORS.some(x=>x.m)?'frentes liberadas':'ambientes liberados')}
      ${stat('⚠️',ab.length,'NCs abertas',late?`${late} vencida${late>1?'s':''}`:'',ab.length?'bad':'ok')}
      ${window.LICIT&&ROLE?stat('💰',Math.round(med/LICIT.total*100)+'%','medido',brl(med).replace(/,\d\d$/,'')):''}
      ${fim?stat('🏁',fmtD(fim).slice(0,5)+'<em>/'+fmtD(fim).slice(8)+'</em>','término',dF<0?`atrasado ${-dF} dias`:`faltam ${dF} dias`,dF<0?'bad':dF<=30?'warn':''):''}</div></div></div>`;
  const outras=OBRAS.filter(o=>o.id!==OID);
  return sqlWarn()+hero+hTiles()+adcAlerta()+
   `<div class="pgrid"><div class="pcard"><h2>Por área</h2><ul class="hbars">${VIEWS.map(v=>{const st=viewStat(v.id);return `<li><button data-go="view:${v.id}"><span class="hbn">${esc(v.n)}${st.nc?` <em class="hnc">${st.nc} NC</em>`:''}</span><span class="hbv"><b>${st.pct}%</b></span><span class="hbb"><i style="width:${st.pct}%"></i></span></button></li>`}).join('')}</ul></div>
    <div class="pcard"><h2>Evolução</h2><p class="meta" style="margin:-4px 0 6px">% dos itens do mapa liberados (C ou NA) ao longo da obra</p><div class="fig" id="evo"><svg></svg></div><p class="meta" id="evoNote" style="margin:6px 0 0"></p></div></div>`+prox7()+metros()+
   (outras.length||isAdm()?`<div class="pcard"><h2>Outras obras${isAdm()&&HASOBRA?' <button class="btn sm" data-act="obraN" style="float:right">+ Nova obra</button>':''}</h2><div class="hobras">${outras.map(o=>{const r=obRes(o.id);return `<a class="hob" href="?obra=${o.id}">${ring(r?r.pct:0,58)}<span><b>${esc(o.n)}</b><small>${r?`${r.lib}/${r.n} liberados · <span data-ncobra="${o.id}">${r.nc}</span> NC`:`<span data-ncobra="${o.id}">…</span> NC · abra para atualizar`}</small></span><i>›</i></a>`}).join('')}</div></div>`:'')}

// ---------- Qualidade e NCs ----------
let QV=null,QNC='ab';
let MBQ=null;
function bmOverHtml(){const M=medBM();if(!M)return '';const C={},L=[],LN=O.locn||{casa01:'Casa 01',casa02:'Casa 02',casa03:'Casa 03',areaexterna:'Área externa'};
  Object.entries(M.loc).forEach(([k,r])=>{if(!r.c||!r.m)return;const [loc,app]=k.split('|'),pm=r.m/r.c,pl=pctOf(loc,app,C)||0;if(pm-pl>0.1)L.push({loc,app,pm,pl,m:r.m})});
  L.sort((a,b)=>(b.pm-b.pl)-(a.pm-a.pl));
  return `<p class="meta" style="margin:10px 0 0">Medido (BM) = valor dos boletins de medição nos itens da planilha ligados ao serviço, sobre o valor do contrato desses itens. Mostra o avanço financeiro; não libera nada na FVS.</p>
   ${L.length?`<div class="bmov"><b>⚠ Medido acima do liberado no mapa (diferença maior que 10 pontos)</b><table class="dt"><thead><tr><th>Local</th><th>Serviço</th><th class="num">Medido (BM)</th><th class="num">Liberado (FVS)</th><th class="num">Valor medido</th></tr></thead><tbody>${L.map(x=>`<tr><td>${esc(LN[x.loc]||x.loc)}</td><td>${esc(svcName(x.app))}</td><td class="num"><b>${Math.round(x.pm*100)}%</b></td><td class="num">${Math.round(x.pl*100)}%</td><td class="num">${brl(x.m)}</td></tr>`).join('')}</tbody></table><p class="meta" style="margin:6px 0 0">Não é necessariamente erro: parte do valor pode ser de etapas anteriores ao acabamento (ex.: contrapiso no serviço de piso). Vale conferir na próxima vistoria.</p></div>`:''}`}
function secQual(){QV=QV||view;const all=ncList(),L={ab:all.filter(ncIsOpen),cor:all.filter(n=>n.status==='Corrigida'),late:all.filter(n=>ncIsOpen(n)&&ncLate(n)),res:all.filter(n=>n.status==='Resolvida')};
  const sv=SVC.map(v=>{let c=0,nc=0,na=0,t=0;SECTORS.forEach(s=>{if(!svcsOf(s).includes(v))return;const x=svcStat(s,v);c+=x.c;nc+=x.nc;na+=x.na;t+=x.t});return{v,c,nc,na,t}}).filter(x=>x.t);
  const recs=Object.values(REC).filter(r=>byId[r.setor]);
  const act=(canWrite?`<button class="btn" data-act="vis">Modo vistoria</button><button class="btn" data-act="lote">Liberar em lote</button>`:'')+(ROLE?`<button class="btn" data-act="ter">Termo de recebimento</button><button class="btn" data-act="xls">Planilha FVS (Excel)</button><button class="btn" data-act="pkg">Pacote para o processo</button>`:'')+`<button class="btn pri" data-act="rel">Relatórios</button>`;
  return shead('Qualidade e NCs','Liberação por serviço, não conformidades e recebimentos.',act)+
   `<div class="pcard"><h2>Liberação por serviço (obra toda)</h2>${(()=>{MBQ=medBM();return ''})()}<table class="svt svq${MBQ?' bmq':''}"><thead><tr><th>Serviço</th><th>Liberação</th><th>Liberado (FVS)</th>${MBQ?'<th>Medido (BM)</th>':''}<th>NCs abertas</th></tr></thead><tbody>${sv.map(x=>{const p=Math.round((x.c+x.na)/x.t*100),w=n=>(n/x.t*100).toFixed(1)+'%';return `<tr><td>${ixOf(x.v)}. ${esc(x.v.n)}</td><td class="svb"><div class="mini"><span style="width:${w(x.c)};background:var(--c)"></span><span style="width:${w(x.na)};background:var(--na)"></span><span style="width:${w(x.nc)};background:var(--nc)"></span></div></td><td class="num">${p}%</td>${MBQ?(()=>{const b=MBQ.svc[x.v.id];const bp=b&&b.c?b.m/b.c:null;return `<td class="num">${bp==null?'<span class="meta">sem itens</span>':bp>0?`<b class="${bp*100-p>10?'bmover':''}">${Math.round(bp*100)}%</b>`:'<span class="meta">0%</span>'}</td>`})():''}<td class="num">${x.nc?`<b style="color:var(--nc)">${x.nc} NC</b>`:'<span class="meta">—</span>'}</td></tr>`}).join('')}</tbody></table>${bmOverHtml()}</div>
   <div class="pcard"><h2>Desempenho da empreiteira <button class="btn sm" data-act="desP" style="float:right">Imprimir</button></h2>${desempHtml()}</div>
   <div class="pcard"><h2>Não conformidades</h2><div class="ncf">${[['ab','Abertas'],['cor','Corrigidas · conferir'],['late','Vencidas'],['res','Resolvidas']].map(([k,n])=>`<button data-act="nct" data-id="${k}" aria-pressed="${QNC===k}">${n} (${L[k].length})</button>`).join('')}</div>
    ${L[QNC].length?`<div class="tw"><table class="dt ncq"><thead><tr><th>Nº</th><th>Ambiente</th><th>Item</th><th>Descrição</th><th>Responsável</th><th>Prazo</th><th>Retido</th><th>Status</th></tr></thead><tbody>${L[QNC].map(n=>`<tr data-go="nc:${esc(n.setor)}|${esc(n.servico)}|${esc(n.item)}" class="rowlink"><td><b>${ncNum(n)}</b></td><td>${esc(byId[n.setor].n)}<div class="meta">${esc(viewName(byId[n.setor].v))}</div></td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao||'')}</td><td>${esc(n.responsavel||'—')}</td><td class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</td><td class="num">${window.LICIT&&ncIsOpen(n)?(ncValor(n)?brl(ncValor(n)):`<span class="meta">já retido na ${ncNum(ncRetPrim(n))}</span>`):'—'}</td><td>${esc(n.status)}</td></tr>`).join('')}</tbody></table></div>`:emp('✅','Nenhuma NC nesta lista','')}</div>
   <div class="pcard"><h2>Serviço × Ambiente <select id="qvSel" class="insel">${VIEWS.map(v=>`<option value="${v.id}" ${v.id===QV?'selected':''}>${esc(v.n)}</option>`).join('')}</select></h2><p class="meta">Toque numa célula para abrir o ambiente no serviço. "—" = serviço não existe no ambiente.</p>${svcMatrix(QV)}</div>
   <div class="pcard"><h2>Recebimentos (${recs.length})</h2>${recs.length?`<table class="dt"><thead><tr><th>Ambiente</th><th>Data</th><th>Fiscal</th><th>Empreiteira</th></tr></thead><tbody>${recs.map(r=>`<tr><td>${esc(byId[r.setor].n)}</td><td>${fmtD(r.data)}</td><td>${esc(r.fiscal_nome||'')}</td><td>${esc(r.emp_nome||'')}</td></tr>`).join('')}</tbody></table>`:emp('🏁','Nenhum ambiente recebido ainda','O recebimento é feito na ficha do ambiente, depois de todos os serviços liberados.')}</div>`}

// ---------- Financeiro ----------
let FTAB='med';const FTABS=[['med','Medições'],['cron','Cronograma'],['reaj','Reajuste'],['ret','Retido por NC'],['abc','Curva ABC'],['qtd','Quantidades e equipe']];
function applyFt(){document.querySelectorAll('#pBody [data-ft]').forEach(e=>e.classList.toggle('ftoff',e.dataset.ft!==FTAB));document.querySelectorAll('#pBody [data-act="ftab"]').forEach(b=>b.setAttribute('aria-selected',b.dataset.id===FTAB))}
function secFin(){const act=(canWrite?`<button class="btn" data-act="med">Novo boletim de medição</button>`:'')+(ROLE?`<button class="btn" data-act="pkg">Pacote para o processo</button>`:'')+`<button class="btn" data-go="sec:aditivos">Aditivos ›</button>`;
  const meds=(MEDS||[]).slice().reverse();
  return shead('Financeiro','Cronograma, medições, valor retido por NC, curva ABC e equipe.',act)+
   `<div class="ftabs" role="tablist">${FTABS.map(([k,n])=>`<button role="tab" data-act="ftab" data-id="${k}" aria-selected="${FTAB===k}">${n}</button>`).join('')}</div>`+
   (meds.length?`<div class="pcard" data-ft="med"><h2>Boletins de medição (${meds.length})</h2><table class="dt"><thead><tr><th>Nº</th><th>Período</th><th>Emissão</th><th class="num">Valor medido</th></tr></thead><tbody>${meds.map(m=>`<tr><td><b>${m.numero??'—'}</b></td><td>${m.ini?fmtD(m.ini)+' a '+fmtD(m.fim):fmtD(m.data)}</td><td>${fmtD(m.data)}</td><td class="num">${brl((m.linhas||[]).reduce((x,l)=>x+(+l.med||0)*(+l.pu||0),0))}</td></tr>`).join('')}</tbody></table><p class="meta" style="margin-top:8px">Para abrir, imprimir ou editar um boletim, use "Novo boletim de medição" (a lista de boletins anteriores fica no topo da janela).</p></div>`:'')+
   `<div class="pcard" data-ft="reaj"><h2>Reajuste</h2>${reajHtml()}</div><div class="pcard" data-ft="cron"><h2>📈 Previsão de conclusão</h2><div id="prevBox"><div class="skel"><i></i><i></i></div></div></div><div class="pcard" data-ft="cron"><h2>Cronograma da licitação × realizado</h2><div id="cronBox"><div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div></div></div><div id="finBox"></div>`}

// ---------- Projetos ----------
const DISC=['Arquitetura','Estrutura','Fundações','Elétrica','Hidrossanitário','Incêndio (PPCI)','Climatização','Cabeamento / CFTV','SPDA','Paisagismo','Orçamento / memorial','Outros'];
let PRJOBS=false,PRJD='',PRJQ='';
function secPrj(){const all=PRJ||[],q=PRJQ.trim().toLowerCase();
  const vis=all.filter(p=>(PRJOBS||!p.obsoleta)&&(!PRJD||p.disciplina===PRJD)&&(!q||(p.codigo+' '+p.titulo).toLowerCase().includes(q)));
  const by={};vis.forEach(p=>(by[p.disciplina]=by[p.disciplina]||[]).push(p));const di=d=>{const k=DISC.indexOf(d);return k<0?999:k},ds=Object.keys(by).sort((a,b)=>di(a)-di(b)||a.localeCompare(b));
  const cnt=d=>all.filter(p=>!p.obsoleta&&p.disciplina===d).length;
  const nfix=all.filter(p=>p.fixo).length;
  return shead('Projetos','Pranchas e documentos de projeto por disciplina e revisão. Ao enviar uma revisão nova, a anterior vira obsoleta.',canWrite?`<button class="btn pri" data-act="prj">+ Enviar prancha</button>`:'')+sqlWarn()+
   (nfix&&isAdm()?`<div class="pcard prjmig"><b>${nfix} prancha(s) do kit estão em uma pasta pública do site.</b><p class="meta">Mova para a área privada do banco: só a equipe da obra poderá abrir. Depois disso, apague os arquivos GOVPE-… do repositório no GitHub.</p><button class="btn pri" data-act="prjMig">Mover para a área privada</button> <span id="prjMigS" class="meta"></span></div>`:'')+
   `<div class="pcard"><div class="ncf"><button data-act="prjd" data-id="" aria-pressed="${!PRJD}">Todas (${all.filter(p=>!p.obsoleta).length})</button>${[...DISC,...[...new Set(all.map(p=>p.disciplina))].filter(d=>d&&!DISC.includes(d))].filter(cnt).map(d=>`<button data-act="prjd" data-id="${esc(d)}" aria-pressed="${PRJD===d}">${esc(d)} (${cnt(d)})</button>`).join('')}</div>
    <div class="prjbar"><input type="search" id="prjQ" placeholder="Buscar por código ou título" value="${esc(PRJQ)}"><label class="chk"><input type="checkbox" data-act="obs" ${PRJOBS?'checked':''}> Mostrar revisões obsoletas</label></div>
    ${ds.length?ds.map(d=>`<h3 class="dh">${esc(d)}</h3><table class="dt prjt"><colgroup><col style="width:160px"><col><col style="width:70px"><col style="width:105px"><col style="width:105px"><col style="width:110px">${canWrite?'<col style="width:200px">':''}</colgroup><thead><tr><th>Código</th><th>Título</th><th>Rev.</th><th>Data</th><th>Situação</th><th>Arquivo</th>${canWrite?'<th></th>':''}</tr></thead><tbody>${by[d].map(p=>`<tr class="${p.obsoleta?'obs':''}"><td><b>${esc(p.codigo||'—')}</b></td><td>${esc(p.titulo)}${p.obs?`<div class="meta">${esc(p.obs)}</div>`:''}</td><td>${esc(p.revisao||'—')}</td><td>${fmtD(p.data)||'—'}</td><td>${p.obsoleta?'<span class="tag tg">obsoleta</span>':'<span class="tag tok">vigente</span>'}</td><td>${fileBtn(p.arquivo)}</td>${canWrite?`<td class="ra">${p.fixo?'<span class="meta">do kit</span>':(p.obsoleta?'':`<button class="btn sm" data-act="prjR" data-id="${p.id}">Nova revisão</button>`)+`<button class="btn sm" data-act="prjE" data-id="${p.id}">Editar</button>`}</td>`:''}</tr>`).join('')}</tbody></table>`).join('')
      :`<p class="meta">${all.length?'Nada encontrado com esse filtro.':'Nenhuma prancha enviada ainda.'+(canWrite?' Use “+ Enviar prancha” para subir os PDFs do projeto.':'')}</p>`}</div>
   <div class="pcard"><h2>Plantas do mapa</h2><p class="meta">Plantas desenhadas a partir dos DWG, usadas na liberação dos serviços.</p><div class="ncf">${VIEWS.map(v=>`<button data-go="view:${v.id}">${esc(v.n)} ›</button>`).join('')}</div></div>`}
$('painel').addEventListener('input',e=>{if(e.target.id==='prjQ'){PRJQ=e.target.value;clearTimeout(secPrj.t);secPrj.t=setTimeout(()=>{const p=e.target.selectionStart;renderSection().then(()=>{const i=$('prjQ');if(i){i.focus();i.setSelectionRange(p,p)}})},350)}});
async function migPrj(btn){const fx=(PRJ||[]).filter(p=>p.fixo);if(!fx.length||!isAdm())return;btn.disabled=true;let ok=0;
  for(const p of fx){$('prjMigS').textContent=`Movendo ${ok+1} de ${fx.length}: ${p.codigo}…`;
    try{const r=await fetch(p.arquivo.slice(5),{cache:'no-store'});if(!r.ok)throw new Error('arquivo não encontrado ('+r.status+')');const bl=await r.blob();
      const f=new File([bl],p.arquivo.split('/').pop(),{type:bl.type||'application/pdf'});const path=await upDoc(f,'projetos');if(!path)break;
      if(await dbSave('projetos',{id:uuid(),disciplina:p.disciplina,codigo:p.codigo,titulo:p.titulo,revisao:p.revisao||'',data:p.data||null,arquivo:path,tamanho:f.size,obs:p.obs||'',obsoleta:false,por:ME,em:Date.now(),obra:OID},true))ok++;else break}
    catch(e){banner('Não foi possível mover '+p.codigo+': '+e.message);break}}
  banner(ok===fx.length?`Pronto: ${ok} pranchas na área privada. Agora apague os arquivos GOVPE-… do repositório no GitHub.`:`${ok} de ${fx.length} pranchas movidas. Tente de novo para continuar.`);refreshSec()}
function editPrj(p,rev){if(!canWrite)return;const nw=!p||rev;const b=p||{};
  openDlg(rev?'Nova revisão da prancha':p?'Editar prancha':'Enviar prancha',`<div class="fgrid">
   <label>Disciplina${selOutro('pjD',DISC,b.disciplina,'Arquitetura')}</label>
   <label>Código da prancha<input type="text" id="pjC" value="${esc(b.codigo||'')}" placeholder="Ex.: ARQ-04"></label>
   <label class="w2">Título<input type="text" id="pjT" value="${esc(b.titulo||'')}" placeholder="Ex.: Planta baixa — Casas 01, 02 e 03"></label>
   <label>Revisão<input type="text" id="pjR" value="${rev?'':esc(b.revisao||'')}" placeholder="Ex.: R03"></label>
   <label>Data<input type="date" id="pjDt" value="${rev?today():esc(b.data||today())}"></label>
   <label class="w2">Arquivo (PDF, DWG ou imagem)${!nw&&b.arquivo?' — deixe vazio para manter o atual':''}<input type="file" id="pjF" accept=".pdf,.dwg,.dxf,image/*"></label>
   <label class="w2">Observação<input type="text" id="pjO" value="${rev?'':esc(b.obs||'')}"></label>
   ${p&&!rev?`<label class="chk w2"><input type="checkbox" id="pjX" ${b.obsoleta?'checked':''}> Obsoleta (substituída por outra revisão)</label>`:''}</div>
   ${rev?`<p class="meta" style="margin:0">A revisão ${esc(b.revisao||'anterior')} será marcada como obsoleta.</p>`:''}`,
   `${p&&!rev?'<button class="btn del" id="pjDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="pjCc">Cancelar</button><button class="btn pri" id="pjOk">Salvar</button>`);
  $('pjCc').onclick=closeDlg;if($('pjDel'))$('pjDel').onclick=async()=>{if(!confirmDel($('pjDel')))return;if(await dbDel('projetos',p.id)){closeDlg();refreshSec()}};
  $('pjOk').onclick=async()=>{const T=$('pjT').value.trim();if(!T){$('pjT').focus();return}const f=$('pjF').files[0];if(nw&&!f){banner('Escolha o arquivo da prancha.');return}
    $('pjOk').disabled=true;$('pjOk').textContent='Enviando…';let path=b.arquivo||null,size=b.tamanho||null;
    if(f){path=await upDoc(f,'projetos');size=f.size;if(!path){$('pjOk').disabled=false;$('pjOk').textContent='Salvar';return}}
    const row={disciplina:valOutro('pjD'),codigo:$('pjC').value.trim(),titulo:T,revisao:$('pjR').value.trim(),data:$('pjDt').value||null,arquivo:path,tamanho:size,obs:$('pjO').value.trim(),obsoleta:p&&!rev?$('pjX').checked:false,por:ME,em:Date.now(),obra:OID};
    let ok;if(nw){row.id=uuid();ok=await dbSave('projetos',row,true);
      if(ok&&row.codigo){for(const o of (PRJ||[]).filter(x=>!x.fixo&&!x.obsoleta&&x.codigo&&x.codigo.toLowerCase()===row.codigo.toLowerCase()&&x.disciplina===row.disciplina))await dbSave('projetos',{id:o.id,obsoleta:true})}}
    else{row.id=p.id;ok=await dbSave('projetos',row)}
    if(ok){closeDlg();refreshSec();banner('Prancha salva.');setTimeout(()=>banner(''),3000)}else{$('pjOk').disabled=false;$('pjOk').textContent='Salvar'}}}
function confirmDel(btn){if(btn.classList.contains('arm'))return true;btn.classList.add('arm');btn.textContent='Toque de novo para excluir';setTimeout(()=>{btn.classList.remove('arm');btn.textContent='Excluir'},3500);return false}

// ---------- Diário de obra ----------
const OBRA_LL=O.coords||[-8.112,-35.015];let WX=null;
async function loadWeather(){const b=$('wxBox');if(!b)return;if(WX){b.innerHTML=wxHtml(WX);return}
  try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${OBRA_LL[0]}&longitude=${OBRA_LL[1]}&current=temperature_2m,precipitation,weather_code,wind_speed_10m&daily=precipitation_sum,precipitation_probability_max,temperature_2m_max,temperature_2m_min,weather_code&timezone=America%2FRecife&forecast_days=3`);
    WX=await r.json();if($('wxBox'))$('wxBox').innerHTML=wxHtml(WX)}catch(e){b.innerHTML='<p class="meta">Previsão do tempo indisponível (sem internet).</p>'}}
const WXN=c=>c==null?'—':c===0?'Céu limpo':c<=3?'Parcialmente nublado':c<=48?'Nublado / névoa':c<=57?'Garoa':c<=67?'Chuva':c<=82?'Pancadas de chuva':c<=99?'Trovoadas':'—';
const WXI=c=>c==null?'🌡️':c===0?'☀️':c<=3?'⛅':c<=48?'☁️':c<=67?'🌧️':c<=82?'🌦️':'⛈️';
function wxHtml(w){if(!w||!w.daily)return'<p class="meta">Previsão indisponível.</p>';const d=w.daily,c=w.current||{};
  return `<div class="wx"><div class="wxn"><span class="wxi">${WXI(c.weather_code)}</span><div><b>${Math.round(c.temperature_2m)}°C · ${WXN(c.weather_code)}</b><div class="meta">Agora na obra · vento ${Math.round(c.wind_speed_10m||0)} km/h</div></div></div>
   ${d.time.map((t,i)=>`<div class="wxd"><b>${i===0?'Hoje':i===1?'Amanhã':fmtD(t).slice(0,5)}</b><span>${WXI(d.weather_code[i])} ${Math.round(d.temperature_2m_min[i])}–${Math.round(d.temperature_2m_max[i])}°C</span><span class="meta">Chuva ${d.precipitation_probability_max[i]??'—'}% · ${(d.precipitation_sum[i]||0).toFixed(1).replace('.',',')} mm</span></div>`).join('')}</div>
   <p class="meta" style="margin:6px 0 0">Fonte: Open-Meteo. Use como referência para o campo "Tempo" do RDO.</p>`}
function galList(){const d0=Date.now()-14*864e5;return CMS.filter(c=>c.f&&c.at>=d0&&byId[c.s]&&photoUrl(c.f)).sort((a,b)=>b.at-a.at)}
function secDiario(){const R=RDOS||[],tot=r=>(r.efetivo||[]).reduce((a,e)=>a+(+e.n||0),0);const G=galList(),days={};G.forEach(c=>{const k=new Date(c.at).toDateString();(days[k]=days[k]||[]).push(c)});
  return shead('Diário de obra','RDO do dia, efetivo, clima e fotos recentes.',canWrite?`<button class="btn pri" data-act="rdo">RDO de hoje</button><button class="btn" data-act="res">Resumo do dia</button>`:`<button class="btn" data-act="res">Resumo do dia</button>`)+
   `<div class="pgrid"><div class="pcard"><h2>Tempo na obra</h2><div id="wxBox"><div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div></div></div>
    <div class="pcard"><h2>Últimos RDOs</h2>${R.length?`<table class="dt"><thead><tr><th>Nº</th><th>Data</th><th>Tempo</th><th class="num">Efetivo</th><th></th></tr></thead><tbody>${R.slice(0,12).map(r=>`<tr><td><b>${String(r.numero||0).padStart(3,'0')}</b></td><td>${fmtD(r.data)}</td><td>${esc(r.clima_manha||'—')} / ${esc(r.clima_tarde||'—')}</td><td class="num">${tot(r)}</td><td class="ra"><button class="btn sm" data-act="rdo" data-id="${esc(r.data)}">Abrir</button>${rdoOk(r)?`<button class="btn sm" data-act="rdoP" data-id="${r.id}">Imprimir</button>`:'<span class="meta" title="Faltam assinaturas">rascunho</span>'}${canWrite?`<button class="btn sm del" data-act="rdoX" data-id="${r.id}" title="Excluir este RDO">Excluir</button>`:''}</td></tr>`).join('')}</tbody></table>`:emp('📓','Nenhum RDO ainda','Registre o diário de hoje: clima, efetivo, atividades e ocorrências.',canWrite?'<button class="btn pri" data-act="rdo">Registrar o RDO de hoje</button>':'')}</div></div>
   <div class="pcard"><h2>Fotos dos últimos 14 dias (${G.length})</h2>${G.length?`<div class="dgrid">${Object.entries(days).map(([k,L])=>`<div class="dday"><div class="ddh"><b>${new Date(L[0].at).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})}</b><span>${new Date(L[0].at).toLocaleDateString('pt-BR',{weekday:'short'}).replace('.','')} · ${L.length} foto${L.length>1?'s':''}</span></div><div class="dph">${L.map(c=>`<button class="th" data-act="lb" data-id="${esc(c.id)}" title="${esc(byId[c.s].n+' — '+label(c.v,c.i))}"><img src="${esc(photoUrl(c.f))}" alt="" loading="lazy"><span>${esc(byId[c.s].n)}</span></button>`).join('')}</div></div>`).join('')}</div>`:emp('📷','Nenhuma foto nos últimos 14 dias','As fotos tiradas no mapa aparecem aqui, separadas por dia.')}</div>`}

// ---------- Prazos e alertas ----------
function secPrazos(){const A=agenda(),late=A.filter(a=>dDays(a.d)<0),w=A.filter(a=>{const d=dDays(a.d);return d>=0&&d<=7}),m=A.filter(a=>{const d=dDays(a.d);return d>7&&d<=30}),l=A.filter(a=>dDays(a.d)>30);
  const grp=(t,L,c)=>L.length?`<div class="pcard"><h2 class="${c||''}">${t} (${L.length})</h2><ul class="agl">${L.map(agRow).join('')}</ul></div>`:'';
  return shead('Prazos e alertas','Junta automaticamente os prazos das NCs, das comunicações, a validade de ensaios e laudos, as medições e o término do contrato. Prazos avulsos (ART, seguro, licenças, alvará) podem ser incluídos à mão.',canWrite?`<button class="btn pri" data-act="prz">+ Prazo</button>`:'')+sqlWarn()+
   (CFG.inicio?'':`<div class="pcard warn">Informe a <b>data de início da obra</b> no Financeiro (cronograma) para calcular as medições e o término do contrato.</div>`)+
   (A.length?grp('Vencidos',late,'late')+grp('Próximos 7 dias',w,'soon')+grp('De 8 a 30 dias',m)+grp('Depois de 30 dias',l):'<div class="pcard">'+emp('📅','Nenhum prazo registrado','Cadastre vencimentos de garantia, licenças e outros prazos para receber o aviso a tempo.',canWrite?'<button class="btn pri" data-act="prz">+ Novo prazo</button>':'')+'</div>')}
const PRZT=['ART / RRT','Seguro-garantia','Licença / alvará','Vistoria Bombeiros','Concessionária','Reunião','Entrega','Outro'];
function editPrazo(x){if(!canWrite)return;const b=x||{};
  openDlg(x?'Editar prazo':'Novo prazo',`<div class="fgrid"><label class="w2">Descrição<input type="text" id="pzT" value="${esc(b.titulo||'')}" placeholder="Ex.: Vencimento do seguro-garantia"></label>
   <label>Data<input type="date" id="pzD" value="${esc(b.data||'')}"></label><label>Tipo${selOutro('pzK',PRZT,b.tipo)}</label>
   <label class="w2">Observação<input type="text" id="pzO" value="${esc(b.obs||'')}"></label>${x?`<label class="chk w2"><input type="checkbox" id="pzF" ${b.feito?'checked':''}> Feito / resolvido</label>`:''}</div>`,
   `${x?'<button class="btn del" id="pzDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="pzC">Cancelar</button><button class="btn pri" id="pzOk">Salvar</button>`);
  $('pzC').onclick=closeDlg;if($('pzDel'))$('pzDel').onclick=async()=>{if(!confirmDel($('pzDel')))return;if(await dbDel('prazos',x.id)){closeDlg();refreshSec()}};
  $('pzOk').onclick=async()=>{const t=$('pzT').value.trim(),d=$('pzD').value;if(!t||!d){banner('Preencha a descrição e a data.');return}
    const row={titulo:t,data:d,tipo:valOutro('pzK'),obs:$('pzO').value.trim(),feito:x?$('pzF').checked:false,por:ME,em:Date.now(),obra:OID};
    if(await dbSave('prazos',x?{...row,id:x.id}:{...row,id:uuid()},!x)){closeDlg();refreshSec()}}}

// ---------- Ensaios e laudos ----------
const ENST=['Teste de estanqueidade (72 h)','Teste de estanqueidade de cobertura','Teste de pressão hidráulica','Teste de escoamento / esgoto','Ensaio de concreto (compressão)','Laudo de SPDA','Laudo / teste de instalações elétricas','Teste de isolamento e continuidade','Certificação da rede lógica','Comissionamento de ar-condicionado','Teste do sistema de incêndio','Vistoria do Corpo de Bombeiros (AVCB)','ART / RRT','Outro'];
const RESC={Aprovado:'tok',Reprovado:'tbad',Pendente:'tg'};
function secEns(){const L=ENS||[];const ap=L.filter(x=>x.resultado==='Aprovado').length,rp=L.filter(x=>x.resultado==='Reprovado').length,pe=L.filter(x=>x.resultado==='Pendente').length,vc=L.filter(x=>x.validade&&dDays(x.validade)<0).length;
  return shead('Ensaios e laudos','Testes, laudos e ARTs da obra, com o arquivo, o resultado e a validade.',canWrite?`<button class="btn pri" data-act="ens">+ Ensaio ou laudo</button>`:'')+sqlWarn()+
   `<div class="pcard"><div class="mtot">${[['Aprovados',ap],['Reprovados',rp],['Pendentes',pe],['Vencidos',vc]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
   ${L.length?`<div class="tw"><table class="dt"><thead><tr><th>Tipo</th><th>Local / descrição</th><th>Data</th><th>Resultado</th><th>Validade</th><th>Responsável</th><th>Arquivo</th>${canWrite?'<th></th>':''}</tr></thead><tbody>${L.map(x=>{const dv=dDays(x.validade);return `<tr><td><b>${esc(x.tipo)}</b></td><td>${esc(x.local||'')}${x.descricao?`<div class="meta">${esc(x.descricao)}</div>`:''}</td><td>${fmtD(x.data)||'—'}</td><td><span class="tag ${RESC[x.resultado]||''}">${esc(x.resultado)}</span></td><td class="${dv!=null&&dv<0?'late':dv!=null&&dv<=30?'soonc':''}">${x.validade?fmtD(x.validade)+(dv<0?' · vencido':dv<=30?` · ${dv} d`:''):'—'}</td><td>${esc(x.responsavel||'—')}</td><td>${fileBtn(x.arquivo)}</td>${canWrite?`<td><button class="btn sm" data-act="ensE" data-id="${x.id}">Editar</button></td>`:''}</tr>`}).join('')}</tbody></table></div>`:emp('🧪','Nenhum ensaio ou laudo','Guarde aqui os laudos, ARTs e ensaios, com a validade de cada um.',canWrite?'<button class="btn pri" data-act="ens">+ Registrar ensaio ou laudo</button>':'')}</div>`}
// lista com "Outro": ao escolher, aparece uma caixa para digitar o que é
const OUTRO=/^Outros?$/;
function selOutro(id,list,val,def){const v=val||def||list[0],known=list.includes(v),oth=list.find(t=>OUTRO.test(t));
  return `<select id="${id}" data-outro="${id}X">${list.map(t=>`<option ${(known?t===v:t===oth)?'selected':''}>${t}</option>`).join('')}</select><input type="text" id="${id}X" class="outrox" placeholder="Digite qual é" value="${known?'':esc(v)}" ${known?'hidden':''}>`}
function valOutro(id){const v=$(id).value,x=$(id+'X');return OUTRO.test(v)&&x&&x.value.trim()?x.value.trim():v}
document.addEventListener('change',e=>{const s=e.target.closest('select[data-outro]');if(!s)return;const x=$(s.dataset.outro);if(!x)return;x.hidden=!OUTRO.test(s.value);if(!x.hidden)x.focus()});
function editEns(x){if(!canWrite)return;const b=x||{};
  openDlg(x?'Editar ensaio / laudo':'Novo ensaio ou laudo',`<div class="fgrid"><label class="w2">Tipo${selOutro('enT',ENST,b.tipo)}</label>
   <label class="w2">Local<input type="text" id="enL" value="${esc(b.local||'')}" placeholder="Ex.: Casa 01 — BWC Comando"></label>
   <label class="w2">Descrição<input type="text" id="enDs" value="${esc(b.descricao||'')}"></label>
   <label>Data<input type="date" id="enD" value="${esc(b.data||today())}"></label><label>Resultado<select id="enR">${['Pendente','Aprovado','Reprovado'].map(t=>`<option ${t===(b.resultado||'Pendente')?'selected':''}>${t}</option>`).join('')}</select></label>
   <label>Validade (se houver)<input type="date" id="enV" value="${esc(b.validade||'')}"></label><label>Responsável técnico<input type="text" id="enP" value="${esc(b.responsavel||'')}"></label>
   <label class="w2">Arquivo (laudo, relatório, ART)${b.arquivo?' — vazio mantém o atual':''}<input type="file" id="enF" accept=".pdf,image/*"></label>
   <label class="w2">Observação<input type="text" id="enO" value="${esc(b.obs||'')}"></label></div>`,
   `${x?'<button class="btn del" id="enDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="enC">Cancelar</button><button class="btn pri" id="enOk">Salvar</button>`);
  $('enC').onclick=closeDlg;if($('enDel'))$('enDel').onclick=async()=>{if(!confirmDel($('enDel')))return;if(await dbDel('ensaios',x.id)){closeDlg();refreshSec()}};
  $('enOk').onclick=async()=>{$('enOk').disabled=true;let path=b.arquivo||null;const f=$('enF').files[0];if(f){path=await upDoc(f,'ensaios');if(!path){$('enOk').disabled=false;return}}
    const row={tipo:valOutro('enT'),local:$('enL').value.trim(),descricao:$('enDs').value.trim(),data:$('enD').value||null,resultado:$('enR').value,validade:$('enV').value||null,responsavel:$('enP').value.trim(),arquivo:path,obs:$('enO').value.trim(),por:ME,em:Date.now(),obra:OID};
    if(await dbSave('ensaios',x?{...row,id:x.id}:{...row,id:uuid()},!x)){closeDlg();refreshSec()}else $('enOk').disabled=false}}

// ---------- Comunicações ----------
const COMT=['Notificação','Ofício','Solicitação de providência','Advertência','Comunicado','Resposta da contratada','Outro'];
function secCom(){const L=COM||[],ab=L.filter(c=>c.status==='Aberta');
  return shead('Comunicações','Notificações, ofícios e solicitações formais à empreiteira, com número, prazo de resposta e situação.',canWrite?`<button class="btn pri" data-act="com">+ Nova comunicação</button>`:'')+sqlWarn()+
   `<div class="pcard"><div class="mtot">${[['Total',L.length],['Aguardando resposta',ab.length],['Com prazo vencido',ab.filter(c=>c.prazo&&dDays(c.prazo)<0).length],['Respondidas / encerradas',L.length-ab.length]].map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>
   ${L.length?`<div class="tw"><table class="dt"><thead><tr><th>Nº</th><th>Tipo</th><th>Data</th><th>Assunto</th><th>Para</th><th>Prazo</th><th>Situação</th><th></th></tr></thead><tbody>${L.map(c=>{const dv=dDays(c.prazo);return `<tr><td><b>${String(c.numero||0).padStart(3,'0')}</b></td><td>${esc(c.tipo)}</td><td>${fmtD(c.data)}</td><td>${esc(c.assunto)}${c.resposta?`<div class="meta">Resposta${c.respondida_em?' em '+fmtD(c.respondida_em):''}: ${esc(c.resposta)}</div>`:''}</td><td>${esc(c.destinatario||'—')}</td><td class="${c.status==='Aberta'&&dv<0?'late':''}">${fmtD(c.prazo)||'—'}</td><td><span class="tag ${c.status==='Aberta'?'tbad':c.status==='Respondida'?'tok':'tg'}">${esc(c.status)}</span></td>
     <td class="ra"><button class="btn sm" data-act="comP" data-id="${c.id}">Imprimir</button>${canWrite?`${c.status==='Aberta'?`<button class="btn sm" data-act="comR" data-id="${c.id}">Registrar resposta</button>`:''}<button class="btn sm" data-act="comE" data-id="${c.id}">Editar</button>`:''}${fileBtn(c.arquivo).replace('<span class="meta">—</span>','')}</td></tr>`}).join('')}</tbody></table></div>`:emp('✉️','Nenhuma comunicação','Registre ofícios, notificações e respostas, com o prazo de cada uma.',canWrite?'<button class="btn pri" data-act="com">+ Nova comunicação</button>':'')}</div>`}
function editCom(x){if(!canWrite)return;const b=x||{},nxt=Math.max(0,...(COM||[]).map(c=>+c.numero||0))+1;
  openDlg(x?`Editar comunicação nº ${b.numero}`:`Nova comunicação nº ${nxt}`,`<div class="fgrid"><label>Tipo${selOutro('cmT',COMT,b.tipo)}</label>
   <label>Data<input type="date" id="cmD" value="${esc(b.data||today())}"></label>
   <label class="w2">Para (destinatário)<input type="text" id="cmP" value="${esc(b.destinatario||O.empreiteira||'')}" placeholder="Ex.: Empreiteira X — eng. responsável"></label>
   <label class="w2">Assunto<input type="text" id="cmA" value="${esc(b.assunto||'')}" placeholder="Ex.: Correção das NCs de revestimento da Casa 01"></label>
   <label class="w2">Texto<span class="dw"><textarea id="cmX" rows="7">${esc(b.texto||'')}</textarea>${mic()}</span></label>
   <label>Prazo para resposta<input type="date" id="cmZ" value="${esc(b.prazo||'')}"></label><label>Situação<select id="cmS">${['Aberta','Respondida','Encerrada'].map(t=>`<option ${t===(b.status||'Aberta')?'selected':''}>${t}</option>`).join('')}</select></label>
   <label class="w2">Anexo (ofício assinado, resposta)${b.arquivo?' — vazio mantém o atual':''}<input type="file" id="cmF" accept=".pdf,image/*"></label></div>
   ${x?'':`<p class="meta" style="margin:0">Dica: para citar NCs, abra a lista em Qualidade e NCs. O texto pode ser impresso no modelo de ofício.</p>`}`,
   `${x?'<button class="btn del" id="cmDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="cmC">Cancelar</button><button class="btn pri" id="cmOk">Salvar</button>`,true);
  $('cmC').onclick=closeDlg;if($('cmDel'))$('cmDel').onclick=async()=>{if(!confirmDel($('cmDel')))return;if(await dbDel('comunicacoes',x.id)){closeDlg();refreshSec()}};
  $('cmOk').onclick=async()=>{const A=$('cmA').value.trim();if(!A){$('cmA').focus();return}$('cmOk').disabled=true;let path=b.arquivo||null;const f=$('cmF').files[0];if(f){path=await upDoc(f,'comunicacoes');if(!path){$('cmOk').disabled=false;return}}
    const row={tipo:valOutro('cmT'),data:$('cmD').value||null,destinatario:$('cmP').value.trim(),assunto:A,texto:$('cmX').value,prazo:$('cmZ').value||null,status:$('cmS').value,arquivo:path,por:ME,em:Date.now(),obra:OID};
    if(await dbSave('comunicacoes',x?{...row,id:x.id}:{...row,id:uuid(),numero:nxt},!x)){closeDlg();refreshSec()}else $('cmOk').disabled=false}}
function respCom(c){if(!c||!canWrite)return;
  openDlg(`Resposta à comunicação nº ${c.numero}`,`<p style="margin:0"><b>${esc(c.assunto)}</b></p><label>Data da resposta<input type="date" id="crD" value="${today()}"></label><label>Resumo da resposta<span class="dw"><textarea id="crT" rows="4"></textarea>${mic()}</span></label>
   <label class="chk"><input type="checkbox" id="crE"> Encerrar (assunto resolvido)</label>`,`<button class="btn" id="crC">Cancelar</button><button class="btn pri" id="crOk">Salvar</button>`);
  $('crC').onclick=closeDlg;$('crOk').onclick=async()=>{if(await dbSave('comunicacoes',{id:c.id,resposta:$('crT').value.trim(),respondida_em:$('crD').value||today(),status:$('crE').checked?'Encerrada':'Respondida',por:ME,em:Date.now()})){closeDlg();refreshSec()}}}
function repCom(c){if(!c)return;const no=`COM-${String(c.numero||0).padStart(3,'0')}`;
  showRep(`${c.tipo} nº ${c.numero}`,`<div class="paper p">${repHead(c.tipo,`Nº ${String(c.numero||0).padStart(3,'0')} · ${fmtD(c.data)}`,no,[['Para',esc(c.destinatario||'—'),1],['Assunto',esc(c.assunto),1],['Data',fmtD(c.data)],['Prazo para resposta',c.prazo?fmtD(c.prazo):'—']])}
   <div class="rtxt" style="font-size:11pt;line-height:1.6;margin-top:14px">${esc(c.texto||'').replace(/\n/g,'<br>')}</div>
   ${c.resposta?`<div class="rsec">Resposta${c.respondida_em?' em '+fmtD(c.respondida_em):''}</div><div class="rtxt">${esc(c.resposta).replace(/\n/g,'<br>')}</div>`:''}
   <div class="rsigs">${sigBox('','Fiscal da obra',ME,'')}${sigBox('','Ciente — contratada','','')}</div></div>`,'portrait')}

// ---------- Documentos ----------
function secDocs(){const card=(k,ic,t,d)=>`<button class="doccard" data-act="${k}"><span class="dic">${ic}</span><b>${t}</b><span>${d}</span></button>`;
  return shead('Documentos','Relatórios e documentos gerados a partir do mapa.')+
   `<div class="pcard"><div class="docs">${card('rel','🖨️','Relatórios','FVS, relatório fotográfico e relatório de NCs, prontos para imprimir ou salvar em PDF.')}
    ${card('rdo','📒','Diário de obra (RDO)','Clima, efetivo, atividades e ocorrências do dia, com as liberações e fotos do mapa.')}
    ${card('med','📐','Boletim de medição','Quantidade do orçamento apta a medir: só o que tem FVS liberada.')}
    ${card('ter','📝','Termo de recebimento','Provisório ou definitivo, por casa ou obra toda, com as pendências.')}
    ${card('adt','⚖️','Aditivos e alterações','Acréscimos, supressões e itens novos, com os limites da Lei 14.133.')}
    ${card('xls','📊','Planilha FVS (Excel)','Exporta as FVS no modelo GBMAR, já preenchidas com os resultados do mapa.')}
    ${card('res','🗒️','Resumo do dia','Texto pronto para WhatsApp ou diário, com o que foi liberado no dia.')}</div>
    ${canWrite?'':'<p class="meta" style="margin:10px 0 0">Só o fiscal cria e altera estes documentos. Você pode consultar e imprimir.</p>'}</div>`}

// ---------- Equipe e acessos ----------
async function loadMemb(){try{const {data,error}=await sb.from('membros').select('email,nome,papel,empresa');if(error)throw error;MEMB=data||[]}catch(e){MEMB=[]}if((APP?PSEC:tab)==='equipe')renderSection()}
function secEquipe(){if(MEMB===null){loadMemb();return shead('Equipe e acessos')+'<div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div>'}
  const f=MEMB.filter(m=>(m.papel||'fiscal')==='fiscal'),e=MEMB.filter(m=>m.papel==='empreiteira');
  const tb=L=>L.length?`<table class="dt"><thead><tr><th>Nome</th><th>E-mail</th><th>Empresa</th></tr></thead><tbody>${L.map(m=>`<tr><td><b>${esc(m.nome||'—')}</b></td><td>${esc(m.email)}</td><td>${esc(m.empresa||'—')}</td></tr>`).join('')}</tbody></table>`:'<p class="meta">Ninguém cadastrado.</p>';
  return shead('Equipe e acessos','Quem pode entrar no painel. Fiscais marcam e alteram tudo; a empreiteira só informa correções de NC com foto.')+
   `<div class="pgrid"><div class="pcard"><h2>Fiscalização (${f.length})</h2>${tb(f)}</div><div class="pcard"><h2>Empreiteira (${e.length})</h2>${tb(e)}</div></div>
   <div class="pcard"><h2>Como incluir alguém</h2><p class="meta" style="margin:0">Peça ao Claude no chat: “inclua fulano@email.com como fiscal” ou “como empreiteira da empresa X”. A pessoa entra com o botão Entrar → “Primeiro acesso”.</p></div>`}

// =====================================================================
//  Equipe por obra, histórico de alterações (auditoria) e cadastro de obras
// =====================================================================
const PAPN={admin:'Administrador',fiscal:'Fiscal',empreiteira:'Empreiteira',chefia:'Chefia (só consulta)'};
loadMemb=async function(){try{const q=HASOBRA?sb.from('obra_membros').select('email,nome,papel,empresa').eq('obra',OID):sb.from('membros').select('email,nome,papel,empresa');
  const {data,error}=await q;if(error)throw error;MEMB=data||[]}catch(e){MEMB=[]}if((APP?PSEC:tab)==='equipe')renderSection()};
secEquipe=function(){if(MEMB===null){loadMemb();return shead('Equipe e acessos')+'<div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div>'}
  const G=[['admin','Administradores'],['fiscal','Fiscalização'],['empreiteira','Empreiteira'],['chefia','Chefia (só consulta)']];
  const tb=L=>L.length?`<table class="dt"><thead><tr><th>Nome</th><th>E-mail</th><th>Empresa</th>${isAdm()?'<th></th>':''}</tr></thead><tbody>${L.map(m=>`<tr><td><b>${esc(m.nome||'—')}</b></td><td>${esc(m.email)}</td><td>${esc(m.empresa||'—')}</td>${isAdm()?`<td class="ra"><button class="btn sm" data-act="memE" data-id="${esc(m.email)}">Editar</button></td>`:''}</tr>`).join('')}</tbody></table>`:'<p class="meta">Ninguém cadastrado.</p>';
  return shead('Equipe e acessos',`Quem pode entrar nesta obra. Administradores cuidam da equipe e do cadastro da obra; fiscais marcam e alteram tudo; a empreiteira só informa a correção das NCs, com foto.`,isAdm()&&HASOBRA?`<button class="btn pri" data-act="mem">+ Incluir pessoa</button>`:'')+
   (HASOBRA?'':`<div class="pcard warn">A equipe por obra ainda não foi ativada no banco: rode o arquivo <code>SQL-estrutura-v2.sql</code> no Supabase.</div>`)+
   `<div class="pgrid">${G.map(([k,n])=>{const L=MEMB.filter(m=>(m.papel||'fiscal')===k);return k==='admin'&&!L.length&&!HASOBRA?'':`<div class="pcard"><h2>${n} (${L.length})</h2>${tb(L)}</div>`}).join('')}</div>
   <div class="pcard"><h2>Como a pessoa entra</h2><p class="meta" style="margin:0">Depois de incluída aqui, ela abre o site, toca em <b>Entrar</b> e usa “Primeiro acesso / esqueci a senha” com o mesmo e-mail. O acesso vale só para esta obra.</p></div>`};
function editMem(m){if(!isAdm())return;const b=m||{};
  openDlg(m?'Editar acesso':'Incluir pessoa na obra',`<div class="fgrid"><label class="w2">E-mail<input type="email" id="mbE" value="${esc(b.email||'')}" ${m?'disabled':''} placeholder="nome@empresa.com"></label>
   <label>Nome<input type="text" id="mbN" value="${esc(b.nome||'')}"></label><label>Papel<select id="mbP">${Object.entries(PAPN).map(([k,n])=>`<option value="${k}" ${k===(b.papel||'fiscal')?'selected':''}>${n}</option>`).join('')}</select></label>
   <label class="w2">Empresa (para a empreiteira)<input type="text" id="mbF" value="${esc(b.empresa||'')}"></label></div>`,
   `${m&&m.email!==(sbEmail||'')?'<button class="btn del" id="mbDel">Excluir</button><span class="sp"></span>':''}<button class="btn" id="mbC">Cancelar</button><button class="btn pri" id="mbOk">Salvar</button>`);
  $('mbC').onclick=closeDlg;
  if($('mbDel'))$('mbDel').onclick=async()=>{if(treinoNao())return;if(!confirmDel($('mbDel')))return;const r=await sb.from('obra_membros').delete().eq('obra',OID).eq('email',m.email);if(r.error){banner('Não foi possível excluir: '+r.error.message);return}closeDlg();MEMB=null;renderSection()};
  $('mbOk').onclick=async()=>{if(treinoNao())return;const e=(m?m.email:$('mbE').value).trim().toLowerCase();if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e)){banner('E-mail inválido.');return}
    const r=await sb.from('obra_membros').upsert({obra:OID,email:e,nome:$('mbN').value.trim()||null,papel:$('mbP').value,empresa:$('mbF').value.trim()||null,em:Date.now()});
    if(r.error){banner('Não foi possível salvar: '+r.error.message);return}closeDlg();MEMB=null;renderSection();banner(`${e} ${m?'atualizado':'incluído na obra'}.`);setTimeout(()=>banner(''),3000)}}
let sbEmail='';sb.auth.getSession().then(r=>{sbEmail=r.data.session?.user?.email?.toLowerCase()||''});

// ---------- histórico ----------
let AUD=null,AUDF={t:'',u:''};
async function loadAud(){try{const {data,error}=await sb.from('auditoria').select('*').eq('obra',OID).order('id',{ascending:false}).limit(1500);if(error)throw error;AUD=data||[]}catch(e){AUD=[];AUD.err=isMissing(e)?'sql':'net'}}
const TBN={liberacoes:'Liberação',comentarios:'Foto / comentário',ncs:'Não conformidade',recebimentos:'Recebimento',rdo:'Diário de obra',medicoes:'Medição',termos:'Termo',aditivos:'Aditivo',config:'Configuração',projetos:'Projeto',ensaios:'Ensaio / laudo',comunicacoes:'Comunicação',prazos:'Prazo',obras:'Cadastro da obra',obra_membros:'Equipe'};
const ACN={INSERT:'incluiu',UPDATE:'alterou',DELETE:'excluiu'};
const SKIPK=new Set(['em','por','obra','id','dados']);
const shortV=v=>v==null||v===''?'vazio':typeof v==='object'?'(dados)':String(v).length>60?String(v).slice(0,60)+'…':String(v);
function audDesc(a){const r=a.depois||a.antes||{},sx=byId[r.setor],amb=esc(sx?sx.n:(r.setor||''));
  let t='';
  if(a.tabela==='liberacoes')t=`${amb} · ${esc(label(r.servico,r.item))}`+(a.acao==='DELETE'?'':` → <b>${esc(STN[r.st||'']||r.st||'pendente')}</b>`)+(a.antes&&a.depois&&a.antes.st!==a.depois.st?` <span class="meta">(antes: ${esc(STN[a.antes.st||'']||'pendente')})</span>`:'')+(r.obs?` — “${esc(shortV(r.obs))}”`:'');
  else if(a.tabela==='ncs')t=`${amb} · ${esc(r.descricao||'')} <span class="meta">(${esc(r.status||'')})</span>`;
  else if(a.tabela==='comentarios')t=`${amb}${r.servico?' · '+esc(label(r.servico,r.item)):''} · ${r.foto?'foto':'comentário'}${r.texto?`: “${esc(shortV(r.texto))}”`:''}`;
  else if(a.tabela==='config')t=`${esc(r.k)} = ${esc(shortV(r.v))}`;
  else if(a.tabela==='obra_membros')t=`${esc(r.email)} (${esc(PAPN[r.papel]||r.papel)})`;
  else t=esc(r.titulo||r.assunto||r.tipo||(r.numero!=null?'nº '+r.numero:'')||(r.data?fmtD(r.data):'')||a.registro||'');
  if(a.acao==='UPDATE'&&a.antes&&a.depois&&!['liberacoes'].includes(a.tabela)){const ch=Object.keys(a.depois).filter(k=>!SKIPK.has(k)&&JSON.stringify(a.antes[k])!==JSON.stringify(a.depois[k]));
    if(ch.length)t+=`<div class="audch">${ch.slice(0,4).map(k=>`${esc(k)}: ${esc(shortV(a.antes[k]))} → ${esc(shortV(a.depois[k]))}`).join(' · ')}${ch.length>4?' …':''}</div>`}
  return t}
const audRow=a=>`<li class="aud ${a.acao.toLowerCase()}"><span class="audw"><b>${new Date(a.quando).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'})}</b><small>${esc(a.usuario||'')}</small></span><span class="audt"><span class="agk">${esc(TBN[a.tabela]||a.tabela)}</span>${esc(ACN[a.acao]||a.acao)} · ${audDesc(a)}</span></li>`;
function secHist(){if(AUD===null){loadAud().then(()=>{if((APP?PSEC:tab)==='historico')renderSection()});return shead('Histórico de alterações')+'<div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div>'}
  if(AUD.err)return shead('Histórico de alterações')+`<div class="pcard warn">${AUD.err==='sql'?'O histórico ainda não foi ativado no banco: rode o arquivo <code>SQL-estrutura-v2.sql</code> no Supabase.':'Não foi possível carregar o histórico (sem internet).'}</div>`;
  const us=[...new Set(AUD.map(a=>a.usuario).filter(Boolean))].sort(),tbs=[...new Set(AUD.map(a=>a.tabela))];
  const L=AUD.filter(a=>(!AUDF.t||a.tabela===AUDF.t)&&(!AUDF.u||a.usuario===AUDF.u)).slice(0,400);
  return shead('Histórico de alterações','Tudo o que foi incluído, alterado ou excluído nesta obra, com quem fez e quando. Este registro é gravado pelo próprio banco e ninguém consegue alterar ou apagar — nem o fiscal.',`<button class="btn" data-act="audR">Atualizar</button>`)+
   `<div class="pcard"><div class="prjbar"><label>Tipo <select id="audT" class="insel"><option value="">Todos</option>${tbs.map(t=>`<option value="${t}" ${AUDF.t===t?'selected':''}>${esc(TBN[t]||t)}</option>`).join('')}</select></label>
     <label>Pessoa <select id="audU" class="insel"><option value="">Todas</option>${us.map(u=>`<option ${AUDF.u===u?'selected':''}>${esc(u)}</option>`).join('')}</select></label><span class="meta">${L.length} de ${AUD.length} registros</span></div>
    ${L.length?`<ul class="audl">${L.map(audRow).join('')}</ul>`:emp('🕓','Nenhuma alteração registrada ainda','Tudo o que for incluído, alterado ou excluído aparece aqui, com quem fez e quando.')}</div>`}
async function openHist(sid){const s=byId[sid];if(!s)return;openDlg('Histórico — '+esc(s.n),'<div class="skel" aria-label="Carregando"><i></i><i></i><i></i></div>','<button class="btn pri" id="hiX">Fechar</button>',true);$('hiX').onclick=closeDlg;
  await loadAud();const L=(AUD||[]).filter(a=>{const r=a.depois||a.antes||{};return r.setor===sid});
  if(!$('hiX'))return;$('dbox').querySelector('.dbody').innerHTML=AUD.err?'<p class="meta">Histórico ainda não ativado no banco.</p>':L.length?`<ul class="audl">${L.map(audRow).join('')}</ul>`:'<p class="meta">Nenhuma alteração registrada neste ambiente desde a ativação do histórico.</p>'}
$('painel').addEventListener('change',e=>{if(e.target.id==='audT'){AUDF.t=e.target.value;renderSection()}if(e.target.id==='audU'){AUDF.u=e.target.value;renderSection()}});

// ---------- cadastro de obras ----------
const slugify=t=>t.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,30);
let CED=null;   // cópia de trabalho dos dados da obra
const edInit=()=>{CED=JSON.parse(JSON.stringify({titulo:O.titulo,tituloCurto:O.tituloCurto,etiquetas:O.etiquetas||[],empreiteira:O.empreiteira||'',coords:O.coords||null,
  plantas:(O.plantas||[]).filter(p=>p.id!=='vazia'),setores:O.setores||[],servicosOff:O.servicosOff||[],areasMolhadas:O.areasMolhadas||''}));CED.publico=!!O.publico};
async function edSave(msg){if(treinoNao()){edInit();renderSection();return false}const r=await sb.from('obras').update({dados:{titulo:CED.titulo,tituloCurto:CED.tituloCurto,etiquetas:CED.etiquetas,empreiteira:CED.empreiteira,coords:CED.coords,plantas:CED.plantas,setores:CED.setores,servicosOff:CED.servicosOff,areasMolhadas:CED.areasMolhadas},
  nome:CED.tituloCurto||CED.titulo,publico:CED.publico,em:Date.now()}).eq('id',OID);
  if(r.error){banner('Não foi possível salvar o cadastro: '+r.error.message);return false}
  try{localStorage.removeItem('obra_db_'+OID);localStorage.removeItem('obras_db');localStorage.setItem('sec_'+OID,'cadastro')}catch(e){}
  banner((msg||'Cadastro salvo.')+' Recarregando…');setTimeout(()=>location.reload(),700);return true}
function secCad(){if(!isAdm())return shead('Cadastro da obra')+'<div class="pcard"><p class="meta">Só administradores alteram o cadastro da obra.</p></div>';
  const novo=`<button class="btn" data-act="obraN">+ Nova obra</button>`;
  if(!HASOBRA)return shead('Cadastro da obra')+`<div class="pcard warn">O cadastro de obras ainda não foi ativado no banco: rode o arquivo <code>SQL-estrutura-v2.sql</code> no Supabase.</div>`;
  if(O.fonte!=='db')return shead('Cadastro da obra','',novo)+`<div class="pcard"><h2>${esc(O.titulo)}</h2><p class="meta" style="margin:0">Esta obra usa as plantas detalhadas geradas do DWG (arquivo <code>dados.js</code>), por isso não é editada por aqui. O cadastro pelo site vale para as obras novas: use “+ Nova obra”.</p></div>`;
  if(!CED)edInit();const nA=p=>CED.setores.filter(s=>s.v===p.id).length;
  const cat=(window.CATALOGO||{servicos:[]}).servicos,off=new Set(CED.servicosOff);
  return shead('Cadastro da obra','Dados, plantas, ambientes e serviços desta obra. As alterações valem para todos depois de salvar.',novo)+
   `<div class="pgrid"><div class="pcard"><h2>Dados da obra</h2><div class="fgrid">
     <label class="w2">Título completo<input type="text" id="cdT" value="${esc(CED.titulo||'')}"></label>
     <label>Nome curto<input type="text" id="cdC" value="${esc(CED.tituloCurto||'')}"></label><label>Empreiteira<input type="text" id="cdE" value="${esc(CED.empreiteira||'')}"></label>
     <label class="w2">Etiquetas (separe por vírgula)<input type="text" id="cdG" value="${esc((CED.etiquetas||[]).join(', '))}" placeholder="Ex.: Acabamento final, Contrato 12/2026"></label>
     <label>Latitude<input type="text" id="cdLa" value="${CED.coords?CED.coords[0]:''}" placeholder="-8.112"></label><label>Longitude<input type="text" id="cdLo" value="${CED.coords?CED.coords[1]:''}" placeholder="-35.015"></label>
     <label class="chk w2"><input type="checkbox" id="cdP" ${CED.publico?'checked':''}> Qualquer pessoa com o link pode ver o mapa (só leitura)</label></div>
     <div class="sact" style="margin-top:10px"><button class="btn pri" data-act="cdSave">Salvar dados</button></div></div>
    <div class="pcard"><h2>Serviços desta obra</h2><p class="meta">Catálogo padrão (modelo GBMAR). Desmarque o que não existe nesta obra.</p><div class="svgrid">${cat.map((v,i)=>`<label class="chk"><input type="checkbox" data-svoff="${v.id}" ${off.has(v.id)?'':'checked'}> ${i+1}. ${esc(v.n)}</label>`).join('')}</div>
     <div class="sact" style="margin-top:10px"><button class="btn pri" data-act="cdSvc">Salvar serviços</button></div></div></div>
   <div class="pcard"><h2>Plantas e ambientes</h2><p class="meta">Envie a planta (PDF ou imagem) de cada pavimento ou bloco e desenhe os ambientes como retângulos sobre ela.</p>
    ${CED.plantas.length?`<table class="dt"><thead><tr><th>Planta</th><th>Ambientes</th><th></th></tr></thead><tbody>${CED.plantas.map(p=>`<tr><td><b>${esc(p.n)}</b></td><td>${nA(p)}</td><td class="ra"><button class="btn sm pri" data-act="cdAmb" data-id="${p.id}">Desenhar ambientes</button><button class="btn sm" data-act="cdRen" data-id="${p.id}">Renomear</button><button class="btn sm del" data-act="cdDelP" data-id="${p.id}">Excluir</button></td></tr>`).join('')}</tbody></table>`:'<p class="meta">Nenhuma planta ainda.</p>'}
    <div class="sact" style="margin-top:10px"><button class="btn pri" data-act="cdPl">+ Planta (PDF ou imagem)</button></div></div>`}
function readCad(){CED.titulo=$('cdT').value.trim();CED.tituloCurto=$('cdC').value.trim();CED.empreiteira=$('cdE').value.trim();CED.etiquetas=$('cdG').value.split(',').map(x=>x.trim()).filter(Boolean);
  const la=parseFloat($('cdLa').value.replace(',','.')),lo=parseFloat($('cdLo').value.replace(',','.'));CED.coords=isFinite(la)&&isFinite(lo)?[la,lo]:null;CED.publico=$('cdP').checked}
async function newObra(){openDlg('Nova obra',`<div class="fgrid"><label class="w2">Nome da obra<input type="text" id="noN" placeholder="Ex.: Escola Estadual X — Reforma"></label>
   <label class="w2">Código (aparece no link)<input type="text" id="noI" placeholder="escola-x"></label><label class="w2">Descrição<input type="text" id="noD" placeholder="Endereço, contrato, objeto"></label></div>
   <p class="meta" style="margin:0">Você vira administrador da obra nova. Depois, envie as plantas e desenhe os ambientes no Cadastro da obra.</p>`,`<button class="btn" id="noC">Cancelar</button><button class="btn pri" id="noOk">Criar obra</button>`);
  $('noC').onclick=closeDlg;$('noN').oninput=()=>{if(!$('noI').dataset.ed)$('noI').value=slugify($('noN').value)};$('noI').oninput=()=>$('noI').dataset.ed=1;
  $('noOk').onclick=async()=>{if(treinoNao())return;const n=$('noN').value.trim(),id=slugify($('noI').value);if(!n||id.length<2){banner('Preencha o nome e o código da obra.');return}
    if(OBRAS.some(o=>o.id===id)){banner('Já existe uma obra com esse código.');return}
    $('noOk').disabled=true;const r=await sb.rpc('criar_obra',{p_id:id,p_nome:n,p_descricao:$('noD').value.trim()});
    if(r.error){$('noOk').disabled=false;banner('Não foi possível criar: '+r.error.message);return}
    await sb.from('obras').update({dados:{titulo:n,tituloCurto:n,plantas:[],setores:[],servicosOff:[]}}).eq('id',id);
    try{localStorage.removeItem('obras_db');localStorage.setItem('obra',id);localStorage.setItem('sec_'+id,'cadastro')}catch(e){}location.href='?obra='+id}}
// planta: PDF (pdf.js) ou imagem → webp no bucket "plantas"
async function pdfLib(){if(window.pdfjsLib)return window.pdfjsLib;await loadJs('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js');pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';return pdfjsLib}
async function fileToCanvas(f,page){const MAXW=3200;
  if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const L=await pdfLib();const doc=await L.getDocument({data:await f.arrayBuffer()}).promise;const pg=await doc.getPage(Math.min(Math.max(1,page||1),doc.numPages));
    const v1=pg.getViewport({scale:1}),sc=Math.min(4,MAXW/v1.width),vp=pg.getViewport({scale:sc});const cv=document.createElement('canvas');cv.width=Math.round(vp.width);cv.height=Math.round(vp.height);
    const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);await pg.render({canvasContext:cx,viewport:vp}).promise;return {cv,pages:doc.numPages}}
  const im=await createImageBitmap(f),sc=Math.min(1,MAXW/im.width),cv=document.createElement('canvas');cv.width=Math.round(im.width*sc);cv.height=Math.round(im.height*sc);const cx=cv.getContext('2d');cx.fillStyle='#fff';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,0,0,cv.width,cv.height);return {cv,pages:1}}
function toAlpha(c){const x=c.getContext('2d'),d=x.getImageData(0,0,c.width,c.height),p=d.data;
  for(let i=0;i<p.length;i+=4){const a=255-Math.min(p[i],p[i+1],p[i+2]);if(a<8){p[i+3]=0;continue}const k=255*(255-a)/a;p[i]=Math.max(0,Math.round(p[i]*255/a-k));p[i+1]=Math.max(0,Math.round(p[i+1]*255/a-k));p[i+2]=Math.max(0,Math.round(p[i+2]*255/a-k));p[i+3]=a}
  x.putImageData(d,0,0);return c}
function crop(cv,r){if(!r)return cv;const c=document.createElement('canvas');c.width=Math.round(r.w);c.height=Math.round(r.h);c.getContext('2d').drawImage(cv,r.x,r.y,r.w,r.h,0,0,c.width,c.height);return c}
function addPlanta(){let F=null,CV=null,CR=null;
  openDlg('Nova planta',`<div class="fgrid"><label class="w2">Nome da planta<input type="text" id="plN" placeholder="Ex.: Bloco A — Térreo"></label>
   <label>Arquivo (PDF ou imagem)<input type="file" id="plF" accept=".pdf,image/*"></label><label>Página do PDF<input type="number" id="plPg" value="1" min="1"></label></div>
   <p class="meta" style="margin:6px 0">Se a prancha tiver várias plantas, arraste sobre a imagem para recortar só a parte desta planta (opcional).</p>
   <div class="plprev" id="plPrev"><span class="meta">A prévia aparece aqui.</span></div>`,`<button class="btn" id="plC">Cancelar</button><button class="btn pri" id="plOk" disabled>Salvar planta</button>`,true);
  $('plC').onclick=closeDlg;
  const show=async()=>{F=$('plF').files[0];if(!F)return;$('plPrev').innerHTML='<span class="meta">Processando…</span>';
    try{const r=await fileToCanvas(F,+$('plPg').value);CV=r.cv;CR=null;$('plPg').max=r.pages;
      const u=CV.toDataURL('image/jpeg',.6);$('plPrev').innerHTML=`<div class="plbox"><img src="${u}" alt="" draggable="false"><div class="plsel" hidden></div></div><span class="meta">${r.pages>1?`PDF com ${r.pages} páginas. `:''}${CV.width} × ${CV.height} px</span>`;$('plOk').disabled=false;
      if(!$('plN').value)$('plN').value=F.name.replace(/\.[^.]+$/,'');
      const box=$('plPrev').querySelector('.plbox'),sel=box.querySelector('.plsel');let st=null;
      box.onpointerdown=e=>{const b=box.getBoundingClientRect();st=[e.clientX-b.left,e.clientY-b.top];box.setPointerCapture(e.pointerId);sel.hidden=false;Object.assign(sel.style,{left:st[0]+'px',top:st[1]+'px',width:0,height:0})};
      box.onpointermove=e=>{if(!st)return;const b=box.getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;Object.assign(sel.style,{left:Math.min(x,st[0])+'px',top:Math.min(y,st[1])+'px',width:Math.abs(x-st[0])+'px',height:Math.abs(y-st[1])+'px'})};
      box.onpointerup=e=>{if(!st)return;const b=box.getBoundingClientRect(),k=CV.width/b.width,x=e.clientX-b.left,y=e.clientY-b.top;
        const w=Math.abs(x-st[0]),h=Math.abs(y-st[1]);CR=w>20&&h>20?{x:Math.min(x,st[0])*k,y:Math.min(y,st[1])*k,w:w*k,h:h*k}:null;if(!CR)sel.hidden=true;st=null}}
    catch(e){console.error(e);$('plPrev').innerHTML='<span class="meta">Não foi possível ler o arquivo.</span>'}};
  $('plF').onchange=show;$('plPg').onchange=show;
  $('plOk').onclick=async()=>{if(treinoNao())return;const n=$('plN').value.trim()||'Planta';$('plOk').disabled=true;$('plOk').textContent='Enviando…';
    const c=toAlpha(crop(CV,CR)),blob=await new Promise(r=>c.toBlob(r,'image/webp',.85)),id='p'+uuid().slice(0,6),path=`${OID}/${id}-${uuid().slice(0,8)}.webp`;
    const up=await sb.storage.from('plantas').upload(path,blob,{contentType:'image/webp'});if(up.error){banner('Falha no envio: '+up.error.message);$('plOk').disabled=false;$('plOk').textContent='Salvar planta';return}
    const url=sb.storage.from('plantas').getPublicUrl(path).data.publicUrl,W=1200,H=Math.round(1200*c.height/c.width);
    CED.plantas.push({id,n,img:url,b:[0,0,W,H],arq:path});closeDlg();await edSave('Planta incluída.')}}
// editor de ambientes (retângulos)
function editAmb(pid){const P=CED.plantas.find(p=>p.id===pid);if(!P)return;let L=CED.setores.filter(s=>s.v===pid).map(s=>({...s})),cur=null,st=null,dr=null;
  const cat=(window.CATALOGO||{servicos:[]}).servicos.filter(v=>!CED.servicosOff.includes(v.id));
  const rb=s=>{const q=s.p.split(' ').map(t=>t.split(',').map(Number)),xs=q.map(a=>a[0]),ys=q.map(a=>a[1]);return{x:Math.min(...xs),y:Math.min(...ys),w:Math.max(...xs)-Math.min(...xs),h:Math.max(...ys)-Math.min(...ys)}};
  const draw=()=>{const g=$('aeSvg');if(!g)return;g.querySelector('#aeR').innerHTML=L.map(s=>{const r=rb(s);return `<g data-ae="${s.id}" class="${s.id===cur?'on':''}"><rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/><text x="${r.x+r.w/2}" y="${r.y+r.h/2}" font-size="${Math.max(10,Math.min(r.w/8,P.b[2]/60))}">${esc(s.n)}</text></g>`}).join('')+(dr?`<rect class="dr" x="${dr.x}" y="${dr.y}" width="${dr.w}" height="${dr.h}"/>`:'');
    const s=L.find(x=>x.id===cur);$('aeF').innerHTML=s?`<h3>${esc(s.n)}</h3><label>Nome<input type="text" id="aeN" value="${esc(s.n)}"></label><label>Área (m², opcional)<input type="text" id="aeA" value="${s.a?String(s.a).replace('.',','):''}"></label>
       <fieldset class="aesv"><legend>Serviços neste ambiente</legend>${cat.map(v=>`<label class="chk"><input type="checkbox" data-aesv="${v.id}" ${svIn(s,v)?'checked':''}> ${esc(v.n)}</label>`).join('')}</fieldset>
       <button class="btn del" id="aeDel">Excluir ambiente</button>`:`<p class="meta">Arraste sobre a planta para desenhar um ambiente. Toque num ambiente para editar o nome, a área e os serviços.</p><p class="meta">${L.length} ambiente${L.length===1?'':'s'} nesta planta.</p>`;
    if(s){$('aeN').oninput=()=>{s.n=$('aeN').value;const t=$('aeSvg').querySelector(`[data-ae="${s.id}"] text`);if(t)t.textContent=s.n};$('aeA').onchange=()=>{const a=parseFloat($('aeA').value.replace(',','.'));s.a=isFinite(a)?a:undefined};
      $('aeF').querySelectorAll('[data-aesv]').forEach(c=>c.onchange=()=>{s.svc=[...$('aeF').querySelectorAll('[data-aesv]:checked')].map(x=>x.dataset.aesv)});
      $('aeDel').onclick=()=>{L=L.filter(x=>x!==s);cur=null;draw()}}};
  const WETR=new RegExp(CED.areasMolhadas||'^$','i');
  const svIn=(s,v)=>s.svc?s.svc.includes(v.id):(!v.ext&&(!v.w||WETR.test(s.n)));
  openDlg('Ambientes — '+esc(P.n),`<div class="aewrap"><svg id="aeSvg" viewBox="${P.b.join(' ')}" preserveAspectRatio="xMidYMid meet"><image href="${esc(P.img)}" x="0" y="0" width="${P.b[2]}" height="${P.b[3]}" preserveAspectRatio="none"/><g id="aeR"></g></svg><div class="aef" id="aeF"></div></div>`,
   `<span class="meta">Os ambientes aparecem no mapa depois de salvar.</span><span class="sp"></span><button class="btn" id="aeC">Cancelar</button><button class="btn pri" id="aeOk">Salvar ambientes</button>`,'full');
  const g=$('aeSvg'),pt=e=>{const m=g.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m);return[p.x,p.y]};
  g.onpointerdown=e=>{const hit=e.target.closest('[data-ae]');if(hit){cur=hit.dataset.ae;draw();return}st=pt(e);g.setPointerCapture(e.pointerId)};
  g.onpointermove=e=>{if(!st)return;const[x,y]=pt(e);dr={x:Math.min(x,st[0]),y:Math.min(y,st[1]),w:Math.abs(x-st[0]),h:Math.abs(y-st[1])};draw()};
  g.onpointerup=()=>{if(!st)return;st=null;if(dr&&dr.w>P.b[2]/150&&dr.h>P.b[2]/150){const n='Ambiente '+(L.length+1),r=dr,id=`${OID}-${slugify(P.n).slice(0,12)}-${uuid().slice(0,6)}`,R=v=>Math.round(v*10)/10;
      L.push({id,n,v:pid,p:[[r.x,r.y],[r.x+r.w,r.y],[r.x+r.w,r.y+r.h],[r.x,r.y+r.h]].map(([a,b])=>R(a)+','+R(b)).join(' '),x:R(r.x+r.w/2),y:R(r.y+r.h/2)});cur=id;dr=null;draw();setTimeout(()=>{const i=$('aeN');if(i){i.select();i.focus()}},30)}else{dr=null;draw()}};
  draw();$('aeC').onclick=closeDlg;
  $('aeOk').onclick=async()=>{L.forEach(s=>{const r=rb(s);s.x=Math.round((r.x+r.w/2)*10)/10;s.y=Math.round((r.y+r.h/2)*10)/10;s.n=(s.n||'').trim()||'Ambiente'});
    CED.setores=CED.setores.filter(s=>s.v!==pid).concat(L);closeDlg();await edSave('Ambientes salvos.')}}
$('painel').addEventListener('click',async e=>{const a=e.target.closest('[data-act]');if(!a)return;const k=a.dataset.act,id=a.dataset.id;
  if(k==='mem')editMem(null);else if(k==='memE')editMem((MEMB||[]).find(m=>m.email===id));else if(k==='audR'){AUD=null;renderSection()}
  else if(k==='obraN')newObra();else if(k==='cdSave'){readCad();await edSave('Dados salvos.')}
  else if(k==='cdSvc'){CED.servicosOff=[...document.querySelectorAll('[data-svoff]')].filter(c=>!c.checked).map(c=>c.dataset.svoff);await edSave('Serviços salvos.')}
  else if(k==='cdPl')addPlanta();else if(k==='cdAmb')editAmb(id);
  else if(k==='cdRen'){const p=CED.plantas.find(x=>x.id===id);openDlg('Renomear planta',`<label>Nome<input type="text" id="rnN" value="${esc(p.n)}"></label>`,`<button class="btn" id="rnC">Cancelar</button><button class="btn pri" id="rnOk">Salvar</button>`);$('rnC').onclick=closeDlg;$('rnOk').onclick=async()=>{p.n=$('rnN').value.trim()||p.n;closeDlg();await edSave()}}
  else if(k==='cdDelP'){if(!confirmDel(a))return;const n=CED.setores.filter(s=>s.v===id).length;CED.plantas=CED.plantas.filter(p=>p.id!==id);CED.setores=CED.setores.filter(s=>s.v!==id);await edSave(`Planta excluída${n?` (com ${n} ambientes)`:''}.`)}});

applyLayout();mqApp.addEventListener('change',applyLayout);
{let sv='';try{sv=localStorage.getItem('sec_'+OID)||''}catch(e){}if(byId[H])sv='mapa';if(!APP)setTab(sv||'inicio');else renderNav()}
}
