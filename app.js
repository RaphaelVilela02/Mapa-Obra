{
// =====================================================================
//  Mapa da Obra — app (site externo, banco Supabase)
// =====================================================================
const O=window.OBRA,OID=O.id||'gbm',OBRAS=window.OBRAS||[];
const SECTORS=O.setores, VIEWS=O.plantas, SVC=O.servicos;
const WET=new RegExp(O.areasMolhadas||'^$','i');
const COL={C:'var(--c)',NC:'var(--nc)',NA:'var(--na)',P:'var(--pend)','':'var(--ini)'};
const STN={C:'Conforme',NC:'Não conforme',NA:'Não se aplica',P:'Em andamento','':'Pendente'};
const SIT={rec:['Recebido','#1F3864'],lib:['Liberado','var(--c)'],nc:['Com não conformidade','var(--nc)'],and:['Em andamento','var(--pend)'],ini:['Não iniciado','var(--ini)']};
const svcsOf=s=>SVC.filter(v=>(s.svc?s.svc.includes(v.id):(!v.w||WET.test(s.n))));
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
let LIB={},CMS=[],NCS={},REC={},canWrite=false,ME='',localImg={},VI=null;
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
const ncOpen=(s,v,i)=>ncList().find(n=>n.setor===s&&n.servico===v&&n.item===i&&n.status==='Aberta');
const ncLate=n=>n.status==='Aberta'&&n.prazo&&n.prazo<today();
const ncDays=n=>Math.max(0,Math.floor(((n.resolvida_em||Date.now())-n.aberta_em)/864e5));
function ncNum(n){const all=ncList().sort((a,b)=>a.aberta_em-b.aberta_em||String(a.id).localeCompare(b.id));return 'NC-'+String(all.indexOf(n)+1).padStart(3,'0')}
const photosOf=s=>CMS.filter(c=>c.s===s&&c.f&&photoUrl(c.f)).sort((a,b)=>b.at-a.at);
const ncHasPhoto=n=>CMS.some(c=>c.s===n.setor&&c.v===n.servico&&c.i===n.item&&c.f&&c.at>=n.aberta_em-60000&&c.fase!=='depois');
function passFilter(s){if(!filt)return true;const I=info(s);
  if(filt==='nc')return I.nc>0;if(filt==='ncv')return ncList().some(n=>n.setor===s.id&&ncLate(n));
  if(filt==='pend'){const v=svcsOf(s).find(v=>v.id===mode);return !!v&&['','P','NC'].includes(svcStat(s,v).st)}
  return I.sit===filt}

// ---------- desenho ----------
function renderKpis(){
  let lib=0,rc=0,t=0,ok=0;for(const s of SECTORS){const i=info(s);if(i.sit==='lib'||i.sit==='rec')lib++;if(i.sit==='rec')rc++;t+=i.t;ok+=i.c+i.na}
  const ab=ncList().filter(n=>n.status==='Aberta'),late=ab.filter(ncLate).length;
  $('kpis').innerHTML=[[`${lib} de ${SECTORS.length}`,`ambientes liberados${rc?` · ${rc} recebidos`:''}`,'ok'],[Math.round(ok/t*100)+'%','dos itens liberados (C + NA)',''],[ab.length,`NCs abertas${late?` · ${late} vencidas`:''}`,ab.length?'bad':''],[t-ok,'itens pendentes ou em NC','pd']]
    .map(([b,s,c])=>`<div class="kpi ${c}"><b>${b}</b><span>${s}</span></div>`).join('');
  const bd=$('ncBdg');bd.hidden=!ab.length;bd.textContent=ab.length}
function renderBar(){
  $('tabs').innerHTML=VIEWS.map(v=>`<button data-v="${v.id}" aria-pressed="${v.id===view}">${esc(v.n)}</button>`).join('');
  $('mode').innerHTML=`<option value="geral">Situação geral</option>`+SVC.map(v=>`<option value="${v.id}">${ixOf(v)}. ${esc(v.n)}</option>`).join('');$('mode').value=mode;
  const fo=[['','Todos os ambientes'],['nc','Com NC aberta'],['ncv','Com NC vencida'],...(mode!=='geral'?[['pend','Pendentes em '+svcName(mode)]]:[]),['ini','Não iniciados'],['and','Em andamento'],['lib','Liberados (sem recebimento)'],['rec','Recebidos']];
  if(filt==='pend'&&mode==='geral')filt='';
  $('filt').innerHTML=fo.map(([k,n])=>`<option value="${k}" ${k===filt?'selected':''}>${esc(n)}</option>`).join('');
  $('vMapa').setAttribute('aria-pressed',tab==='mapa');$('vPainel').setAttribute('aria-pressed',tab==='painel');
  $('bLote').hidden=!canWrite;$('bVis').hidden=$('bVis2').hidden=!canWrite;if(!canWrite&&VI)closeVis();
  $('atName').textContent=O.tituloCurto||O.titulo;$('pl').innerHTML=VIEWS.map(v=>`<option value="${v.id}" ${v.id===view?'selected':''}>${esc(v.n)}</option>`).join('')}
function renderLegend(){
  $('legend').innerHTML=(APP?'<button class="lgb" data-lg>Legenda ▾</button>':'')+'<div class="legend">'+(mode==='geral'?Object.values(SIT).map(([n,c])=>`<span><i style="background:${c}"></i>${n}</span>`).join(''):
   ['C','NC','NA','P',''].map(k=>`<span><i style="background:${COL[k]}"></i>${STN[k]}</span>`).join(''))+`<button class="lnk sym" data-sym>Símbolos da planta</button></div>`}
function openSimbolos(){const box=(n,side)=>`<span class="sbox ${side}">${n}</span>`;
  openDlg('Como ler a planta',`<table class="symt"><tbody>
   <tr><td><span class="selo">${box(2,'b')}${box(1,'l')}${box(1,'t')}</span></td><td><b>Selo de acabamentos do ambiente.</b> Três códigos, na ordem <b>piso · parede · teto</b>. O traço grosso indica a superfície: embaixo = piso, na lateral = parede, em cima = teto/forro. O significado de cada número está no quadro de acabamentos do projeto.</td></tr>
   <tr><td><span class="room">DA / SCP<br><small>A=36,59 m²<br>PD=2,64<br>P=25,63</small></span></td><td><b>Identificação do ambiente.</b> A = área de piso (m²) · PD = pé-direito (altura do piso ao forro, m) · P = perímetro (m).</td></tr>
   <tr><td><svg viewBox="0 0 60 26" width="70"><circle cx="12" cy="13" r="8" fill="none" stroke="#222" stroke-width="1.4"/><path d="M12 5a8 8 0 0 1 8 8H12zM12 21a8 8 0 0 1-8-8h8z" fill="#222"/><text x="24" y="12" font-size="9">1,36</text></svg></td><td><b>Nível do piso acabado</b> (m), medido a partir da referência da obra.</td></tr>
   <tr><td><span class="tagov">PM01</span> <span class="tagov">PC02</span> <span class="tagov">JA15</span></td><td><b>Código de esquadria.</b> Começa com P = porta, J = janela, seguido do número que aparece no quadro de esquadrias (medidas, material e ferragens).</td></tr>
   <tr><td><span class="tagci">BS01</span> <span class="tagci">CI01</span> <span class="tagci">T01</span></td><td><b>Código de louça, metal ou acessório</b> (ex.: bacia sanitária, cuba, torneira). Ver o memorial de louças e metais.</td></tr>
   <tr><td><svg viewBox="0 0 60 30" width="60"><circle cx="30" cy="15" r="12" fill="none" stroke="#222" stroke-width="1.4"/><line x1="18" y1="15" x2="42" y2="15" stroke="#222"/><text x="30" y="12" font-size="8" text-anchor="middle">1</text><text x="30" y="24" font-size="8" text-anchor="middle">07</text><path d="M18 15 8 9v12z" fill="#222"/></svg></td><td><b>Indicação de corte ou vista.</b> Número de cima = corte; de baixo = prancha onde ele está. A seta mostra o lado para onde se olha.</td></tr>
   <tr><td><svg viewBox="0 0 70 10" width="70"><line x1="2" y1="5" x2="68" y2="5" stroke="#222" stroke-dasharray="6 4"/></svg></td><td><b>Linha tracejada:</b> projeção de algo acima do plano de corte (cobertura, forro, marquise, pergolado) ou eixo.</td></tr>
   <tr><td><svg viewBox="0 0 70 14" width="70"><line x1="2" y1="7" x2="68" y2="7" stroke="#222"/><path d="M8 3l-4 8M64 3l-4 8" stroke="#222"/><text x="35" y="5" font-size="7" text-anchor="middle">2,75</text></svg></td><td><b>Cota:</b> medida em metros entre as marcas.</td></tr>
  </tbody></table><p class="meta" style="margin:0">A legenda completa (quadro de acabamentos, esquadrias, louças) fica nas outras pranchas do projeto; as 3 pranchas recebidas (01, 02 e 04) não trazem essas tabelas.</p>`,`<button class="btn pri" id="symx">Fechar</button>`);$('symx').onclick=closeDlg}
function roomLabel(s){
  const nm=s.n.replace(/\s*\([\d.,]+\s*m²\)/,'');
  let x=s.lx,y=s.ly,w=s.lw;if(x==null){x=s.x;y=s.y+20;w=70}
  let L=[nm];if(nm.length>14){const ws=nm.split(' ');let best=null;for(let i=1;i<ws.length;i++){const a=ws.slice(0,i).join(' '),b=ws.slice(i).join(' '),m=Math.max(a.length,b.length);if(!best||m<best[0])best=[m,a,b]}if(best)L=[best[1],best[2]]}
  const ch=Math.max(...L.map(t=>t.length)),fit=Math.min(22,(w*.9)/(ch*.58));
  return `<text x="${x}" y="${y}" data-fit="${fit.toFixed(2)}" class="${passFilter(s)?'':'dim'}">${L.map((t,i)=>`<tspan x="${x}" dy="${i?'1.1em':L.length>1?'-0.55em':0}">${esc(t)}</tspan>`).join('')}</text>`}
// rótulos: tamanho fixo na tela (~11 px); somem quando não cabem no ambiente
function fitLabels(){const svg=$('map'),r=svg.getBoundingClientRect();if(!r.width||!vb)return;
  const sc=Math.min(r.width/vb[2],r.height/vb[3]);
  const T=[...svg.querySelectorAll('.rlab text')].sort((a,b)=>b.dataset.fit-a.dataset.fit),on=[];
  T.forEach(t=>{const f=Math.min(+t.dataset.fit,12/sc);if(f*sc<7){t.style.display='none';return}t.style.display='';t.setAttribute('font-size',f.toFixed(2));
    const b=t.getBBox(),g=3/sc;if(on.some(o=>b.x-g<o.x+o.width&&o.x<b.x+b.width+g&&b.y-g<o.y+o.height&&o.y<b.y+b.height+g))t.style.display='none';else on.push(b)})}
function renderMap(){
  const V=VIEWS.find(v=>v.id===view);if(!vb)vb=[...V.b];
  $('map').setAttribute('viewBox',vb.join(' '));
  $('map').innerHTML=`<image href="${V.img}" x="${V.b[0]}" y="${V.b[1]}" width="${V.b[2]}" height="${V.b[3]}" preserveAspectRatio="none"/>`+
   SECTORS.filter(s=>s.v===view).map(s=>{const c=colorOf(s),cls='sec'+(s.id===sel?' sel':'')+(passFilter(s)?'':' dim');const tt=`<title>${esc(s.n)} — ${SIT[info(s).sit][0]}</title>`;
    return s.p?`<polygon class="${cls}" data-id="${s.id}" points="${s.p}" fill="${c}" stroke="${c==='transparent'?'#999':c}">${tt}</polygon>`:
    `<circle class="${cls} pin" data-id="${s.id}" cx="${s.x}" cy="${s.y}" r="11" fill="${c==='transparent'?'#bbb':c}" style="fill-opacity:.9">${tt}</circle>`}).join('')+
   '<g class="rlab" aria-hidden="true">'+SECTORS.filter(s=>s.v===view).map(roomLabel).join('')+'</g>'+
   ncList().filter(n=>n.status==='Aberta'&&n.px!=null&&byId[n.setor].v===view).map(n=>`<g class="ncpin${ncLate(n)?' late':''}" data-ncpin="${n.setor}|${n.servico}|${n.item}" transform="translate(${n.px} ${n.py})"><title>${ncNum(n)} — ${esc(byId[n.setor].n)}: ${esc(label(n.servico,n.item))}</title><path d="M0 0c-7-9-11-14-11-20a11 11 0 0 1 22 0c0 6-4 11-11 20z"/><text y="-16">!</text></g>`).join('');fitLabels()}
function renderLeft(){
  const all=ncList(),ab=all.filter(n=>n.status==='Aberta'),late=ab.filter(ncLate),res=all.filter(n=>n.status==='Resolvida');
  const L={ab,late,res}[ncTab].sort((a,b)=>ncTab==='res'?b.resolvida_em-a.resolvida_em:(a.prazo||'9')<(b.prazo||'9')?-1:(a.prazo||'9')>(b.prazo||'9')?1:b.aberta_em-a.aberta_em);
  $('nccard').innerHTML=`<h2>Não conformidades <span class="count ${ab.length?'bad':''}">${ab.length} abertas</span></h2>
   <div class="ncf" role="group" aria-label="Filtrar NCs">${[['ab','Abertas',ab.length],['late','Vencidas',late.length],['res','Resolvidas',res.length]].map(([k,n,c])=>`<button data-nct="${k}" aria-pressed="${ncTab===k}">${n} (${c})</button>`).join('')}</div>`+
   (L.length?`<ul class="ncl">${L.map(n=>{const s=byId[n.setor];
     return `<li><button data-nc="${esc(n.setor)}|${esc(n.servico)}|${esc(n.item)}" style="${n.status==='Resolvida'?'border-left-color:var(--c)':''}"><span class="nn">${ncNum(n)}</span>${n.status==='Aberta'&&!ncHasPhoto(n)?'<span class="tagw">sem foto</span>':''}<b>${esc(s.n)}</b>
      <span class="q">${esc(label(n.servico,n.item))}</span>${n.descricao?`<div class="o">${esc(n.descricao)}</div>`:''}
      <div class="meta">${n.responsavel?esc(n.responsavel)+' · ':''}${n.prazo?`prazo <span class="${ncLate(n)?'late':''}">${fmtD(n.prazo)}</span> · `:''}${n.status==='Resolvida'?'resolvida em '+fmt(n.resolvida_em):ncDays(n)+' dia(s) em aberto'}</div></button></li>`}).join('')}</ul>`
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
function itemHtml(s,v,it,k){const r=rec(s.id,v.id,it.id),dis=canWrite?'':'disabled';
  const ph=photosOf(s.id).filter(c=>c.v===v.id&&c.i===it.id),nc=ncOpen(s.id,v.id,it.id);
  const resolved=ncList().filter(n=>n.setor===s.id&&n.servico===v.id&&n.item===it.id&&n.status==='Resolvida');
  const ant=ph.find(c=>c.fase==='antes'),dep=ph.find(c=>c.fase==='depois');
  return `<div class="it${r.st==='NC'?' isnc':''}" id="it-${v.id}-${it.id}" data-v="${v.id}" data-i="${it.id}"><div class="row">
   <div class="nm"><em>${ixOf(v)}.${k+1}</em>${esc(it.n)}<small>${esc(it.c)}</small><small><b>Como verificar:</b> ${esc(it.m)}</small></div>
   <div class="ctl">${canWrite?`<button class="cam" data-cam="${v.id}|${it.id}" aria-label="Tirar foto: ${esc(it.n)}" title="Tirar foto deste item">${camSvg}</button>`:''}
   <div class="seg" role="group" aria-label="Resultado ${esc(it.n)}">${['C','NC','NA'].map(x=>`<button data-st="${x}" ${r.st===x?`data-on="${x}"`:''} aria-pressed="${r.st===x}" ${dis}>${x}</button>`).join('')}</div></div></div>
   <div class="dw"><input type="text" data-obs placeholder="Observação${r.st==='NC'?' — descreva a não conformidade':''}" value="${esc(r.obs||'')}" ${dis} aria-label="Observação: ${esc(it.n)}">${canWrite?mic():''}</div>
   ${nc?`<div class="ncbox"><div class="hd">${ncNum(nc)} · aberta há ${ncDays(nc)} dia(s)${ncLate(nc)?' · <span class="late">PRAZO VENCIDO</span>':''}</div>
     <label>Ação exigida<span class="dw"><input type="text" data-nc="acao" data-id="${nc.id}" value="${esc(nc.acao)}" placeholder="O que a empreiteira deve fazer" ${dis}>${canWrite?mic():''}</span></label>
     <div class="two"><label>Responsável<input type="text" data-nc="responsavel" data-id="${nc.id}" value="${esc(nc.responsavel)}" ${dis}></label><label>Prazo<input type="date" data-nc="prazo" data-id="${nc.id}" value="${esc(nc.prazo||'')}" ${dis}></label></div>
     <div class="ncloc">${nc.px!=null?`📍 Local marcado na planta · <button class="lnk" data-ncsee="${nc.id}">ver</button>${canWrite?` · <button class="lnk" data-ncpick="${nc.id}">remarcar</button>`:''}`:canWrite?`<button class="btn" data-ncpick="${nc.id}">📍 Marcar o local na planta</button>`:''}</div></div>
     ${!ncHasPhoto(nc)&&canWrite?`<div class="warn">Falta a foto da NC. <button class="btn" data-cam="${v.id}|${it.id}|antes">Tirar foto</button></div>`:''}`:''}
   ${ant||dep?`<div class="ad"><figure><figcaption>Antes (NC)</figcaption>${ant?thumb(ant):'<div class="none">sem foto</div>'}</figure><figure><figcaption>Depois (correção)</figcaption>${dep?thumb(dep):`<div class="none">${canWrite&&!nc?`<button class="lnk" data-cam="${v.id}|${it.id}|depois">tirar foto</button>`:'aguardando'}</div>`}</figure></div>`:''}
   ${r.at||ph.length||resolved.length?`<div class="who">${r.at&&r.st?`${esc(r.st)} · ${esc(r.by||'')} ${fmt(r.at)}`:''}${ph.length?` <button class="lnk" data-pf="${v.id}|${it.id}">${ph.length} foto${ph.length>1?'s':''}</button>`:''}${resolved.length?` · ${resolved.length} NC resolvida${resolved.length>1?'s':''}`:''}</div>`:''}</div>`}
function pfMatch(c){if(!pf)return true;if(pf==='geral')return !c.v;if(pf==='nc')return !!c.fase;const[v,i]=pf.split('|');return c.v===v&&(!i||c.i===i)}
function renderSide(){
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
   :`<p class="meta">Nenhuma foto ainda. Use o botão de câmera de cada item ou "Adicionar fotos" nos comentários.</p>`;
  const svcHtml=svcsOf(s).map(v=>{const x=svcStat(s,v),isO=open.has(v.id);let lastEt='',body='';
    if(isO){body=`<div class="items">${canWrite&&x.p?`<div class="svcact"><button class="lnk" data-allna="${v.id}">Não se aplica a este ambiente (marcar pendentes como NA)</button></div>`:''}`+
      v.itens.map((it,k)=>{const h=it.et!==lastEt?`<div class="et">${esc(it.et)}</div>`:'';lastEt=it.et;return h+itemHtml(s,v,it,k)}).join('')+'</div>'}
    return `<div class="svc"><button class="sh" data-tog="${v.id}" aria-expanded="${isO}"><span class="ix">${ixOf(v)}</span>
     <span class="nm">${esc(v.n)}<small>${x.c+x.na} de ${x.t} itens liberados${x.nc?` · ${x.nc} NC`:''}</small></span>
     <span class="stb" style="background:${COL[x.st]}">${STN[x.st]}</span><span class="chev" aria-hidden="true"></span>${bar(x,'mini')}</button>${body}</div>`}).join('');
  const opts=svcsOf(s).map(v=>`<optgroup label="${ixOf(v)}. ${esc(v.n)}"><option value="${v.id}|" ${draft.v===v.id&&!draft.i?'selected':''}>${esc(v.n)} — geral</option>${v.itens.map((it,k)=>`<option value="${v.id}|${it.id}" ${draft.v===v.id&&draft.i===it.id?'selected':''}>${ixOf(v)}.${k+1} ${esc(it.n)}</option>`).join('')}</optgroup>`).join('');
  const feed=all.filter(c=>c.k!=='status'),hist=all.filter(c=>c.k==='status');
  el.innerHTML=`<div class="abk"><button data-back>‹ Mapa</button><span>${esc(s.n)}</span></div><div class="head"><div class="meta">${esc(viewName(s.v))} · ${String(s.a).replace('.',',')} m²</div><h2>${esc(s.n)}</h2>
   <span class="pill" style="background:${sc}">${sn}</span>
   <div class="etapa">Etapa atual: <b>${I.et?`${esc(I.et.n)}${I.eti?' › '+esc(I.eti.et)+': '+esc(I.eti.n):''}`:'Todos os serviços liberados'}</b></div>
   ${bar(I,'prog')}<div class="counts"><span>${I.c} C</span><span>${I.nc} NC</span><span>${I.na} NA</span><span>${I.p} pendentes</span><span>${I.pct}% liberado</span></div>
   ${R?`<div class="recb"><b>Recebido em ${fmtD(R.data)}</b><br>Fiscal: ${esc(R.fiscal_nome)} · Empreiteira: ${esc(R.emp_nome)}${R.obs?`<br>${esc(R.obs)}`:''}<br><button class="lnk" data-rep="fvs1">Ver termo / FVS</button>${canWrite?` · <button class="lnk" id="recdel">Desfazer recebimento</button>`:''}</div>`
     :I.sit==='lib'&&canWrite?`<div class="recb">Todos os itens liberados. <button class="btn pri" id="recnew">Registrar recebimento</button></div>`:''}
   <div style="margin-top:8px"><button class="lnk" data-rep="fvs1">Gerar FVS deste ambiente (PDF)</button></div></div>
   ${s.renders&&s.renders.length?`<h3>Projeto · como vai ficar (${s.renders.length})</h3><div class="pics"><div class="gal rgal">${s.renders.map((f,i)=>`<button class="th" data-rd="${i}" aria-label="Abrir imagem do projeto ${i+1}"><img src="${esc(f)}" alt="" loading="lazy"></button>`).join('')}</div><p class="meta" style="margin:6px 0 0">Imagens ilustrativas do conceito aprovado (Keeping Arquitetura).${O.modelo3d?` <button class="lnk" data-go3d>Entrar no ambiente em 3D</button>`:''}</p></div>`:O.modelo3d?`<div style="margin:10px 14px 0"><button class="lnk" data-go3d>Entrar no ambiente em 3D</button></div>`:''}
   <h3 id="fotos">Fotos (${photos.length})</h3><div class="pics">${gal}</div>
   <h3>Serviços (na ordem de execução) — toque para ver os itens</h3><div class="svcs">${svcHtml}</div>
   <h3>Comentários</h3><div class="cm">
   <label class="meta" for="csvc">Sobre</label><select id="csvc"><option value="|">O ambiente todo</option>${opts}</select>
   ${cmOpen||draft.t?`<div class="dw"><textarea id="ctx" placeholder="Escreva ou dite um comentário…" aria-label="Comentário" ${dis}>${esc(draft.t)}</textarea>${canWrite?mic():''}</div>`:''}
   <div class="act">${canWrite?`${cmOpen||draft.t?'':'<button class="btn" id="cmopen">Escrever comentário</button>'}<button class="btn" id="addf">Adicionar fotos</button>`:''}<span class="sp"></span>${cmOpen||draft.t?`<button class="btn pri" id="send" ${dis}>Enviar</button>`:''}</div>
   <ul class="feed">${feed.map(c=>`<li><div class="t">${c.v?`<span class="tag">${esc(label(c.v,c.i))}</span>`:''}${c.fase?`<span class="tag">${c.fase==='antes'?'NC':'Correção'}</span>`:''}${esc(c.by||'')} · ${fmt(c.at)}</div>
     ${c.t?`<div>${esc(c.t)}</div>`:''}${c.f&&photoUrl(c.f)?thumb(c,'sm'):''}</li>`).join('')||'<li class="meta">Nenhum comentário ainda.</li>'}</ul>
   ${hist.length?`<details class="hist"><summary>Histórico de liberações (${hist.length})</summary><ul class="feed">${hist.map(c=>`<li><div class="t">${c.v?`<span class="tag">${esc(label(c.v,c.i))}</span>`:''}${esc(c.by||'')} · ${fmt(c.at)}</div><div>Marcou <b style="color:${COL[c.st]||'var(--mute)'}">${esc(c.st||'pendente')}</b>${c.t?' — '+esc(c.t):''}</div></li>`).join('')}</ul></details>`:''}</div>`}
function renderAll(){renderKpis();renderBar();if(VI)renderVis();if(window.V3D&&V3D.on)V3D.update();
  if(APP){renderMap();renderLeft();renderSide();renderLegend();renderPeek();if(AT==='painel')renderPainel();return}
  if(tab==='mapa'){renderMap();renderLeft();renderSide();renderLegend()}else renderPainel()}
function renderPeek(){const p=$('peek');if(!APP||AT!=='mapa'||!sel){p.hidden=true;return}const s=byId[sel],I=info(s),[sn,sc]=SIT[I.sit];
  p.hidden=false;p.innerHTML=`<b>${esc(s.n)}</b><button class="btn pri open" data-goamb>Abrir ›</button><div><span class="pill" style="background:${sc}">${sn}</span> <span class="meta">${I.pct}% liberado${I.nc?` · <b style="color:var(--nc)">${I.nc} NC</b>`:''}</span></div>${bar(I,'mini')}`}
$('peek').addEventListener('click',e=>{if(e.target.closest('[data-goamb]')||e.target.closest('#peek'))setAt('amb')});
function setAt(x){AT=x;document.body.dataset.at=x;document.querySelectorAll('#appnav [data-at]').forEach(b=>b.setAttribute('aria-current',b.dataset.at===x));
  if(x==='painel')renderPainel();renderPeek();if(x==='mapa'){renderMap()}window.scrollTo(0,0)}
$('legend').addEventListener('click',e=>{if(e.target.closest('[data-sym]')){openSimbolos();return}if(e.target.closest('[data-lg]'))$('legend').classList.toggle('open')});
$('appnav').addEventListener('click',e=>{const b=e.target.closest('[data-at]');if(b)setAt(b.dataset.at)});
// move elementos entre o layout do site e o do app
const HOME={};['obx','auth','kpis','gMode','gFilt','gAct'].forEach(id=>{const n=$(id);HOME[id]=[n.parentNode,n.nextSibling]});
function buildMais(){if($('mAuth'))return;$('mais').innerHTML=`<div class="mcard"><h2>Conta</h2><div id="mAuth"></div></div>
  <div class="mcard"><h2>Obra</h2><b>${esc(O.titulo)}</b><div class="chips">${(O.etiquetas||[]).map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>${OBRAS.length>1?'<button class="btn" id="mObra" style="margin-top:10px">Trocar de obra</button>':''}</div>
  <div class="mcard"><h2>Mapa</h2><div id="mExib" style="display:grid;gap:10px"></div></div>
  <div class="mcard"><h2>Ações</h2><div id="mAct"></div>${isStandalone()?'':'<button class="btn" id="mInst">Instalar app</button>'}</div>`;
  const mi=$('mInst');if(mi)mi.onclick=()=>$('inst').click();const mo=$('mObra');if(mo)mo.onclick=()=>openObras()}
function applyLayout(){const app=mqApp.matches||(isStandalone()&&matchMedia('(max-width:1100px)').matches);if(app===APP)return;APP=app;document.body.classList.toggle('app',app);
  if(app){buildMais();$('atSync').appendChild($('obx'));$('mAuth').appendChild($('auth'));$('pKpis').appendChild($('kpis'));$('mExib').append($('gMode'),$('gFilt'));$('mAct').appendChild($('gAct'));
    $('main').hidden=false;$('painel').hidden=false;setAt(AT);renderAll()}
  else{for(const id of ['gAct','gFilt','gMode','kpis','auth','obx']){const[p,n]=HOME[id];p.insertBefore($(id),n&&n.parentNode===p?n:null)}$('peek').hidden=true;setTab(tab)}}
function banner(t){$('banner').textContent=t||'';$('banner').classList.toggle('on',!!t)}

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
const isNet=e=>!navigator.onLine||!e||/fetch|network|load failed|timeout/i.test(e.message||String(e))||e.status===0;
async function exec(op){let r;
  if(op.t==='upsert')r=await sb.from(op.tb).upsert(op.rows,op.ign?{ignoreDuplicates:true}:{});
  else if(op.t==='update')r=await sb.from(op.tb).update(op.patch).eq(op.col||'id',op.id);
  else if(op.t==='delete')r=await sb.from(op.tb).delete().eq(op.col||'id',op.id);
  else if(op.t==='photo'){r=await sb.storage.from('fotos').upload(op.path,op.blob,{contentType:'image/jpeg',upsert:true});if(r.error&&!/exists/i.test(r.error.message))throw r.error;r=await sb.from('comentarios').upsert([op.row],{ignoreDuplicates:true})}
  else if(op.t==='rmfile')r=await sb.storage.from('fotos').remove([op.path]);
  if(r&&r.error)throw r.error}
let pendingN=0,flushing=false,loaded=false;
async function obCount(){const a=await obAll();pendingN=a?a.length:0;const b=$('obx');b.hidden=!pendingN;b.textContent=`${pendingN} envio${pendingN>1?'s':''} pendente${pendingN>1?'s':''}`;b.title='Será enviado quando a internet voltar'}
async function send(op){
  if(!canWrite){banner('Somente leitura: entre com uma conta da equipe para alterar.');return}
  const q=await obAll();
  if(!(q&&q.length)){try{await exec(op);return}catch(e){if(!isNet(e)){fail(e);return}}}
  await obAdd(op);await obCount();banner('Sem internet: as alterações ficam guardadas neste aparelho e serão enviadas automaticamente.')}
async function flush(){if(flushing||!navigator.onLine)return;flushing=true;
  try{const q=await obAll()||[];for(const op of q){try{await exec(op);await obDel(op.k)}catch(e){if(isNet(e))break;console.error(e);await obDel(op.k)}}}
  finally{flushing=false;await obCount();if(!pendingN&&/Sem internet/.test($('banner').textContent))banner('')}}
addEventListener('online',()=>{flush();load()});setInterval(flush,30000);
function fail(e){console.error(e);
  if(e&&(e.code==='42501'||/row-level security|permission/i.test(e.message||''))){canWrite=false;banner('Você não tem permissão para alterar este mapa. Peça acesso ao responsável.');renderAll();return}
  banner('Não foi possível salvar: '+(e&&e.message||'erro desconhecido'))}
// leitura
const fromRow=r=>({s:r.setor,v:r.servico,i:r.item,st:r.st,obs:r.obs||'',by:r.por,at:+r.em});
const cRow=r=>({id:r.id,s:r.setor,v:r.servico,i:r.item,k:r.tipo,st:r.st,t:r.texto||'',f:r.foto,fase:r.fase,by:r.por,at:+r.em});
const nRow=r=>({...r,aberta_em:+r.aberta_em,resolvida_em:r.resolvida_em?+r.resolvida_em:null,em:+r.em});
async function load(){
  try{const recCols=canWrite?'*':'setor,fiscal_nome,emp_nome,data,obs,por,em';
    const [a,b,c,d]=await Promise.all([sb.from('liberacoes').select('*').not('item','is',null),sb.from('comentarios').select('*').order('em',{ascending:false}).limit(20000),sb.from('ncs').select('*'),sb.from('recebimentos').select(recCols)]);
    const er=a.error||b.error||c.error||d.error;if(er)throw er;
    const o={};for(const r of a.data)if(byId[r.setor])o[r.id]=fromRow(r);LIB=o;
    const local=CMS.filter(x=>localImg[x.f]);CMS=b.data.map(cRow).concat(local.filter(x=>!b.data.some(r=>r.id===x.id)));
    NCS=Object.fromEntries(c.data.map(r=>[r.id,nRow(r)]));REC=Object.fromEntries(d.data.map(r=>[r.setor,r]));
    loaded=true;renderAll();kvSet('snap-'+OID,{LIB,CMS:CMS.filter(x=>!localImg[x.f]),NCS,REC:Object.fromEntries(Object.entries(REC).map(([k,v])=>[k,{...v,fiscal_assinatura:null,emp_assinatura:null}])),at:Date.now()});
    if(/Sem internet: mostrando/.test($('banner').textContent))banner('')}
  catch(e){console.error(e);const s=await kvGet('snap-'+OID);
    if(s&&!Object.keys(LIB).length){LIB=s.LIB||{};CMS=s.CMS||[];NCS=s.NCS||{};REC=s.REC||{};renderAll()}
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
function setStatus(sid,vid,iid,st){if(!canWrite)return;
  const k=key(sid,vid,iid),cur=LIB[k]||{};const nst=cur.st===st?null:st,now=Date.now();
  const doc={s:sid,v:vid,i:iid,st:nst,obs:cur.obs||'',by:ME,at:now};LIB[k]=doc;
  send({t:'upsert',tb:'liberacoes',rows:[{id:k,setor:sid,servico:vid,item:iid,st:nst,obs:doc.obs,por:ME,em:now}]});
  const cm={id:uuid(),setor:sid,servico:vid,item:iid,tipo:'status',st:nst,texto:doc.obs,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});
  const nc=ncOpen(sid,vid,iid);let ask=null;
  if(nst==='NC'&&!nc){const n={id:uuid(),setor:sid,servico:vid,item:iid,descricao:doc.obs,acao:'',responsavel:'',prazo:null,status:'Aberta',aberta_em:now,resolvida_em:null,reverificacao:null,por:ME,em:now};
    NCS[n.id]=n;send({t:'upsert',tb:'ncs',rows:[n]});ask='antes'}
  else if(nc&&(nst==='C'||nst==='NA')){const patch={status:'Resolvida',resolvida_em:now,reverificacao:today(),em:now};Object.assign(nc,patch);send({t:'update',tb:'ncs',id:nc.id,patch});if(nst==='C')ask='depois'}
  else if(nc&&!nst){delete NCS[nc.id];send({t:'delete',tb:'ncs',id:nc.id})}
  renderAll();return ask}
function allNA(sid,vid){if(!canWrite)return;const v=svcById[vid],now=Date.now();
  const its=v.itens.filter(it=>!rec(sid,vid,it.id).st);if(!its.length)return;
  const rows=its.map(it=>{const k=key(sid,vid,it.id);LIB[k]={s:sid,v:vid,i:it.id,st:'NA',obs:'Não se aplica a este ambiente',by:ME,at:now};return{id:k,setor:sid,servico:vid,item:it.id,st:'NA',obs:'Não se aplica a este ambiente',por:ME,em:now}});
  send({t:'upsert',tb:'liberacoes',rows});
  const cm={id:uuid(),setor:sid,servico:vid,item:null,tipo:'status',st:'NA',texto:`Serviço não se aplica a este ambiente (${rows.length} itens)`,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});renderAll()}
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
function sendPhoto(blob,ctx,note){if(!canWrite)return;
  const d=new Date(),ymd=d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const path=`${ctx.s}/${ctx.v||'geral'}${ctx.i?'-'+ctx.i:''}_${ymd}_${Date.now()}${ctx.fase?'_'+ctx.fase:''}.jpg`;
  localImg[path]=URL.createObjectURL(blob);
  const row={id:uuid(),setor:ctx.s,servico:ctx.v||null,item:ctx.i||null,tipo:'nota',texto:note||'',foto:path,fase:ctx.fase||null,por:ME,em:Date.now()};
  CMS.push(cRow(row));send({t:'photo',path,blob,row});renderSide();renderLeft()}
async function delPhoto(c){if(!canWrite)return;CMS=CMS.filter(x=>x!==c);
  if(c.t){CMS.push({...c,f:null});send({t:'update',tb:'comentarios',id:c.id,patch:{foto:null}})}else send({t:'delete',tb:'comentarios',id:c.id});
  send({t:'rmfile',path:c.f})}

// =====================================================================
//  Editor de foto: marcação + carimbo
// =====================================================================
let ED=null;
const fileIn=$('file'),camIn=$('cam');let capCtx=null;
function capture(ctx,useCam){if(!canWrite)return;capCtx=ctx;(useCam?camIn:fileIn).click()}
async function onFiles(e){const fs=[...e.target.files];e.target.value='';if(!fs.length||!capCtx)return;openEditor(fs,capCtx)}
fileIn.addEventListener('change',onFiles);camIn.addEventListener('change',onFiles);
async function openEditor(files,ctx){ED={files,k:0,ctx,shapes:[],tool:'circ',img:null};$('ed').hidden=false;$('edall').hidden=files.length<2;await edLoad()}
async function edLoad(){const f=ED.files[ED.k];ED.shapes=[];ED.img=null;$('edok').disabled=true;$('ednote').value='';
  const s=byId[ED.ctx.s];$('edt').textContent=`${ED.files.length>1?`Foto ${ED.k+1} de ${ED.files.length} · `:''}${s?s.n:''} · ${label(ED.ctx.v,ED.ctx.i)}${ED.ctx.fase?(ED.ctx.fase==='antes'?' · foto da NC':' · foto da correção'):''}`;
  try{ED.img=await createImageBitmap(f,{imageOrientation:'from-image'})}catch(e){const u=URL.createObjectURL(f);ED.img=await new Promise((r,j)=>{const i=new Image();i.onload=()=>r(i);i.onerror=j;i.src=u})}
  const k=Math.min(1,1920/Math.max(ED.img.width,ED.img.height));const cv=$('edcv');cv.width=Math.round(ED.img.width*k);cv.height=Math.round(ED.img.height*k);edFit();edDraw();$('edok').disabled=false}
function edFit(){if(!ED||!ED.img)return;const c=$('edc').getBoundingClientRect(),cv=$('edcv');const k=Math.min(c.width/cv.width,c.height/cv.height);cv.style.width=Math.floor(cv.width*k)+'px';cv.style.height=Math.floor(cv.height*k)+'px'}
addEventListener('resize',edFit);addEventListener('resize',fitLabels);
function drawShapes(g,shapes,W){g.lineCap='round';g.lineJoin='round';
  for(const sh of shapes){g.strokeStyle='#ff1744';g.lineWidth=Math.max(4,W*.006);g.beginPath();
    if(sh.t==='circ'){const cx=(sh.a[0]+sh.b[0])/2,cy=(sh.a[1]+sh.b[1])/2,rx=Math.abs(sh.b[0]-sh.a[0])/2,ry=Math.abs(sh.b[1]-sh.a[1])/2;g.ellipse(cx,cy,Math.max(rx,2),Math.max(ry,2),0,0,Math.PI*2);g.stroke()}
    else if(sh.t==='seta'){const[x1,y1]=sh.a,[x2,y2]=sh.b,an=Math.atan2(y2-y1,x2-x1),h=Math.max(18,W*.025);g.moveTo(x1,y1);g.lineTo(x2,y2);g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(an-.45),y2-h*Math.sin(an-.45));g.moveTo(x2,y2);g.lineTo(x2-h*Math.cos(an+.45),y2-h*Math.sin(an+.45));g.stroke()}
    else{sh.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()}}}
function edDraw(){if(!ED||!ED.img)return;const cv=$('edcv'),g=cv.getContext('2d');g.drawImage(ED.img,0,0,cv.width,cv.height);drawShapes(g,ED.shapes,cv.width)}
function edPt(e){const cv=$('edcv'),r=cv.getBoundingClientRect();return[(e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height]}
{const cv=$('edcv');let cur=null;
 cv.addEventListener('pointerdown',e=>{if(!ED||!ED.img)return;cv.setPointerCapture(e.pointerId);const p=edPt(e);cur=ED.tool==='livre'?{t:'livre',p:[p]}:{t:ED.tool,a:p,b:p};ED.shapes.push(cur);edDraw()});
 cv.addEventListener('pointermove',e=>{if(!cur)return;const p=edPt(e);if(cur.t==='livre')cur.p.push(p);else cur.b=p;edDraw()});
 const end=()=>{if(cur&&cur.t!=='livre'&&Math.hypot(cur.b[0]-cur.a[0],cur.b[1]-cur.a[1])<8)ED.shapes.pop();cur=null;ED&&edDraw()};
 cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end)}
document.querySelectorAll('#ed [data-tool]').forEach(b=>b.onclick=()=>{ED.tool=b.dataset.tool;document.querySelectorAll('#ed [data-tool]').forEach(x=>x.setAttribute('aria-pressed',x===b))});
$('edundo').onclick=()=>{ED.shapes.pop();edDraw()};
$('edcancel').onclick=()=>{$('ed').hidden=true;ED=null};
function stamp(cv,ctx,note){const g=cv.getContext('2d'),W=cv.width,H=cv.height,fs=Math.max(15,Math.round(W*.016)),lh=fs*1.3;
  const s=byId[ctx.s],d=new Date();
  const lines=[`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())} · ${ME||''}`,`${s?s.n:''} — ${s?viewName(s.v):''}`,
    `${label(ctx.v,ctx.i)}${ctx.fase?(ctx.fase==='antes'?' · NC (antes)':' · correção (depois)'):''}`,...(note?[note]:[])];
  const bh=lines.length*lh+fs*.8;g.fillStyle='rgba(0,0,0,.62)';g.fillRect(0,H-bh,W,bh);g.fillStyle='#fff';g.font=`600 ${fs}px Arial,sans-serif`;g.textBaseline='top';
  lines.forEach((l,i)=>{let t=l;while(g.measureText(t).width>W*.78&&t.length>4)t=t.slice(0,-2);if(t!==l)t+='…';g.fillText(t,fs*.6,H-bh+fs*.4+i*lh)});
  g.font=`${Math.round(fs*.8)}px Arial,sans-serif`;g.textAlign='right';g.fillText(O.tituloCurto||'Mapa da Obra',W-fs*.6,H-bh+fs*.4);g.textAlign='left'}
async function edFinish(withShapes){const cv=document.createElement('canvas'),src=$('edcv');cv.width=src.width;cv.height=src.height;const g=cv.getContext('2d');
  g.drawImage(ED.img,0,0,cv.width,cv.height);if(withShapes)drawShapes(g,ED.shapes,cv.width);const note=$('ednote').value.trim();stamp(cv,ED.ctx,note);
  const blob=await new Promise(r=>cv.toBlob(r,'image/jpeg',.82));sendPhoto(blob,ED.ctx,note)}
$('edok').onclick=async()=>{if(!ED||!ED.img)return;$('edok').disabled=true;await edFinish(true);ED.k++;if(ED.k<ED.files.length)await edLoad();else{$('ed').hidden=true;ED=null}};
$('edall').onclick=async()=>{await edFinish(true);ED.k++;while(ED.k<ED.files.length){await edLoad();await edFinish(false);ED.k++}$('ed').hidden=true;ED=null};

// =====================================================================
//  Visualizador de foto
// =====================================================================
function openRenders(id,i){const s=byId[id];if(!s||!s.renders||!s.renders.length)return;
  LB={list:s.renders.map((f,k)=>({url:f,cap:`${s.n} — imagem ${k+1} de ${s.renders.length} do conceito aprovado (ilustrativa)`})),i:i||0};showLB()}
function showLB(){const c=LB.list[LB.i];if(!c){closeLB();return}$('lb').hidden=false;
  if(c.url){$('lbimg').src=c.url;$('lbcap').textContent=c.cap;$('lbn').textContent=(LB.i+1)+' de '+LB.list.length;$('lbprev').disabled=LB.i<=0;$('lbnext').disabled=LB.i>=LB.list.length-1;$('lbopen').href=c.url;$('lbdel').hidden=true;$('lbclose').focus();return}
  $('lbimg').src=photoUrl(c.f);
  $('lbcap').textContent=[label(c.v,c.i),c.fase?(c.fase==='antes'?'NC (antes)':'Correção (depois)'):'',c.t,c.by||'',fmt(c.at)].filter(Boolean).join(' · ');
  $('lbn').textContent=(LB.i+1)+' de '+LB.list.length;$('lbprev').disabled=LB.i<=0;$('lbnext').disabled=LB.i>=LB.list.length-1;$('lbopen').href=photoUrl(c.f);
  const d=$('lbdel');d.hidden=!canWrite;d.classList.remove('arm');d.textContent='Excluir foto';d.disabled=false;$('lbclose').focus()}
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
function openDlg(title,body,foot){$('dbox').innerHTML=`<header><h2>${title}</h2><button class="btn" id="dx" aria-label="Fechar">✕</button></header><div class="dbody">${body}</div><div class="dfoot">${foot}</div>`;$('dlg').hidden=false;$('dx').onclick=closeDlg;const f=$('dbox').querySelector('input,select,button:not(#dx)');f&&f.focus()}
function closeDlg(){$('dlg').hidden=true;$('dbox').innerHTML=''}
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
function renderVis(){if(!VI)return;const v=svcById[VI.v],N=VI.list.length,box=$('vbody'),top=box.scrollTop;
  const doneAmb=VI.list.filter(id=>!pendOf(byId[id],v)).length;
  $('vtit').innerHTML=`<b>${ixOf(v)}. ${esc(v.n)}</b><small>${VI.end?'Vistoria concluída':`Ambiente ${VI.k+1} de ${N}`} · ${doneAmb} de ${N} concluído${doneAmb===1?'':'s'}</small>`;
  $('vprog').innerHTML=`<i style="width:${(doneAmb/N*100).toFixed(1)}%"></i>`;
  if(VI.end){let c=0,nc=0,na=0,p=0;VI.list.forEach(id=>{const x=svcStat(byId[id],v);c+=x.c;nc+=x.nc;na+=x.na;p+=x.p});
    const ok=!(p+nc);box.innerHTML=`<div class="vend"><div class="vbig${ok?'':' warn'}">${ok?'✓':'!'}</div><h2>${ok?`${esc(v.n)}: tudo liberado`:'Fim da lista de ambientes'}</h2><p>${N} ambiente${N>1?'s':''} percorrido${N>1?'s':''}${ok?'.':' — ainda há itens pendentes ou em NC.'}</p>
      <div class="vsum"><div><b>${c}</b>C</div><div class="n"><b>${nc}</b>NC</div><div><b>${na}</b>NA</div><div><b>${p}</b>pendentes</div></div>
      ${p+nc?`<button class="btn" id="vRestart">Voltar aos ambientes com pendência</button>`:''}${nc?`<button class="btn" id="vRepNC">Ver relatório das NCs</button>`:''}</div>`;
    $('vnav').innerHTML=`<button class="btn" id="vPrev">‹ Último ambiente</button><span></span><button class="btn pri" id="vExit3">Encerrar vistoria</button>`;return}
  const s=byId[VI.list[VI.k]],x=svcStat(s,v),nul=v.itens.filter(it=>!rec(s.id,v.id,it.id).st).length,done=!pendOf(s,v);
  const prox=VI.list[VI.k+1]?byId[VI.list[VI.k+1]]:null;
  box.innerHTML=`<div class="vamb"><div><small>${esc(viewName(s.v))} · ${String(s.a).replace('.',',')} m²</small><h2>${esc(s.n)}</h2></div><span class="pill" style="background:${COL[x.st]}">${esc(STN[x.st])}</span></div>
    <div class="vstat">${bar(x,'mini')}<span>${x.c} C · ${x.nc} NC · ${x.na} NA · ${x.p} pendente${x.p===1?'':'s'}</span></div>
    ${done?`<div class="vok">✓ ${esc(v.n)} concluído neste ambiente.${prox?' Toque em <b>Próximo</b> para seguir.':''}</div>`:''}
    ${v.itens.map((it,k)=>itemHtml(s,v,it,k)).join('').replace(/id="it-/g,'id="vit-')}
    ${nul?`<div class="vqa"><button class="btn" id="vAllC">Marcar os ${nul} pendentes como C</button><button class="btn" id="vNA">Serviço não se aplica aqui</button></div>`:''}`;
  box.scrollTop=top;
  $('vnav').innerHTML=`<button class="btn" id="vPrev" ${VI.k?'':'disabled'}>‹ Anterior</button><span class="vnext-n">${prox?'Próximo: '+esc(prox.n):'Último ambiente'}</span><button class="btn ${done?'pri':''}" id="vNext">${prox?'Próximo ›':'Concluir ✓'}</button>`}
function visAllC(){const s=byId[VI.list[VI.k]],v=svcById[VI.v],now=Date.now();
  const its=v.itens.filter(it=>!rec(s.id,v.id,it.id).st);if(!its.length)return;
  const rows=its.map(it=>{const k=key(s.id,v.id,it.id);LIB[k]={s:s.id,v:v.id,i:it.id,st:'C',obs:'',by:ME,at:now};return{id:k,setor:s.id,servico:v.id,item:it.id,st:'C',obs:'',por:ME,em:now}});
  send({t:'upsert',tb:'liberacoes',rows});
  const cm={id:uuid(),setor:s.id,servico:v.id,item:null,tipo:'status',st:'C',texto:`Vistoria: ${rows.length} item(ns) de ${v.n} marcados como C`,por:ME,em:now};CMS.push(cRow(cm));
  send({t:'upsert',tb:'comentarios',rows:[cm],ign:true});renderAll()}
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
  const all=ncList(),nab=all.filter(n=>inD(n.aberta_em)),nres=all.filter(n=>n.status==='Resolvida'&&inD(n.resolvida_em)),late=all.filter(ncLate),aberta=all.filter(n=>n.status==='Aberta');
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
function openRelDlg(pre){
  const sc=[...(sel?[['amb','Ambiente selecionado: '+byId[sel].n]]:[]),['planta','Planta: '+viewName(view)],['obra','Obra toda']];
  openDlg('Relatórios',`<label>Tipo<select id="xT"><option value="fvs" ${pre==='fvs1'?'selected':''}>FVS — ficha de verificação por ambiente</option><option value="fotos">Relatório fotográfico</option><option value="nc">Relatório de não conformidades</option></select></label>
   <label>Abrangência<select id="xA">${sc.map(([k,n])=>`<option value="${k}">${esc(n)}</option>`).join('')}</select></label>
   <div id="xOpt"></div>`,`<button class="btn" id="xc">Cancelar</button><button class="btn pri" id="xok">Gerar</button>`);
  const opt=()=>{const t=$('xT').value;$('xOpt').innerHTML=t==='fvs'?`<label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="xF" checked> Incluir anexo de fotos</label>`
    :t==='fotos'?`<label>Fotos<select id="xQ"><option value="">Todas</option><option value="nc">Só NC (antes e depois)</option><option value="it">Só fotos de itens (sem gerais)</option></select></label><div class="ad" style="margin:0"><label>De<input type="date" id="xDe"></label><label>Até<input type="date" id="xAte"></label></div>`
    :`<label>Situação<select id="xS"><option value="">Todas</option><option value="Aberta">Só abertas</option><option value="late">Só vencidas</option><option value="Resolvida">Só resolvidas</option></select></label><label style="display:flex;gap:8px;align-items:center;color:var(--ink)"><input type="checkbox" id="xF" checked> Incluir fotos antes/depois</label>`};
  $('xT').onchange=opt;opt();$('xc').onclick=closeDlg;
  $('xok').onclick=()=>{const t=$('xT').value,a=$('xA').value;const secs=a==='amb'?[byId[sel]]:a==='planta'?SECTORS.filter(s=>s.v===view):SECTORS;
    const o={fotos:$('xF')?.checked,q:$('xQ')?.value,de:$('xDe')?.value,ate:$('xAte')?.value,st:$('xS')?.value};closeDlg();
    if(t==='fvs')repFVS(secs,o);else if(t==='fotos')repFotos(secs,o);else repNC(secs,o)}}
function showRep(title,html,orient){$('rept').textContent=title;$('repbody').innerHTML=html;$('rep').hidden=false;
  let st=$('pgsz');if(!st){st=document.createElement('style');st.id='pgsz';document.head.appendChild(st)}
  const q=t=>'"'+String(t).replace(/["\\]/g,'').replace(/\s+/g,' ')+'"';
  st.textContent=`@page{size:A4 ${orient};margin:9mm 9mm 13mm;
    @bottom-left{content:${q((O.tituloCurto||'Obra')+' · '+title)};font:7.5pt Arial,sans-serif;color:#667}
    @bottom-right{content:"Página " counter(page) " de " counter(pages);font:7.5pt Arial,sans-serif;color:#667}}`;
  $('rep').scrollTop=0}
$('repclose').onclick=()=>{$('rep').hidden=true;$('repbody').innerHTML=''};$('repprint').onclick=()=>window.print();
const RLOGO='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round" d="M3 4h18v16H3zM3 11h8v9M11 4v4M15 11h6M15 11v9"/></svg>';
const chip=st=>`<span class="rchip r${st||'P'}">${st||'—'}</span>`;
const nf=n=>String(n).replace('.',',');
// cabeçalho padrão: título, subtítulo, código do documento e campos
function repHead(title,sub,code,fields){
  return `<div class="rh"><div class="rb"><span class="rl">${RLOGO}</span><div><b>Fiscalização de obras</b><small>${esc((O.etiquetas||[]).slice(-1)[0]||'')}</small></div></div>
   <div class="rt0"><h1>${esc(title)}</h1>${sub?`<div class="rs">${sub}</div>`:''}</div>
   <div class="rc"><div><span>Documento</span><b>${esc(code)}</b></div><div><span>Emissão</span>${fmt(Date.now())}</div><div><span>Emitido por</span>${esc(ME||'—')}</div></div></div>
   <div class="rbar"></div>
   <div class="rinfo"><div class="w2"><span>Obra</span>${esc(O.titulo)}</div>${fields.map(([k,v,w])=>`<div${w?' class="w2"':''}><span>${k}</span>${v}</div>`).join('')}</div>`}
const kpis=L=>`<div class="rk">${L.map(([n,v,c])=>`<div class="${c||''}"><b>${v}</b>${n}</div>`).join('')}</div>`;
const stack=x=>{const t=x.t||1,w=n=>(n/t*100).toFixed(2)+'%';return `<div class="rsb"><i class="c" style="width:${w(x.c)}"></i><i class="na" style="width:${w(x.na)}"></i><i class="nc" style="width:${w(x.nc)}"></i></div>`};
const sigBox=(img,role,name,date)=>`<div class="rsig"><div class="im">${img?`<img src="${img}" alt="">`:''}</div><div class="ln"></div><b>${esc(name||'Nome:')}</b><span>${role}${date?' · '+date:''}</span></div>`;
const fvsNo=s=>'FVS-'+String(SECTORS.indexOf(s)+1).padStart(2,'0');
const lastAt=s=>Math.max(0,...Object.values(LIB).filter(r=>r.s===s.id&&r.st).map(r=>r.at));

function repFVS(secs,o){
  const html=secs.map((s,si)=>{const I=info(s),R=REC[s.id],ph=photosOf(s.id).slice().sort((a,b)=>a.at-b.at),no=fvsNo(s);
    const opn=ncList().filter(n=>n.setor===s.id&&n.status==='Aberta');
    const status=I.p?['EM AVALIAÇÃO','stE']:opn.length||I.nc?['BLOQUEADO','stB']:['LIBERADO','stL'];
    const rows=svcsOf(s).map(v=>{const x=svcStat(s,v);
      return `<tr class="sv"><td colspan="6"><span>${ixOf(v)}. ${esc(v.n.toUpperCase())}</span><em>${x.c} C · ${x.nc} NC · ${x.na} NA · ${x.p} pendente${x.p===1?'':'s'}</em></td></tr>`+
      v.itens.map((it,k)=>{const r=rec(s.id,v.id,it.id),cd=`${ixOf(v)}.${k+1}`,fs=ph.filter(c=>c.v===v.id&&c.i===it.id).length;
        return `<tr class="${r.st==='NC'?'isnc':''}"><td class="cd">${cd}</td><td class="et">${esc(it.et)}</td><td><b>${esc(it.n)}</b><div class="cr">${esc(it.c)}</div></td><td class="cv">${esc(it.m)}</td><td class="ce">${chip(r.st)}</td>
          <td>${esc(r.obs||'')}${fs?`<div class="rf">📷 ${fs} foto${fs>1?'s':''} · F-${no.slice(4)}-${cd}</div>`:''}${r.st&&r.at?`<div class="rw">${esc(r.by||'')} · ${fmt(r.at)}</div>`:''}</td></tr>`}).join('')}).join('');
    const ncT=opn.length?`<div class="rsec">Não conformidades abertas neste ambiente</div><table class="rt"><thead><tr><th style="width:8%">Nº</th><th style="width:22%">Item</th><th>Descrição</th><th style="width:22%">Ação exigida</th><th style="width:13%">Responsável</th><th style="width:9%">Prazo</th></tr></thead><tbody>${opn.map(n=>`<tr><td><b>${ncNum(n)}</b></td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao)}</td><td>${esc(n.acao)}</td><td>${esc(n.responsavel)}</td><td class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</td></tr>`).join('')}</tbody></table>`:'';
    const anexo=o.fotos&&ph.length?`<div class="pg"></div>${repHead('Anexo fotográfico',`${no} · ${esc(s.n)}`,no+'-A',[['Local',esc(s.n)],['Fotos',ph.length]])}
      <div class="rg g3">${ph.map(c=>`<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>${c.v?'F-'+no.slice(4)+'-'+code(c.v,c.i):'Geral'}</b>${c.fase?` <span class="rchip ${c.fase==='antes'?'rNC':'rC'}">${c.fase==='antes'?'NC · antes':'Correção'}</span>`:''}<div>${esc(label(c.v,c.i))}</div>${c.t?`<div class="tx">${esc(c.t)}</div>`:''}<div class="rw">${fmt(c.at)} · ${esc(c.by||'')}</div></figcaption></figure>`).join('')}</div>`:'';
    const la=lastAt(s);
    return `${si?'<div class="pg"></div>':''}${repHead('Recebimento do acabamento final',`Ficha de verificação de serviço · <b>${esc(s.n)}</b>`,no,
       [['Local',esc(s.n)],['Planta',esc(viewName(s.v))],['Área',nf(s.a)+' m²'],['Última verificação',la?fmt(la):'—'],['Recebimento',R?fmtD(R.data):'Não recebido'],['Situação',SIT[I.sit][0]]])}
     <div class="rsum">${kpis([['Itens',I.c+I.nc+I.na+I.p],['Conforme',I.c,'kc'],['Não conforme',I.nc,'knc'],['Não se aplica',I.na,'kna'],['Pendentes',I.p,'kp'],['Índice C/(C+NC)',I.c+I.nc?Math.round(I.c/(I.c+I.nc)*100)+'%':'—']])}
       <div class="rst ${status[1]}"><span>Status</span><b>${status[0]}</b></div></div>
     ${stack(I)}
     <table class="rt fvs"><thead><tr><th style="width:4.5%">Item</th><th style="width:8%">Etapa</th><th style="width:33%">O que verificar · critério de aceitação</th><th style="width:20%">Como verificar</th><th style="width:7%">Result.</th><th>Observação</th></tr></thead><tbody>${rows}</tbody></table>
     ${ncT}
     <div class="rnote">Só receber o serviço com STATUS = LIBERADO. Item marcado NC permanece registrado; a correção é registrada na NC correspondente. Critérios a validar com projetos, caderno de encargos e normas (NBR 9050, 13753/13755, 15575, Corpo de Bombeiros).</div>
     <div class="rsigs">${sigBox(R&&R.fiscal_assinatura,'Fiscal',R?R.fiscal_nome:'',R?fmtD(R.data):'')}${sigBox(R&&R.emp_assinatura,'Responsável da empreiteira',R?R.emp_nome:'',R?fmtD(R.data):'')}</div>${anexo}`}).join('');
  showRep(secs.length>1?`FVS — ${secs.length} ambientes`:fvsNo(secs[0])+' — '+secs[0].n,`<div class="paper">${html}</div>`,'landscape')}

function repFotos(secs,o){const de=o.de?new Date(o.de+'T00:00').getTime():0,ate=o.ate?new Date(o.ate+'T23:59:59').getTime():Infinity;let n=0,tot=0;
  const fig=c=>{n++;return `<figure><div class="ri"><img src="${esc(photoUrl(c.f))}" alt=""></div><figcaption><b>Foto ${String(n).padStart(2,'0')}</b>${c.v?` · ${esc(code(c.v,c.i))}`:''}${c.fase?` <span class="rchip ${c.fase==='antes'?'rNC':'rC'}">${c.fase==='antes'?'NC · antes':'Correção · depois'}</span>`:''}
    <div>${esc(label(c.v,c.i).replace(/^[\d.]+ /,''))}</div>${c.t?`<div class="tx">${esc(c.t)}</div>`:''}<div class="rw">${fmt(c.at)} · ${esc(c.by||'')}</div></figcaption></figure>`};
  const blocks=secs.map(s=>{let ph=photosOf(s.id).filter(x=>x.at>=de&&x.at<=ate).sort((a,b)=>a.at-b.at);if(o.q==='nc')ph=ph.filter(x=>x.fase);if(o.q==='it')ph=ph.filter(x=>x.v);
    if(!ph.length)return'';tot+=ph.length;const used=new Set();let out='';
    for(const c of ph){if(used.has(c))continue;used.add(c);
      if(c.fase==='antes'){const d=ph.find(x=>!used.has(x)&&x.fase==='depois'&&x.v===c.v&&x.i===c.i&&x.at>=c.at);
        if(d){used.add(d);out+=`<div class="rpair"><div class="rph">Antes e depois · ${esc(label(c.v,c.i))}</div><div class="rg g2">${fig(c)}${fig(d)}</div></div>`;continue}}
      out+=`<div class="rg g2 one">${fig(c)}</div>`}
    return `<div class="rsec">${esc(s.n)} <em>${esc(viewName(s.v))} · ${ph.length} foto${ph.length>1?'s':''}</em></div><div class="rflow">${out}</div>`}).filter(Boolean);
  const per=`${o.de?fmtD(o.de):'início'} a ${o.ate?fmtD(o.ate):'hoje'}`;
  showRep('Relatório fotográfico',`<div class="paper p">${repHead('Relatório fotográfico',secs.length===1?esc(secs[0].n):`${blocks.length} ambiente${blocks.length===1?'':'s'} com fotos`,'RF-'+today().replace(/-/g,''),
     [['Abrangência',secs.length===1?esc(secs[0].n):secs.length+' ambientes'],['Período',per],['Filtro',o.q==='nc'?'Só NC (antes e depois)':o.q==='it'?'Só fotos de itens':'Todas as fotos'],['Total de fotos',tot]])}
     ${blocks.join('')||'<p class="rempty">Nenhuma foto no período/filtro escolhido.</p>'}</div>`,'portrait')}

function repNC(secs,o){const ids=new Set(secs.map(s=>s.id));
  let L=ncList().filter(n=>ids.has(n.setor)).sort((a,b)=>a.aberta_em-b.aberta_em);
  if(o.st==='late')L=L.filter(ncLate);else if(o.st)L=L.filter(n=>n.status===o.st);
  const ab=L.filter(n=>n.status==='Aberta'),rs=L.filter(n=>n.status==='Resolvida'),lt=L.filter(ncLate);
  const med=rs.length?Math.round(rs.reduce((a,n)=>a+ncDays(n),0)/rs.length):null;
  const pics=n=>{const ph=photosOf(n.setor).filter(c=>c.v===n.servico&&c.i===n.item);
    return[ph.find(c=>c.fase==='antes'&&c.at>=n.aberta_em-60000)||ph.find(c=>c.fase==='antes')||ph.find(c=>!c.fase),ph.find(c=>c.fase==='depois'&&(!n.resolvida_em||c.at>=n.aberta_em))]};
  const stc=n=>n.status==='Resolvida'?'<span class="rchip rC">Resolvida</span>':ncLate(n)?'<span class="rchip rNC">Vencida</span>':'<span class="rchip rE">Aberta</span>';
  const rows=L.map(n=>`<tr><td><b>${ncNum(n)}</b></td><td>${fmtD(new Date(n.aberta_em).toISOString())}</td><td><b>${esc(byId[n.setor].n)}</b><div class="rw">${esc(viewName(byId[n.setor].v))}</div></td><td>${esc(label(n.servico,n.item))}</td><td>${esc(n.descricao)}</td><td>${esc(n.acao)||'—'}</td><td>${esc(n.responsavel)||'—'}</td><td class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</td><td>${stc(n)}</td><td style="text-align:center">${ncDays(n)}</td></tr>`).join('');
  const cards=o.fotos&&L.length?`<div class="pg"></div><div class="rsec">Fichas das não conformidades</div>`+L.map(n=>{const[a,d]=pics(n),s=byId[n.setor];
    const ph=(c,t)=>`<figure><div class="ri">${c?`<img src="${esc(photoUrl(c.f))}" alt="">`:`<span class="nof">sem foto</span>`}</div><figcaption><b>${t}</b>${c?` · ${fmt(c.at)}`:''}</figcaption></figure>`;
    const V=VIEWS.find(v=>v.id===s.v),mini=n.px!=null?`<div class="rmini"><svg viewBox="${n.px-140} ${n.py-90} 280 180" preserveAspectRatio="xMidYMid slice"><image href="${V.img}" x="${V.b[0]}" y="${V.b[1]}" width="${V.b[2]}" height="${V.b[3]}" preserveAspectRatio="none"/>${s.p?`<polygon points="${s.p}" fill="rgba(198,40,40,.08)" stroke="#c62828" stroke-width="1.6"/>`:''}<g transform="translate(${n.px} ${n.py})"><path d="M0 0c-7-9-11-14-11-20a11 11 0 0 1 22 0c0 6-4 11-11 20z" fill="#c62828" stroke="#fff" stroke-width="1.5"/><text y="-16" text-anchor="middle" font-size="13" font-weight="700" fill="#fff">!</text></g></svg><span>Local na planta</span></div>`:'';
    return `<div class="rcard"><div class="rch"><b>${ncNum(n)}</b><span>${esc(s.n)} · ${esc(viewName(s.v))}</span>${stc(n)}</div>
      <div class="rcb"><dl><dt>Item</dt><dd>${esc(label(n.servico,n.item))}</dd><dt>Descrição</dt><dd>${esc(n.descricao)||'—'}</dd><dt>Ação exigida</dt><dd>${esc(n.acao)||'—'}</dd>
        <dt>Responsável</dt><dd>${esc(n.responsavel)||'—'}</dd><dt>Aberta em</dt><dd>${fmt(n.aberta_em)} · ${esc(n.por||'')}</dd><dt>Prazo</dt><dd class="${ncLate(n)?'late':''}">${fmtD(n.prazo)||'—'}</dd>
        <dt>Resolvida em</dt><dd>${n.resolvida_em?fmt(n.resolvida_em):'—'}</dd><dt>Reverificação</dt><dd>${fmtD(n.reverificacao)||'—'}</dd><dt>Dias</dt><dd>${ncDays(n)}${n.status==='Aberta'?' em aberto':' para resolver'}</dd></dl>
        <div class="rg ${mini?'g3':'g2'}">${mini}${ph(a,'Antes (NC)')}${ph(d,'Depois (correção)')}</div></div></div>`}).join(''):'';
  showRep('Relatório de não conformidades',`<div class="paper">${repHead('Relatório de não conformidades',secs.length===1?esc(secs[0].n):secs.length+' ambientes','RNC-'+today().replace(/-/g,''),
     [['Abrangência',secs.length===1?esc(secs[0].n):secs.length+' ambientes'],['Filtro',o.st==='late'?'Só vencidas':o.st?'Só '+o.st.toLowerCase()+'s':'Todas'],['Situação em',fmtD(today())]])}
    <div class="rsum">${kpis([['NCs no relatório',L.length],['Abertas',ab.length,'kp'],['Vencidas',lt.length,'knc'],['Resolvidas',rs.length,'kc'],['Tempo médio p/ resolver',med==null?'—':med+' d']])}</div>
    <table class="rt"><thead><tr><th style="width:6%">Nº</th><th style="width:7%">Aberta</th><th style="width:12%">Ambiente</th><th style="width:15%">Item</th><th>Descrição</th><th style="width:15%">Ação exigida</th><th style="width:10%">Responsável</th><th style="width:7%">Prazo</th><th style="width:7%">Status</th><th style="width:4%">Dias</th></tr></thead>
    <tbody>${rows||'<tr><td colspan="10" class="rempty">Nenhuma NC encontrada.</td></tr>'}</tbody></table>${cards}</div>`,'landscape')}

// =====================================================================
//  Painel: evolução + quadro Serviço × Ambiente
// =====================================================================
function renderPainel(){
  const rows=SECTORS.filter(s=>s.v===view);
  $('pBody').innerHTML=`<div class="pcard" style="margin-bottom:14px"><h2>Evolução da obra</h2><p class="meta">Itens liberados (C + NA) acumulados, pela data da última marcação de cada item.</p><div class="fig" id="evo"><svg></svg></div></div>
   <div class="pcard"><h2>Serviço × Ambiente — ${esc(viewName(view))}</h2><p class="meta">Percentual de itens liberados de cada serviço. Toque numa célula para abrir o ambiente no serviço. "—" = serviço não existe no ambiente.</p>
   <div class="mx"><table><thead><tr><th>Ambiente</th>${SVC.map(v=>`<th title="${esc(v.n)}">${ixOf(v)}<br>${esc(v.n.split(/[ (]/)[0])}</th>`).join('')}<th>Total</th></tr></thead><tbody>
   ${rows.map(s=>{const I=info(s);return `<tr><td><b>${esc(s.n)}</b>${REC[s.id]?' <span class="tag">recebido</span>':''}</td>${SVC.map(v=>{if(!svcsOf(s).includes(v))return '<td class="meta">—</td>';const x=svcStat(s,v);
     return `<td><button class="cell${x.st===''?' e':''}" data-cell="${s.id}|${v.id}" style="${x.st?`background:${COL[x.st]}`:''}" title="${esc(v.n)}: ${STN[x.st]}">${x.nc?x.nc+' NC':x.pct+'%'}</button></td>`}).join('')}<td><b>${I.pct}%</b></td></tr>`}).join('')}
   </tbody></table></div></div>`;
  drawEvo()}
function drawEvo(){const box=$('evo');if(!box)return;const s=box.querySelector('svg');
  const tot=SECTORS.reduce((a,x)=>a+info(x).t,0);const pts=Object.values(LIB).filter(r=>r.st==='C'||r.st==='NA').map(r=>r.at).sort((a,b)=>a-b);
  const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const pl=44,pr=14,pt=12,pb=26;
    if(!pts.length){s.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="#5d6674" font-size="14">Ainda não há itens liberados.</text>`;return}
    const t0=pts[0]-864e5,t1=Math.max(Date.now(),pts[pts.length-1]);const X=t=>pl+(t-t0)/(t1-t0)*(W-pl-pr),Y=v=>pt+(1-v)*(H-pt-pb);
    let d=`M${X(t0)},${Y(0)}`;pts.forEach((t,i)=>{d+=` L${X(t)},${Y(i/tot)} L${X(t)},${Y((i+1)/tot)}`});d+=` L${X(t1)},${Y(pts.length/tot)}`;
    const gy=[0,.25,.5,.75,1].map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#e3e6ea"/><text x="${pl-6}" y="${Y(v)+4}" text-anchor="end" font-size="11" fill="#5d6674">${v*100}%</text>`).join('');
    const n=W<520?3:6,gx=[...Array(n+1)].map((_,i)=>{const t=t0+(t1-t0)*i/n,dd=new Date(t);return `<text x="${X(t)}" y="${H-8}" text-anchor="middle" font-size="11" fill="#5d6674">${pad(dd.getDate())}/${pad(dd.getMonth()+1)}</text>`}).join('');
    s.innerHTML=gy+gx+`<path d="${d} L${X(t1)},${Y(0)} Z" fill="#1F386418"/><path d="${d}" fill="none" stroke="#1F3864" stroke-width="2"/><circle cx="${X(t1)}" cy="${Y(pts.length/tot)}" r="4" fill="#1F3864"/><text x="${Math.min(X(t1),W-pr-4)}" y="${Y(pts.length/tot)-8}" text-anchor="end" font-size="12" font-weight="700" fill="#1F3864">${(pts.length/tot*100).toFixed(1)}%</text>`};
  draw();if(!drawEvo.ro){drawEvo.ro=new ResizeObserver(()=>{const b=$('evo');if(b)drawEvo()});}drawEvo.ro.disconnect();drawEvo.ro.observe(box)}
function setTab(t){tab=t;$('main').hidden=t!=='mapa';$('painel').hidden=t!=='painel';renderAll()}

// =====================================================================
//  Eventos
// =====================================================================
$('vMapa').onclick=()=>setTab('mapa');$('vPainel').onclick=()=>setTab('painel');
$('pl').addEventListener('change',e=>{view=e.target.value;vb=null;renderAll()});
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;view=b.dataset.v;vb=null;renderAll()});
$('mode').addEventListener('change',e=>{mode=e.target.value;renderAll()});
$('filt').addEventListener('change',e=>{filt=e.target.value;renderAll()});
$('bLote').onclick=openLote;$('bRes').onclick=()=>openResumo();$('bVis').onclick=$('bVis2').onclick=()=>openVisDlg();$('bRel').onclick=()=>openRelDlg();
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
  const na=e.target.closest('[data-allna]');if(na){allNA(sel,na.dataset.allna);return}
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
  const fx=x=>W>=x1-x0?(x0+x1-W)/2:Math.min(Math.max(x,x0),x1-W),fy=y=>H>=y1-y0?(y0+y1-H)/2:Math.min(Math.max(y,y0),y1-H);
  vb[0]=fx(vb[0]-ox)+ox;vb[1]=fy(vb[1]-oy)+oy}
