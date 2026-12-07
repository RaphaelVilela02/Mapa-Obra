// Vista 3D da obra (three.js). Lê a geometria de window.OBRA.modelo3d (paredes, vidros, pilares e ambientes
// extraídos do projeto) e conversa com o app pelo objeto window.MAPA.
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

const M=window.MAPA,O=M&&M.O,D=O&&O.modelo3d;
const $=id=>document.getElementById(id);
if(D)init();

function init(){
  const box=$('m3d'),tog=$('v23'),KEY='vista3d-'+(O.id||'');
  tog.hidden=false;
  const ppm=D.ppm,H=D.altura||2.55,LOW=1.05;
  // centro do prédio (coordenadas da prancha -> metros, y da prancha vira z)
  let xs=[],ys=[];D.outline.forEach(([x,y])=>{xs.push(x);ys.push(y)});
  const cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  const W=(x,y)=>[(x-cx)/ppm,(y-cy)/ppm];
  const spanX=(Math.max(...xs)-Math.min(...xs))/ppm,spanZ=(Math.max(...ys)-Math.min(...ys))/ppm;

  let lamp,renderer,scene,camera,controls,ray=new THREE.Raycaster(),built=false,need=true,anim=null,mode='over',walls=[],tall=false,inside=null;
  const floors={},labels=[],ceilings=[];
  const cssCol=v=>{if(!v||v==='transparent')return null;const m=/^var\((--[\w-]+)\)/.exec(v);
    return m?getComputedStyle(document.documentElement).getPropertyValue(m[1]).trim()||'#a3b1c2':v};
  const shapeOf=(pts,holes)=>{const s=new THREE.Shape(pts.map(([x,y])=>{const[a,b]=W(x,y);return new THREE.Vector2(a,-b)}));
    (holes||[]).forEach(h=>s.holes.push(new THREE.Path(h.map(([x,y])=>{const[a,b]=W(x,y);return new THREE.Vector2(a,-b)}))));return s};
  const extr=(shape,depth,mat,y0)=>{const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:2});g.rotateX(-Math.PI/2);const m=new THREE.Mesh(g,mat);m.position.y=y0||0;return m};
  const parsePts=p=>p.trim().split(/\s+/).map(q=>q.split(',').map(Number));

  // ---------- acabamentos (texturas desenhadas no próprio navegador) ----------
  const TX={};
  function ctex(key,draw,size=512){if(TX[key])return TX[key];const c=document.createElement('canvas');c.width=c.height=size;const g=c.getContext('2d');draw(g,size);
    const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;return TX[key]=t}
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  function noise(g,s,base,amp,n){g.fillStyle=base;g.fillRect(0,0,s,s);for(let i=0;i<n;i++){const v=(rnd()-.5)*amp,c=v>0?255:0;g.fillStyle=`rgba(${c},${c},${c},${Math.abs(v)})`;g.fillRect(rnd()*s,rnd()*s,1+rnd()*4,1+rnd()*4)}}
  function veins(g,s,col,n){g.strokeStyle=col;for(let i=0;i<n;i++){g.lineWidth=.6+rnd()*1.8;g.beginPath();let x=rnd()*s,y=rnd()*s;g.moveTo(x,y);for(let k=0;k<9;k++){x+=(rnd()-.2)*s/5;y+=(rnd()-.5)*s/7;g.lineTo(x,y)}g.stroke()}}
  function grid(g,s,col,w,nx,ny){g.strokeStyle=col;g.lineWidth=w;for(let i=0;i<=nx;i++){g.beginPath();g.moveTo(i*s/nx,0);g.lineTo(i*s/nx,s);g.stroke()}for(let j=0;j<=ny;j++){g.beginPath();g.moveTo(0,j*s/ny);g.lineTo(s,j*s/ny);g.stroke()}}
  const FIN={
    porc:{t:1.2,map:()=>ctex('porc',(g,s)=>{noise(g,s,'#e7e2d9',.05,7000);veins(g,s,'rgba(160,150,135,.16)',7);grid(g,s,'#cfc7bb',3,1,1)}),r:.35},
    vinil:{t:0.6,map:()=>ctex('vinil',(g,s)=>{noise(g,s,'#c9c7c2',.07,9000);veins(g,s,'rgba(120,120,118,.12)',4);grid(g,s,'#b4b1ab',2,1,1)}),r:.6},
    manta:{t:2.0,map:()=>ctex('manta',(g,s)=>{noise(g,s,'#e6dac6',.05,8000);veins(g,s,'rgba(190,170,140,.10)',5)}),r:.55},
    pietra:{t:1.2,map:()=>ctex('pietra',(g,s)=>{noise(g,s,'#ebe6de',.04,6000);veins(g,s,'rgba(170,160,145,.14)',5);grid(g,s,'#d3ccc1',3,1,1)}),r:.3},
    liverpool:{t:0.48,map:()=>ctex('liver',(g,s)=>{noise(g,s,'#f2f1ee',.03,3000);grid(g,s,'#d9d6d0',2,2,6)}),r:.25},
    munari:{t:0.9,map:()=>ctex('munari',(g,s)=>{noise(g,s,'#f0eeea',.03,4000);veins(g,s,'rgba(180,175,168,.10)',3);grid(g,s,'#d7d3cc',3,1,1)}),r:.3},
    tinta:{t:1.5,map:()=>ctex('tinta',(g,s)=>noise(g,s,'#e4ddd2',.035,9000)),r:.95},
    madeira:{t:0.9,map:()=>ctex('madeira',(g,s)=>{g.fillStyle='#a2744b';g.fillRect(0,0,s,s);for(let x=0;x<s;x+=2){const v=(rnd()-.5)*.22;g.fillStyle=`rgba(${v>0?255:60},${v>0?230:30},${v>0?200:10},${Math.abs(v)})`;g.fillRect(x,0,2,s)}
      for(let i=0;i<5;i++){g.fillStyle='rgba(70,40,15,.25)';g.fillRect(i*s/5,0,2,s)}}),r:.6}};
  const MC={};
  function mat(key,rx,ry){const f=FIN[key],t=f.map().clone();t.needsUpdate=true;t.repeat.set(rx/f.t,ry/f.t);return new THREE.MeshStandardMaterial({map:t,roughness:f.r})}
  function floorMat(key){if(MC[key])return MC[key];const f=FIN[key],t=f.map();const m=new THREE.MeshStandardMaterial({map:t.clone(),roughness:f.r});m.map.needsUpdate=true;m.map.repeat.set(1/f.t,1/f.t);return MC[key]=m}
  const inPoly=(x,y,P)=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const[a,b]=P[i],[e,f]=P[j];if(((b>y)!==(f>y))&&(x<(e-a)*(y-b)/(f-b)+a))c=!c}return c};
  const roomAt=(x,y)=>M.SECTORS.find(s=>s.p&&inPoly(x,y,parsePts(s.p)));
  let fin=false;const FX=new THREE.Group(),LIN=new THREE.Group();

  function buildFinishes(){
    const A=D.acab||{},pdOf=s=>s?(s.pd||H):H;
    // revestimento das paredes de cada ambiente
    M.SECTORS.forEach(s=>{const a=A[s.id];if(!a)return;const pd=pdOf(s);
      const parts=a.parede==='barra'?[[0,1.2,'pietra'],[1.2,pd,'tinta']]:a.parede==='vest'?[[0,1.2,'pietra'],[1.2,pd,'liverpool']]:a.parede==='munari'?[[0,pd,'munari']]:[[0,pd,'tinta']];
      a.lin.forEach(([x1,y1,x2,y2,nx,ny])=>{const[p,q]=W(x1,y1),[r,t]=W(x2,y2),L=Math.hypot(r-p,t-q);if(L<.15)return;
        parts.forEach(([h0,h1,k])=>{const h=h1-h0;const m=new THREE.Mesh(new THREE.PlaneGeometry(L,h),mat(k,L,h));
          m.position.set((p+r)/2+nx*0.016,(h0+h1)/2,(q+t)/2+ny*0.016);m.rotation.y=Math.atan2(nx,ny);m.userData.y0=h0;m.userData.h=h;LIN.add(m)})})});
    // painéis de madeira (paredes revestidas com marcenaria)
    (D.wood||[]).forEach(([x1,y1,x2,y2])=>{const[p,q]=W(x1,y1),[r,t]=W(x2,y2),L=Math.hypot(r-p,t-q);if(L<.1)return;const s=roomAt((x1+x2)/2+3,(y1+y2)/2+3)||roomAt((x1+x2)/2-3,(y1+y2)/2-3),h=pdOf(s);
      const m=new THREE.Mesh(new THREE.BoxGeometry(L,h,0.035),mat('madeira',L,h));m.position.set((p+r)/2,h/2,(q+t)/2);m.rotation.y=-Math.atan2(t-q,r-p);m.userData.y0=0;m.userData.h=h;LIN.add(m)});
    // luminárias: perfis de LED, spots e sanca
    const led=new THREE.MeshBasicMaterial({color:0xfffbf0}),spot=new THREE.MeshBasicMaterial({color:0xfff8e8}),ring=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.4}),warm=new THREE.MeshBasicMaterial({color:0xffd9a3});
    (D.led||[]).forEach(([x1,y1,x2,y2])=>{const[p,q]=W(x1,y1),[r,t]=W(x2,y2),L=Math.hypot(r-p,t-q);if(L<.2)return;const h=pdOf(roomAt((x1+x2)/2,(y1+y2)/2));
      const m=new THREE.Mesh(new THREE.BoxGeometry(L,0.012,0.045),led);m.position.set((p+r)/2,h-0.012,(q+t)/2);m.rotation.y=-Math.atan2(t-q,r-p);FX.add(m)});
    (D.spots||[]).forEach(([x,y])=>{const[p,q]=W(x,y),h=pdOf(roomAt(x,y));const g=new THREE.Group();
      const a=new THREE.Mesh(new THREE.BoxGeometry(0.11,0.01,0.11),ring);a.position.y=h-0.006;const b=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.012,14),spot);b.position.y=h-0.012;g.add(a,b);g.position.set(p,0,q);FX.add(g)});
    (D.sanca||[]).forEach(([x1,y1,x2,y2])=>{const[p,q]=W(x1,y1),[r,t]=W(x2,y2),L=Math.hypot(r-p,t-q);if(L<.05)return;const h=pdOf(roomAt((x1+x2)/2,(y1+y2)/2));
      const m=new THREE.Mesh(new THREE.BoxGeometry(L,0.02,0.03),warm);m.position.set((p+r)/2,h-0.08,(q+t)/2);m.rotation.y=-Math.atan2(t-q,r-p);FX.add(m)});
    scene.add(LIN,FX);FX.visible=false;LIN.visible=false}
  // ---------- mobiliário, marcenaria, louças e equipamentos (Planta de Ambientação) ----------
  const FUR=new THREE.Group();
  function buildFurniture(){const V=D.mov;if(!V)return;
    const C=(c,r,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r==null?.7:r},o||{}));
    const mWood=mat('madeira',1,1);mWood.map.repeat.set(1.2,1);
    const mBase=C(0xd8c3a5,.6),mUpper=C(0xf1eee8,.5),mStone=C(0xf3f0ea,.25),mCer=C(0xffffff,.15),mFab=C(0xe8ddcc,.95),mFab2=C(0x8f9a7a,.95),
      mTop=C(0xc49a6c,.5),mDark=C(0x4a4d52,.5),mEquip=C(0xe9e6e1,.45),mSteel=C(0xc9cbcd,.3,{metalness:.6}),mLeg=C(0x2b2b2b,.5),
      mMirror=C(0xdfe7ec,.04,{metalness:1}),mGlass=new THREE.MeshPhysicalMaterial({color:0xbfd8e6,transparent:true,opacity:.3,roughness:.05,depthWrite:false,side:THREE.DoubleSide}),
      mBlind=new THREE.MeshStandardMaterial({color:0xf3f1ec,transparent:true,opacity:.55,roughness:1,side:THREE.DoubleSide,depthWrite:false}),mArt=C(0x6d5f52,.8);
    const shp=P=>shapeOf(P),bb=P=>{let xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);const w=(Math.max(...xs)-Math.min(...xs))/ppm,h=(Math.max(...ys)-Math.min(...ys))/ppm;return{L:Math.max(w,h),S:Math.min(w,h),cx:(Math.max(...xs)+Math.min(...xs))/2,cy:(Math.max(...ys)+Math.min(...ys))/2}};
    const area=P=>{let a=0;for(let i=0,j=P.length-1;i<P.length;j=i++)a+=(P[j][0]+P[i][0])*(P[j][1]-P[i][1]);return Math.abs(a/2)/ppm/ppm};
    const blk=(P,y0,y1,m,inset)=>{const g=extr(shp(P),y1-y0,m,y0);g.userData.y0=y0;FUR.add(g);return g};
    const post=(cx,cy,y1,w)=>{const[p,q]=W(cx,cy);const g=new THREE.Mesh(new THREE.BoxGeometry(w,y1,w),mLeg);g.position.set(p,y1/2,q);g.userData.y0=0;FUR.add(g)};
    const bancs=(V.banc||[]).map(P=>({P,b:bb(P)}));
    const near=(b,L,tol)=>L.some(o=>Math.abs(o.b.cx-b.cx)<(o.b.L*ppm/2+tol)&&Math.abs(o.b.cy-b.cy)<(o.b.L*ppm/2+tol)&&inPoly(b.cx,b.cy,o.P));
    const roomN=(x,y)=>{const s=roomAt(x,y);return s?s.n:''};
    (V.marc||[]).forEach(P=>{const b=bb(P),r=roomN(b.cx,b.cy);blk(P,0,0.08,mDark);blk(P,0.08,/Recep/.test(r)&&b.S>0.5?1.05:0.88,/Recep|Consult|Proced|Terapia|Concierge/.test(r)?mWood:mBase)});
    (V.marc_alto||[]).forEach(P=>{const b=bb(P),s=roomAt(b.cx,b.cy),top=(s&&s.pd||H)-0.05;blk(P,b.S>0.5?0:1.5,top,mUpper)});
    bancs.forEach(({P})=>{blk(P,0.88,0.92,mStone);blk(P,0.1,0.88,mUpper)});
    (V.louca||[]).forEach(P=>{const b=bb(P);if(near(b,bancs,4)){blk(P,0.92,0.95,mCer)}else if(area(P)<0.6){blk(P,0,0.42,mCer)}else blk(P,0,0.45,mCer)});
    (V.equip||[]).forEach(P=>{const b=bb(P),r=roomN(b.cx,b.cy),A=area(P);
      if(b.L>=1.5&&b.S<=1.0){blk(P,0.55,0.72,/Osteo|Fisio/.test(r)?mTop:mEquip);post(b.cx,b.cy,0.55,0.35)}
      else if(/Copa/.test(r)&&A>0.25){blk(P,0,1.8,mSteel)}
      else if(A<0.12){blk(P,0.9,1.25,mDark)}
      else {blk(P,0,0.85,mEquip)}});
    (V.mob||[]).forEach(P=>{const b=bb(P),r=roomN(b.cx,b.cy),A=area(P);
      if(/Reabilita|Terapia/.test(r)&&A>0.35){blk(P,0,0.12,mDark);blk(P,0.12,0.95,mSteel);return}
      if(A<0.45&&b.L<0.9){blk(P,0,0.46,/Recep/.test(r)?mFab2:mFab);return}
      if(/Recep|Concierge/.test(r)&&A>=0.6&&b.S>0.55){blk(P,0,0.42,mFab);return}
      blk(P,0.72,0.76,mTop);post(b.cx,b.cy,0.72,0.08)});
    const wallItem=(segs,y0,y1,m,th)=>(segs||[]).forEach(([x1,y1_,x2,y2])=>{const[p,q]=W(x1,y1_),[r,t]=W(x2,y2),L=Math.hypot(r-p,t-q);if(L<.15)return;
      const g=new THREE.Mesh(new THREE.BoxGeometry(L,y1-y0,th),m);g.position.set((p+r)/2,(y0+y1)/2,(q+t)/2);g.rotation.y=-Math.atan2(t-q,r-p);g.userData.y0=y0;FUR.add(g)});
    wallItem(V.esp,0.95,1.95,mMirror,0.012);wallItem(V.box,0,2.0,mGlass,0.012);wallItem(V.quadro,1.25,1.9,mArt,0.03);wallItem(V.cort,1.25,H-0.05,mBlind,0.01);
    scene.add(FUR);FUR.visible=false}
  function furnVis(){const on=mode==='in'||fin;FUR.visible=on;if(on)FUR.children.forEach(m=>m.visible=tall||m.userData.y0<LOW)}
  let RL=[];
  function roomLights(id){RL.forEach(l=>scene.remove(l));RL=[];if(!id)return;const s=M.byId[id],P=parsePts(s.p),h=s.pd||H;
    const pts=[...(D.spots||[]).filter(([x,y])=>inPoly(x,y,P)).map(([x,y])=>[x,y]),...(D.led||[]).filter(([a,b,c,d])=>inPoly((a+c)/2,(b+d)/2,P)).map(([a,b,c,d])=>[(a+c)/2,(b+d)/2])];
    if(!pts.length)pts.push([s.x,s.y]);
    const step=Math.max(1,Math.ceil(pts.length/4));pts.filter((_,i)=>i%step===0).slice(0,4).forEach(([x,y])=>{const[p,q]=W(x,y);const l=new THREE.PointLight(0xfff1dc,2.6,6,1.5);l.position.set(p,h-0.25,q);scene.add(l);RL.push(l)})}

  function build(){
    renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=0.92;
    box.prepend(renderer.domElement);
    scene=new THREE.Scene();
    camera=new THREE.PerspectiveCamera(45,1,0.05,400);
    scene.add(new THREE.HemisphereLight(0xffffff,0xb9b2a6,1.15));scene.add(new THREE.AmbientLight(0xffffff,.35));
    const sun=new THREE.DirectionalLight(0xffffff,1.1);sun.position.set(-12,25,-18);scene.add(sun);
    const fill=new THREE.DirectionalLight(0xffffff,.35);fill.position.set(15,10,20);scene.add(fill);
    // laje / contorno
    const slab=extr(shapeOf(D.outline),0.12,new THREE.MeshStandardMaterial({color:0xd7d0c4,roughness:.95}),-0.12);scene.add(slab);
    // áreas sem ambiente
    (D.anon||[]).forEach(p=>scene.add(extr(shapeOf(p),0.015,new THREE.MeshStandardMaterial({color:0xe9e4da}),0.001)));
    // pisos dos ambientes (clicáveis)
    M.SECTORS.forEach(s=>{if(!s.p)return;
      const mat=new THREE.MeshStandardMaterial({color:0xcccccc,roughness:.8,transparent:true,opacity:.92});
      const m=extr(shapeOf(parsePts(s.p)),0.03,mat,0.002);m.userData.id=s.id;scene.add(m);
      const edge=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry,30),new THREE.LineBasicMaterial({color:0x1F3864}));edge.position.y=m.position.y+0.002;edge.visible=false;scene.add(edge);
      const ceil=extr(shapeOf(parsePts(s.p)),0.02,new THREE.MeshBasicMaterial({color:0xf3f0ea,side:THREE.DoubleSide}),(s.pd||H));ceil.visible=false;scene.add(ceil);ceilings.push(ceil);
      floors[s.id]={m,edge,mat,s,fm:floorMat((D.acab&&D.acab[s.id]&&D.acab[s.id].piso)||'porc')};
      const lb=label(s.n);const[a,b]=W(s.x,s.y);lb.position.set(a,0.55,b);lb.userData.id=s.id;scene.add(lb);labels.push(lb)});
    // paredes
    const wmat=new THREE.MeshStandardMaterial({color:0xe7e1d7,roughness:.95});
    const emat=new THREE.MeshStandardMaterial({color:0xd9d3c9,roughness:.9});
    [[D.walls,wmat],[D.ext,emat]].forEach(([L,mat])=>(L||[]).forEach(w=>{const m=extr(shapeOf(w.o,w.h),H,mat,0);scene.add(m);walls.push(m)}));
    // vidro da fachada
    const gmat=new THREE.MeshPhysicalMaterial({color:0x9fc4de,transparent:true,opacity:.28,roughness:.05,metalness:0,side:THREE.DoubleSide,depthWrite:false});
    const fmat=new THREE.MeshStandardMaterial({color:0x2b2b2b});
    (D.glass||[]).forEach(([x1,y1,x2,y2])=>{const[a,b]=W(x1,y1),[c,d]=W(x2,y2),L=Math.hypot(c-a,d-b);
      const g=new THREE.Mesh(new THREE.BoxGeometry(L,H,0.02),gmat);g.position.set((a+c)/2,H/2,(b+d)/2);g.rotation.y=-Math.atan2(d-b,c-a);scene.add(g);walls.push(g);
      const f=new THREE.Mesh(new THREE.BoxGeometry(L,0.05,0.06),fmat);f.position.set((a+c)/2,0.025,(b+d)/2);f.rotation.y=g.rotation.y;scene.add(f)});
    // pilares
    const cmat=new THREE.MeshStandardMaterial({color:0xcfc9bf,roughness:.85});
    (D.cols||[]).forEach(([x,y,r])=>{const[a,b]=W(x,y);const c=new THREE.Mesh(new THREE.CylinderGeometry(r/ppm,r/ppm,H,28),cmat);c.position.set(a,H/2,b);scene.add(c);walls.push(c)});
    buildFinishes();buildFurniture();
    controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.12;
    controls.addEventListener('change',()=>need=true);
    new ResizeObserver(size).observe(box);size();setWalls(false);overview(false);
    // clique em ambiente
    let down=null;
    renderer.domElement.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY]});
    renderer.domElement.addEventListener('pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;down=null;
      const r=renderer.domElement.getBoundingClientRect();ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);
      const hit=ray.intersectObjects([...Object.values(floors).map(f=>f.m),...labels],false)[0];
      if(hit){const id=hit.object.userData.id;if(mode==='in'&&id===M.sel)return;M.select(id);if(mode==='in')enter(id)}});
    lamp=new THREE.PointLight(0xfff4e6,0,9,1.6);camera.add(lamp);scene.add(camera);
    renderer.domElement.addEventListener('dblclick',()=>{if(M.sel)enter(M.sel)});
    built=true;loop()}

  function label(t){const c=document.createElement('canvas'),g=c.getContext('2d'),fs=44;g.font=`600 ${fs}px Archivo,system-ui,sans-serif`;
    const w=Math.ceil(g.measureText(t).width)+36;c.width=w;c.height=fs+28;g.font=`600 ${fs}px Archivo,system-ui,sans-serif`;
    g.fillStyle='rgba(255,255,255,.92)';const r=16;g.beginPath();g.roundRect(0,0,w,c.height,r);g.fill();g.strokeStyle='rgba(31,56,100,.25)';g.lineWidth=2;g.stroke();
    g.fillStyle='#1F3864';g.textBaseline='middle';g.fillText(t,18,c.height/2+2);
    const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=4;
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tx,depthTest:false,transparent:true}));sp.renderOrder=10;const k=0.0082;sp.scale.set(w*k,c.height*k,1);return sp}

  function size(){if(!renderer)return;const r=box.getBoundingClientRect();if(!r.width)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();need=true}
  function loop(){requestAnimationFrame(loop);if(box.hidden)return;
    if(anim){const t=Math.min(1,(performance.now()-anim.t0)/anim.ms),k=t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
      camera.position.lerpVectors(anim.p0,anim.p1,k);controls.target.lerpVectors(anim.q0,anim.q1,k);if(t>=1){const f=anim.done;anim=null;f&&f()}need=true}
    if(controls.update())need=true;
    if(need){renderer.render(scene,camera);need=false}}
  function fly(p,q,ms,done){anim={p0:camera.position.clone(),p1:p,q0:controls.target.clone(),q1:q,t0:performance.now(),ms:ms||900,done}}

  function setWalls(t){tall=t;walls.forEach(w=>{w.scale.y=t?1:LOW/H;if(w.geometry.type==='BoxGeometry'||w.geometry.type==='CylinderGeometry')w.position.y=(t?H:LOW)/2});
    const k=t?1:LOW/H;LIN.children.forEach(m=>{m.scale.y=k;m.position.y=(m.userData.y0+m.userData.h/2)*k});if(typeof furnVis==='function')furnVis();
    $('g3wall').textContent=t?'Paredes baixas':'Paredes altas';need=true}
  function overview(animate=true){mode='over';roomLights(null);FX.visible=false;document.body.classList.remove('in3droom');if(lamp)lamp.intensity=0;inside=null;ceilings.forEach(c=>c.visible=false);labels.forEach(l=>l.visible=true);setWalls(false);
    controls.enablePan=true;controls.enableZoom=true;controls.rotateSpeed=.8;controls.minDistance=4;controls.maxDistance=90;controls.maxPolarAngle=Math.PI*0.47;
    const vf=THREE.MathUtils.degToRad(45),hf=2*Math.atan(Math.tan(vf/2)*camera.aspect);
    const port=camera.aspect<0.9,sw=port?spanZ:spanX,sd=port?spanX:spanZ,el=THREE.MathUtils.degToRad(port?62:58);
    const d=Math.max((sw/2)/Math.tan(hf/2),(sd*0.62)/Math.tan(vf/2))*1.16;
    // no celular em pé, gira a vista para o lado comprido do prédio ficar na vertical
    const p=port?new THREE.Vector3(d*Math.cos(el),d*Math.sin(el),0):new THREE.Vector3(0,d*Math.sin(el),d*Math.cos(el)),q=new THREE.Vector3(0,0,0);
    if(animate)fly(p,q,900);else{camera.position.copy(p);controls.target.copy(q)}
    camera.fov=45;camera.updateProjectionMatrix();$('r3d').hidden=true;update();need=true}
  function enter(id){const f=floors[id];if(!f)return;M.select(id);mode='in';inside=id;document.body.classList.add('in3droom');FX.visible=true;roomLights(id);lamp.intensity=10;
    ceilings.forEach(c=>c.visible=true);labels.forEach(l=>l.visible=false);setWalls(true);
    const raw=parsePts(f.s.p),pts=raw.map(([x,y])=>W(x,y));const[ax,az]=W(f.s.x,f.s.y);
    // câmera encostada na parede do fundo, olhando o ambiente no sentido mais comprido (de preferência para a fachada)
    const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
    const alongZ=(z1-z0)>=(x1-x0)*0.8,m=0.3;let P,Q;
    if(alongZ){P=new THREE.Vector3(ax,1.5,z1-m);Q=new THREE.Vector3(ax,1.0,z0+m)}else{P=new THREE.Vector3(x1-m,1.5,az);Q=new THREE.Vector3(x0+m,1.0,az)}
    const isIn=v=>inPoly(v.x*ppm+cx,v.z*ppm+cy,raw);
    for(let k=0;k<8&&!isIn(P);k++)P.lerp(new THREE.Vector3(ax,1.5,az),0.3);
    controls.enablePan=false;controls.enableZoom=false;controls.minDistance=0.01;controls.maxDistance=50;controls.maxPolarAngle=Math.PI*0.85;controls.rotateSpeed=-0.45;
    camera.fov=72;camera.updateProjectionMatrix();update();
    fly(P,Q,1100,()=>{const dir=Q.clone().sub(P).setLength(0.05);controls.target.copy(P.clone().add(dir))});
    renderStrip(f.s);hint();need=true}
  function renderStrip(s){const r=$('r3d');if(!s.renders||!s.renders.length){r.hidden=true;return}
    r.innerHTML=`<span class="rl">Como vai ficar</span>`+s.renders.map((f,i)=>`<button data-r3="${i}" aria-label="Abrir imagem ${i+1} do projeto"><img src="${M.esc(f)}" alt=""></button>`).join('');r.hidden=false}
  function hint(){const s=M.sel&&M.byId[M.sel];
    $('h3d').innerHTML=mode==='in'?`<b>${M.esc(s?s.n:'')}</b> · arraste para olhar em volta · toque em outro piso para mudar de ambiente`
      :s?`<b>${M.esc(s.n)}</b> selecionado · toque em <b>Entrar no ambiente</b> ou dê dois cliques no piso`:'Toque em um ambiente para ver a ficha · arraste para girar · pinça/roda para aproximar';
    $('g3in').disabled=!s;$('g3in').textContent=mode==='in'?'Ficha do ambiente':'Entrar no ambiente'}

  function update(){if(!built)return;const sel=M.sel;
    LIN.visible=mode==='in'||fin;furnVis();
    Object.values(floors).forEach(f=>{const{mat,edge,m,s}=f;const c=cssCol(M.colorOf(s)),ok=M.passFilter(s);
      if(mode==='in'||fin){m.material=f.fm;edge.visible=mode!=='in'&&s.id===sel;m.position.y=0.002;edge.position.y=0.035;return}
      m.material=mat;mat.color.set(c||'#dcdfe4');mat.opacity=!ok?0.25:(c?0.95:0.6);edge.visible=s.id===sel;m.position.y=s.id===sel?0.03:0.002;edge.position.y=m.position.y+0.033});
    hint();need=true}

  function show(on){V3D.on=on;if(!on)document.body.classList.remove('in3droom');box.hidden=!on;document.body.classList.toggle('in3d',on);
    tog.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.v23==='3d')===on)));
    try{localStorage.setItem(KEY,on?'3d':'2d')}catch(e){}
    if(on){if(!built)build();size();update()}}

  tog.addEventListener('click',e=>{const b=e.target.closest('[data-v23]');if(b)show(b.dataset.v23==='3d')});
  $('g3over').onclick=()=>overview(true);
  $('g3wall').onclick=()=>setWalls(!tall);
  $('g3fin').onclick=()=>{fin=!fin;$('g3fin').setAttribute('aria-pressed',String(fin));$('g3fin').textContent=fin?'Cores da situação':'Acabamentos';update()};
  $('g3in').onclick=()=>{if(mode==='in'){M.openAmb();return}if(M.sel)enter(M.sel)};
  $('r3d').addEventListener('click',e=>{const b=e.target.closest('[data-r3]');if(b&&inside)M.openRenders(inside,+b.dataset.r3)});
  const V3D=window.V3D={on:false,update,show,enter:id=>{show(true);if(M.app)document.querySelector('#appnav [data-at=mapa]')?.click();setTimeout(()=>enter(id),built?0:60)}};
  let pref='2d';try{pref=localStorage.getItem(KEY)||'2d'}catch(e){}
  if(pref==='3d')show(true);
}
