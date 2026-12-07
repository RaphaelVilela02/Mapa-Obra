// Lista de obras do site. Para incluir uma obra nova: crie o arquivo de dados e acrescente uma linha aqui.
// "pre" é o começo dos códigos dos ambientes (usado para abrir links diretos de um ambiente na obra certa).
window.OBRAS=[
 {id:'gbm',n:'GBM Jaboatão',d:'Reforma do Grupamento do Corpo de Bombeiros — Jaboatão dos Guararapes',f:'dados.js',pre:'casa0'},
 {id:'ortho',n:'Ortho Prime',d:'Clínica — Salas 1402 a 1405, Ilha do Leite, Recife',f:'dados-ortho.js',pre:'op-'}
];
(function(){
  const q=new URLSearchParams(location.search).get('obra'),h=location.hash.slice(1);let id=q;
  if(!id&&h){const o=OBRAS.find(o=>h.startsWith(o.pre));if(o)id=o.id}
  if(!id){try{id=localStorage.getItem('obra')}catch(e){}}
  const o=OBRAS.find(x=>x.id===id)||OBRAS[0];
  try{localStorage.setItem('obra',o.id)}catch(e){}
  const v=(document.currentScript&&document.currentScript.src.split('?v=')[1])||'';
  document.write('<script src="'+o.f+(v?'?v='+v:'')+'"><\/script>');
})();