function zoomAt(cx,cy,f){const[x,y]=toSvg(cx,cy);const V=VIEWS.find(v=>v.id===view);
  const nw=Math.min(Math.max(vb[2]*f,V.b[2]/30),V.b[2]*1.6);f=nw/vb[2];
  vb=[x-(x-vb[0])*f,y-(y-vb[1])*f,vb[2]*f,vb[3]*f];clampVb();svg.setAttribute('viewBox',vb.join(' '));fitLabels()}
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
  if(email){const {data}=await sb.from('membros').select('nome').eq('email',email.toLowerCase()).maybeSingle();
    if(data){canWrite=true;ME=data.nome||email;if(/não está cadastrado/.test($('banner').textContent))banner('')}else{ME=email;banner('Seu e-mail ('+email+') ainda não está cadastrado na equipe. Peça acesso ao responsável.')}}
  $('authtxt').textContent=email?ME:'Somente leitura';
  $('login').hidden=!!email;$('logout').hidden=!email;$('defsenha').hidden=!email;$('loginbox').hidden=true;
  if(loaded&&was!==canWrite)load();renderAll()}
(async()=>{
  const fromLink=/type=(magiclink|recovery|signup|invite)/.test(location.hash);$('auth').hidden=false;
  sb.auth.onAuthStateChange((ev,s)=>{if(ev==='SIGNED_IN'||ev==='SIGNED_OUT'||ev==='PASSWORD_RECOVERY')setUser(s);if(ev==='PASSWORD_RECOVERY')$('senhabox').hidden=false});
  const {data:{session}}=await sb.auth.getSession();await setUser(session);
  if(session&&fromLink){$('senhabox').hidden=false;try{history.replaceState(null,'',location.pathname)}catch(e){}}
  await load();realtime();obCount();flush();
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
$('inst').hidden=standalone();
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
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

// ---------- várias obras ----------
function openObras(){openDlg('Escolher obra',`<div class="obl">${OBRAS.map(o=>`<a class="obi${o.id===OID?' cur':''}" href="?obra=${o.id}" data-obra="${o.id}"><b>${esc(o.n)}</b><span>${esc(o.d||'')}</span>${o.id===OID?'<em>aberta</em>':''}</a>`).join('')}</div>`,`<button class="btn" id="obx">Fechar</button>`);
  $('obx').onclick=closeDlg;$('dbox').querySelectorAll('[data-obra]').forEach(a=>a.onclick=()=>{try{localStorage.setItem('obra',a.dataset.obra)}catch(e){}})}
$('obrasw').hidden=OBRAS.length<2;$('obrasw').onclick=openObras;
// ponte para a vista 3D (vista3d.js)
window.MAPA={O,SECTORS,byId,colorOf,info,SIT,COL,passFilter,esc,get sel(){return sel},get app(){return APP},
  select:id=>{select(id,false)},openAmb:()=>{if(APP)setAt('amb');else if(PN.r){PN.r=false;applyPN()}},openRenders};
applyLayout();mqApp.addEventListener('change',applyLayout);
if(!APP)renderAll();
}
