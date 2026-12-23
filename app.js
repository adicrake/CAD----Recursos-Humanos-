const DIAS=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const BASES={mes:'por mês',aula:'por aula',aluno:'por aluno'};
const TIPOS=['Colégio','Centro CAD','Ao domicílio','Outro'];
const VINC=['Efectivo','Contrato a termo','Prestação de serviços','Part-time','Estágio','Outro'];
const EST={presente:'Presente',atraso:'Atraso',falta:'Falta injustificada',justificada:'Falta justificada',cancelada:'Aula cancelada',pfalta:'Possível falta',ppres:'Possível presença'};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoje=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const MESES=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const IC={
painel:'<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
lista:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14.4c2 .7 3.5 2.6 3.5 5.6"/>',
agenda:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4"/>',
pag:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.8"/><path d="M6 9.5v.01M18 14.5v.01"/>',
melhor:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 14v4M8 21h8M9.5 18h5"/>',
def:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/>',
olho:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
olhoX:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.7C3.8 8.5 2 12 2 12s3.6 7 10 7c1.6 0 3-.4 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
print:'<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><rect x="7" y="14" width="10" height="7" rx="1"/>',
esq:'<path d="M15 5l-7 7 7 7"/>',dir:'<path d="M9 5l7 7-7 7"/>',
down:'<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
file:'<path d="M6 2.5h8l5 5v14H6z"/><path d="M14 2.5v5h5M9 13h7M9 17h7"/>',
card:'<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.4-1.6 1.7-2.5 3-2.5s2.6.9 3 2.5M14 10h5M14 14h4"/>',
ticket:'<path d="M3 8a2 2 0 0 0 0 8v2h18v-2a2 2 0 0 1 0-8V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
shirt:'<path d="M8 3 3 6l2.5 4L8 9v12h8V9l2.5 1L21 6l-5-3a4 4 0 0 1-8 0z"/>',
alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
check:'<path d="M4 12.5l5 5 11-11"/>',x:'<path d="M5 5l14 14M19 5 5 19"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
whats:'<path d="M21 12a8.5 8.5 0 0 1-12.3 7.6L3 21l1.5-5.4A8.5 8.5 0 1 1 21 12z"/><path d="M9.2 9c.4 2.6 2.6 4.8 5.3 5.3l1.3-1.3-1.9-1-.9.8a3.2 3.2 0 0 1-1.7-1.7l.8-.9-1-1.9z"/>',
cand:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6 1.5 0 2.8.4 3.8 1.2M18 9v6M15 12h6"/>',
meta:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
mais:'<path d="M12 5v14M5 12h14"/>',
reun:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M7 9h6M7 12h10"/>',
escola:'<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6"/>',
casa:'<path d="M3 11l9-8 9 8M5 10v11h14V10"/><path d="M10 21v-6h4v6"/>',
estrela:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
caixa:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
cal:'<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M7 14h2M11 14h2M15 14h2M7 17.5h2M11 17.5h2"/>'};
const ic=(n,t=18)=>`<svg class="ic" viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]||''}</svg>`;
const TABI={hoje:'agenda',alunos:'user',perfil:'user',docs:'file',plano:'check',aval:'melhor',locais:'pin',funcoes:'lista',agenda:'agenda',cal:'cal',assid:'clock',pag:'pag'};
const PEND_ICO={Uniforme:'shirt',Passe:'ticket','Cartão':'card',contrato:'file',cv:'file',bi:'card'};
const S={funcs:{},regs:{},avals:{},fotos:{},equip:['Uniforme','Passe','Cartão'],periodo:'mes',semana:'',moeda:'Kz',divisor:'horario',irtOn:true,irtMin:20000,abertos:{},view:'inicio',id:null,tab:'perfil',mes:hoje().slice(0,7),colegio:false,pend:'',dData:'',cands:{},metas:{},objs:{},metaAnual:null,rhWhats:'938121855',snapLucro:null,oSem:'',oDia:'',oCat:'',defTab:'geral',pgTab:'mens',reun:{},clientes:{},alunos:{},pagos:{},materiais:{},tes:{},activs:{},precos:{1:20000,2:30000,3:40000},venc:10,pecas:['Uniforme','T-shirt'],area:'ini',perfil:'',profId:'',aprov:{},_eff:{},_raw:{},metaMes:'',coresMod:{},agModo:'semana',agData:'',agFunc:'',cid:'',aid:'',cTab:'dados',aTab:'perfil',sq:'',sNivel:'',sMod:'',sTipo:'',sMes:hoje().slice(0,7),candFun:'',candMod:'',critCand:['Oratória','Apresentação','Postura','Confiança','Criatividade','Experiência'],candTab:'lista',candDet:'perfil',metaTab:'metas',q:'',ready:false};

/* ---------- cores das modalidades ---------- */
const PALM=['#6d4bd1','#17a26b','#2563eb','#f08a24','#d9a400','#0e9aa7','#d6336c','#6b7a99'];
const corMod=n=>{const k=norm(n);if(!k)return '#8a94ab';if(S.coresMod&&S.coresMod[k])return S.coresMod[k];let h=0;for(const ch of k)h=(h*31+ch.charCodeAt(0))>>>0;return PALM[h%PALM.length]};
const mstyle=n=>`style="--mc:${corMod(n)}"`;
const com=()=>S.area==='com';
function modalidadesTodas(){
  const m=new Map(),add=n=>{n=String(n||'').trim();if(n&&!m.has(norm(n)))m.set(norm(n),n)};
  Object.values(S.funcs).forEach(f=>{(f.modalidades||[]).forEach(add);(f.locais||[]).forEach(l=>add(l.modalidade));(f.agenda||[]).forEach(e=>add(e.modalidade))});
  Object.values(S.clientes).forEach(c=>{(c.mods||[]).forEach(x=>add(x.nome));(c.turmas||[]).forEach(t=>add(t.modalidade))});
  Object.values(S.alunos).forEach(a=>add(a.modalidade));Object.values(S.activs).forEach(a=>add(a.modalidade));
  return [...m].sort((a,b)=>a[1].localeCompare(b[1]));
}
const coresDefHTML=()=>{const m=modalidadesTodas();return `<div class="card stack"><h3>${ic('estrela',20)} Cores das modalidades</h3><p class="small mut">Escolha a cor de cada modalidade. A mudança vale para todo o sistema: agenda, calendários, horários, turmas e alunos.</p>${m.length?`<div class="cores">${m.map(([k,n])=>`<label class="cor"><input type="color" data-cor="${esc(k)}" value="${corMod(n)}" aria-label="Cor de ${esc(n)}"><span>${esc(n)}</span></label>`).join('')}</div><div><button data-a="repCores">Repor cores automáticas</button></div>`:'<p class="mut">Ainda não há modalidades registadas.</p>'}</div>`};
let db=null,dl=null,local=false;
const arq=()=>local||!!S.nuvem;   // ficheiros (documentos, fotos, PDF): no computador ou na nuvem
const CHAVE='cad-rh-dados';
const dadosJSON=()=>JSON.stringify({funcs:rawFuncs(),regs:S.regs,avals:S.avals,fotos:S.fotos,equip:S.equip,moeda:S.moeda,divisor:S.divisor,irtOn:S.irtOn,irtMin:S.irtMin,cands:S.cands,metas:S.metas,objs:S.objs,metaAnual:S.metaAnual,rhWhats:S.rhWhats,snapLucro:S.snapLucro,reun:S.reun,critCand:S.critCand,clientes:S.clientes,alunos:S.alunos,pagos:S.pagos,materiais:S.materiais,tes:S.tes,inscricao:S.inscricao,ocultar:S.ocultar,activs:S.activs,aprov:S.aprov,precos:S.precos,venc:S.venc,pecas:S.pecas,inscricao:S.inscricao,ocultar:S.ocultar,parc:S.parc,coresMod:S.coresMod});
let pasta=null,tPasta=0;
const FICHEIRO='cad-rh-dados.json',temPasta=()=>typeof window.showDirectoryPicker==='function';
function guardarLocal(){
  try{localStorage.setItem(CHAVE,dadosJSON())}catch(e){toast('O navegador não tem espaço para guardar mais dados. Faça uma cópia de segurança.')}
  if(pasta){clearTimeout(tPasta);tPasta=setTimeout(escreverPasta,400)}
}
async function escreverPasta(){
  if(!pasta)return;
  try{const fh=await pasta.getFileHandle(FICHEIRO,{create:true}),w=await fh.createWritable();await w.write(dadosJSON());await w.close()}
  catch(e){pasta=null;aviso('Não foi possível gravar na pasta. Em Definições, volte a escolher a pasta. Os dados continuam guardados no navegador.')}
}
function aplicar(d){
  S.funcs=d.funcs||d.funcionarios||{};S.regs=d.regs||d.registos||{};S.avals=d.avals||d.avaliacoes||{};S.fotos=d.fotos||{};S.cands=d.cands||d.candidatos||{};S.metas=d.metas||{};S.objs=d.objs||d.objectivos||{};S.reun=d.reun||d.reunioes||{};S.clientes=d.clientes||{};S.alunos=d.alunos||{};S.pagos=d.pagos||{};S.materiais=d.materiais||{};S.tes=d.tes||{};S.activs=d.activs||d.actividades||{};S.aprov=d.aprov||{};
  if(d.equip||d.equipamentos)S.equip=d.equip||d.equipamentos;
  if(!S.equip.includes('Cartão'))S.equip.push('Cartão');
  for(const k of ['moeda','divisor','irtOn','irtMin','critCand','precos','venc','pecas','parc','inscricao','ocultar','coresMod','metaAnual','rhWhats','snapLucro'])if(d[k]!==undefined)S[k]=d[k];
}
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('cad-rh-pasta',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('h'))d.createObjectStore('h');if(!d.objectStoreNames.contains('b'))d.createObjectStore('b')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idbGet(){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('h').objectStore('h').get('pasta');q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}catch{return null}}
async function idbSet(v){try{const d=await idb();await new Promise((ok,no)=>{const t=d.transaction('h','readwrite');t.objectStore('h').put(v,'pasta');t.oncomplete=ok;t.onerror=no})}catch{}}
async function lerPasta(){
  try{const fh=await pasta.getFileHandle(FICHEIRO),txt=await(await fh.getFile()).text();aplicar(JSON.parse(txt));guardarLocal();return 'lido'}
  catch(e){if(e.name==='NotFoundError'){await escreverPasta();return 'criado'}throw e}
}
/* ---------- ficheiros: CV, BI e galeria ---------- */
const MAX_MB=20,urls={},DOCN={cv:'CV',bi:'BI',contrato:'Contrato',ata:'Acta',carta:'Primeira carta',outro:'Outro documento'};
const nomeSeguro=n=>String(n).replace(/[\\/:*?"<>|]+/g,'_').trim()||'ficheiro';
const bTx=async(modo,fn)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('b',modo),q=fn(t.objectStore('b'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})};
const blobPut=(id,b)=>S.nuvem?CADNUVEM.blobPut(id,b):bTx('readwrite',s=>s.put(b,id));
const blobGet=id=>S.nuvem?CADNUVEM.blobGet(id):bTx('readonly',s=>s.get(id));
const blobDel=id=>S.nuvem?CADNUVEM.blobDel(id):bTx('readwrite',s=>s.delete(id));
async function espelhar(f,sub,nome,blob){
  if(!pasta||S.view==='reuniao')return;
  try{
    let d=await (await pasta.getDirectoryHandle(S.view==='sCliente'?'Colégios':'Professores',{create:true})).getDirectoryHandle(nomeSeguro(f.nome),{create:true});
    if(sub)d=await d.getDirectoryHandle(sub,{create:true});
    const w=await (await d.getFileHandle(nomeSeguro(nome),{create:true})).createWritable();await w.write(blob);await w.close();
  }catch(e){toast('Guardado no navegador, mas não foi possível copiar para a pasta.')}
}
async function limparBlobs(f){for(const id of [...Object.values(f.docs||{}).map(d=>d.id),...(f.galeria||[]).map(g=>g.id)])try{await blobDel(id)}catch{}}
const idEnt=()=>S.view==='sCliente'?S.cid:S.id;
const alvoEnt=()=>S.view==='sCliente'?S.clientes[S.cid]:S.view==='candidato'?S.cands[S.id]:S.view==='reuniao'?S.reun[S.id]:S.funcs[S.id];
const gravarEnt=n=>S.view==='sCliente'?saveCli(n):S.view==='candidato'?saveCand(n):S.view==='reuniao'?saveReun(n):saveFunc(n);
async function guardarDoc(fid,k,file){
  const f=alvoEnt();
  if(file.size>MAX_MB*1048576)return toast(`Ficheiro demasiado grande (máximo ${MAX_MB} MB).`);
  if(file.type!=='application/pdf'&&!file.type.startsWith('image/'))return toast('Use um PDF ou uma imagem.');
  const id='doc-'+uid(),n=clone(f),ant=n.docs?.[k];
  try{
    await blobPut(id,file);
    (n.docs??={})[k]={id,nome:file.name,tipo:file.type,tam:file.size};
    if(await gravarEnt(n)){if(ant)blobDel(ant.id).catch(()=>{});espelhar(f,'',(DOCN[k]||k)+' - '+file.name,file);toast('Ficheiro guardado.')}else await blobDel(id);
  }catch(e){toast('Não foi possível guardar o ficheiro. O navegador pode estar sem espaço.')}
}
async function reduzir(file){
  const img=await createImageBitmap(file),e=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.round(img.width*e);c.height=Math.round(img.height*e);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.85));
}
async function guardarGaleria(fid,files){
  const n=clone(alvoEnt());n.galeria??=[];let c=0;
  for(const file of files){
    if(!file.type.startsWith('image/'))continue;
    try{const b=await reduzir(file),id='img-'+uid(),nome=file.name.replace(/\.[^.]+$/,'')+'.jpg';await blobPut(id,b);n.galeria.push({id,nome});espelhar(alvoEnt(),'Galeria',id.slice(-5)+' - '+nome,b);c++}catch{}
  }
  if(c&&await gravarEnt(n))toast(c+' foto(s) adicionada(s).');else if(!c)toast('Não foi possível ler as imagens. Use JPG ou PNG.');
}
async function carregarBlobs(){
  for(const im of document.querySelectorAll('img[data-blob]')){
    const id=im.dataset.blob;
    try{if(!urls[id]){const b=await blobGet(id);if(b)urls[id]=URL.createObjectURL(b)}if(urls[id])im.src=urls[id]}catch{}
  }
}
function cartaoDoc(f,k,titulo){
  const d=f.docs?.[k];
  return `<div class="card doc"><h3>${ic(k==='bi'?'card':'file',20)} ${titulo}</h3>${d?`<div class="docinfo"><span class="tipo">${d.tipo==='application/pdf'?'PDF':'IMG'}</span><div><b>${esc(d.nome)}</b><div class="small mut">${(d.tam/1048576).toFixed(2).replace('.',',')} MB</div></div></div>
    <div class="row"><button class="pri" data-a="abrirDoc" data-k="${k}">Abrir</button><label class="btnfile">Substituir<input type="file" accept="application/pdf,image/*" data-doc="${k}"></label><button class="del" data-a="rmDoc" data-k="${k}">Remover</button></div>`
    :`<p class="mut">Nenhum ficheiro carregado.</p><div><label class="btnfile pri">Carregar ${titulo}<input type="file" accept="application/pdf,image/*" data-doc="${k}"></label></div>`}</div>`;
}
function tDocs(f,docs=[['cv','CV (PDF)'],['bi','BI (PDF ou foto)'],['contrato','Contrato (PDF ou foto)']]){
  const g=f.galeria||[];
  return `<div class="grid">${docs.map(([k,t])=>cartaoDoc(f,k,t)).join('')}</div>
  <div class="card"><div class="row between"><h3>Galeria de actividades (${g.length})</h3><label class="btnfile pri">Adicionar fotos<input type="file" accept="image/*" multiple data-gal></label></div>
  <div class="gal">${g.map(x=>`<figure><button class="thumb" data-a="verImg" data-id="${esc(x.id)}" aria-label="Ampliar ${esc(x.nome)}"><img data-blob="${esc(x.id)}" alt="${esc(x.nome)}"></button><button class="del x" data-a="rmImg" data-id="${esc(x.id)}" aria-label="Remover ${esc(x.nome)}">×</button></figure>`).join('')||'<p class="mut">Ainda sem fotos. Use “Adicionar fotos” para escolher várias de uma vez.</p>'}</div></div>`;
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a="abrirDoc"],[data-a="rmDoc"],[data-a="verImg"],[data-a="rmImg"]');if(!b||!arq())return;
  const f=alvoEnt(),{a,k,id}=b.dataset;
  if(a==='abrirDoc'){try{const bl=await blobGet(f.docs[k].id);const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.target='_blank';l.rel='noopener';l.click()}catch{toast('Não foi possível abrir o ficheiro.')}}
  if(a==='rmDoc')confirmar('Remover este ficheiro?',async()=>{const n=clone(f),d=n.docs[k];delete n.docs[k];const ok=await gravarEnt(n);if(ok)blobDel(d.id).catch(()=>{});return ok});
  if(a==='verImg'){abrir(esc((f.galeria.find(x=>x.id===id)||{}).nome||'Foto'),`<img class="full" src="${esc(urls[id]||'')}" alt="" style="max-width:100%;border-radius:12px">`,()=>{},'Fechar')}
  if(a==='rmImg')confirmar('Remover esta foto da galeria?',async()=>{const n=clone(f);n.galeria=n.galeria.filter(x=>x.id!==id);const ok=await gravarEnt(n);if(ok)blobDel(id).catch(()=>{});return ok});
});
document.addEventListener('change',e=>{
  const t=e.target;if(!arq()||!idEnt())return;
  if(t.dataset.doc&&t.files[0]){guardarDoc(idEnt(),t.dataset.doc,t.files[0]);t.value=''}
  if('gal' in t.dataset&&t.files.length){guardarGaleria(idEnt(),[...t.files]);t.value=''}
});
function copiaNuvemHTML(){
  return `<div class="card stack"><h3>Cópia de segurança</h3><p class="small mut">Descarregue uma cópia de tudo o que está na nuvem, ou reponha uma cópia antiga (por exemplo, a da versão do computador). Repor não apaga nada: os registos com o mesmo código são substituídos e os outros ficam como estão.</p>
  <div class="row"><button data-a="backup">Descarregar cópia</button><label class="btnfile">Repor cópia (ficheiro .json)<input type="file" accept=".json,application/json" id="repor"></label></div></div>`;
}
function pastaHTML(){
  return `<div class="card stack"><h3>Dados no computador</h3><p class="small mut">${pasta?`Os dados são gravados na pasta <b>${esc(pasta.name)}</b>, no ficheiro ${FICHEIRO}. Faça uma cópia desta pasta de vez em quando.`:'Os dados ficam apenas neste navegador.'}</p>
  ${temPasta()?`<div><button class="pri" data-a="pasta">${pasta?'Mudar de pasta':'Guardar numa pasta do computador'}</button></div>`:'<p class="small warn">Para guardar numa pasta, abra o site no Chrome ou no Edge.</p>'}
  <label>Repor cópia de segurança (ficheiro .json)<input type="file" accept=".json,application/json" id="repor"></label></div>`;
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a="pasta"],[data-a="pastaPermitir"]');if(!b||!local)return;
  try{
    if(b.dataset.a==='pasta'){const h=await showDirectoryPicker({mode:'readwrite'});pasta=h;await idbSet(h)}
    else{const h=await idbGet();if(!h||await h.requestPermission({mode:'readwrite'})!=='granted')return;pasta=h}
    const r=await lerPasta();$('#banner').innerHTML='';
    toast(r==='lido'?'Dados carregados da pasta.':'Pasta ligada. Os dados passam a ser gravados nela.');render();
  }catch(err){if(err.name!=='AbortError'){pasta=null;toast('Não foi possível usar esta pasta.')}}
});
document.addEventListener('change',e=>{
  if(e.target.id!=='repor'||!arq()||!e.target.files[0])return;
  const f=e.target.files[0];e.target.value='';
  f.text().then(t=>{
    let d;try{d=JSON.parse(t)}catch{return toast('Este ficheiro não é uma cópia de segurança válida.')}
    if(!(d.funcs||d.funcionarios))return toast('Este ficheiro não é uma cópia de segurança válida.');
    if(S.nuvem)return confirmar(`Enviar a cópia “${f.name}” para a nuvem? Os registos com o mesmo código serão substituídos; os outros ficam como estão.`,async()=>{
      const o={funcionarios:d.funcs||d.funcionarios,registos:d.regs||d.registos,avaliacoes:d.avals||d.avaliacoes,fotos:d.fotos,candidatos:d.cands||d.candidatos,metas:d.metas,reunioes:d.reun||d.reunioes,clientes:d.clientes,alunos:d.alunos,pagos:d.pagos,materiais:d.materiais,tesouraria:d.tes,actividades:d.activs||d.actividades,aprovacoes:d.aprov};
      try{const n=await CADNUVEM.enviar(o);const c={};for(const k of ['moeda','divisor','irtOn','irtMin','equip','critCand','precos','venc','pecas','parc','inscricao','ocultar','coresMod'])if(d[k]!==undefined)c[k]=d[k];if(Object.keys(c).length)await db.collection('config').doc('geral').set({...c});toast(n+' registos enviados para a nuvem.')}catch(e){toast('Não foi possível enviar. Só a Administração pode importar, e os dados têm de ser válidos.')}});
    confirmar(`Repor a cópia “${f.name}”? Os dados actuais deste navegador serão substituídos.`,()=>{aplicar(d);guardarLocal();render();toast('Cópia reposta.')});
    const d2=$('#dlg');d2.querySelector('.pri').textContent='Sim, repor';
  });
});
const descarregarNavegador={async save({filename,data}){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data]));a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}};
const $=s=>document.querySelector(s);
const money=n=>new Intl.NumberFormat('pt-PT',{maximumFractionDigits:2}).format(n||0)+' '+S.moeda;
const lista=()=>Object.values(S.funcs).sort((a,b)=>String(a.nome).localeCompare(b.nome,'pt'));
const regsDe=fid=>Object.values(S.regs).filter(r=>r.func===fid).flatMap(r=>Object.values(r.items||{}).filter(Boolean));
const alunosDe=(f,l,mes)=>{const v=S.regs[f.id+'_'+mes.slice(0,4)]?.alunos?.[mes+'_'+l.id];return v??(+l.alunos||0)};

const hd=(l,d)=>l.horas?.[d]||{entrada:l.entrada,saida:l.saida};
const hora=h=>h.entrada?`${esc(h.entrada)}–${esc(h.saida)}`:'Hora por definir';
const IRT=0.065,cent=n=>Math.round(n*100)/100;
const mensal=(f,campo,mes)=>S.regs[f.id+'_'+mes.slice(0,4)]?.[campo]?.[mes];
const irtActivo=(f,l)=>S.irtOn!==false&&f.irt!==false&&l?.irt!==false;
const pagaveis=f=>(f.locais||[]).filter(l=>!l.incluido);
const diaSemana=data=>DIAS[(new Date(data+'T12:00:00').getDay()+6)%7];
const desconta=r=>(r.estado==='falta'||r.estado==='justificada')&&(r.descontar??(r.estado==='falta'?'sim':'nao'))==='sim';
function diasNoMes(l,mes){
  if(S.divisor!=='horario')return +S.divisor;
  const [a,m]=mes.split('-').map(Number);let n=0;
  for(let d=1;d<=new Date(a,m,0).getDate();d++)if((l.dias||[]).includes(DIAS[(new Date(a,m-1,d).getDay()+6)%7]))n++;
  return n;
}
const aulasManual=(f,l,mes)=>S.regs[f.id+'_'+mes.slice(0,4)]?.aulas?.[mes+'_'+l.id];
function aulasHorario(l,mes,ate='9999'){
  const [a,m]=mes.split('-').map(Number);let n=0;
  for(let d=1;d<=new Date(a,m,0).getDate();d++){
    const iso=`${mes}-${String(d).padStart(2,'0')}`;
    if(iso>ate||(l.inicio&&iso<l.inicio))continue;
    if((l.dias||[]).includes(DIAS[(new Date(a,m-1,d).getDay()+6)%7]))n++;
  }
  return n;
}
const fimMes=mes=>`${mes}-${String(new Date(+mes.slice(0,4),+mes.slice(5),0).getDate()).padStart(2,'0')}`;
function emissaoDe(f,mes){
  if(mensal(f,'emissaoFull',mes))return fimMes(mes);
  const c=mensal(f,'emissao',mes);if(c)return c;
  const m=hoje().slice(0,7);return mes<m?fimMes(mes):mes===m?hoje():somaDias(mes+'-01',-1);
}
const ateDe=(f,mes)=>{const e=emissaoDe(f,mes),fim=fimMes(mes);return e>fim?fim:e};
const ateHoje=mes=>{const m=hoje().slice(0,7);return mes<m?fimMes(mes):mes===m?hoje():somaDias(mes+'-01',-1)};
const ATRASOS_FALTA=3;
function calc(f,l,mes,modo){
  const fim=fimMes(mes),ate=modo==='final'?fim:ateDe(f,mes),antes=ate<mes+'-01';
  const ids=new Set((f.locais||[]).filter(x=>x.id===l.id||(x.incluido&&x.pagoEm===l.id)).map(x=>x.id));
  const rs=regsDe(f.id).filter(r=>ids.has(r.local)&&r.data.startsWith(mes)&&r.data<=ate);
  const registadas=rs.filter(r=>r.estado==='presente'||r.estado==='atraso').length;
  const manual=aulasManual(f,l,mes),previstas=+l.previstas||0;
  const descontaveis=rs.filter(desconta);
  const atrasos=rs.filter(r=>r.estado==='atraso').length,fAtr=Math.floor(atrasos/ATRASOS_FALTA);
  const canceladas=rs.filter(r=>r.estado==='cancelada').length;
  const faltas=(l.base==='mes'?new Set(descontaveis.map(r=>r.data)).size:descontaveis.length)+fAtr;
  const alunos=alunosDe(f,l,mes);
  const comecou=!l.inicio||l.inicio.slice(0,7)<=mes;
  const activo=l.estado!=='Inactivo'&&f.estado!=='Inactivo';
  const totH=aulasHorario(l,mes,fim),ateH=antes?0:aulasHorario(l,mes,ate);
  const ratio=antes?0:ate>=fim?1:(totH?ateH/totH:(+ate.slice(8)||0)/(+fim.slice(8)));
  const devAte=previstas?Math.round(previstas*ratio):(totH?ateH:registadas);
  const devAula=Math.max(0,devAte-canceladas);
  const aulas=manual??(activo?Math.max(0,devAula-faltas):registadas);
  const base=(tipo,valor,prorata)=>{valor=+valor||0;if(!comecou)return 0;if(tipo==='aula')return (manual??(activo?devAula:registadas))*valor;if(!activo)return 0;return (tipo==='aluno'?alunos*valor:valor)*(prorata?ratio:1)};
  let bruto,devidas,devidasMes,dadas,valorAula,desc;
  if(l.base==='aula'){
    valorAula=+l.salario||0;bruto=cent(base('aula',l.salario,true));devidasMes=previstas||totH||registadas;
    if(manual!=null){devidas=previstas||manual;dadas=manual;desc=0}
    else if(activo){devidas=devAula;dadas=Math.max(0,devAula-faltas);desc=cent(Math.min(bruto,faltas*valorAula))}
    else{devidas=registadas;dadas=registadas;desc=0}
  }else{
    devidasMes=previstas||+l.diasMes||diasNoMes(l,mes)||22;
    const brutoMes=cent(base(l.base,l.salario,false));
    valorAula=devidasMes?brutoMes/devidasMes:0;bruto=cent(brutoMes*ratio);
    devidas=Math.round(devidasMes*ratio);
    desc=cent(Math.min(bruto,valorAula*faltas));
    dadas=Math.max(0,devidas-faltas-canceladas);
  }
  const sal=cent(bruto-desc);
  const salMes=modo==='final'?sal:null;
  const irt=irtActivo(f,l)&&(modo==='final'?sal:calc(f,l,mes,'final').sal)>(+S.irtMin||0)?cent(sal*IRT):0;
  const col=modo==='final'?(l.baseColegio==='aula'?(comecou?aulas*(+l.valorColegio||0):0):base(l.baseColegio,l.valorColegio,false)):calc(f,l,mes,'final').col;
  return {aulas,manual,previstas,registadas,alunos,dias:devidas,devidas,devidasMes,dadas,valorAula,faltas,atrasos,fAtr,canceladas,porDia:valorAula,bruto,desc,sal,irt,liq:cent(sal-irt),col,ate,ratio};
}
function total(f,mes,modo){
  const t={bruto:0,desc:0,irt:0,liq:0,col:0,margem:0,extra:+mensal(f,'extra',mes)||0};
  for(const l of pagaveis(f)){const c=calc(f,l,mes,modo);t.bruto+=c.bruto;t.desc+=c.desc;t.irt+=c.irt;t.liq+=c.liq;t.col+=c.col;if(c.col)t.margem+=c.col-(modo==='final'?c.sal:calc(f,l,mes,'final').sal)}
  t.liq=cent(t.liq+t.extra);return t;
}
function stats(rs){
  rs=rs.filter(r=>r.estado!=='cancelada'&&r.estado!=='pfalta'&&r.estado!=='ppres');
  const c=e=>rs.filter(r=>r.estado===e).length;
  const faltas=c('falta')+c('justificada'),atrasos=c('atraso');
  return {total:rs.length,faltas,just:c('justificada'),atrasos,pct:rs.length?Math.round((rs.length-faltas)/rs.length*100)+'%':'—'};
}
function toast(m){const er=$('#dlg').open&&$('#erro');if(er){er.textContent=m;er.scrollIntoView({block:'nearest'});return}const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,4000)}
const KEY={funcionarios:'funcs',registos:'regs',avaliacoes:'avals',fotos:'fotos',candidatos:'cands',metas:'metas',objectivos:'objs',reunioes:'reun',clientes:'clientes',alunos:'alunos',pagos:'pagos',materiais:'materiais',tesouraria:'tes',actividades:'activs',aprovacoes:'aprov'};
const ROTCOL={registos:'Presenças',avaliacoes:'Avaliação',fotos:'Foto',metas:'Objectivo',objectivos:'Objectivo',clientes:'Colégio',alunos:'Aluno',actividades:'Actividade'};
async function write(col,id,data){
  if(S.nuvem&&souPessoa()&&col!=='aprovacoes')return pedirDoc(col,id,data);
  const store=S[KEY[col]];
  const antes=store?store[id]:undefined;
  if(store){data?store[id]={...data,id}:delete store[id]}else if(data)Object.assign(S,data);
  render();
  try{
    if(db){const ref=db.collection(col).doc(id);data?await ref.set(data):await ref.delete()}
    if(local)guardarLocal();
    return true;
  }catch(e){
    if(store){antes?store[id]=antes:delete store[id]}
    render();toast('Não foi possível guardar. Verifique a ligação e as permissões, depois tente de novo.');return false}
}

const pendF=id=>Object.values(S.aprov).filter(a=>a.func===id&&a.estado==='Pendente'&&(a.tipo||'dados')==='dados').sort((a,b)=>a.data.localeCompare(b.data));
const rawFuncs=()=>{const o={...S.funcs};for(const id in S._eff)if(o[id]===S._eff[id])o[id]=S._raw[id];return o};
const souPessoa=()=>S.perfil==='prof'||S.perfil==='com';
function aplicarPend(){
  for(const id in S._eff)if(S.funcs[id]===S._eff[id])S.funcs[id]=S._raw[id];
  S._eff={};S._raw={};
  for(const o of S._ov||[]){const st=S[KEY[o.col]];if(!st)continue;if(o.eff===null){if(!(o.id in st)&&o.raw)st[o.id]=o.raw}else if(st[o.id]===o.eff){o.raw?st[o.id]=o.raw:delete st[o.id]}}
  S._ov=[];
  if(S.nuvem&&souPessoa())for(const a of Object.values(S.aprov)){
    if(a.func!==S.profId||a.estado!=='Pendente')continue;
    if(a.tipo==='doc'){const st=S[KEY[a.col]];if(!st)continue;const raw=st[a.docId];
      if(a.op==='del'){delete st[a.docId];S._ov.push({col:a.col,id:a.docId,raw,eff:null})}
      else{const eff={...clone(a.dados),id:a.docId,_apv:1};st[a.docId]=eff;S._ov.push({col:a.col,id:a.docId,raw,eff})}}
    else if(a.tipo==='aluno'&&a.novo&&!S.alunos[a.alunoId]){
      const eff={...clone(a.novo),id:a.alunoId,pendente:true};S.alunos[a.alunoId]=eff;S._ov.push({col:'alunos',id:a.alunoId,raw:null,eff});
      const c=a.cliId&&a.cliId!=='centro-cad'?S.clientes[a.cliId]:null;
      if(c&&a.turmaId){const n=clone(c),t=(n.turmas||[]).find(x=>x.id===a.turmaId);if(t){(t.alunos??=[]).push(a.alunoId);S.clientes[c.id]=n;S._ov.push({col:'clientes',id:c.id,raw:c,eff:n})}}}
  }
  if(!souPessoa()||!S.funcs[S.profId])return;
  const id=S.profId,p=pendF(id);if(!p.length)return;
  const raw=S.funcs[id],eff=clone(raw);p.forEach(a=>Object.assign(eff,clone(a.depois)));
  S._raw[id]=raw;S._eff[id]=eff;S.funcs[id]=eff;
}
const apvX=(f,k,o)=>{const r=S._raw[f.id];return !!r&&!(r[k]||[]).some(x=>JSON.stringify(x)===JSON.stringify(o))};
const saveFunc=f=>{const {id,...d}=f;if(souPessoa()&&id===S.profId&&S.funcs[id])return pedirAprov(id,d);return write('funcionarios',id,d)};
const limpa=x=>x===undefined?null:JSON.parse(JSON.stringify(x));
async function pedirAprov(id,depois){
  const raw=S._raw[id]||S.funcs[id],campos=Object.keys(depois).filter(k=>JSON.stringify(depois[k])!==JSON.stringify(raw[k])),ex=pendF(id),base=ex[0];
  for(const x of ex.slice(1))await write('aprovacoes',x.id,null);
  if(!campos.length){if(base)await write('aprovacoes',base.id,null);return true}
  const a={tipo:'dados',por:raw.nome,func:id,data:base?.data||new Date().toISOString(),estado:'Pendente',campos,antes:Object.fromEntries(campos.map(k=>[k,limpa(raw[k])])),depois:Object.fromEntries(campos.map(k=>[k,limpa(depois[k])]))};
  const ok=await write('aprovacoes',base?base.id:uid(),a);if(ok)toast('Enviado para aprovação da Administração. Fica a laranja até ser aprovado.');return ok}
const clone=o=>JSON.parse(JSON.stringify(o));
/* Professor / Gestor Comercial na nuvem: nada é gravado directamente. Cada alteração vira um pedido que a Administração aprova. */
async function pedirDoc(col,id,data){
  if(col==='config'||col==='funcionarios'){toast('Esta alteração só a Administração pode fazer.');return false}
  const aid=`d_${S.profId}_${col}_${id}`.replace(/[^\w-]/g,'_'),ex=S.aprov[aid];
  const existia=ex?ex.existia:!!(S._ov||[]).every(o=>!(o.col===col&&o.id===id))&&!!S[KEY[col]]?.[id];
  if(data){data=clone(data);delete data._apv;delete data.id}
  if(!data&&ex&&!existia){return write('aprovacoes',aid,null)}      // apagar algo que ainda só existe como pedido
  const nome=data?.nome||data?.titulo||S[KEY[col]]?.[id]?.nome||S[KEY[col]]?.[id]?.titulo||'';
  const a={tipo:'doc',col,docId:id,op:data?'set':'del',dados:data||null,existia,por:S.funcs[S.profId]?.nome||'',func:S.profId,data:ex?.data||new Date().toISOString(),estado:'Pendente',titulo:`${data?(existia?'Alterar':'Criar'):'Remover'} · ${ROTCOL[col]||col}${nome?': '+nome:''}`,campos:[],antes:{},depois:{}};
  const ok=await write('aprovacoes',aid,a);if(ok)setTimeout(()=>toast('Enviado para aprovação da Administração.'),80);return ok}
const fundir=(col,real,novo)=>{
  if(!real)return novo;
  const m={...real,...novo};
  if(col==='clientes'&&Array.isArray(novo.turmas))m.turmas=novo.turmas.map(t=>{const r=(real.turmas||[]).find(x=>x.id===t.id);return r?{...r,...t,alunos:[...new Set([...(r.alunos||[]),...(t.alunos||[])])]}:t});
  return m};

/* ---------- perfil, plano semanal e avaliação ---------- */
const CRIT={qualidade:'Qualidade das aulas',pontualidade:'Pontualidade',alunos:'Relação com alunos e pais',equipa:'Trabalho em equipa',postura:'Postura e uso do uniforme'};
const PERFIL=[['nascimento','Data de aniversário','date'],['sexo','Sexo',['','Feminino','Masculino']],['civil','Estado civil',['','Solteiro(a)','Casado(a)','União de facto','Divorciado(a)','Viúvo(a)']],['filhos','Número de filhos','number'],['nacionalidade','Nacionalidade'],['morada','Onde vive (morada)'],['municipio','Município'],['admissao','Quando começou','date'],['fimContrato','Fim do contrato','date'],['habilitacoes','Habilitações literárias'],['formacao','Cursos e certificados'],['nif','NIF'],['inss','N.º de Segurança Social (INSS)'],['banco','Banco'],['iban','IBAN'],['emergNome','Contacto de emergência (nome e relação)'],['emergTel','Telefone de emergência'],['tamanho','Tamanho do uniforme'],['ferias','Dias de férias disponíveis','number']];
const dataPT=d=>d?d.split('-').reverse().join('/'):'';
const anos=d=>{if(!d)return null;const h=hoje();return +h.slice(0,4)-+d.slice(0,4)-(h.slice(5)<d.slice(5)?1:0)};
const somaDias=(d,n)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)};
const segundaDe=d=>somaDias(d,-DIAS.indexOf(diaSemana(d)));
const semanaActual=()=>S.semana||segundaDe(hoje());
const media=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null;
const nf=n=>n==null?'—':n.toLocaleString('pt-PT',{maximumFractionDigits:1});
function avatar(f,g){
  const src=S.fotos[f.id]?.img;
  if(typeof src==='string'&&src.startsWith('data:image/'))return `<img class="av ${g?'g':''}" src="${esc(src)}" alt="Foto de ${esc(f.nome)}">`;
  const i=String(f.nome).trim().split(/\s+/).slice(0,2).map(p=>p[0]).join('').toUpperCase();
  return `<span class="av c${[...String(f.nome)].reduce((a,c)=>a+c.charCodeAt(0),0)%3} ${g?'g':''}" aria-hidden="true">${esc(i)}</span>`;
}
const semanasDe=fid=>Object.values(S.avals).filter(a=>a.func===fid).flatMap(a=>Object.entries(a.semanas||{}));
const mesesDe=fid=>Object.values(S.avals).filter(a=>a.func===fid).flatMap(a=>Object.entries(a.meses||{}));
const assiduidade=rs=>Math.max(0,20-rs.reduce((t,r)=>t+(r.estado==='falta'?4:r.estado==='justificada'||r.estado==='atraso'?1:0),0));
function notas(f,periodo){
  const sem=semanasDe(f.id).filter(([k])=>somaDias(k,3).startsWith(periodo)),objs=[...sem.flatMap(([,w])=>Object.values(w.objectivos||{})).filter(o=>o.estado),...Object.values(S.objs).filter(o=>o.func===f.id&&!o.pend&&o.estado&&o.data.startsWith(periodo))];
  const semanal=media(sem.filter(([,w])=>w.nota!=null).map(([,w])=>w.nota));
  const objectivos=objs.length?objs.filter(o=>o.estado==='sim').length/objs.length*20:null;
  const individual=media(mesesDe(f.id).filter(([k])=>k.startsWith(periodo)).flatMap(([,m])=>Object.values(m.criterios||{})));
  const rs=regsDe(f.id).filter(r=>r.data.startsWith(periodo));
  const assid=assiduidade(rs);
  const avaliado=objectivos!=null||rs.length>0;
  const partes=[[objectivos,60],[assid,40]].filter(p=>p[0]!=null);
  const geral=avaliado?partes.reduce((t,[v,p])=>t+v*p,0)/partes.reduce((t,[,p])=>t+p,0):null;
  return {semanal,objectivos,individual,assid,geral,feitos:objs.filter(o=>o.estado==='sim').length,total:objs.length,faltas:rs.filter(r=>r.estado==='falta'||r.estado==='justificada').length};
}
const classif=n=>n==null?'Sem avaliação':n>=17?'Excelente':n>=14?'Bom':n>=10?'Suficiente':'A melhorar';
const resumoNotas=n=>`<div class="stats">${[['Notas semanais',nf(n.semanal)],['Objectivos cumpridos',n.total?`${n.feitos} de ${n.total}`:'—'],['Avaliação individual',nf(n.individual)],['Assiduidade (de 20)',nf(n.assid)],['Faltas',n.faltas]].map(([a,b])=>`<div class="card stat">${a}<b>${b}</b></div>`).join('')}</div>`;
function tPerfil(f){
  const p=f.perfil||{};
  const linhas=[['Telefone',f.telefone],['E-mail',f.email],['N.º do documento',f.doc],...PERFIL.map(([k,n,t])=>[n,t==='date'?dataPT(p[k]):p[k]])];
  const i=anos(p.nascimento),a=anos(p.admissao);
  return `<div class="card"><div class="row between"><h3>Dados pessoais e de RH</h3><button class="pri" data-a="editPerfil">Editar perfil</button></div>
    <p class="mut small">${[i!=null?`${i} anos de idade`:'',a!=null?`${a} ano(s) na CAD`:''].filter(Boolean).join(' · ')}</p>
    <div class="campos">${linhas.map(([n,v])=>`<div><small>${n}</small>${esc(v||'—')}</div>`).join('')}</div></div>
  <div class="card"><h3>Equipamento entregue</h3><div class="row" style="margin:10px 0">${S.equip.map((e,n)=>`<button class="${f.equip?.[e]?'on':''}" aria-pressed="${!!f.equip?.[e]}" data-a="equip" data-n="${n}">${f.equip?.[e]?'✓':'○'} ${esc(e)}</button>`).join('')}</div>
    <form class="row" data-novo="equip"><input id="novo-equip" required aria-label="Novo equipamento" placeholder="Outro equipamento, ex.: Crachá" style="flex:1 1 160px;width:auto"><button>Adicionar à lista</button></form></div>
  ${metasLigadas(f)}<div class="card"><h3>Outras informações</h3>${(f.outros||[]).map((o,n)=>`<div class="obj"><div><small class="mut">${esc(o.k)}</small><div>${esc(o.v)}</div></div><button class="del" data-a="rmOutro" data-n="${n}">Remover</button></div>`).join('')||'<p class="mut">Nada adicionado.</p>'}
    <form class="row" data-novo="outro" style="margin-top:10px"><input id="outro-k" name="k" required aria-label="Título" placeholder="Título, ex.: Alergias" style="flex:1 1 140px;width:auto"><input id="outro-v" name="v" required aria-label="Informação" placeholder="Informação" style="flex:2 1 180px;width:auto"><button class="grn">Adicionar</button></form></div>`;
}
function formPerfil(f){
  const p=f.perfil||{};
  abrir('Editar perfil',campo('nome','Nome completo',f.nome,'required')+campo('telefone','Telefone',f.telefone)+campo('email','E-mail',f.email,'type="email"')+campo('doc','N.º do documento (BI)',f.doc)+sel('estado','Estado',f.estado||'Activo',['Activo','Inactivo'])+
    PERFIL.map(([k,n,t])=>Array.isArray(t)?sel('p_'+k,n,p[k]||'',Object.fromEntries(t.map(x=>[x,x||'—']))):campo('p_'+k,n,p[k],t?`type="${t}"${t==='number'?' min="0"':''}`:'')).join(''),
    v=>{const n=clone(S.funcs[f.id]);n.perfil={};for(const [k,x] of Object.entries(v))k.startsWith('p_')?n.perfil[k.slice(2)]=x:n[k]=x;return saveFunc(n)});
}
async function guardarFoto(fid,file){
  try{
    const img=await createImageBitmap(file),m=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=320;
    c.getContext('2d').drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,320,320);
    if(await write('fotos',fid,{img:c.toDataURL('image/jpeg',.82)}))toast('Foto guardada.');
  }catch(e){toast('Não foi possível ler esta imagem. Use uma foto JPG ou PNG.')}
}
function mudaAval(fid,ano,fn){const key=fid+'_'+ano;const doc=clone(S.avals[key]||{func:fid});delete doc.id;doc.semanas??={};doc.meses??={};fn(doc);return write('avaliacoes',key,doc)}
const mudaSemana=(fid,fn)=>{const k=semanaActual();return mudaAval(fid,k.slice(0,4),d=>{const w=d.semanas[k]??={};w.objectivos??={};fn(w)})};
const objsFunc=(f,ini,fim)=>Object.values(S.objs).filter(o=>o.func===f.id&&o.data>=ini&&o.data<=fim).sort((a,b)=>(a.data+(a.hora||'')).localeCompare(b.data+(b.hora||'')));
const aulaDeObj=(o,f)=>o.aula&&f?(f.locais||[]).find(x=>x.id===o.aula):null;
function tPlano(f){
  const ini=semanaActual(),fim=somaDias(ini,6),hj=hoje(),dias=[...Array(7)].map((_,i)=>somaDias(ini,i)),w=S.avals[f.id+'_'+ini.slice(0,4)]?.semanas?.[ini]||{};
  const ob=objsFunc(f,ini,fim),pode=catsPerm().length>0;
  const rs=regsDe(f.id).filter(r=>r.data>=ini&&r.data<=fim),faltas=rs.filter(r=>r.estado==='falta'||r.estado==='justificada').length,atrasos=rs.filter(r=>r.estado==='atraso').length;
  const feitos=ob.filter(o=>o.estado==='sim').length,aval=ob.filter(o=>o.estado).length,sug=aval?(feitos/aval*20+assiduidade(rs))/2:null;
  const old=Object.entries(w.objectivos||{}).sort((a,b)=>a[1].data.localeCompare(b[1].data));
  const col=(d,i)=>{
    const au=itensAg([f],d).filter(x=>x.k==='aula'&&(!x.l.inicio||d>=x.l.inicio)),oo=ob.filter(o=>o.data===d),livres=oo.filter(o=>!o.aula||!au.some(x=>x.l.id===o.aula));
    const oi=o=>`<button class="po ${o.estado==='sim'?'ok':o.estado==='nao'?'no':''}${o.pend?' pd':''}" data-a="oEdit" data-id="${esc(o.id)}" title="${esc(o.desc||o.texto)}">${o.estado==='sim'?'✓':o.estado==='nao'?'✗':'★'} ${esc(o.texto)}</button>`;
    return `<div class="pdia${d===hj?' hoje':''}" style="--i:${i}"><button class="ph" ${pode?`data-a="pNovo" data-d="${d}" data-f="${esc(f.id)}"`:'disabled'} aria-label="${DIAS[i]} ${dataPT(d)}${pode?': adicionar objectivo':''}"><small>${DIAS[i].slice(0,3)}</small><b>${+d.slice(8)}</b>${pode?`<span class="mais">${ic('mais',14)}</span>`:''}</button>
    ${au.map(x=>`<div class="pa" ${mstyle(x.l.modalidade)}><div class="pah"><b>${esc(x.ini||'—')}</b> ${esc(x.tit)}</div><div class="small mut">${esc(x.mod)}</div>${oo.filter(o=>o.aula===x.l.id).map(oi).join('')}${pode?`<button class="pm" data-a="pNovo" data-d="${d}" data-f="${esc(f.id)}" data-aula="${esc(x.l.id)}">+ objectivo desta aula</button>`:''}</div>`).join('')}
    ${livres.map(oi).join('')}${!au.length&&!oo.length?'<div class="small mut pvz">Sem aulas</div>':''}</div>`};
  return `<div class="row between"><div class="row"><button data-a="semana" data-n="-7">← Anterior</button><b>${dataPT(ini)} a ${dataPT(fim)}</b><button data-a="semana" data-n="7">Seguinte →</button><button data-a="semana" data-n="0">Semana actual</button></div><button class="pri" data-a="planoSem" data-f="${esc(f.id)}">${ic('print',16)} Imprimir plano semanal</button></div>
  <p class="small mut">${pode?'Toque num dia para adicionar um objectivo, ou em “+ objectivo desta aula” para o ligar a uma aula.':'Aulas e objectivos da semana.'} Os objectivos aparecem também na Agenda Geral, em Objectivos.</p>
  <div class="plano7">${dias.map(col).join('')}</div>
  ${metasLigadas(f)}
  <div class="card"><h3>${ic('meta',20)} Objectivos da semana · detalhe</h3><div class="stack">${ob.map(itemObj).join('')||'<p class="mut">Ainda não há objectivos nesta semana.</p>'}</div>${old.length?`<h4 style="margin-top:14px">Objectivos antigos desta semana</h4>`+old.map(([id,o])=>`<div class="obj"><div><b>${dataPT(o.data)}</b><div>${esc(o.texto)}</div></div><div class="row"><button class="${o.estado==='sim'?'on':''}" data-a="obj" data-id="${esc(id)}" data-v="sim">Cumpriu</button><button class="${o.estado==='nao'?'off':''}" data-a="obj" data-id="${esc(id)}" data-v="nao">Não cumpriu</button><button class="del" data-a="rmObj" data-id="${esc(id)}" aria-label="Remover objectivo">×</button></div></div>`).join(''):''}</div>
  <div class="card"><h3>Nota da semana</h3><p class="small">${feitos} objectivo(s) cumprido(s) de ${ob.length} · ${faltas} falta(s) · ${atrasos} atraso(s)${sug!=null?` · <b>nota sugerida: ${nf(sug)}</b>`:''}</p>
    <form class="form" data-novo="notaSemana"><label>A sua nota (0 a 20)<input id="ns-nota" name="nota" type="number" min="0" max="20" step="0.5" value="${w.nota??''}"></label><label>Comentário<input id="ns-com" name="comentario" value="${esc(w.comentario)}"></label><div><button class="pri">Guardar nota</button></div></form></div>`;
}
function planoSemHTML(f,ini){
  const dias=[...Array(7)].map((_,i)=>somaDias(ini,i)),fim=dias[6],hj=hoje();
  const ob=f?objsFunc(f,ini,fim):objsVis().filter(o=>(!S.oCat||o.cat===S.oCat)&&o.data>=ini&&o.data<=fim);
  const est=o=>o.estado==='sim'?'Cumprido':o.estado==='nao'?'Não cumprido':'Por avaliar';
  const celula=(d)=>{
    const it=f?itensAg([f],d).filter(x=>!(x.k==='aula'&&x.l.inicio&&d<x.l.inicio)):[],oo=ob.filter(o=>o.data===d);
    return `<td>${it.map(x=>`<div class="au"><b>${esc(x.ini||'')}</b> ${esc(x.tit)}${x.mod?'<br><small>'+esc(x.mod)+'</small>':''}${oo.filter(o=>o.aula&&x.l&&o.aula===x.l.id).map(o=>`<br><small>★ ${esc(o.texto)}</small>`).join('')}</div>`).join('')}${oo.filter(o=>!o.aula||!it.some(x=>x.l&&x.l.id===o.aula)).map(o=>`<div class="au ob"><b>★</b> ${esc(o.texto)}${!f&&OCAT[o.cat]?`<br><small>${esc(OCAT[o.cat][0])}</small>`:''}</div>`).join('')}</td>`};
  const det=dias.map((d,i)=>{const oo=ob.filter(o=>o.data===d);return oo.length?`<h3 style="margin:14px 0 4px;color:#1c4fb5;font:700 14px Arial">${DIAS[i]}, ${dataPT(d)}</h3>`+oo.map(o=>{const g=o.func?S.funcs[o.func]:null,l=aulaDeObj(o,g||f);return `<div class="od"><b>${esc(o.texto)}</b>${o.hora?' · '+esc(o.hora):''} <span class="oe ${o.estado||''}">${est(o)}</span><div class="small">${[OCAT[o.cat]?OCAT[o.cat][0]:'',!f&&g?g.nome:'',l?'Aula: '+l.instituicao+(l.modalidade?' ('+l.modalidade+')':''):''].filter(Boolean).map(esc).join(' · ')}</div>${o.desc?`<div>${esc(o.desc)}</div>`:'<div class="small mut">Sem descrição.</div>'}</div>`}).join(''):''}).join('')||'<p>Sem objectivos nesta semana.</p>';
  const nCump=ob.filter(o=>o.estado==='sim').length;
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Plano semanal</small>${f?esc(f.nome):'Objectivos da semana'}</h1><div class="nr">CAD · Companhia de Artes e Desportos<b>${dataPT(ini)} a ${dataPT(fim)}</b>Emitido em ${dataPT(hj)}</div></div>
  <table class="cal"><tr>${dias.map((d,i)=>`<th>${DIAS[i]} ${dataPT(d).slice(0,5)}</th>`).join('')}</tr><tr>${dias.map(celula).join('')}</tr></table>
  <h2 style="font:700 15px Arial;margin:16px 0 0">Objectivos em detalhe · ${nCump} cumprido(s) de ${ob.length}</h2>${det}
  <div class="rodape">★ = objectivo. ${f?'Aulas segundo o horário de cada local de trabalho.':''}</div>`,`@page{size:A4 landscape;margin:10mm}.fl .au.ob{background:#fff3dc;border-color:#d98a00}.fl .od{margin:5px 0;padding:6px 9px;border-left:3px solid #1c4fb5;background:#f3f6fd;break-inside:avoid}.fl .od .oe{font-size:11px;font-weight:700;padding:1px 7px;border-radius:9px;background:#e6e9f2}.fl .od .oe.sim{background:#d9f3e4;color:#12784a}.fl .od .oe.nao{background:#fde8e5;color:#b8321f}.fl .cal td{vertical-align:top;min-height:90px}`);
}
function planoSemanal(f,ini){
  folha(`Plano semanal · ${f?f.nome:'Objectivos'} · ${dataPT(ini)}`,planoSemHTML(f,ini),`plano-semanal-${ini}${f?'-'+nomeSeguro(f.nome):''}.html`);
}
function tAval(f){
  const m=S.avals[f.id+'_'+S.mes.slice(0,4)]?.meses?.[S.mes]||{},n=notas(f,S.mes);
  return `<label>Mês <input type="month" id="mes" value="${S.mes}" style="width:auto"></label>
  <div class="hero"><div><h3>Nota geral do mês</h3><span class="mut">${classif(n.geral)}</span></div><div class="nota">${nf(n.geral)}</div></div>
  ${resumoNotas(n)}
  <div class="card"><h3>Avaliação individual (0 a 20)</h3><form data-novo="aval"><div class="form">${Object.entries(CRIT).map(([k,t])=>`<label>${t}<input id="cr-${k}" name="${k}" type="number" min="0" max="20" step="0.5" value="${m.criterios?.[k]??''}"></label>`).join('')}<label class="full">Comentário, pontos fortes e a melhorar<textarea id="cr-com" name="comentario" rows="3">${esc(m.comentario)}</textarea></label></div><button class="pri">Guardar avaliação</button></form></div>
  <p class="small mut">Nota geral: notas semanais 30%, objectivos 25%, avaliação individual 25%, assiduidade 20%. Se faltar uma parte, as outras repartem o peso. Uma semana conta para o mês onde está a sua quinta-feira. A assiduidade começa em 20: falta injustificada −4, falta justificada ou atraso −1.</p>`;
}
function vMelhor(){
  const per=S.periodo==='ano'?S.mes.slice(0,4):S.mes;
  const r=lista().filter(f=>f.estado!=='Inactivo').map(f=>[f,notas(f,per)]).filter(x=>x[1].geral!=null).sort((a,b)=>b[1].geral-a[1].geral||a[1].faltas-b[1].faltas);
  return `<h2>Melhor funcionário</h2><div class="row"><label>Mês <input type="month" id="mes" value="${S.mes}"></label><label>Período <select id="periodo"><option value="mes" ${S.periodo==='mes'?'selected':''}>Este mês</option><option value="ano" ${S.periodo==='ano'?'selected':''}>Ano inteiro</option></select></label></div>
  ${r.length?r.map(([f,n],i)=>{const pos=r.findIndex(x=>x[1].geral===n.geral&&x[1].faltas===n.faltas)+1;return `<div class="card row between ${pos===1?'primeiro':''}"><div class="quem"><span class="pos">${pos}.º</span>${avatar(f,pos===1)}<div>${pos===1?'<div class="small"><b>★ Melhor funcionário</b></div>':''}<h3>${esc(f.nome)}</h3><div class="small mut">${classif(n.geral)} · ${n.faltas} falta(s) · objectivos ${n.total?`${n.feitos}/${n.total}`:'—'}</div></div></div><div class="row"><span class="nota">${nf(n.geral)}</span><button data-a="verAval" data-f="${esc(f.id)}">Ver avaliação</button></div></div>`}).join(''):'<div class="card"><p>Ainda não há avaliações neste período. Abra a ficha de um funcionário e use “Plano semanal” ou “Avaliação”.</p></div>'}`;
}

/* ---------- vistas ---------- */
const imgFoto=k=>{const x=S.fotos[k]?.img;return typeof x==='string'&&x.startsWith('data:image/')?x:''};
const logoSrc=()=>imgFoto('__logo'),bannerSrc=()=>imgFoto('__banner');
const LOGO_SVG='<svg viewBox="0 0 64 64" role="img" aria-label="CAD"><defs><linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ec4f93"/><stop offset=".55" stop-color="#4d8dff"/><stop offset="1" stop-color="#2fb872"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#gl)"/><text x="32" y="40" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,Arial" font-weight="700" font-size="26" fill="#fff">CAD</text></svg>';
const LOGO_URI='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(LOGO_SVG.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" '));
const logoHTML=c=>`<img class="${c}" src="${esc(logoSrc()||LOGO_URI)}" alt="Logo da CAD">`;
async function guardarMarca(k,file,max,tipo){
  try{const img=await createImageBitmap(file),e=Math.min(1,max/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*e);c.height=Math.round(img.height*e);
    const x=c.getContext('2d');if(tipo==='jpeg'){x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height)}x.drawImage(img,0,0,c.width,c.height);
    if(await write('fotos',k,{img:c.toDataURL(tipo==='png'?'image/png':'image/jpeg',.72)}))toast('Imagem guardada.')}
  catch(e){toast('Não foi possível ler esta imagem. Use JPG ou PNG.')}
}
const marcaDefHTML=()=>`<div class="card stack"><h3>${ic('estrela',20)} Imagem da CAD</h3><p class="small mut">O logo aparece no topo do site e em todos os recibos, facturas e relatórios. A imagem de fundo aparece atrás do título.</p>
  <div class="row"><div class="logoprev">${logoHTML('logo')}</div><label class="btnfile pri">${logoSrc()?'Mudar logo':'Carregar logo'}<input type="file" accept="image/*" id="logoUp"></label>${logoSrc()?'<button class="del" data-a="rmMarca" data-k="__logo">Remover logo</button>':''}</div>
  <div class="row"><label class="btnfile">${bannerSrc()?'Mudar imagem de fundo':'Carregar imagem de fundo'}<input type="file" accept="image/*" id="bannerUp"></label>${bannerSrc()?'<button class="del" data-a="rmMarca" data-k="__banner">Remover imagem</button>':''}</div></div>`;
const secLivre=()=>S.area!=='rh'&&!S.ocultar;
const ver=()=>secLivre()||S.colegio;
const btnColegio=()=>secLivre()?'':`<button class="olho" data-a="colegio" aria-pressed="${S.colegio}">${ic(S.colegio?'olhoX':'olho')} ${S.colegio?'Ocultar':'Mostrar'} valores${S.area==='rh'?' do colégio e líquido':''}</button>`;
const olhoSm=()=>secLivre()?'':`<button class="olho sm" data-a="colegio" aria-label="${S.colegio?'Ocultar':'Mostrar'} valores" title="${S.colegio?'Ocultar':'Mostrar'}">${ic(S.colegio?'olhoX':'olho',16)}</button>`;
const oculto=h=>secLivre()?`<span>${h}</span>`:(S.colegio?`<span>${h}</span>`:'<span class="mascara">••••••</span>')+olhoSm();
const horario=l=>(l.dias||[]).map(d=>`${d} · ${hora(hd(l,d))}`).join('<br>')||'Dias por definir';

function vLista(){
  const fs=lista().filter(f=>[f.nome,...(f.funcoes||[]),...(f.modalidades||[]),...(f.locais||[]).map(l=>l.instituicao)].join(' ').toLowerCase().includes(S.q.toLowerCase()));
  if(!lista().length)return `<div class="card"><h2>Ainda não há funcionários</h2><p>Adicione o primeiro funcionário, ou veja como funciona com um exemplo fictício que pode eliminar depois.</p><div class="row"><button class="pri" data-a="novoFunc">Adicionar funcionário</button><button data-a="exemplo">Carregar exemplo</button></div></div>`;
  return fs.map(f=>{const s=stats(regsDe(f.id));return `<div class="card"><div class="row between"><div class="quem">${avatar(f)}<h3>${esc(f.nome)}</h3></div><span class="${f.estado==='Inactivo'?'bad':'ok'} small">${esc(f.estado)}</span></div>
  <p class="small mut">${(f.funcoes||[]).map(esc).join(' · ')||'Sem funções'}</p>
  <p class="small">${(f.locais||[]).length} locais de trabalho · ${s.faltas} faltas${S.equip.filter(e=>f.equip?.[e]).map(e=>' · ✓ '+esc(e)).join('')}</p>
  <button data-a="abrir" data-id="${esc(f.id)}">Abrir ficha</button></div>`}).join('')||'<p>Nenhum resultado para esta pesquisa.</p>';
}
const aulasDe=(pares,d)=>pares.filter(([f,l])=>(l.dias||[]).includes(d)&&l.estado!=='Inactivo'&&f.estado!=='Inactivo').sort((a,b)=>String(hd(a[1],d).entrada||'99').localeCompare(hd(b[1],d).entrada||'99'));
const anterior=dia=>{let d=hoje();for(let i=0;i<7;i++){if(diaSemana(d)===dia)return d;d=somaDias(d,-1)}return hoje()};
const proxima=dia=>{let d=hoje();for(let i=0;i<7;i++){if(diaSemana(d)===dia)return d;d=somaDias(d,1)}return hoje()};
function slot(f,l,d,s,comNome,data){
  const h=hd(l,d);
  const choque=h.entrada&&s.some(([g,m])=>m!==l&&g.id===f.id&&hd(m,d).entrada&&h.entrada<hd(m,d).saida&&hd(m,d).entrada<h.saida);
  const dm=data||anterior(d),dp=data||proxima(d);
  const ids=`data-f="${esc(f.id)}" data-id="${esc(l.id)}"`;
  const r=regsDe(f.id).find(x=>x.local===l.id&&x.data===dm);
  const cls=r?({presente:'ok',atraso:'at',falta:'fa',justificada:'ju',cancelada:'ca',pfalta:'fa',ppres:'ok'}[r.estado]||''):'';
  const marca=r?`<span class="pill ${cls}">${EST[r.estado]}</span>`:(data?'<span class="pill pr">Presença automática</span>':'');
  return `<div class="card slot ${cls}" ${mstyle(l.modalidade)}><div class="shora">${h.entrada?`<b>${esc(h.entrada)}</b><span>${esc(h.saida)}</span>`:'<span>Hora por<br>definir</span>'}</div>
  <div class="sinfo">${comNome?`<strong class="nome">${esc(f.nome)}</strong>`:''}<div class="inst">${esc(l.instituicao)}</div><div class="small mut">${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</div><div class="row" style="gap:6px;margin-top:4px">${marca}${choque?'<span class="pill fa">Sobreposição de horário</span>':''}</div></div>
  <div class="sacoes"><button class="pri" data-a="marcar" ${ids} data-data="${dm}">${ic('check',15)} Marcar</button><button class="pp ${r?.estado==='ppres'?'on':''}" data-a="poss" data-v="ppres" ${ids} data-data="${dm}" aria-pressed="${r?.estado==='ppres'}">Possível presença</button><button class="pf ${r?.estado==='pfalta'?'on':''}" data-a="poss" data-v="pfalta" ${ids} data-data="${dm}" aria-pressed="${r?.estado==='pfalta'}">Possível falta</button><button data-a="msg" ${ids} data-data="${dp}">${ic('whats',15)} Mensagem</button><button data-a="horario" ${ids} aria-label="Editar horário" title="Editar horário">${ic('clock',15)}</button></div></div>`;
}
function acc(chave,titulo,direita,corpo){
  const on=!!S.abertos[chave];
  return `<div class="acc"><button id="acc-${esc(chave)}" data-a="acc" data-k="${esc(chave)}" aria-expanded="${on}"><span>${on?'▾':'▸'} ${titulo}</span><span class="val">${direita}</span></button>${on?`<div class="in">${corpo()}</div>`:''}</div>`;
}


async function marcarPoss(f,l,iso,est){
  const key=f.id+'_'+iso.slice(0,4),doc=clone(S.regs[key]||{func:f.id,items:{}});delete doc.id;doc.items??={};
  const ex=Object.values(doc.items).find(x=>x&&x.local===l.id&&x.data===iso);
  if(ex&&ex.estado!==est&&ex.estado!=='ppres'&&ex.estado!=='pfalta')return toast('Este dia já tem um registo ('+EST[ex.estado]+'). Use “Marcar” para o alterar.');
  for(const [id,x] of Object.entries(doc.items))if(x&&x.local===l.id&&x.data===iso)delete doc.items[id];
  if(!ex||ex.estado!==est){const id=ex?.id||uid();doc.items[id]={id,local:l.id,data:iso,estado:est,descontar:'nao',min:'',nota:''}}
  if(await write('registos',key,doc))toast(!ex||ex.estado!==est?(est==='pfalta'?'Marcada como possível falta. Vou lembrá-lo de confirmar.':'Marcada como possível presença.'):'Marcação removida.');
}
const porConfirmar=()=>lista().flatMap(f=>regsDe(f.id).filter(r=>(r.estado==='pfalta'||r.estado==='ppres')&&r.data<=hoje()).map(r=>({f,r,l:(f.locais||[]).find(x=>x.id===r.local)}))).filter(x=>x.l).sort((a,b)=>a.r.data.localeCompare(b.r.data));
function confirmarHTML(){
  const L=porConfirmar();if(!L.length)return '';
  return `<section class="card conf"><h3>${ic('alert',20)} Por confirmar (${L.length})</h3><p class="small mut">Marcou estas aulas como possível falta ou presença. Confirme o que aconteceu.</p>${L.map(({f,r,l})=>`<div class="obj ${r.estado==='pfalta'?'cf':''}"><div class="quem">${avatar(f)}<div><b>${esc(f.nome)}</b><div class="small mut">${esc(l.instituicao)} · ${dataPT(r.data)} · ${esc(hd(l,diaSemana(r.data)).entrada||'')}</div></div></div><div class="row"><span class="pill ${r.estado==='pfalta'?'fa':'ok'}">${EST[r.estado]}</span><button class="pri" data-a="confPoss" data-f="${esc(f.id)}" data-id="${esc(l.id)}" data-data="${r.data}" data-v="presente">Esteve presente</button><button class="del" data-a="confPoss" data-f="${esc(f.id)}" data-id="${esc(l.id)}" data-data="${r.data}" data-v="falta">Faltou</button></div></div>`).join('')}</section>`;
}
/* avisos: uma hora antes de cada aula (só funciona com o site aberto) */
const AVK='cad-avisos';
const avLer=()=>{try{return JSON.parse(localStorage.getItem(AVK)||'{}')}catch{return {}}};
const avGravar=o=>{try{localStorage.setItem(AVK,JSON.stringify(o))}catch{}};
function avisar(tit,txt){
  toast(tit+' · '+txt);
  try{if('Notification' in window&&Notification.permission==='granted')new Notification(tit,{body:txt,icon:'icon-192.png',tag:tit+txt})}catch{}
}
function verAvisos(){
  if(!S.ready||!(S.perfil==='adm'||S.perfil==='rh'))return;
  const agora=new Date(),hj=hoje(),min=agora.getHours()*60+agora.getMinutes(),dia=diaSemana(hj),mem=avLer();let mudou=false;
  for(const k of Object.keys(mem))if(!k.startsWith(hj)){delete mem[k];mudou=true}
  for(const [f,l] of aulasDe(todosPares(),dia)){
    const e=hd(l,dia).entrada;if(!e||(l.inicio&&hj<l.inicio))continue;
    const [h,m]=e.split(':').map(Number),ini=h*60+m,k1=hj+'|'+f.id+'|'+l.id+'|1h',k2=hj+'|'+f.id+'|'+l.id+'|fim';
    const r=regsDe(f.id).find(x=>x.local===l.id&&x.data===hj);
    if(!mem[k1]&&min>=ini-60&&min<ini){mem[k1]=1;mudou=true;avisar('Aula daqui a '+(ini-min)+' min',`${f.nome} · ${l.instituicao} às ${e}. Marque possível presença ou falta.`)}
    if(!mem[k2]&&r?.estado==='pfalta'&&min>=ini+15){mem[k2]=1;mudou=true;avisar('Confirmar possível falta',`${f.nome} · ${l.instituicao} (${e}). Faltou mesmo?`)}
  }
  if(mudou)avGravar(mem);
}
setInterval(verAvisos,30000);
const notifHTML=()=>('Notification' in window&&Notification.permission==='default')?`<div class="note row between"><span>${ic('alert',16)} Ative os avisos para receber uma notificação 1 hora antes de cada aula (com o site aberto).</span><button class="pri" data-a="avisosOn">Ativar avisos</button></div>`:'';

/* =====================  AGENDA (compromissos e aulas)  ===================== */
const TEV=['Compromisso','Reunião','Ensaio','Evento','Formação','Outro'];
const iniSemana=d=>somaDias(d,-DIAS.indexOf(diaSemana(d)));
function itensAg(fs,d){
  const dia=diaSemana(d),out=[];
  for(const f of fs){
    if(f.estado!=='Inactivo')for(const l of (f.locais||[]))if(l.estado!=='Inactivo'&&(l.dias||[]).includes(dia)){const h=hd(l,dia);out.push({k:'aula',f,l,d,ini:h.entrada||'',fim:h.saida||'',tit:l.instituicao||'Aula',mod:l.modalidade||''})}
    for(const e of (f.agenda||[]))if(e.data===d)out.push({k:'ev',f,e,d,ini:e.inicio||'',fim:e.fim||'',tit:e.titulo||'Compromisso',mod:e.modalidade||'',apv:apvX(f,'agenda',e)});
    for(const a of Object.values(S.activs))if(a.data===d&&(a.ment||[]).includes(f.id))out.push({k:'act',f,a,d,ini:a.inicio||'',fim:a.fim||'',tit:a.titulo||'Actividade',mod:a.modalidade||''});
    for(const m of Object.values(S.metas))for(const t of (m.tarefas||[]))if(t.data===d&&!t.act&&(t.func?t.func===f.id:(m.funcs||[]).includes(f.id)))out.push({k:'tar',f,m,t,d,ini:t.inicio||'',fim:'',tit:t.texto,mod:''});
  }
  return out.sort((a,b)=>(a.ini||'99').localeCompare(b.ini||'99')||a.tit.localeCompare(b.tit));
}
const chipAg=(it,nome)=>{const t=`${it.ini?it.ini+' · ':''}${it.tit}${nome?' · '+it.f.nome:''}`;
  return it.k==='aula'?`<button class="chip ag" ${mstyle(it.mod)} data-a="agDia" data-d="${it.d}" title="${esc(t)}"><b>${esc(it.ini)}</b> <span class="cn">${esc(it.tit)}</span>${nome?`<small>${esc(it.f.nome.split(' ')[0])}</small>`:''}</button>`
  :it.k!=='ev'?`<button class="chip ag ${it.k}" ${mstyle(it.mod)} data-a="agDia" data-d="${it.d}" title="${esc(t)}"><b>${esc(it.ini)}</b> <span class="cn">${it.k==='tar'?'Objectivo: ':''}${esc(it.tit)}</span>${nome?`<small>${esc(it.f.nome.split(' ')[0])}</small>`:''}</button>`
  :`<button class="chip ag ev${it.apv?' apv':''}" ${mstyle(it.mod)} data-a="agEdit" data-f="${esc(it.f.id)}" data-id="${esc(it.e.id)}" title="${esc(t)}"><b>${esc(it.ini)}</b> <span class="cn">${esc(it.tit)}</span>${nome?`<small>${esc(it.f.nome.split(' ')[0])}</small>`:''}</button>`};
function infoCard(it,nome){
  const x=it.k==='act'?it.a:it.t;
  return `<div class="card evc" ${mstyle(it.mod)}><div class="shora">${it.ini?`<b>${esc(it.ini)}</b>${it.fim?`<span>${esc(it.fim)}</span>`:''}`:'<span>Dia<br>todo</span>'}</div>
  <div class="sinfo">${nome?`<strong class="nome">${esc(it.f.nome)}</strong>`:''}<div class="inst">${esc(it.tit)}</div><div class="small mut">${it.k==='act'?'Actividade do Centro'+(x.obs?' · '+esc(x.obs):''):'Objectivo: '+esc(it.m.titulo)}</div></div></div>`;
}
function evCard(it,nome){
  const e=it.e;
  return `<div class="card evc${it.apv?' apv':''}" ${mstyle(it.mod)}><div class="shora">${it.ini?`<b>${esc(it.ini)}</b>${it.fim?`<span>${esc(it.fim)}</span>`:''}`:'<span>Dia<br>todo</span>'}</div>
  <div class="sinfo">${nome?`<strong class="nome">${esc(it.f.nome)}</strong>`:''}<div class="inst">${esc(e.titulo)}</div><div class="small mut">${[e.tipo,e.modalidade,e.local].filter(Boolean).map(esc).join(' · ')}</div>${it.apv?'<span class="pill at">À espera de aprovação</span>':''}${e.obs?`<div class="small">${esc(e.obs)}</div>`:''}</div>
  <div class="sacoes"><button data-a="agEdit" data-f="${esc(it.f.id)}" data-id="${esc(e.id)}">Editar</button></div></div>`;
}
function vAgenda(fs,geral){
  const modo=S.agModo||'semana',hj=hoje(),d=S.agData||hj;
  let ini,fim,rotulo;
  if(modo==='dia'){ini=fim=d;rotulo=`${diaSemana(d)}, ${dataPT(d)}`}
  else if(modo==='semana'){ini=iniSemana(d);fim=somaDias(ini,6);rotulo=`${dataPT(ini)} – ${dataPT(fim)}`}
  else{const [a,m]=d.split('-').map(Number);ini=`${d.slice(0,7)}-01`;fim=`${d.slice(0,7)}-${String(new Date(a,m,0).getDate()).padStart(2,'0')}`;rotulo=`${MESES[m-1]} ${a}`}
  const dias=[];for(let x=ini;x<=fim;x=somaDias(x,1))dias.push(x);
  const mp=Object.fromEntries(dias.map(x=>[x,itensAg(fs,x)])),mods=[...new Set(Object.values(mp).flat().map(i=>i.mod).filter(Boolean))].sort();
  const nome=geral&&fs.length>1;
  const barra=`<div class="row between agbar"><div class="seg" role="group" aria-label="Ver por">${[['dia','Dia'],['semana','Semana'],['mes','Mês']].map(([k,n])=>`<button class="${modo===k?'on':''}" data-a="agModo" data-v="${k}" aria-pressed="${modo===k}">${n}</button>`).join('')}</div>
    <div class="row dianav"><button data-a="agNav" data-n="-1" aria-label="Anterior">${ic('esq',16)}</button><button data-a="agHoje">Hoje</button><button data-a="agNav" data-n="1" aria-label="Seguinte">${ic('dir',16)}</button><strong class="aglabel">${esc(rotulo)}</strong></div>
    <div class="row">${geral&&!souPessoa()?`<button data-a="novaAct" data-data="${modo==='dia'?d:hj}">${ic('mais',16)} Actividade do Centro</button>`:''}${geral?`<select id="agFunc" aria-label="Funcionário" style="width:auto"><option value="">Todos os funcionários</option>${lista().map(f=>`<option value="${esc(f.id)}" ${S.agFunc===f.id?'selected':''}>${esc(f.nome)}</option>`).join('')}</select>`:''}<button class="pri" data-a="agNovo" ${fs.length===1?`data-f="${esc(fs[0].id)}"`:''} data-d="${modo==='dia'?d:(hj>=ini&&hj<=fim?hj:ini)}">${ic('mais',16)} Compromisso</button></div></div>`;
  let corpo;
  if(modo==='dia'){
    const it=mp[d],aulas=it.filter(i=>i.k==='aula').map(i=>[i.f,i.l]);
    corpo=it.length?`<div class="week">${it.map(i=>i.k==='aula'?slot(i.f,i.l,diaSemana(d),aulas,nome,d):i.k==='ev'?evCard(i,nome):infoCard(i,nome)).join('')}</div>`:'<p class="mut">Nada marcado para este dia.</p>';
  }else if(modo==='semana'){
    corpo=`<div class="agsem">${dias.map(x=>`<div class="agcol ${x===hj?'hoje':''}"><button class="agh" data-a="agDia" data-d="${x}"><span>${diaSemana(x).slice(0,3)}</span> <b>${x.slice(8)}</b></button>${mp[x].map(i=>chipAg(i,nome)).join('')||'<span class="small mut agvz">—</span>'}</div>`).join('')}</div>`;
  }else{
    const pri=(new Date(ini+'T12:00:00').getDay()+6)%7,cel=[];
    for(let i=0;i<pri;i++)cel.push('<div class="cd vz"></div>');
    for(const x of dias){const l=mp[x];cel.push(`<div class="cd ${x===hj?'hoje':''}"><button class="dn agdn" data-a="agDia" data-d="${x}">${+x.slice(8)}</button>${l.slice(0,3).map(i=>chipAg(i,nome)).join('')}${l.length>3?`<button class="chip mais" data-a="agDia" data-d="${x}">+${l.length-3}</button>`:''}</div>`)}
    while(cel.length%7)cel.push('<div class="cd vz"></div>');
    corpo=`<div class="cal7">${DIAS.map(n=>`<div class="ch">${n.slice(0,3)}</div>`).join('')}${cel.join('')}</div>`;
  }
  return `${barra}${corpo}
  ${mods.length?`<div class="legenda">${mods.map(m=>`<span class="modtag" ${mstyle(m)}>${esc(m)}</span>`).join('')}</div>`:''}
  <p class="small mut">A agenda mostra aulas previstas e compromissos. As presenças, faltas e atrasos registam-se em Calendário e Assiduidade.</p>
  <div class="row"><button data-a="plano">${ic('print',16)} Plano mensal / Imprimir</button><button data-a="addHorario">Adicionar horário</button></div>`;
}
function formEv(fid,e,data){
  const f0=S.funcs[fid];
  abrir(e?'Editar compromisso':'Novo compromisso',
    (f0?`<input type="hidden" name="func" value="${esc(f0.id)}"><p class="full small mut">Funcionário: <b>${esc(f0.nome)}</b></p>`:sel('func','Funcionário','',Object.fromEntries([['','— escolha —'],...lista().map(f=>[f.id,f.nome])])))+
    campo('titulo','Título',e?.titulo,'required')+sel('tipo','Tipo',e?.tipo||'Compromisso',TEV)+campo('data','Data',e?.data||data,'type="date" required')+campo('inicio','Hora de início',e?.inicio,'type="time"')+campo('fim','Hora de fim',e?.fim,'type="time"')+campo('modalidade','Modalidade (dá a cor)',e?.modalidade,'list="lmAg"')+`<datalist id="lmAg">${modalidadesTodas().map(([,n])=>`<option value="${esc(n)}">`).join('')}</datalist>`+campo('local','Local',e?.local)+`<label class="full">Observações<textarea name="obs" rows="2">${esc(e?.obs)}</textarea></label>`+(e?`<div class="full"><button type="button" class="del" data-a="agDel" data-f="${esc(f0.id)}" data-id="${esc(e.id)}">Remover compromisso</button></div>`:''),
    v=>{const f=S.funcs[v.func];if(!f){$('#erro').textContent='Escolha o funcionário.';return false}
      if(v.inicio&&v.fim&&v.fim<=v.inicio){$('#erro').textContent='A hora de fim tem de ser depois da de início.';return false}
      const n=clone(f);n.agenda??=[];const item={...(e||{}),id:e?.id||uid(),titulo:v.titulo.trim(),tipo:v.tipo,data:v.data,inicio:v.inicio,fim:v.fim,modalidade:v.modalidade.trim(),local:v.local,obs:v.obs};
      const i=n.agenda.findIndex(x=>x.id===item.id);i<0?n.agenda.push(item):n.agenda[i]=item;return saveFunc(n)});
}
function agendaHTML(pares,comNome){
  return `<div class="row between"><div class="row"><label class="inl">Mês <input type="month" id="mes" value="${S.mes}" style="width:auto"></label><button data-a="plano">${ic('print',16)} Plano mensal / Imprimir</button></div><button class="grn" data-a="addHorario">Adicionar horário</button></div>
  <span class="mut small">Carregue num dia para ver as aulas.</span>
  ${DIAS.map(d=>{const s=aulasDe(pares,d);return acc('dia-'+d,d,`<span class="small mut">${s.length} aula(s)</span>`,()=>s.length?`<div class="week" style="margin-top:10px">${s.map(([f,l])=>slot(f,l,d,s,comNome)).join('')}</div>`:'<p class="mut">Sem aulas neste dia.</p>')}).join('')}`;
}
const todosPares=()=>lista().flatMap(f=>(f.locais||[]).map(l=>[f,l]));
const activos=()=>lista().filter(f=>f.estado!=='Inactivo');
const itensPend=()=>[...S.equip.map(e=>['eq:'+e,e,PEND_ICO[e]||'check']),...(arq()?[['doc:contrato','Contrato','file'],['doc:cv','CV','file'],['doc:bi','BI','card']]:[])];
const tem=(f,k)=>k.startsWith('eq:')?!!f.equip?.[k.slice(3)]:!!f.docs?.[k.slice(4)];
function pendenciasHTML(){
  const a=activos(),it=itensPend(),em=a.filter(f=>it.some(([k])=>!tem(f,k)));
  const tile=(k,nome,ico,n,sub,extra='')=>`<button class="pend ${extra} ${n?'':'zero'} ${S.pend===k?'sel':''}" data-a="pend" data-k="${esc(k)}" aria-pressed="${S.pend===k}">${ic(ico,22)}<span class="t">${esc(nome)}</span><b>${n}</b><span class="small mut">${sub}</span></button>`;
  const abre=(f,k)=>`<button class="lk" data-a="abrir" data-id="${esc(f.id)}" data-tab="${k&&k.startsWith('doc:')?'docs':'perfil'}">${esc(f.nome)}</button>`;
  const exp=metasExpirar();
  let det='';
  if(S.pend==='meta:exp'){det=expirarHTML(exp)}else if(S.pend==='todos'){
    det=em.length?`<div class="scroll"><table><tr><th>Funcionário</th>${it.map(([,n])=>`<th class="c">${esc(n)}</th>`).join('')}</tr>${em.map(f=>`<tr><td>${abre(f,it.find(([k])=>k.startsWith('doc:')&&!tem(f,k))?.[0])}</td>${it.map(([k])=>`<td class="c ${tem(f,k)?'ok':'bad'}">${ic(tem(f,k)?'check':'x',16)}</td>`).join('')}</tr>`).join('')}</table></div>`:'<p class="ok">Todos têm tudo em dia.</p>';
  }else if(S.pend){
    const x=it.find(([k])=>k===S.pend),lf=x?a.filter(f=>!tem(f,x[0])):[];
    if(x)det=lf.length?`<div class="card"><h3>${ic(x[2],20)} Sem ${esc(x[1])} (${lf.length})</h3><div class="nomes" style="margin-top:10px">${lf.map(f=>abre(f,x[0])).join('')}</div></div>`:`<p class="ok">${ic('check',16)} Todos têm ${esc(x[1])}.</p>`;
  }
  const T=a.length||1,cel=a.length*it.length,fal=it.reduce((t,[k])=>t+a.filter(f=>!tem(f,k)).length,0),pg=cel?(cel-fal)/cel:1;pendenciasHTML.fal=fal;pendenciasHTML.pg=pg;
  const cor=p=>p>=1?'var(--green)':p>=.6?'var(--orange)':'var(--hot)';
  const bar=p=>`<span class="pb"><i style="--w:${Math.round(p*100)}%;--c:${cor(p)}"></i></span><span class="pp" style="color:${cor(p)}">${Math.round(p*100)}%</span>`;
  const t2=(k,nome,ico,n,sub,p,extra='')=>`<button class="pend ${extra} ${n?'':'zero'} ${S.pend===k?'sel':''}" data-a="pend" data-k="${esc(k)}" aria-pressed="${S.pend===k}">${ic(ico,22)}<span class="t">${esc(nome)}</span><b>${n}</b><span class="small mut">${sub}</span>${p==null?'':bar(p)}</button>`;
  const resumo=`<div class="card pgeral"><div class="pgl">${anel(pg,'Documentos e equipamento em dia',cor(pg))}</div><div><h3>${fal?`Faltam ${fal} ${fal===1?'item':'itens'}`:'Tudo em dia'}</h3><p class="small mut">${cel-fal} de ${cel} itens entregues por ${a.length} funcionário(s) activo(s).</p><div class="pgbar">${bar(pg)}</div></div></div>`;
  return `${resumo}<div class="pends">${t2('todos','Tudo em falta','alert',em.length,'funcionários com algo em falta',a.length?(a.length-em.length)/T:1,'todos')}${t2('meta:exp','Metas a expirar','meta',exp.length,exp.length?'em 7 dias ou já expiradas':'tudo dentro do prazo',null,'todos')}${it.map(([k,n,i])=>{const m=a.filter(f=>!tem(f,k)).length;return t2(k,n,i,m,m?'sem '+esc(n.toLowerCase()):'todos têm',a.length?(a.length-m)/T:1)}).join('')}</div>${det}`;
}
const rotuloDia=d=>{const h=hoje();return d===h?'Hoje':d===somaDias(h,1)?'Amanhã':d===somaDias(h,-1)?'Ontem':diaSemana(d)};
function aulasDiaHTML(){
  const hj=hoje(),dia=S.dData||hj,d=diaSemana(dia),s=aulasDe(todosPares(),d);
  return `<section class="stack"><div class="row between"><h3>${ic('agenda',20)} Aulas · ${rotuloDia(dia)} <span class="mut">${d}, ${dataPT(dia)}</span></h3>
    <div class="row dianav"><button data-a="dia" data-n="-1" aria-label="Dia anterior">${ic('esq',16)}</button><button data-a="dia" data-n="0">Hoje</button><button data-a="dia" data-n="1" aria-label="Dia seguinte">${ic('dir',16)}</button><input type="date" id="dData" aria-label="Escolher data" value="${dia}"></div></div>
  ${s.length?`<div class="week">${s.map(([f,l])=>slot(f,l,d,s,true,dia)).join('')}</div>`:`<p class="mut">Sem aulas ${dia===hj?'hoje':'neste dia'}.</p>`}</section>`;
}
function quadroFalta(semSal,fim){
  const msgs=lista().flatMap(f=>(f.msgs||[]).filter(m=>!m.lida)).length,O=Object.values(S.objs),hj=hoje(),
    obj=O.filter(o=>o.pend).length+O.filter(o=>!o.pend&&!o.estado&&o.data<hj).length,conf=porConfirmar().length;
  const docsHTML=pendenciasHTML(),docs=pendenciasHTML.fal||0,pg=pendenciasHTML.pg??1;
  const C=[['conf','Confirmar','alert',conf,'#ff6b6b'],['msg','Mensagens','whats',msgs,'#4dabf7'],['docs','Documentos','lista',docs,'#ffa94d'],['obj','Objectivos','meta',obj,'#9775fa'],['sal','Sem salário','pag',semSal.length,'#f783ac'],['ctr','Contratos','cal',fim.length,'#38d9a9']];
  const total=C.reduce((t,c)=>t+c[3],0);
  let k=S.qf&&C.some(c=>c[0]===S.qf)?S.qf:(C.find(c=>c[3])||[''])[0];
  const corpo={
    conf:confirmarHTML,msg:msgsPainel,docs:()=>docsHTML,obj:objectivosPainel,
    sal:()=>`<div class="qlist">${semSal.map(f=>`<button class="qrow" data-a="abrir" data-id="${esc(f.id)}">${avatar(f)}<span>${esc(f.nome)}</span><small>definir salário ›</small></button>`).join('')}</div>`,
    ctr:()=>`<div class="qlist">${fim.map(f=>`<button class="qrow" data-a="abrir" data-id="${esc(f.id)}">${avatar(f)}<span>${esc(f.nome)}</span><small>${diasPara(f.perfil.fimContrato)<0?'terminou':'termina'} ${dataPT(f.perfil.fimContrato)}</small></button>`).join('')}</div>`
  };
  return `<section class="card qf"><div class="qfh"><div class="qfa">${anel(total?Math.max(0,pg):1,'',total?'#ffa94d':'#69db7c')}</div><div><h3>${total?`Falta resolver ${total}`:'Tudo em dia! 🎉'}</h3><p class="small mut">${total?'Toque numa bolinha para ver.':'Nada em falta por agora.'}</p></div></div>
  <div class="qchips">${C.map(([id,n,i,q,cor])=>`<button class="qchip ${k===id?'on':''} ${q?'':'zero'}" style="--k:${cor}" data-a="qf" data-v="${id}" aria-pressed="${k===id}">${ic(i,18)}<span>${n}</span>${q?`<b>${q}</b>`:''}</button>`).join('')}</div>
  ${k&&corpo[k]?`<div class="qbody">${corpo[k]()||'<p class="mut">Nada em falta aqui.</p>'}</div>`:''}</section>`;
}
function vPainel(){
  const hj=hoje(),mes=hj.slice(0,7),fs=lista(),dia=S.dData||hj;
  const faltas=fs.flatMap(f=>regsDe(f.id)).filter(r=>r.data.startsWith(mes)&&(r.estado==='falta'||r.estado==='justificada')).length;
  const semSal=fs.filter(f=>f.estado!=='Inactivo'&&!pagaveis(f).some(l=>+l.salario));
  const pagos=fs.filter(f=>mensal(f,'pago',mes)).length,ativos=fs.filter(f=>f.estado!=='Inactivo').length;
  const niver=fs.filter(f=>f.perfil?.nascimento?.slice(5,7)===mes.slice(5)).sort((a,b)=>a.perfil.nascimento.slice(8).localeCompare(b.perfil.nascimento.slice(8))),fim=fs.filter(f=>f.perfil?.fimContrato&&f.perfil.fimContrato<=somaDias(hj,60)&&f.estado!=='Inactivo');
  return `<h2>${ic('painel',28)} Painel</h2>
  ${notifHTML()}
  <div class="stats bolas">${[['Equipa',ativos,'lista','#4dabf7'],['Faltas no mês',faltas,'alert','#ff6b6b'],['Por pagar',Math.max(0,fs.length-pagos),'pag','#69db7c']].map(([a,b,i,c])=>`<div class="card stat bola" style="--k:${c}">${ic(i,22)}<b>${b}</b><span class="sl">${a}</span></div>`).join('')}</div>
  ${quadroFalta(semSal,fim)}
  ${aulasDiaHTML()}
  ${niver.length?`<p class="niver">🎂 ${niver.map(f=>`${esc(f.nome.split(' ')[0])} (dia ${+f.perfil.nascimento.slice(8)})`).join(' · ')}</p>`:''}
  <div class="row"><button data-a="ir" data-v="reunioes">Reuniões</button><button data-a="ir" data-v="melhor">Melhor funcionário</button></div>`;
}
function chips(f,campo,titulo,ex){
  return `<div class="card"><h3>${titulo}</h3><div class="row" style="margin:10px 0">${(f[campo]||[]).map((x,i)=>`<span class="tag">${esc(x)}<button data-a="rmChip" data-c="${campo}" data-i="${i}" aria-label="Remover ${esc(x)}">×</button></span>`).join('')||'<span class="mut">Nenhuma</span>'}</div>
  <form class="row" data-chip="${campo}"><input id="chip-${campo}" aria-label="${titulo}" placeholder="${ex}" style="flex:1 1 160px;width:auto" required><button>Adicionar</button></form></div>`;
}
function tLocais(f){
  return `<div class="row between">${btnColegio()}<button class="pri" data-a="local">Adicionar Local de Trabalho</button></div>
  <div class="grid">${(f.locais||[]).map(l=>`<div class="card modc${apvX(f,'locais',l)?' apv':''}" ${mstyle(l.modalidade)}><div class="row between"><h3>${esc(l.instituicao)}${apvX(f,'locais',l)?' <span class="pill at">À espera</span>':''}</h3><span class="small ${l.estado==='Inactivo'?'bad':'ok'}">${esc(l.estado)}</span></div>
  <div class="small mut">${esc(l.tipo)}${l.endereco?' · '+esc(l.endereco):''}</div>
  <dl><dt>Função</dt><dd>${esc(l.funcao)}</dd><dt>Modalidade</dt><dd>${esc(l.modalidade)}</dd><dt>Horário</dt><dd>${horario(l)}</dd><dt>Vínculo</dt><dd>${esc(l.vinculo)}</dd>
  <dt>Salário</dt><dd>${l.incluido?`Incluído no pagamento de ${esc((f.locais.find(x=>x.id===l.pagoEm)||{}).instituicao||'(por definir)')}`:`<b>${money(l.salario)}</b> ${BASES[l.base]}`}</dd><dt>Colégio paga</dt><dd class="sec">${oculto(+l.valorColegio?`<b>${money(l.valorColegio)}</b> ${BASES[l.baseColegio]}`:'Por definir')}</dd>
  ${l.base==='aluno'||l.baseColegio==='aluno'?`<dt>Alunos</dt><dd>${+l.alunos||0}</dd>`:''}<dt>Início</dt><dd>${esc(l.inicio||'—')}</dd>${l.obs?`<dt>Notas</dt><dd>${esc(l.obs)}</dd>`:''}</dl>
  <div class="row"><button class="pri" data-a="registo" data-id="${esc(l.id)}">Registar falta</button><button data-a="horario" data-id="${esc(l.id)}">Editar horário</button><button data-a="local" data-id="${esc(l.id)}">Editar</button><button class="del" data-a="rmLocal" data-id="${esc(l.id)}">Remover</button></div></div>`).join('')||'<p>Sem locais de trabalho. Use o botão acima para adicionar o primeiro.</p>'}</div>`;
}
function tAssid(f){
  const rs=regsDe(f.id).sort((a,b)=>b.data.localeCompare(a.data)),s=stats(rs);
  const nome=id=>(f.locais||[]).find(l=>l.id===id)||{instituicao:'Local removido',funcao:'',modalidade:''};
  const grupo=(titulo,chave)=>{const g={};rs.forEach(r=>(g[chave(r)]??=[]).push(r));
    return `<h3>${titulo}</h3><div class="scroll"><table><tr><th>${titulo.replace('Por ','')}</th><th class="n">Registos</th><th class="n">Faltas</th><th class="n">Atrasos</th><th class="n">Assiduidade</th></tr>${Object.entries(g).map(([k,v])=>{const x=stats(v);return `<tr><td>${esc(k)}</td><td class="n">${x.total}</td><td class="n">${x.faltas}</td><td class="n">${x.atrasos}</td><td class="n">${x.pct}</td></tr>`}).join('')||'<tr><td colspan="5" class="mut">Sem registos</td></tr>'}</table></div>`};
  return `<div><button class="pri" data-a="registo">Registar presença, falta ou atraso</button></div>
  <div class="stats">${[['Total de faltas',s.faltas],['Justificadas',s.just],['Total de atrasos',s.atrasos],['Assiduidade',s.pct]].map(([a,b])=>`<div class="card stat">${a}<b>${b}</b></div>`).join('')}</div>
  ${grupo('Por instituição',r=>nome(r.local).instituicao)}${grupo('Por modalidade',r=>nome(r.local).modalidade||'—')}${grupo('Por local e função',r=>{const l=nome(r.local);return l.instituicao+' · '+l.funcao})}
  <h3>Histórico</h3><div class="scroll"><table><tr><th>Data</th><th>Local e função</th><th>Estado</th><th></th></tr>${rs.map(r=>`<tr><td>${esc(r.data)}</td><td>${esc(nome(r.local).instituicao)}<div class="small mut">${esc(nome(r.local).funcao)}</div></td><td class="${r.estado==='presente'?'ok':r.estado==='falta'?'bad':'warn'}">${EST[r.estado]}${r.min?` (${+r.min} min)`:''}${desconta(r)?' · com desconto':''}<div class="small mut">${esc(r.nota)}</div></td><td><button data-a="editReg" data-id="${esc(r.id)}" data-d="${esc(r.data)}">Editar</button> <button class="del" data-a="rmReg" data-id="${esc(r.id)}" data-d="${esc(r.data)}">Remover</button></td></tr>`).join('')||'<tr><td colspan="4" class="mut">Sem registos</td></tr>'}</table></div>`;
}
function servico(f,l){
  const c=calc(f,l,S.mes),k=`${esc(f.id)}|${esc(l.id)}`;
  const aulas=l.base==='aula'||l.baseColegio==='aula'?`<label>Aulas dadas (à mão) <input class="mini" type="number" min="0" id="au-${k}" data-au="${k}" value="${c.manual??''}" placeholder="${+(c.manual??c.aulas)}"></label>`:'';
  const alunos=l.base==='aluno'||l.baseColegio==='aluno'?`<label>Alunos <input class="mini" type="number" min="0" id="al-${k}" data-al="${k}" value="${+c.alunos}"></label>`:'';
  const conta=l.base==='aula'?`${money(l.salario)} por aula`:l.base==='aluno'?`${+c.alunos} alunos × ${money(l.salario)}`:`Mensal: ${money(l.salario)}`;
  return `<div class="serv"><div class="row between"><div><b>${esc(l.instituicao)}</b> <span class="small mut">${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</span></div><span class="small mut">${conta}</span></div>
  <div class="contas"><span>Valor bruto</span><span>${money(c.bruto)}</span>
  <span>Aulas a dar até à data (mês: ${c.devidasMes})</span><span>${c.devidas}</span>
  <span>Faltas descontadas</span><span>${c.faltas}</span>
  ${c.atrasos?`<span>Atrasos (${ATRASOS_FALTA} atrasos = 1 falta)</span><span>${c.atrasos} → ${c.fAtr} falta(s)</span>`:''}${c.canceladas?`<span>Aulas canceladas (sem desconto)</span><span>${c.canceladas}</span>`:''}
  <span>Aulas dadas</span><span>${c.dadas}</span>
  <span>Valor por aula</span><span>${money(cent(c.valorAula))}</span>
  <span>Desconto por faltas (${c.faltas} × ${money(cent(c.valorAula))})</span><span class="bad">− ${money(c.desc)}</span>
  <span>IRT 6,5% <label class="check small"><input type="checkbox" data-irtl="${esc(f.id)}|${esc(l.id)}" ${l.irt!==false?'checked':''}> neste local</label></span><span class="bad">− ${money(c.irt)}</span>
  <span><b>Líquido a pagar ao professor (até ${dataPT(c.ate).slice(0,5)})</b></span><span><b>${money(c.liq)}</b></span>
  <span class="est">Estimativa no fim do mês</span><span class="est">${money(calc(f,l,S.mes,'final').liq)}</span>
  <span class="sec">Colégio paga</span><span class="sec">${oculto(c.col?money(c.col):'Por definir')}</span><span class="sec">Margem CAD (fim do mês)</span><span class="sec">${oculto(c.col?money(c.col-calc(f,l,S.mes,'final').sal):'—')}</span></div>
  <div class="row">${aulas}${alunos}<button data-a="registo" data-f="${esc(f.id)}" data-id="${esc(l.id)}">Registar falta</button></div></div>`;
}
function pessoa(f){
  const t=total(f,S.mes),tf=total(f,S.mes,'final'),pago=mensal(f,'pago',S.mes),ate=ateDe(f,S.mes),cheio=!!mensal(f,'emissaoFull',S.mes);
  return acc('pag-'+f.id,`${esc(f.nome)}${pago?' <span class="small ok">✓ Pago</span>':''}`,`<b>${money(t.liq)}</b>`,()=>`${pagaveis(f).map(l=>servico(f,l)).join('')||'<p class="mut">Sem salário definido. Abra a ficha e adicione um local de trabalho.</p>'}
    <div class="row" style="margin-top:10px"><label>Outros rendimentos (bónus, subsídios)<input class="mini" type="number" min="0" step="any" id="ex-${esc(f.id)}" data-ex="${esc(f.id)}" value="${t.extra||''}"></label>
    <label class="check"><input type="checkbox" id="irt-${esc(f.id)}" data-irt="${esc(f.id)}" ${f.irt!==false?'checked':''}> Descontar IRT a ${esc(f.nome)}</label></div>
    <div class="row" style="margin-top:10px"><label>Data de emissão do recibo<input class="mini" type="date" id="em-${esc(f.id)}" data-em="${esc(f.id)}" value="${esc(mensal(f,'emissao',S.mes)||(S.mes===hoje().slice(0,7)?hoje():ate))}" style="width:auto"></label><label class="check"><input type="checkbox" id="emf-${esc(f.id)}" data-emfull="${esc(f.id)}" ${cheio?'checked':''}> Contar o mês inteiro</label></div>
    <p class="small mut">O salário conta as aulas dadas até <b>${dataPT(ate)}</b>${cheio?' (mês inteiro)':''}.</p>
    <div class="contas"><span>Total bruto (até à data)</span><span>${money(t.bruto)}</span><span>Faltas</span><span class="bad">− ${money(t.desc)}</span><span>IRT</span><span class="bad">− ${money(t.irt)}</span><span>Outros rendimentos</span><span>+ ${money(t.extra)}</span><span><b>Total líquido até à data</b></span><span><b>${money(t.liq)}</b></span><span class="est">Estimativa no fim do mês</span><span class="est">${money(tf.liq)}</span></div>
    <div class="row"><button class="grn" data-a="pago" data-f="${esc(f.id)}">${pago?'Anular “Pago”':'Marcar como pago'}</button><button data-a="recibo" data-f="${esc(f.id)}">${ic('file',16)} Ver recibo</button><button data-a="abrir" data-id="${esc(f.id)}">Abrir ficha</button></div>`);
}
function tabelaPag(fs){
  const t={bruto:0,desc:0,irt:0,liq:0,col:0,margem:0,extra:0};
  let est=0;fs.forEach(f=>{const x=total(f,S.mes);for(const k in t)t[k]+=x[k];est+=total(f,S.mes,'final').liq});
  return `<div class="row between"><label>Mês <input type="month" id="mes" value="${S.mes}"></label><label class="check"><input type="checkbox" id="irtOn" ${S.irtOn!==false?'checked':''}> IRT 6,5% activo</label><div class="row">${btnColegio()}${dl?`<button data-a="csv">${ic('down',16)} Descarregar CSV</button>`:''}</div></div>
  ${acc('total',fs.length>1?'Total geral a pagar':'Total do mês',`<b>${money(t.liq)}</b>`,()=>`<div class="contas"><span>Total bruto</span><span>${money(t.bruto)}</span><span>Descontos por faltas</span><span>− ${money(t.desc)}</span><span>IRT retido</span><span>− ${money(t.irt)}</span><span>Outros rendimentos</span><span>+ ${money(t.extra)}</span><span><b>Líquido a pagar até à data</b></span><span><b>${money(t.liq)}</b></span><span class="est">Estimativa no fim do mês</span><span class="est">${money(cent(est))}</span><span class="sec">Colégios pagam</span><span class="sec">${oculto(money(t.col))}</span><span class="sec">Líquido a pagar aos professores</span><span class="sec">${oculto(money(t.liq))}</span><span class="sec">Margem (serviços com valor do colégio)</span><span class="sec">${oculto(money(t.margem))}</span></div>`)}
  <p class="small mut">Carregue num nome para ver os rendimentos, faltas e IRT. O IRT aplica-se a cada serviço acima de ${money(S.irtMin)}.</p>
  ${fs.map(pessoa).join('')}`;
}
const FOLHA_CSS=`.fl{font:14px/1.45 Arial,Helvetica,sans-serif;color:#16213a;background:#fff;padding:22px;border-radius:12px;-webkit-print-color-adjust:exact;print-color-adjust:exact;text-align:left}
.fl *{box-sizing:border-box}
.fl .faixa{height:8px;border-radius:4px;background:linear-gradient(90deg,#ec4f93 0 33%,#4d8dff 33% 66%,#2fb872 66%);margin-bottom:14px}
.fl .topo{display:flex;justify-content:space-between;gap:16px;align-items:flex-start;flex-wrap:wrap}
.fl h1{font:700 22px Arial,sans-serif;margin:0;color:#1c4fb5}.fl h1 small{display:block;font:700 12px Arial,sans-serif;letter-spacing:.1em;color:#c71e68;text-transform:uppercase;margin-bottom:3px}
.fl .nr{text-align:right;font-size:13px;color:#56627c}.fl .nr b{display:block;font-size:15px;color:#16213a}
.fl .pessoa{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px 18px;border:1px solid #d6deee;border-radius:10px;padding:12px 14px;margin:14px 0;background:#f4f7fd}
.fl .pessoa small{display:block;color:#56627c;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
.fl .sv{border:1px solid #d6deee;border-radius:10px;margin:10px 0;overflow:hidden;break-inside:avoid}
.fl .sh{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;background:#e2f5ea;border-left:6px solid #12784a}
.fl .sh span{display:block;color:#56627c;font-size:12px}.fl .pg{font-weight:700;color:#12784a;white-space:nowrap}
.fl table{width:100%;border-collapse:collapse}.fl td,.fl th{padding:6px 12px;border-bottom:1px solid #e6ebf6;text-align:left;vertical-align:top;background:none}
.fl .sv td:nth-child(2n){text-align:right;font-variant-numeric:tabular-nums}.fl .sv td:nth-child(2n+1){color:#56627c}
.fl .neg{color:#b8321f}
.fl .resumo{margin-top:14px;border:2px solid #1c4fb5;border-radius:10px;overflow:hidden;break-inside:avoid}
.fl .resumo .l{display:flex;justify-content:space-between;padding:7px 14px;border-bottom:1px solid #e6ebf6}
.fl .resumo .tot{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:#c71e68;color:#fff;font-weight:700;font-size:18px}
.fl .selo{display:inline-block;border:2px solid #12784a;color:#12784a;border-radius:6px;padding:1px 8px;font-weight:700;font-size:12px;margin-top:4px}
.fl .rodape{margin-top:14px;font-size:11px;color:#56627c;text-align:center}
.fl .cal{table-layout:fixed;border:1px solid #d6deee;margin-top:12px}.fl .cal th{background:#1c4fb5;color:#fff;text-align:center;padding:5px;font-size:12px}
.fl .cal td{height:88px;padding:3px 4px;border:1px solid #d6deee;font-size:10.5px;text-align:left;vertical-align:top}
.fl .cal .dn{font-weight:700;color:#1c4fb5;font-size:12px}.fl .cal td.vz{background:#f4f7fd}
.fl .au{border-left:3px solid #12784a;padding-left:4px;margin-top:2px;background:#e2f5ea}.fl .au.fa{border-color:#b8321f;background:#fde8e5}.fl .au.at{border-color:#d98a00;background:#fff1d6}.fl .au.ca{border-color:#8b93a8;background:#e9e9ef}.fl .au.ju{border-color:#1c4fb5;background:#e4ecfb}.fl .au.pr{border-color:#d6deee;background:#fff;color:#56627c}.fl .leg{display:flex;flex-wrap:wrap;gap:12px;font-size:11px;margin:8px 0}.fl .leg span{display:inline-flex;align-items:center;gap:5px}.fl .leg i{width:10px;height:10px;border-radius:3px;display:inline-block}
.fl .res{margin-top:14px;break-inside:avoid}.fl .res th{background:#e2f5ea;font-size:12px}.fl .res td.n,.fl .res th.n{text-align:right}
@media print{.fl{padding:0}}`;
const folhaHTML=(corpo,extra='')=>`<style>${FOLHA_CSS}${CONTAB_CSS}${extra}</style><div class="fl">${corpo.replace('<div class="topo">','<div class="topo"><div class="flogo">'+logoHTML('flg')+'</div>')}</div>`;
const FOLHA_DOC=(t,h)=>'<!doctype html><html lang="pt"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(t)+'</title><body style="margin:0;background:#eef2fa;padding:16px">'+h+'</body></html>';
function imprimir(html){
  let p=document.getElementById('impressao');if(!p){p=document.createElement('div');p.id='impressao';document.body.append(p)}
  p.innerHTML=html;document.body.classList.add('a-imprimir');
  const fim=()=>{document.body.classList.remove('a-imprimir');p.innerHTML='';window.removeEventListener('afterprint',fim)};
  window.addEventListener('afterprint',fim);
  setTimeout(()=>window.print(),60);
}
const carregaScript=src=>new Promise((ok,no)=>{if(window.html2pdf)return ok();const t=document.createElement('script');t.src=src;t.onload=ok;t.onerror=no;document.head.appendChild(t)});
async function baixarPDF(){
  const el=document.querySelector('#dlg .fl');if(!el||!S.folha)return;
  toast('A criar o PDF…');
  try{
    await carregaScript('html2pdf.bundle.min.js');
    await html2pdf().set({margin:[8,8,8,8],filename:S.folha.ficheiro.replace(/\.html?$/i,'')+'.pdf',image:{type:'jpeg',quality:.95},html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff',scrollY:0},jsPDF:{unit:'mm',format:'a4',orientation:'portrait'},pagebreak:{mode:['css','legacy'],avoid:['tr']}}).from(el).save();
    toast('PDF descarregado.');
  }catch(e){toast('Não foi possível criar o PDF. Use Imprimir e escolha “Guardar como PDF”.')}
}
function folha(titulo,html,ficheiro,extra=''){
  S.folha={html,ficheiro,titulo};
  abrir(esc(titulo),`<div class="full"><div class="row folhabtn">${arq()?`<button type="button" class="pri" data-a="pdf">${ic('down',16)} Descarregar PDF</button><button type="button" data-a="imprimir">${ic('print',16)} Imprimir</button>`:''}${dl?`<button type="button" data-a="baixarFolha">${ic('down',16)} Descarregar</button>`:''}</div>${extra}<div class="folha">${html}</div></div>`,()=>{},'Fechar');
  $('#dlg').classList.add('larga');
}
function calMesHTML(f,mes,ate){
  const [a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate(),ini=(new Date(a,m-1,1).getDay()+6)%7;
  const pares=(f.locais||[]).map(l=>[f,l]),regs=regsDe(f.id).filter(r=>r.data.startsWith(mes));
  const T={auto:['','Deu aula'],presente:['','Deu aula'],atraso:['at','Atraso'],falta:['fa','Faltou'],justificada:['ju','Falta justificada'],cancelada:['ca','Cancelada'],pfalta:['fa','Possível falta'],ppres:['','Possível presença']};
  const c={dadas:0,atraso:0,falta:0,just:0,canc:0},cel=[];
  for(let i=0;i<ini;i++)cel.push('<td class="vz"></td>');
  for(let d=1;d<=n;d++){
    const iso=`${mes}-${String(d).padStart(2,'0')}`,dia=DIAS[(ini+d-1)%7];
    const au=aulasDe(pares,dia).filter(([,l])=>!l.inicio||iso>=l.inicio);
    cel.push(`<td><div class="dn">${d}</div>${au.map(([,l])=>{
      const r=regs.find(x=>x.local===l.id&&x.data===iso),k=r?.estado||'auto';let [cl,t]=T[k];
      if(iso>ate){cl='pr';t='Prevista'}
      else if(k==='auto'||k==='presente'||k==='ppres')c.dadas++;else if(k==='atraso'){c.atraso++;c.dadas++}else if(k==='falta')c.falta++;else if(k==='justificada')c.just++;else if(k==='cancelada')c.canc++;
      return `<div class="au ${cl}"><b>${esc(hd(l,dia).entrada||'')}</b> ${esc(l.instituicao)}<br>${t}</div>`}).join('')}</td>`);
  }
  while(cel.length%7)cel.push('<td class="vz"></td>');
  const linhas=[];for(let i=0;i<cel.length;i+=7)linhas.push(`<tr>${cel.slice(i,i+7).join('')}</tr>`);
  return `<h3 style="margin:16px 0 4px;color:#1c4fb5;font:700 15px Arial">Calendário de aulas · ${MESES[m-1]} de ${a}</h3>
  <div class="leg"><span><i style="background:#2fb872"></i>Deu aula (${c.dadas})</span><span><i style="background:#d98a00"></i>Atraso (${c.atraso})</span><span><i style="background:#b8321f"></i>Faltou (${c.falta})</span><span><i style="background:#1c4fb5"></i>Justificada (${c.just})</span><span><i style="background:#8b93a8"></i>Cancelada (${c.canc})</span></div>
  <table class="cal"><tr>${DIAS.map(d=>`<th>${d.slice(0,3)}</th>`).join('')}</tr>${linhas.join('')}</table>`;
}
function reciboHTML(f){
  const t=total(f,S.mes),p=f.perfil||{},[a,m]=S.mes.split('-'),pago=mensal(f,'pago',S.mes);
  const nr=`${a}${m}-${String(f.id).replace(/[^a-z0-9]/gi,'').slice(-4).toUpperCase()}`;
  const dado=(n,v)=>v?`<div><small>${n}</small>${esc(v)}</div>`:'';
  const serv=pagaveis(f).map(l=>{const c=calc(f,l,S.mes);
    return `<section class="sv"><div class="sh"><div><b>${esc(l.instituicao)}</b><span>${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</span></div><div class="pg">${BASES[l.base]}</div></div>
    <table><tr><td>Aulas a dar</td><td>${c.devidas}</td><td>Valor por aula</td><td>${money(cent(c.valorAula))}</td></tr>
    <tr><td>Faltas descontadas</td><td>${c.faltas}</td><td>Aulas dadas</td><td>${c.dadas}</td></tr>
    ${c.atrasos||c.canceladas?`<tr><td>Atrasos</td><td>${c.atrasos} (= ${c.fAtr} falta)</td><td>Aulas canceladas</td><td>${c.canceladas}</td></tr>`:''}
    ${l.base==='aluno'?`<tr><td>Alunos</td><td>${c.alunos}</td><td>Valor por aluno</td><td>${money(l.salario)}</td></tr>`:''}
    <tr><td>Valor bruto</td><td>${money(c.bruto)}</td><td>Desconto por faltas</td><td class="neg">− ${money(c.desc)}</td></tr>
    <tr><td>IRT (6,5%)</td><td class="neg">− ${money(c.irt)}</td><td><b>Líquido</b></td><td><b>${money(c.liq)}</b></td></tr></table></section>`}).join('');
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Recibo de pagamento</small>CAD · Companhia de Artes e Desportos</h1><div class="nr">Recibo n.º<b>${nr}</b>Referente a <b>${MESES[+m-1]} de ${a}</b>Emitido em <b>${dataPT(mensal(f,'emissao',S.mes)||hoje())}</b>Salário contado até <b>${dataPT(ateDe(f,S.mes))}</b>${pago?'<br><span class="selo">PAGO</span>':''}</div></div>
  <div class="pessoa"><div><small>Funcionário</small><b>${esc(f.nome)}</b></div>${dado('Funções',(f.funcoes||[]).join(' · '))}${dado('N.º do documento',f.doc)}${dado('NIF',p.nif)}${dado('Segurança Social',p.inss)}${dado('Banco',p.banco)}${dado('IBAN',p.iban)}${dado('Telefone',f.telefone)}</div>
  ${serv||'<p>Sem serviços com salário neste mês.</p>'}
  ${calMesHTML(f,S.mes,ateDe(f,S.mes))}
  <div class="resumo"><div class="l"><span>Total bruto</span><span>${money(t.bruto)}</span></div><div class="l"><span>Descontos por faltas</span><span class="neg">− ${money(t.desc)}</span></div><div class="l"><span>IRT retido (6,5%)</span><span class="neg">− ${money(t.irt)}</span></div>${t.extra?`<div class="l"><span>Outros rendimentos (bónus, subsídios)</span><span>+ ${money(t.extra)}</span></div>`:''}<div class="tot"><span>Total líquido a receber</span><span>${money(t.liq)}</span></div></div>
  <div class="rodape">Documento emitido pela CAD · Recursos Humanos. Os valores já incluem os descontos por faltas e o IRT.</div>`);
}
const recibo=f=>folha('Recibo · '+f.nome,reciboHTML(f),`recibo-${S.mes}-${nomeSeguro(f.nome)}.html`,`<div class="note" style="margin-bottom:12px">Estimativa do líquido no fim do mês: <b>${money(total(f,S.mes,'final').liq)}</b> <span class="small mut">(só para si, não aparece no recibo)</span></div>`);
function calFolha(f){folha('Calendário · '+f.nome,folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Calendário de aulas</small>${esc(f.nome)}</h1><div class="nr">CAD · Companhia de Artes e Desportos<b>${MESES[+S.mes.slice(5)-1]} de ${S.mes.slice(0,4)}</b>Emitido em ${dataPT(hoje())}</div></div>${calMesHTML(f,S.mes,ateHoje(S.mes))}<div class="rodape">Aulas dadas até ${dataPT(ateHoje(S.mes))}; as seguintes são previstas.</div>`),`calendario-${S.mes}-${nomeSeguro(f.nome)}.html`)}
function planoMensalHTML(pares,comNome,mes,titulo){
  const [a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate(),ini=(new Date(a,m-1,1).getDay()+6)%7;
  const falt=new Set();for(const fid of new Set(pares.map(([f])=>f.id)))regsDe(fid).filter(r=>r.data.startsWith(mes)&&(r.estado==='falta'||r.estado==='justificada')).forEach(r=>falt.add(fid+'|'+r.local+'|'+r.data));
  const cont={},cel=[];
  for(let i=0;i<ini;i++)cel.push('<td class="vz"></td>');
  for(let d=1;d<=n;d++){
    const iso=`${mes}-${String(d).padStart(2,'0')}`,dia=DIAS[(ini+d-1)%7];
    const au=aulasDe(pares,dia).filter(([f,l])=>!l.inicio||iso>=l.inicio);
    cel.push(`<td><div class="dn">${d}</div>${au.map(([f,l])=>{const x=falt.has(f.id+'|'+l.id+'|'+iso);const k=f.id+'|'+l.id;cont[k]=(cont[k]||[f,l,0]);cont[k][2]++;return `<div class="au${x?' fa':''}"><b>${hora(hd(l,dia))}</b> ${comNome?esc(f.nome)+' · ':''}${esc(l.instituicao)}${x?' <b>(falta)</b>':''}</div>`}).join('')}</td>`);
  }
  while(cel.length%7)cel.push('<td class="vz"></td>');
  const linhas=[];for(let i=0;i<cel.length;i+=7)linhas.push(`<tr>${cel.slice(i,i+7).join('')}</tr>`);
  const res=Object.values(cont).sort((x,y)=>x[0].nome.localeCompare(y[0].nome,'pt')||x[1].instituicao.localeCompare(y[1].instituicao,'pt'));
  return folhaHTML(`<style>@page{size:A4 landscape;margin:10mm}</style><div class="faixa"></div><div class="topo"><h1><small>Plano mensal</small>${esc(titulo)}</h1><div class="nr">CAD · Companhia de Artes e Desportos<b>${MESES[m-1]} de ${a}</b>Emitido em ${dataPT(hoje())}</div></div>
  <table class="cal"><tr>${DIAS.map(d=>`<th>${d}</th>`).join('')}</tr>${linhas.join('')}</table>
  <table class="res"><tr>${comNome?'<th>Funcionário</th>':''}<th>Local</th><th>Função e modalidade</th><th class="n">Aulas no mês</th></tr>${res.map(([f,l,c])=>`<tr>${comNome?`<td>${esc(f.nome)}</td>`:''}<td>${esc(l.instituicao)}</td><td>${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</td><td class="n">${c}</td></tr>`).join('')||'<tr><td colspan="4">Sem aulas no horário.</td></tr>'}</table>
  <div class="rodape">As aulas a vermelho têm falta registada. Plano baseado no horário de cada local de trabalho.</div>`);
}
function planoMensal(f,mes=S.mes){
  if(S.perfil==='com')return toast('O Gestor Comercial não pode imprimir o plano mensal.');
  const pares=f?(f.locais||[]).map(l=>[f,l]):todosPares(),[a,m]=mes.split('-');
  folha(`Plano mensal · ${MESES[+m-1]} ${a}`,planoMensalHTML(pares,!f,mes,f?f.nome:'Todos os funcionários'),`plano-mensal-${mes}${f?'-'+nomeSeguro(f.nome):''}.html`);
}
const KTAB=['#ff6b6b','#ffa94d','#69db7c','#4dabf7','#9775fa','#f783ac','#38d9a9','#ffd43b'];
const CURTO={'Documentos e galeria':'Documentos','Locais de Trabalho':'Locais','Funções e modalidades':'Funções','Calendário de presenças':'Presenças','Plano semanal':'Plano','Os meus alunos':'Alunos','Dados e parceria':'Dados','Documentos e galeria ':'Galeria','Pagamentos e lucro':'Lucro','Remuneração':'Salário','Assiduidade':'Assiduidade'};
const tira=(itens,cur,act,ico={})=>`<div class="strip" role="tablist">${itens.map(([k,v],i)=>`<button class="st${cur===k?' on':''}" role="tab" aria-selected="${cur===k}" aria-label="${esc(v)}" data-a="${act}" data-v="${k}" style="--k:${KTAB[i%KTAB.length]}"><i>${ic(ico[k]||'lista',22)}</i><span>${esc(CURTO[v]||v)}</span></button>`).join('')}</div>`;
function vPerfil(){
  const f=S.funcs[S.id];if(!f){S.view='lista';return ''}
  const tabs={hoje:'O meu dia',perfil:'Perfil',docs:'Documentos e galeria',plano:'Plano semanal',aval:'Avaliação',locais:'Locais de Trabalho',funcoes:'Funções e modalidades',agenda:'Agenda',cal:'Calendário de presenças',assid:'Assiduidade',pag:'Remuneração'};
  if(!arq())delete tabs.docs;if(!souPessoa())delete tabs.hoje;
  if(S.perfil==='prof')Object.assign(tabs,{alunos:'Os meus alunos'});
  if(souPessoa()){const ok=S.perfil==='prof'?['hoje','perfil','alunos','locais','agenda','aval','cal','pag']:['perfil','locais','aval','cal','pag'];const t2={};ok.forEach(k=>{if(tabs[k])t2[k]=tabs[k]});for(const k of Object.keys(tabs))delete tabs[k];Object.assign(tabs,t2);if(!tabs[S.tab])S.tab='perfil'}
  const corpo={hoje:()=>tHoje(f),alunos:()=>tMeusAlunos(f),perfil:()=>tPerfil(f),docs:()=>tDocs(f),plano:()=>tPlano(f),aval:()=>tAval(f),locais:()=>tLocais(f),funcoes:()=>`<div class="grid">${chips(f,'funcoes','Funções','Ex.: Professor de Ballet')}${chips(f,'modalidades','Modalidades','Ex.: Hip Hop')}</div>`,agenda:()=>vAgenda([f],false),cal:()=>tCal(f),assid:()=>tAssid(f),pag:()=>tabelaPag([f])}[S.tab]();
  return `<div><button data-a="ir" data-v="lista">← Funcionários</button></div>
  <div class="hero"><div class="quem">${avatar(f,true)}<div><h2>${esc(f.nome)}</h2><div class="mut">${(f.funcoes||[]).map(esc).join(' · ')}</div><div class="mut small">${[f.telefone,f.email].filter(Boolean).map(esc).join(' · ')}</div></div></div><div class="row acoes"><button class="pri" data-a="registo">Registar falta</button><details class="mais"><summary class="maisb" aria-label="Mais opções">⋯</summary><div class="menu2"><button data-a="msgFunc">${ic('whats',16)} Mensagem</button><button data-a="editFunc">Editar dados</button><label class="btnfile">${S.fotos[f.id]?'Mudar foto':'Adicionar foto'}<input type="file" accept="image/*" id="foto"></label>${S.fotos[f.id]?'<button class="del" data-a="rmFoto">Remover foto</button>':''}<button class="del" data-a="rmFunc">Eliminar</button></div></details></div></div>
  ${souPessoa()?pedidosHTML(f):''}${tira(Object.entries(tabs),S.tab,'tab',TABI)}${corpo}`;
}
/* ---------- WhatsApp ---------- */
const waNum=t=>{let n=String(t||'').replace(/\D/g,'');if(n.startsWith('00'))n=n.slice(2);if(n.length===9)n='244'+n;return n.length>=10?n:''};
const ROT={lembrete:'Lembrete da aula',cancelada:'Aula cancelada',horario:'Alteração de horário',livre:'Mensagem livre',contacto:'Primeiro contacto',entrevista:'Convite para entrevista',aprovado:'Candidatura aprovada',cobranca:'Cobrança de mensalidade',recado:'Recado'};
function whats(nome,tel,modelos,ini){
  const num=waNum(tel);
  if(!num)return toast(`${nome} não tem um telefone válido cadastrado. Adicione-o em “Editar”.`);
  abrir('Mensagem para '+esc(nome),`<p class="full small mut">Abre o WhatsApp com o número ${esc(tel)}. Pode editar o texto antes de enviar.</p>
  <label class="full">Modelo<select id="wa-modelo">${Object.keys(modelos).map(k=>`<option value="${k}" ${k===ini?'selected':''}>${ROT[k]||k}</option>`).join('')}</select></label>
  <label class="full">Mensagem<textarea id="wa-txt" rows="5">${esc(modelos[ini])}</textarea></label>
  <div class="full"><a id="wa-link" class="btnfile pri" target="_blank" rel="noopener" href="#">${ic('whats',16)} Abrir no WhatsApp</a></div>`,()=>{},'Fechar');
  const t=$('#wa-txt'),a=$('#wa-link'),up=()=>{a.href=`https://wa.me/${num}?text=${encodeURIComponent(t.value)}`};
  t.oninput=up;$('#wa-modelo').onchange=e=>{t.value=modelos[e.target.value];up()};up();
}
function mensagemAula(f,l,data){
  const dia=diaSemana(data),h=hd(l,dia),nome=String(f.nome).split(' ')[0],ass=l.modalidade||l.funcao||'aula',q=`${dia.toLowerCase()} (${dataPT(data)})`;
  whats(f.nome,f.telefone,{
    lembrete:`Olá ${nome}, lembrete da aula de ${ass} em ${l.instituicao}, ${q}${h.entrada?` às ${h.entrada}`:''}. Bom trabalho! — CAD`,
    cancelada:`Olá ${nome}, a aula de ${ass} em ${l.instituicao}, ${q}, foi cancelada. Daremos mais informações em breve. — CAD`,
    horario:`Olá ${nome}, houve uma alteração de horário na aula de ${ass} em ${l.instituicao} (${q}). Novo horário: ____ . — CAD`,
    livre:`Olá ${nome}, `},'lembrete');
}
/* ---------- calendário e marcação de presenças ---------- */
const somaMes=(m,n)=>{const [a,x]=m.split('-').map(Number),d=new Date(a,x-1+n,1);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')};
function formDia(f,l,iso){
  const r=regsDe(f.id).find(x=>x.local===l.id&&x.data===iso),dia=diaSemana(iso);
  abrir(`${esc(l.instituicao)} · ${dataPT(iso)}`,`<p class="full"><b>${esc(f.nome)}</b> · ${dia} · ${hora(hd(l,dia))}<br><span class="small mut">Se não marcar nada, a presença fica automática.</span></p>`+
    sel('estado','O que aconteceu?',r?.estado||'auto',{auto:'Presença automática (sem registo)',ppres:'Possível presença (por confirmar)',pfalta:'Possível falta (por confirmar)',presente:'Presença confirmada',atraso:'Atraso',falta:'Falta injustificada',justificada:'Falta justificada',cancelada:'Aula cancelada'})+
    campo('min','Minutos de atraso',r?.min,'type="number" min="0"')+sel('descontar','Descontar no salário?',r?(desconta(r)?'sim':'nao'):'sim',{sim:'Sim',nao:'Não'})+
    `<label class="full">Observações<input name="nota" value="${esc(r?.nota)}"></label><p class="full small warn" id="dica"></p>`,
  async v=>{
    const key=f.id+'_'+iso.slice(0,4),doc=clone(S.regs[key]||{func:f.id,items:{}});delete doc.id;doc.items??={};
    for(const [id,x] of Object.entries(doc.items))if(x&&x.local===l.id&&x.data===iso)delete doc.items[id];
    if(v.estado!=='auto'){const id=r?.id||uid();doc.items[id]={id,local:l.id,data:iso,estado:v.estado,descontar:v.descontar,min:v.estado==='atraso'?v.min:'',nota:v.nota}}
    if(!await write('registos',key,doc))return false;
    toast('Guardado.');
  });
  const form=$('#dlg form'),dica=()=>{const e=form.elements,est=e.estado.value,falta=est==='falta'||est==='justificada';
    e.descontar.closest('label').hidden=!falta;e.min.closest('label').hidden=est!=='atraso';
    $('#dica').textContent=est==='atraso'?`${ATRASOS_FALTA} atrasos no mês contam como 1 falta descontada no salário.`:est==='cancelada'?'Aula cancelada: não conta como falta e não é descontada.':''};
  form.addEventListener('change',ev=>{if(ev.target.name==='estado')form.elements.descontar.value=ev.target.value==='falta'?'sim':'nao';dica()});dica();
}
function tCal(f){
  const mes=S.mes,[a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate(),ini=(new Date(a,m-1,1).getDay()+6)%7,hj=hoje();
  const pares=(f.locais||[]).map(l=>[f,l]),regs=regsDe(f.id).filter(r=>r.data.startsWith(mes));
  const R={auto:['ok','Presença'],presente:['ok','Presente'],atraso:['at','Atraso'],falta:['fa','Falta'],justificada:['ju','Justificada'],cancelada:['ca','Cancelada'],pfalta:['fa','Possível falta'],ppres:['ok','Possível presença']};
  const cnt={pres:0,atraso:0,falta:0,just:0,canc:0,prev:0},cel=[];
  for(let i=0;i<ini;i++)cel.push('<div class="cd vz"></div>');
  for(let d=1;d<=n;d++){
    const iso=`${mes}-${String(d).padStart(2,'0')}`,dia=DIAS[(ini+d-1)%7];
    const au=aulasDe(pares,dia).filter(([,l])=>!l.inicio||iso>=l.inicio);
    cel.push(`<div class="cd ${iso===hj?'hoje':''}"><div class="dn">${d}</div>${au.map(([,l])=>{
      const r=regs.find(x=>x.local===l.id&&x.data===iso),k=r?.estado||'auto',h=hd(l,dia);
      let c=R[k][0],t=R[k][1];
      if(k==='auto'&&iso>hj){c='pr';t='Prevista';cnt.prev++}
      else if(k==='auto'||k==='presente'||k==='ppres')cnt.pres++;else if(k==='atraso'){cnt.atraso++;cnt.pres++}else if(k==='falta')cnt.falta++;else if(k==='justificada')cnt.just++;else if(k==='cancelada')cnt.canc++;
      return `<button class="chip ${c}" ${mstyle(l.modalidade)} data-a="marcar" data-f="${esc(f.id)}" data-id="${esc(l.id)}" data-data="${iso}" title="${esc(l.instituicao)} · ${t}"><b>${esc(h.entrada||'')}</b> <span class="cn">${esc(l.instituicao)}</span><small>${t}</small></button>`}).join('')}</div>`);
  }
  while(cel.length%7)cel.push('<div class="cd vz"></div>');
  return `<div class="row between"><div class="row"><button data-a="mesN" data-n="-1" aria-label="Mês anterior">${ic('esq',16)}</button><label class="inl"><span class="sr">Mês</span><input type="month" id="mes" value="${mes}" style="width:auto"></label><button data-a="mesN" data-n="1" aria-label="Mês seguinte">${ic('dir',16)}</button><button data-a="mesHoje">Mês actual</button></div><div class="row"><button data-a="calFolha">${ic('print',16)} Imprimir calendário</button><button class="pri" data-a="addHorario">${ic('mais',16)} Adicionar horário</button></div></div>
  <p class="small mut">Carregue num dia para marcar falta, atraso, aula cancelada ou presença. Sem marcação, a presença é automática.</p>
  <div class="cal7">${DIAS.map(d=>`<div class="ch">${d.slice(0,3)}</div>`).join('')}${cel.join('')}</div>
  <div class="legenda"><span class="pill ok">Presença</span><span class="pill at">Atraso</span><span class="pill fa">Falta</span><span class="pill ju">Justificada</span><span class="pill ca">Cancelada</span><span class="pill pr">Prevista</span></div>
  <div class="stats">${[['Presenças',cnt.pres,'check'],['Atrasos',`${cnt.atraso} (= ${Math.floor(cnt.atraso/ATRASOS_FALTA)} falta)`,'clock'],['Faltas',cnt.falta,'alert'],['Justificadas',cnt.just,'file'],['Canceladas',cnt.canc,'x']].map(([a,b,i])=>`<div class="card stat"><span class="sl">${ic(i,18)} ${a}</span><b>${b}</b></div>`).join('')}</div>`;
}
/* ---------- candidaturas ---------- */
const saveCand=c=>{const {id,...d}=c;return write('candidatos',id,d)};
const saveMeta=m=>{const {id,...d}=m;return write('metas',id,d)};
const candNota=c=>{const v=S.critCand.map(k=>c.notas?.[k]).filter(x=>x!==''&&x!=null&&!isNaN(x)).map(Number);return v.length?media(v):null};
const CPERF=['nascimento','sexo','nacionalidade','morada','municipio','habilitacoes','formacao'];
const pillC={Pendente:'at',Aprovado:'ok',Rejeitado:'fa'};
const listaCF=()=>listaC().filter(c=>(!S.candFun||c.pretendida===S.candFun)&&(!S.candMod||c.modalidade===S.candMod));
const opcC=k=>[...new Set(listaC().map(c=>c[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'pt'));
const listaC=()=>Object.values(S.cands).sort((a,b)=>String(b.criado||'').localeCompare(String(a.criado||''))||String(a.nome).localeCompare(b.nome,'pt'));
function rankHTML(){
  const r=listaCF().map(c=>[c,candNota(c)]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]);
  if(!r.length)return '<div class="card"><p>Ainda não há notas. Abra uma candidatura, separador “Avaliação”, e dê notas de 0 a 20.</p></div>';
  return `<div class="scroll"><table><tr><th>Pos.</th><th>Candidato</th>${S.critCand.map(k=>`<th class="n">${esc(k)}</th>`).join('')}<th class="n">Média</th><th>Estado</th></tr>${r.map(([c,nt],i)=>`<tr class="${i===0?'top1':''}"><td><b>${i+1}.º</b></td><td><button class="lk" data-a="abrirCand" data-id="${esc(c.id)}">${esc(c.nome)}</button></td>${S.critCand.map(k=>`<td class="n">${c.notas?.[k]===''||c.notas?.[k]==null?'—':nf(+c.notas[k])}</td>`).join('')}<td class="n"><b>${nf(nt)}</b></td><td><span class="pill ${pillC[c.estado]||''}">${esc(c.estado)}</span></td></tr>`).join('')}</table></div>`;
}
function vCand(){
  const l=listaCF(),t=S.candTab,fs=opcC('pretendida'),ms=opcC('modalidade');
  return `<div class="row between"><h2>${ic('cand',28)} Candidaturas</h2><button class="pri" data-a="novaCand">${ic('mais',16)} Nova candidatura</button></div>
  <div class="row">${[['lista','Candidatos'],['rank','Ranking']].map(([k,n])=>`<button class="${t===k?'pri':''}" data-a="candTab" data-v="${k}">${n}</button>`).join('')}</div>
  <div class="row filtros"><label class="inl">Função <select id="candFun"><option value="">Todas</option>${fs.map(x=>`<option ${x===S.candFun?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label class="inl">Modalidade <select id="candMod"><option value="">Todas</option>${ms.map(x=>`<option ${x===S.candMod?'selected':''}>${esc(x)}</option>`).join('')}</select></label>${S.candFun||S.candMod?'<button data-a="limpaCand">Limpar filtros</button>':''}</div>
  ${t==='rank'?rankHTML():l.length?`<div class="grid">${l.map(c=>{const nt=candNota(c);return `<div class="card"><div class="row between"><div class="quem">${avatar(c)}<div><h3>${esc(c.nome)}</h3><div class="small mut">${esc([c.pretendida||'Função por definir',c.modalidade].filter(Boolean).join(' · '))}</div></div></div><span class="pill ${pillC[c.estado]||''}">${esc(c.estado)}</span></div>
    <p class="small mut" style="margin:8px 0">${c.criado?'Candidatura de '+dataPT(c.criado)+' · ':''}Nota: <b>${nf(nt)}</b></p><button data-a="abrirCand" data-id="${esc(c.id)}">Abrir candidatura</button></div>`}).join('')}</div>`:listaC().length?'<div class="card"><p>Nenhuma candidatura com estes filtros.</p></div>':'<div class="card"><h3>Ainda não há candidaturas</h3><p class="mut">Cadastre possíveis professores, avalie-os e, quando decidir, aprove a candidatura para passar a funcionário.</p></div>'}`;
}
function formCand(c){
  abrir(c?'Editar candidatura':'Nova candidatura',campo('nome','Nome completo',c?.nome,'required')+campo('telefone','Telefone / WhatsApp',c?.telefone)+campo('email','E-mail',c?.email,'type="email"')+campo('doc','N.º do documento (BI)',c?.doc)+campo('pretendida','Função a que se candidata',c?.pretendida,'list="lf2"')+campo('modalidade','Modalidade (ex.: Ballet, Hip Hop)',c?.modalidade,'list="lm2"')+`<datalist id="lf2">${[...new Set([...lista().flatMap(x=>x.funcoes||[]),...opcC('pretendida')])].map(x=>`<option value="${esc(x)}">`).join('')}</datalist><datalist id="lm2">${[...new Set([...lista().flatMap(x=>x.modalidades||[]),...opcC('modalidade')])].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`+campo('criado','Data da candidatura',c?.criado||hoje(),'type="date"')+
    PERFIL.filter(([k])=>CPERF.includes(k)).map(([k,n,t])=>Array.isArray(t)?sel('p_'+k,n,c?.perfil?.[k]||'',Object.fromEntries(t.map(x=>[x,x||'—']))):campo('p_'+k,n,c?.perfil?.[k],t?`type="${t}"`:'')).join('')+`<label class="full">Observações<textarea name="obs" rows="2">${esc(c?.obs)}</textarea></label>`,
  async v=>{const n=c?clone(c):{id:uid(),estado:'Pendente',notas:{},perfil:{}};n.perfil??={};
    for(const [k,x] of Object.entries(v))k.startsWith('p_')?n.perfil[k.slice(2)]=x:n[k]=x;
    const ok=await saveCand(n);if(ok&&!c){S.view='candidato';S.id=n.id;S.candDet='perfil';render()}return ok});
}
function vCandidato(){
  const c=S.cands[S.id];if(!c){S.view='cand';return ''}
  const tabs={perfil:'Perfil',...(arq()?{docs:'Documentos e galeria'}:{}),aval:'Avaliação'};
  const p=c.perfil||{},linhas=[['Telefone',c.telefone],['E-mail',c.email],['N.º do documento',c.doc],['Função a que se candidata',c.pretendida],['Modalidade',c.modalidade],['Data da candidatura',dataPT(c.criado)],...PERFIL.filter(([k])=>CPERF.includes(k)).map(([k,n,t])=>[n,t==='date'?dataPT(p[k]):p[k]]),['Observações',c.obs]];
  const corpo={perfil:()=>`<div class="card"><h3>Dados da candidatura</h3><div class="campos">${linhas.map(([n,v])=>`<div><small>${n}</small>${esc(v||'—')}</div>`).join('')}</div></div>`,docs:()=>tDocs(c),aval:()=>tAvalCand(c)}[S.candDet in tabs?S.candDet:'perfil']();
  return `<div><button data-a="ir" data-v="cand">← Candidaturas</button></div>
  <div class="hero"><div class="quem">${avatar(c,true)}<div><h2>${esc(c.nome)}</h2><div class="mut">${esc([c.pretendida||'Função por definir',c.modalidade].filter(Boolean).join(' · '))}</div><div class="row" style="margin-top:6px"><span class="pill ${pillC[c.estado]||''}">${esc(c.estado)}</span><span class="small">Nota média: <b>${nf(candNota(c))}</b></span></div></div></div>
  <div class="row">${c.estado==='Aprovado'?(S.funcs[c.funcId]?`<button class="grn" data-a="abrir" data-id="${esc(c.funcId)}">Ver funcionário</button>`:''):`<button class="grn" data-a="aprovar">${ic('check',16)} Aprovar candidatura</button>`}${c.estado==='Pendente'?'<button class="del" data-a="rejeitar">Rejeitar</button>':c.estado==='Rejeitado'?'<button data-a="reabrir">Reabrir</button>':''}<button data-a="msgCand">${ic('whats',16)} Mensagem</button><button data-a="editCand">Editar</button><button class="del" data-a="rmCand">Eliminar</button></div></div>
  <div class="row">${Object.entries(tabs).map(([k,v])=>`<button class="${S.candDet===k?'pri':''}" data-a="candDet" data-v="${k}">${v}</button>`).join('')}</div>${corpo}`;
}
function tAvalCand(c){
  const nt=candNota(c),pos=listaC().map(x=>[x,candNota(x)]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]).findIndex(x=>x[0].id===c.id)+1;
  return `<div class="hero"><div><h3>Nota média</h3><span class="mut">${nt==null?'Sem avaliação':pos+'.º lugar no ranking · '+classif(nt)}</span></div><div class="nota">${nf(nt)}</div></div>
  <div class="card"><h3>Avaliação (0 a 20)</h3><form data-novo="avalCand"><div class="form">${S.critCand.map((k,i)=>`<label>${esc(k)} <button type="button" class="del x2" data-a="rmCrit" data-i="${i}" aria-label="Remover critério ${esc(k)}">×</button><input id="cn-${i}" name="n${i}" type="number" min="0" max="20" step="0.5" value="${c.notas?.[k]??''}"></label>`).join('')}<label class="full">Comentário<textarea name="comentario" rows="3">${esc(c.comentario)}</textarea></label></div><button class="pri">Guardar avaliação</button></form></div>
  <div class="card"><h3>Critérios de avaliação</h3><p class="small mut">Acrescente os campos que quiser. Valem para todas as candidaturas.</p><form class="row" data-novo="critCand"><input name="nome" id="crit-novo" required aria-label="Novo critério" placeholder="Ex.: Pontualidade" style="flex:1 1 180px;width:auto"><button class="grn">Adicionar critério</button></form></div>`;
}
async function aprovar(c){
  const f={id:uid(),nome:c.nome,telefone:c.telefone||'',email:c.email||'',doc:c.doc||'',estado:'Activo',funcoes:c.pretendida?[c.pretendida]:[],modalidades:c.modalidade?[c.modalidade]:[],locais:[],perfil:{...(c.perfil||{})},docs:c.docs||{},galeria:c.galeria||[],outros:[...(c.obs?[{k:'Notas da candidatura',v:c.obs}]:[]),...(candNota(c)!=null?[{k:'Nota na candidatura',v:nf(candNota(c))+' / 20'}]:[])]};
  if(!await saveFunc(f))return false;
  const n=clone(c);n.estado='Aprovado';n.funcId=f.id;n.docs={};n.galeria=[];
  await saveCand(n);S.view='perfil';S.id=f.id;S.tab='perfil';render();scrollTo(0,0);
  toast('Candidatura aprovada. Complete agora os locais de trabalho e o salário.');
}
/* ---------- metas e projectos ---------- */
const ESTM=['Por iniciar','Em curso','Em risco','Concluída'],pillM={'Por iniciar':'pr','Em curso':'ok','Em risco':'at','Concluída':'ju'};
const prog=m=>{const e=m.etapas||[];return e.length?Math.round(e.filter(x=>x.feito).length/e.length*100):(m.estado==='Concluída'?100:0)};
const atrasada=m=>m.fim&&m.fim<hoje()&&m.estado!=='Concluída';
function metasLigadas(f){
  const l=Object.values(S.metas).filter(m=>(m.funcs||[]).includes(f.id)).sort((a,b)=>String(a.fim||'9').localeCompare(String(b.fim||'9')));
  return `<div class="card"><h3>${ic('meta',20)} Objectivos (metas e projectos)</h3>${l.map(m=>{const p=prog(m);return `<div class="obj2"><div class="row between"><div><b>${esc(m.titulo)}</b><div class="small mut">${m.tipo==='projecto'?'Projecto':'Meta'}${m.fim?' · até '+dataPT(m.fim):''}${m.estado!=='Concluída'&&m.fim?' · '+prazoTxt(m):''}</div></div><span class="pill ${pillM[m.estado]||''}">${esc(m.estado)}</span></div>
    <div class="barra"><span style="width:${p}%"></span></div>${(m.etapas||[]).map(x=>`<div class="et"><button class="chk ${x.feito?'on':''}" data-a="etapa" data-id="${esc(m.id)}" data-e="${esc(x.id)}" aria-pressed="${!!x.feito}" aria-label="Alternar: ${esc(x.texto)}">${x.feito?ic('check',14):''}</button><span class="${x.feito?'feito':''}">${esc(x.texto)}</span></div>`).join('')}</div>`}).join('')||'<p class="mut">Nenhum objectivo ligado a este funcionário. Crie-os em “Metas e projectos” e ligue-os aqui.</p>'}</div>`;
}
function metaCard(m){
  const p=prog(m),e=m.etapas||[],q=m.tipo==='projecto';
  return `<div class="card meta"><div class="row between"><div><h3>${esc(m.titulo)}</h3><div class="small mut">${m.inicio?dataPT(m.inicio):'—'} → ${m.fim?dataPT(m.fim):'—'}${atrasada(m)?' <b class="bad">· atrasada</b>':''}</div></div><span class="pill ${pillM[m.estado]||''}">${esc(m.estado)}</span></div>
  ${m.descricao?`<p>${esc(m.descricao)}</p>`:''}${m.como?`<p class="small"><b>${q?'Como vai funcionar':'Plano de acção'}:</b> ${esc(m.como)}</p>`:''}
  ${(m.funcs||[]).length?`<div class="nomes">${(m.funcs||[]).map(i=>S.funcs[i]?`<button class="lk" data-a="abrir" data-id="${esc(i)}">${esc(S.funcs[i].nome)}</button>`:'').join('')}</div>`:'<p class="small mut">Sem funcionários ligados.</p>'}
  <div class="barra" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><span style="width:${p}%"></span></div><div class="small mut">${p}% · ${e.filter(x=>x.feito).length} de ${e.length} ${q?'etapas':'objectivos'}</div>
  <div>${e.map(x=>`<div class="et"><button class="chk ${x.feito?'on':''}" data-a="etapa" data-id="${esc(m.id)}" data-e="${esc(x.id)}" aria-pressed="${!!x.feito}" aria-label="Alternar: ${esc(x.texto)}">${x.feito?ic('check',14):''}</button><span class="${x.feito?'feito':''}">${esc(x.texto)}</span><button class="del x2" data-a="rmEtapa" data-id="${esc(m.id)}" data-e="${esc(x.id)}" aria-label="Remover">×</button></div>`).join('')}</div>
  <form class="row" data-novo="etapa" data-id="${esc(m.id)}"><input name="texto" required aria-label="Novo ${q?'etapa':'objectivo'}" placeholder="${q?'Nova etapa':'Novo objectivo'}" style="flex:1 1 180px;width:auto"><button class="grn">Adicionar</button></form>
  ${m.obs?`<p class="small mut">${esc(m.obs)}</p>`:''}<div class="row"><button data-a="metaCal" data-id="${esc(m.id)}">${ic('agenda',15)} Calendário${(m.tarefas||[]).length?' ('+m.tarefas.length+')':''}</button><button data-a="editMeta" data-id="${esc(m.id)}">Editar</button><button class="del" data-a="rmMeta" data-id="${esc(m.id)}">Eliminar</button></div></div>`;
}
function vMetas(){
  const q=S.metaTab==='projectos',tipo=q?'projecto':'meta';
  const l=Object.values(S.metas).filter(m=>(m.tipo||'meta')===tipo).sort((a,b)=>String(a.fim||'9').localeCompare(String(b.fim||'9')));
  const todas=Object.values(S.metas),st=[['Metas',todas.filter(m=>(m.tipo||'meta')==='meta').length,'meta'],['Projectos',todas.filter(m=>m.tipo==='projecto').length,'file'],['Em curso',todas.filter(m=>m.estado==='Em curso').length,'clock'],['Concluídas',todas.filter(m=>m.estado==='Concluída').length,'check'],['Atrasadas',todas.filter(atrasada).length,'alert']];
  return `<div class="row between"><h2>${ic('meta',28)} Metas e projectos</h2><button class="pri" data-a="novaMeta" data-t="${tipo}">${ic('mais',16)} ${q?'Novo projecto':'Nova meta'}</button></div>
  <div class="stats">${st.map(([a,b,i])=>`<div class="card stat"><span class="sl">${ic(i,18)} ${a}</span><b>${b}</b></div>`).join('')}</div>
  <div class="row">${[['metas','Metas e planos de acção'],['projectos','Projectos']].map(([k,n])=>`<button class="${S.metaTab===k?'pri':''}" data-a="metaTab" data-v="${k}">${n}</button>`).join('')}</div>
  ${l.length?`<div class="grid">${l.map(metaCard).join('')}</div>`:`<div class="card"><h3>${q?'Ainda não há projectos':'Ainda não há metas'}</h3><p class="mut">${q?'Crie um projecto com título, como vai funcionar, datas e os funcionários envolvidos.':'Defina os objectivos, ligue-os aos funcionários e acompanhe se estão a ser alcançados.'}</p></div>`}`;
}
function formMeta(tipo,m,pre){
  const q=tipo==='projecto';
  abrir(m?`Editar ${q?'projecto':'meta'}`:q?'Novo projecto':'Nova meta',campo('titulo','Título',m?.titulo,'required')+
    `<label class="full">${q?'Descrição / objectivo do projecto':'Objectivo da meta'}<textarea name="descricao" rows="2">${esc(m?.descricao)}</textarea></label><label class="full">${q?'Como vai funcionar':'Plano de acção (o que será feito)'}<textarea name="como" rows="3">${esc(m?.como)}</textarea></label>`+
    campo('inicio','Data de início',m?.inicio||hoje(),'type="date"')+campo('fim','Data limite',m?.fim,'type="date"')+sel('estado','Estado',m?.estado||'Por iniciar',ESTM)+
    `<fieldset class="full"><legend>Funcionários ligados</legend><div class="checks">${lista().map(f=>`<label class="check"><input type="checkbox" name="funcs" value="${esc(f.id)}" ${((m||pre)?.funcs||[]).includes(f.id)?'checked':''}> ${esc(f.nome)}</label>`).join('')||'<span class="mut small">Ainda não há funcionários.</span>'}</div></fieldset>`+
    `<label class="full">Observações<textarea name="obs" rows="2">${esc(m?.obs)}</textarea></label>`,
  async(v,fd)=>{const n=m?clone(m):{id:uid(),etapas:[]};Object.assign(n,{tipo,titulo:v.titulo.trim(),descricao:v.descricao,como:v.como,inicio:v.inicio,fim:v.fim,estado:v.estado,obs:v.obs,funcs:fd.getAll('funcs')});const r=await saveMeta(n);if(r&&!m)setTimeout(()=>calMeta(n.id),90);return r});
}
/* ---------- prazos e lembretes das metas ---------- */
const diasPara=fim=>Math.round((Date.parse(fim+'T12:00:00')-Date.parse(hoje()+'T12:00:00'))/864e5);
const prazoTxt=m=>{if(!m.fim)return '';const d=diasPara(m.fim);return d<0?`expirou há ${-d} dia(s)`:d===0?'expira hoje':d===1?'expira amanhã':`faltam ${d} dias`};
const metasExpirar=()=>Object.values(S.metas).filter(m=>m.estado!=='Concluída'&&m.fim&&diasPara(m.fim)<=7).sort((a,b)=>a.fim.localeCompare(b.fim));
function miniMeta(m){
  const p=prog(m),d=m.fim?diasPara(m.fim):99,nomes=(m.funcs||[]).map(i=>S.funcs[i]?.nome).filter(Boolean);
  return `<div class="card meta"><div class="row between"><div><h3>${esc(m.titulo)}</h3><div class="small mut">${m.tipo==='projecto'?'Projecto':'Meta'}${nomes.length?' · '+nomes.map(esc).join(', '):' · sem funcionários ligados'}</div></div>${m.fim?`<span class="pill ${d<0?'fa':d<=7?'at':'ok'}">${prazoTxt(m)}</span>`:''}</div>
  <div class="barra"><span style="width:${p}%"></span></div><div class="row between"><span class="small mut">${p}% concluído${m.fim?' · até '+dataPT(m.fim):''}</span>${m.estado!=='Concluída'&&nomes.length?`<button data-a="lembrarMeta" data-id="${esc(m.id)}">${ic('whats',15)} Lembrar</button>`:''}</div></div>`;
}
const expirarHTML=exp=>exp.length?`<div class="grid">${exp.map(miniMeta).join('')}</div>`:'<p class="ok">Nenhuma meta a expirar.</p>';
function lembrarF(m,f){
  const n=String(f.nome).split(' ')[0];
  whats(f.nome,f.telefone,{lembrete:`Olá ${n}, lembrete: o objectivo “${m.titulo}” ${prazoTxt(m)}${m.fim?' ('+dataPT(m.fim)+')':''}. Progresso actual: ${prog(m)}%. Como está a correr? — CAD`,livre:`Olá ${n}, `},'lembrete');
}
function lembrarMeta(m){
  const fs=(m.funcs||[]).map(i=>S.funcs[i]).filter(Boolean);
  if(!fs.length)return toast('Esta meta não tem funcionários ligados.');
  if(fs.length===1)return lembrarF(m,fs[0]);
  abrir('Lembrar quem?',`<div class="full nomes">${fs.map(f=>`<button type="button" class="lk" data-a="lembrarF" data-id="${esc(m.id)}" data-f="${esc(f.id)}">${ic('whats',15)} ${esc(f.nome)}</button>`).join('')}</div>`,()=>{},'Fechar');
}
/* ---------- reuniões ---------- */
const lerAta=r=>{const f=document.querySelector('form[data-novo=ata]');if(f)for(const [k] of CAMPOS_ATA)if(f.elements[k])r[k]=f.elements[k].value};
const PRES={presente:'Presente',atraso:'Atrasou',ausente:'Ausente'};
const saveReun=r=>{const {id,...d}=r;return write('reunioes',id,d)};
const listaR=()=>Object.values(S.reun).sort((a,b)=>String(b.data||'').localeCompare(String(a.data||''))||String(b.inicio||'').localeCompare(String(a.inicio||'')));
const contaPres=r=>{const p=Object.values(r.pres||{});return {pres:p.filter(x=>x==='presente').length,atr:p.filter(x=>x==='atraso').length,aus:p.filter(x=>x==='ausente').length}};
function vReunioes(){
  const l=listaR();
  return `<div class="row between"><h2>${ic('reun',28)} Reuniões</h2><button class="pri" data-a="novaReun">${ic('mais',16)} Nova reunião</button></div>
  ${l.length?`<div class="grid">${l.map(r=>{const c=contaPres(r);return `<div class="card"><h3>${esc(r.titulo)}</h3><div class="small mut">${dataPT(r.data)} · ${esc(r.inicio||'hora por definir')}${r.fim?'–'+esc(r.fim):''}${r.local?' · '+esc(r.local):''}</div>
  <p class="small" style="margin:8px 0">Moderador: <b>${esc(r.moderador||'—')}</b></p><div class="row" style="margin-bottom:10px"><span class="pill ok">${c.pres} presentes</span><span class="pill at">${c.atr} atrasos</span><span class="pill fa">${c.aus} ausentes</span>${r.ata||r.docs?.ata?'<span class="pill ju">Com acta</span>':''}</div><button data-a="abrirReun" data-id="${esc(r.id)}">Abrir reunião</button></div>`}).join('')}</div>`:'<div class="card"><h3>Ainda não há reuniões</h3><p class="mut">Registe a reunião, marque quem apareceu e quem se atrasou, e guarde a acta, os problemas e as soluções.</p></div>'}`;
}
function formReun(r){
  abrir(r?'Editar reunião':'Nova reunião',campo('titulo','Assunto / título',r?.titulo,'required')+campo('data','Data',r?.data||hoje(),'type="date" required')+campo('inicio','Hora de início',r?.inicio,'type="time"')+campo('fim','Hora de fim',r?.fim,'type="time"')+campo('local','Local',r?.local)+campo('moderador','Moderador',r?.moderador,'list="lmod"')+`<datalist id="lmod">${lista().map(f=>`<option value="${esc(f.nome)}">`).join('')}</datalist>`,
  async v=>{const n=r?clone(r):{id:uid(),pres:{},docs:{}};Object.assign(n,v);const ok=await saveReun(n);if(ok&&!r){S.view='reuniao';S.id=n.id;render();scrollTo(0,0)}return ok});
}
const CAMPOS_ATA=[['objectivos','Objectivos da reunião'],['problemas','Problemas levantados'],['solucoes','Soluções propostas'],['decisoes','Decisões e próximos passos'],['ata','Acta (resumo do que foi tratado)']];
function reuniaoHTML(r){
  const por=e=>lista().filter(f=>r.pres?.[f.id]===e).map(f=>esc(f.nome)).join(', ')||'—';
  const txt=(t,v)=>v?`<div class="sv"><div class="sh"><div><b>${t}</b></div></div><div style="padding:10px 14px;white-space:pre-wrap">${esc(v)}</div></div>`:'';
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Acta de reunião</small>${esc(r.titulo)}</h1><div class="nr">CAD · Companhia de Artes e Desportos<b>${dataPT(r.data)}</b>${esc(r.inicio||'')}${r.fim?' – '+esc(r.fim):''}</div></div>
  <div class="pessoa"><div><small>Local</small>${esc(r.local||'—')}</div><div><small>Moderador</small>${esc(r.moderador||'—')}</div><div><small>Presentes</small>${por('presente')}</div><div><small>Atrasaram</small>${por('atraso')}</div><div><small>Ausentes</small>${por('ausente')}</div></div>
  ${CAMPOS_ATA.map(([k,t])=>txt(t,r[k])).join('')}<div class="rodape">Documento emitido pela CAD · Recursos Humanos.</div>`);
}
function vReuniao(){
  const r=S.reun[S.id];if(!r){S.view='reunioes';return ''}
  const fs=activos(),c=contaPres(r);
  return `<div><button data-a="ir" data-v="reunioes">← Reuniões</button></div>
  <div class="hero"><div><h2>${esc(r.titulo)}</h2><div class="mut">${dataPT(r.data)} · ${esc(r.inicio||'hora por definir')}${r.fim?' – '+esc(r.fim):''}${r.local?' · '+esc(r.local):''}</div><div class="mut small">Moderador: <b>${esc(r.moderador||'—')}</b></div></div>
  <div class="row"><button class="pri" data-a="ataFolha">${ic('file',16)} Ver / imprimir acta</button><button data-a="editReun">Editar</button><button class="del" data-a="rmReun">Eliminar</button></div></div>
  <div class="card"><div class="row between"><h3>${ic('lista',20)} Presenças (${c.pres} presentes · ${c.atr} atrasos · ${c.aus} ausentes)</h3><button data-a="todosPres">Marcar todos presentes</button></div>
  <div class="scroll" style="margin-top:10px"><table><tr><th>Funcionário</th><th>Quem apareceu?</th></tr>${fs.map(f=>`<tr><td>${esc(f.nome)}</td><td><div class="row">${Object.entries(PRES).map(([k,n])=>`<button class="${r.pres?.[f.id]===k?(k==='presente'?'on':k==='atraso'?'amb':'off'):''}" data-a="pres" data-f="${esc(f.id)}" data-v="${k}" aria-pressed="${r.pres?.[f.id]===k}">${n}</button>`).join('')}</div></td></tr>`).join('')||'<tr><td colspan="2" class="mut">Ainda não há funcionários.</td></tr>'}</table></div></div>
  <div class="card"><h3>${ic('file',20)} Registo da reunião</h3><form data-novo="ata"><div class="form">${CAMPOS_ATA.map(([k,t])=>`<label class="full">${t}<textarea name="${k}" rows="${k==='ata'?6:3}">${esc(r[k])}</textarea></label>`).join('')}</div><button class="pri">Guardar registo</button></form></div>
  ${arq()?cartaoDoc(r,'ata','Acta em PDF (ou foto)'):'<p class="small mut">Para anexar a acta em PDF, use a versão do computador. Aqui pode escrever a acta no campo acima.</p>'}`;
}
/* =====================  SECRETARIA  ===================== */
const SECV=['dMod','dCal','dGraf','oCal','cPainel','cObj','cFunil','tResumo','tEntradas','tSaidas','sDef','sPainel','sColegios','sCliente','sDom','sCentro','sAluno','sPag','sMat','sCal'];
const NAVRH=[['painel','Painel','painel'],['lista','Funcionários','lista'],['agenda','Agenda','agenda'],['pag','Salários','pag'],['cand','Candidaturas','cand'],['metas','Objectivos','meta']];
const NAVCOM=[['cPainel','Painel','painel'],['sColegios','Colégios e parcerias','escola'],['cFunil','Funil de parcerias','lista'],['oCal','Objectivos','meta']];
const NAVTES=[['tResumo','Resumo','painel'],['tEntradas','Entradas','pag'],['tSaidas','Saídas','caixa'],['oCal','Objectivos','meta']];
const NAVGER=[['dMod','Modalidades','lista'],['sPag','Pagamentos','pag'],['dCal','Calendário','cal'],['oCal','Objectivos','meta']];
const NAVSEC=[['sCentro','Alunos e turmas','estrela'],['sCal','Calendário','cal'],['sMat','Materiais','caixa'],['sPag','Pagamentos','pag'],['oCal','Objectivos','meta']];
function viewNav(){
  const v=S.view;
  if(v==='perfil')return S.perfil==='com'?'perfil':'lista';if(v==='candidato')return 'cand';if(v==='reuniao'||v==='reunioes'||v==='melhor')return 'painel';
  if(S.area==='ger'&&['sDom','sCentro','sColegios','sCliente','sAluno'].includes(v))return 'dMod';
  if(v==='sCliente')return 'sColegios';
  if(v==='sAluno'){const a=S.alunos[S.aid];return a?.tipo==='domicilio'?'sDom':a?.tipo==='centro'?'sCentro':'sColegios'}
  return v;
}
const NIVEIS=['Iniciante','Intermédio','Avançado'],TIPOA={domicilio:'Ao domicílio',centro:'CAD Centro',colegio:'Colégio'};
const norm=t=>String(t||'').trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const porNome=(a,b)=>String(a.nome).localeCompare(String(b.nome),'pt');
const saveCli=c=>{const {id,...d}=c;return write('clientes',id,d)};
const saveAl=a=>{const {id,...d}=a;return write('alunos',id,d)};
const saveMat=m=>{const {id,...d}=m;return write('materiais',id,d)};
const saveAct=a=>{const {id,...d}=a;return write('actividades',id,d)};
const listaCli=()=>Object.values(S.clientes).filter(c=>!c.centro).sort(porNome);
const centroDoc=()=>S.clientes['centro-cad']||{id:'centro-cad',centro:true,nome:'CAD Centro',turmas:[],cal:{}};
const cliDe=b=>b&&b.dataset&&b.dataset.c==='centro'?centroDoc():S.clientes[S.cid];
const listaAl=(f=()=>true)=>Object.values(S.alunos).filter(f).sort(porNome);
const alunosDoCli=id=>listaAl(a=>a.clienteId===id);
const vezes=a=>+a.vezesSem||(a.dias||[]).length;
const valorAluno=(a,mes)=>a.tipo==='centro'?(+a.valorManual||(vezes(a)?+S.precos[Math.min(3,vezes(a))]||0:0)):(a.tipo==='domicilio'&&a.base==='aula'&&mes?cent((+a.valor||0)*aulasAluno(a,mes).filter(x=>x.estado!=='cancelada').length):(+a.valor||0));
function aulasAluno(a,mes){
  const [y,m]=mes.split('-').map(Number),n=new Date(y,m,0).getDate(),cal=a.cal||{},out=[];
  for(let d=1;d<=n;d++){const iso=`${mes}-${String(d).padStart(2,'0')}`,prev=(a.dias||[]).includes(DIAS[(new Date(y,m-1,d).getDay()+6)%7])&&(!a.inicio||iso>=a.inicio),e=cal[iso];
    if(prev)out.push({data:iso,estado:e==='dada'||e==='cancelada'?e:'prevista'});else if(e==='extra')out.push({data:iso,estado:'extra'})}
  return out;
}
function aulasTurma(c,t,mes){
  const [y,m]=mes.split('-').map(Number),n=new Date(y,m,0).getDate(),ini=t.inicio||c.dPrimeira||'',out=[];
  for(let d=1;d<=n;d++){const iso=`${mes}-${String(d).padStart(2,'0')}`;
    if(!(t.dias||[]).includes(DIAS[(new Date(y,m-1,d).getDay()+6)%7]))continue;
    if((ini&&iso<ini)||(t.ate&&iso>t.ate))continue;
    out.push({data:iso,estado:(c.cal||{})[iso+'|'+t.id]||'prevista'})}
  return out;
}
const nAulasT=(c,t,mes)=>aulasTurma(c,t,mes).filter(x=>x.estado!=='cancelada').length;
const ESTA={prevista:['at','Prevista'],dada:['ok','Dada'],cancelada:['fa','Cancelada'],extra:['ju','Extra']};
function gridMes(mes,fn,mais){
  const [a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate(),ini=(new Date(a,m-1,1).getDay()+6)%7,hj=hoje(),cel=[];
  for(let i=0;i<ini;i++)cel.push('<div class="cd vz"></div>');
  for(let d=1;d<=n;d++){const iso=`${mes}-${String(d).padStart(2,'0')}`;cel.push(`<div class="cd ${iso===hj?'hoje':''}"><div class="row between" style="flex-wrap:nowrap"><span class="dn">${d}</span>${mais?`<button class="x2b" data-a="${mais}" data-d="${iso}" aria-label="Aula extra em ${d}">+</button>`:''}</div>${fn(iso)}</div>`)}
  while(cel.length%7)cel.push('<div class="cd vz"></div>');
  return `<div class="cal7">${DIAS.map(d=>`<div class="ch">${d.slice(0,3)}</div>`).join('')}${cel.join('')}</div><div class="legenda">${Object.values(ESTA).map(([c,n])=>`<span class="pill ${c}">${n}</span>`).join('')}</div>`;
}
const tempoPratica=d=>{if(!d)return '—';const h=hoje();let m=(+h.slice(0,4)-+d.slice(0,4))*12+(+h.slice(5,7)-+d.slice(5,7));if(h.slice(8)<d.slice(8))m--;m=Math.max(0,m);const a=Math.floor(m/12),r=m%12;return a?`${a} ano(s)${r?' e '+r+' mês(es)':''}`:`${r} mês(es)`};
const idadeTxt=d=>{const a=anos(d);return a==null?'—':a+' anos'};
const diasTxt=a=>(a.dias||[]).map(d=>d.slice(0,3)).join(', ')||'—';
/* pagamentos */
const pagDoc=mes=>S.pagos[mes]||{itens:{},custos:[]};
const pagoDe=(mes,id)=>pagDoc(mes).itens?.[id];
function mudaPag(mes,fn){const d=clone(S.pagos[mes]||{itens:{},custos:[]});delete d.id;d.itens??={};d.custos??=[];fn(d);return write('pagos',mes,d)}
const vencDia=e=>+e.diaPag||+S.venc||10;
function estadoPag(mes,e){if(pagoDe(mes,e.id))return 'pago';const h=hoje(),m=h.slice(0,7);if(mes<m||(mes===m&&+h.slice(8)>vencDia(e)))return 'atraso';return 'pendente'}
const pillP={pago:['ok','Pago'],atraso:['fa','Em atraso'],pendente:['pr','Por pagar']};
const TIPOPAG={fixo:'Valor fixo por mês',aluno:'Por aluno',aula:'Por aula',turma:'Cada turma tem o seu valor'};
const contaDias=(mes,dias)=>{const [a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate();let c=0;for(let d=1;d<=n;d++)if((dias||[]).includes(DIAS[(new Date(a,m-1,d).getDay()+6)%7]))c++;return c};
const valorTurma=(t,mes,c)=>{const v=+t.valor||0,b=t.base||'mes';return cent(b==='aluno'?v*(+t.nAlunos||(t.alunos||[]).length):b==='aula'?v*(c?nAulasT(c,t,mes):contaDias(mes,t.dias)):v)};
const diasCli=c=>[...new Set([...(c.turmas||[]).flatMap(t=>t.dias||[]),...locaisDe(c).flatMap(([f,l])=>l.dias||[])])];
function valorCli(c,mes){
  const tp=c.tipoPag||'fixo',v=+c.valor||0;
  if(tp==='turma')return cent((c.turmas||[]).reduce((t,x)=>t+valorTurma(x,mes,c),0));
  if(tp==='aluno')return cent(v*(+c.totalAlunos||alunosDoCli(c.id).length));
  if(tp==='aula')return cent(v*((c.turmas||[]).length?(c.turmas||[]).reduce((t,x)=>t+nAulasT(c,x,mes),0):contaDias(mes,diasCli(c))));
  return cent(v);
}
const descPag=c=>{const tp=c.tipoPag||'fixo',v=+c.valor||0;return tp==='turma'?'Soma das turmas':tp==='aluno'?`${money(v)} por aluno`:tp==='aula'?`${money(v)} por aula`:'Valor fixo por mês'};
const FASES=['Prospecção','Em negociação','Aula experimental','Parceria fechada','Perdida'],TIPOH=['Chamada','Reunião','Visita','Carta / e-mail','Aula experimental','Outro'];
const DATASC=[['dContacto','Primeiro contacto'],['dCarta','Primeira carta enviada'],['dExp','Aula experimental'],['dPrimeira','Primeira aula'],['inicio','Início da parceria'],['dContrato','Assinatura do contrato'],['dFim','Fim do contrato']];
const diasAte=d=>d?Math.round((new Date(d+'T12:00')-new Date(hoje()+'T12:00'))/864e5):null;
function linhasPag(mes){
  const r=[];
  listaCli().filter(c=>c.estado!=='Inactivo'&&(!c.inicio||c.inicio.slice(0,7)<=mes)).forEach(c=>r.push({id:c.id,tipo:'colegio',nome:c.nome,valor:valorCli(c,mes),vezes:0,dias:[],e:c}));
  listaAl(a=>a.tipo!=='colegio'&&a.estado!=='Inactivo'&&(!a.inicio||a.inicio.slice(0,7)<=mes)).forEach(a=>r.push({id:a.id,tipo:a.tipo,nome:a.nome,valor:valorAluno(a,mes),vezes:vezes(a),dias:a.dias||[],e:a}));
  return r;
}
const locaisCentro=()=>lista().flatMap(f=>(f.locais||[]).filter(l=>l.tipo==='Centro CAD'&&l.estado!=='Inactivo'&&!l.incluido).map(l=>[f,l]));
const saveTes=e=>{const {id,...d}=e;return write('tesouraria',id,d)};
const tesMes=(mes,tipo)=>Object.values(S.tes).filter(e=>e.data&&e.data.startsWith(mes)&&(!tipo||e.tipo===tipo)).sort((a,b)=>a.data.localeCompare(b.data));
const inscPreco=()=>S.inscricao==null?10000:+S.inscricao;
const somaT=(l,f)=>cent(l.reduce((t,e)=>t+f(e),0));
const parc=()=>({on:true,nome:'Leonardo da Vinci',pct:40,base:'liquido',...(S.parc||{})});
function resumoMes(mes){
  const L=linhasPag(mes),G={colegio:{prev:0,rec:0},domicilio:{prev:0,rec:0},centro:{prev:0,rec:0}};let prev=0,rec=0,atr=0,nAtr=0;
  L.forEach(x=>{prev+=x.valor;const p=pagoDe(mes,x.id),g=G[x.tipo];g.prev+=x.valor;if(p){const v=+p.valor||x.valor;rec+=v;g.rec+=v}else if(estadoPag(mes,x.e)==='atraso'){atr+=x.valor;nAtr++}});
  Object.values(G).forEach(g=>{g.prev=cent(g.prev);g.rec=cent(g.rec)});
  const TI=tesMes(mes,'inscricao'),TU=tesMes(mes,'uniforme'),TE=tesMes(mes,'evento'),TM=tesMes(mes,'material');
  const ins=somaT(TI,e=>+e.valor||0),insCentro=somaT(TI.filter(e=>e.al!=='domicilio'),e=>+e.valor||0),uniR=somaT(TU,e=>(+e.qtd||0)*(+e.preco||0)),uniC=somaT(TU,e=>(+e.qtd||0)*(+e.custo||0)),evR=somaT(TE,e=>+e.receita||0),evC=somaT(TE,e=>+e.custo||0),mat=somaT(TM,e=>+e.valor||0);
  const extraR=cent(ins+uniR+evR),extraC=cent(uniC+evC+mat);
  const sal=cent(lista().reduce((t,f)=>{const x=total(f,mes,'final');return t+x.bruto-x.desc+x.extra},0));
  const salCol=cent(listaCli().filter(c=>c.estado!=='Inactivo').reduce((t,c)=>t+lucroCli(c,mes).custo,0));
  const salCentro=cent(locaisCentro().reduce((t,[f,l])=>t+calc(f,l,mes,'final').sal,0));
  const outros=cent((pagDoc(mes).custos||[]).reduce((t,c)=>t+(+c.valor||0),0));
  const P=parc(),cB=cent(G.centro.rec+insCentro),cBP=cent(G.centro.prev+insCentro),bR=P.base==='bruto'?cB:Math.max(0,cB-salCentro),bP=P.base==='bruto'?cBP:Math.max(0,cBP-salCentro);
  const pr=P.on?cent(bR*(+P.pct||0)/100):0,pp=P.on?cent(bP*(+P.pct||0)/100):0;
  return {L,G,prev:cent(prev),rec:cent(rec),falta:cent(prev-rec),atr:cent(atr),nAtr,sal,salCol,salCentro,salOutros:cent(sal-salCol-salCentro),outros,parc:pr,parcPrev:pp,parcBase:cent(bR),cB,ins,insCentro,uniR,uniC,evR,evC,mat,extraR,extraC,entradas:cent(rec+extraR),custo:cent(sal+outros+pr+extraC),lucro:cent(rec+extraR-sal-outros-pr-extraC),lucroPrev:cent(prev+extraR-sal-outros-pp-extraC)};
}
const locaisDe=c=>lista().flatMap(f=>(f.locais||[]).filter(l=>norm(l.instituicao)===norm(c.nome)&&l.estado!=='Inactivo').map(l=>[f,l]));
function lucroCli(c,mes){
  const L=locaisDe(c),custo=cent(L.reduce((t,[f,l])=>t+(l.incluido?0:calc(f,l,mes,'final').sal),0)),valor=valorCli(c,mes);
  return {L,custo,valor,lucro:cent(valor-custo)};
}
const contaPeca=p=>{const a=listaAl(x=>x.estado!=='Inactivo');return {n:a.filter(x=>x.pecas?.[p]).length,t:a.length}};
const stat=(a,b,i)=>`<div class="card stat"><span class="sl">${ic(i,18)} ${a}</span><b>${b}</b></div>`;
const mesNav=(id='sMesIn')=>`<div class="row mesnav"><button data-a="sMesN" data-n="-1" aria-label="Mês anterior">${ic('esq',16)}</button><input type="month" id="${id}" value="${S.sMes}" style="width:auto"><button data-a="sMesN" data-n="1" aria-label="Mês seguinte">${ic('dir',16)}</button><button data-a="sMesHoje">Mês actual</button></div>`;
function secDefHTML(){
  return marcaDefHTML()+coresDefHTML()+centroDefHTML();
}
function centroDefHTML(){
  return `<div class="card stack"><h3>${ic('escola',20)} Secretaria</h3><p class="small mut">Preços do CAD Centro por número de aulas por semana e dia de vencimento das mensalidades.</p>
  <div class="form">${[1,2,3].map(n=>`<label>${n} dia(s) por semana (${esc(S.moeda)})<input type="number" min="0" id="preco${n}" value="${+S.precos[n]||0}"></label>`).join('')}<label>Dia de vencimento (1 a 28)<input type="number" min="1" max="28" id="venc" value="${+S.venc||10}"></label><label>Valores na Secretaria e Tesouraria<select id="ocultar"><option value="0" ${S.ocultar?'':'selected'}>Sempre visíveis</option><option value="1" ${S.ocultar?'selected':''}>Ocultos (mostrar com o olho)</option></select></label><label>Inscrição no Centro (${esc(S.moeda)})<input type="number" min="0" id="inscricao" value="${inscPreco()}"></label></div></div>
  <div class="card stack"><h3>${ic('estrela',20)} Parceiro do CAD Centro</h3><p class="small mut">Parte do lucro do Centro que é entregue ao parceiro. Entra nos custos e baixa o lucro do mês.</p>
  <div class="form"><label>Nome<input id="parcNome" value="${esc(parc().nome)}"></label><label>Percentagem (%)<input type="number" min="0" max="100" step="any" id="parcPct" value="${+parc().pct}"></label><label>Calcular sobre<select id="parcBase"><option value="liquido" ${parc().base==='liquido'?'selected':''}>Lucro líquido (depois dos salários do Centro)</option><option value="bruto" ${parc().base==='bruto'?'selected':''}>Valor bruto recebido no Centro</option></select></label><label>Pagar ao parceiro<select id="parcOn"><option value="1" ${parc().on?'selected':''}>Sim</option><option value="0" ${parc().on?'':'selected'}>Não</option></select></label></div></div>`;
}
/* ---------- Gráficos ---------- */
const MES3=MESES.map(m=>m.slice(0,3));
function dadosGraf(ano){
  const meses=MESES.map((n,i)=>{const m=`${ano}-${String(i+1).padStart(2,'0')}`,r=resumoMes(m);return {m,n:MES3[i],rec:r.rec,prev:r.prev,lucro:r.lucro,lucroPrev:r.lucroPrev}});
  const cols=listaCli().map(c=>{let rec=0,prev=0;meses.forEach(x=>{if(c.estado==='Inactivo'||(c.inicio&&c.inicio.slice(0,7)>x.m))return;prev+=valorCli(c,x.m);const p=pagoDe(x.m,c.id);if(p)rec+=+p.valor||0});return {n:c.nome,rec:cent(rec),prev:cent(prev)}});
  return {meses,cols};
}
function graficosHTML(){
  const ano=S.sAno||hoje().slice(0,4),G=dadosGraf(ano),temRec=G.meses.some(x=>x.rec>0);
  const met=S.gMet||(temRec?'rec':'prev'),k=met==='rec'?'rec':'prev',lk=met==='rec'?'lucro':'lucroPrev';
  const cols=[...G.cols].sort((a,b)=>b[k]-a[k]),mxC=Math.max(1,...cols.map(x=>x[k]));
  const mxM=Math.max(1,...G.meses.map(x=>Math.max(x[k],x[lk]))),melhor=G.meses.reduce((b,x)=>x[lk]>b[lk]?x:b,G.meses[0]);
  const mesL=S.sMes||hoje().slice(0,7),LC=listaCli().filter(c=>c.estado!=='Inactivo').map(c=>({c,l:lucroCli(c,mesL)})).sort((a,b)=>b.l.lucro-a.l.lucro),mxL=Math.max(1,...LC.map(x=>Math.abs(x.l.lucro)));
  const corpo=!ver()?'<p class="mut">Os valores estão ocultos. Carregue no olho para ver os gráficos.</p>':`
  <div class="card"><h3>${ic('escola',20)} Lucro de cada colégio · ${MESES[+mesL.slice(5)-1]}</h3><p class="small mut">Toque no nome para abrir o colégio e ver os restantes dados.</p>${LC.map(({c,l})=>`<div class="bh"><span class="bn"><button class="lk" data-a="abrirCli" data-id="${esc(c.id)}">${esc(c.nome)}</button><small class="mut" style="display:block">paga ${money(l.valor)} · professores ${money(l.custo)}</small></span><div class="bt"><i class="${l.lucro<0?'neg':''}" style="width:${Math.abs(l.lucro)/mxL*100}%;background:${l.lucro<0?'var(--bad,#c0392b)':'var(--green)'}"></i></div><b>${money(l.lucro)}</b></div>`).join('')||'<p class="mut">Sem colégios.</p>'}</div>
  <div class="card"><h3>${ic('escola',20)} Que colégio paga mais (${ano})</h3>${cols.length?cols.map((x,i)=>`<div class="bh"><span class="bn">${i+1}. ${esc(x.n)}</span><div class="bt"><i style="width:${x[k]/mxC*100}%"></i></div><b>${money(x[k])}</b></div>`).join(''):'<p class="mut">Sem colégios.</p>'}</div>
  <div class="card"><h3>${ic('cal',20)} Qual é o melhor mês (${ano})</h3>${melhor[lk]<=0?'<p class="mut">Ainda nenhum mês com lucro neste ano.</p>':`<p class="small">Melhor mês: <b>${MESES[+melhor.m.slice(5)-1]}</b> · lucro ${money(melhor[lk])}</p>`}
  <div class="cols" role="img" aria-label="Valores por mês">${G.meses.map(x=>`<div class="col ${x.m===melhor.m&&x[lk]>0?'best':''}" title="${MESES[+x.m.slice(5)-1]}: ${met==='rec'?'recebido':'previsto'} ${money(x[k])} · lucro ${money(x[lk])}"><div class="cb"><i class="r" style="height:${Math.max(0,x[k])/mxM*100}%"></i><i class="l" style="height:${Math.max(0,x[lk])/mxM*100}%"></i></div><small>${x.n}</small></div>`).join('')}</div>
  <div class="row small"><span class="lg r"></span>${met==='rec'?'Recebido':'Previsto'}<span class="lg l"></span>Lucro (depois de salários e custos)</div></div>`;
  return `<section class="stack"><div class="row between"><h3>${ic('painel',20)} Gráficos</h3>${btnColegio()}</div>
  <div class="row"><button data-a="sAnoN" data-n="-1" aria-label="Ano anterior">${ic('esq',16)}</button><b>${ano}</b><button data-a="sAnoN" data-n="1" aria-label="Ano seguinte">${ic('dir',16)}</button><button class="${met==='rec'?'pri':''}" data-a="gMet" data-v="rec">Recebido</button><button class="${met==='prev'?'pri':''}" data-a="gMet" data-v="prev">Previsto</button></div>${corpo}</section>`;
}
/* ---------- Resumo ---------- */
const CORES=['#ec4f93','#4d8dff','#2fb872','#f0a030'];
const anel=(pct,rot,cor='var(--green)')=>{const r=42,c=2*Math.PI*r,v=Math.max(0,Math.min(1,pct||0));return `<svg class="anel" viewBox="0 0 100 100" role="img" aria-label="${esc(rot)} ${Math.round(v*100)}%"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="12"/><circle cx="50" cy="50" r="${r}" fill="none" stroke="${cor}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${c*v} ${c}" transform="rotate(-90 50 50)"/><text x="50" y="57" text-anchor="middle" font-size="22" font-weight="700" fill="var(--fg)">${Math.round(v*100)}%</text></svg>`};
const rosca=partes=>{const tot=partes.reduce((t,p)=>t+p.v,0),r=36,c=2*Math.PI*r;let off=0;
  return `<svg class="anel" viewBox="0 0 100 100" role="img" aria-label="Origem das entradas"><circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--line)" stroke-width="16"/>${tot?partes.map(p=>{const d=c*p.v/tot,x=`<circle cx="50" cy="50" r="${r}" fill="none" stroke="${p.cor}" stroke-width="16" stroke-dasharray="${d} ${c-d}" stroke-dashoffset="${-off}" transform="rotate(-90 50 50)"/>`;off+=d;return x}).join(''):''}</svg>`};
function anivs(){
  const h=new Date(hoje()+'T12:00'),r=[];
  listaAl(a=>a.estado!=='Inactivo'&&a.nascimento).forEach(a=>{const [y,m,d]=a.nascimento.split('-').map(Number);let n=new Date(h.getFullYear(),m-1,d,12);if(n<h&&n.toDateString()!==h.toDateString())n=new Date(h.getFullYear()+1,m-1,d,12);const dias=Math.round((n-h)/864e5);if(dias<=14)r.push({a,dias,idade:n.getFullYear()-y})});
  return r.sort((p,q)=>p.dias-q.dias);
}
function painelHoje(r,mes){
  const hj=hoje(),aulas=[],cc=centroDoc();
  [...listaCli().filter(c=>c.estado!=='Inactivo').map(c=>[c,c.nome]),[cc,'CAD Centro']].forEach(([c,nome])=>(c.turmas||[]).forEach(t=>aulasTurma(c,t,mes).filter(x=>x.data===hj).forEach(x=>aulas.push({h:t.hora||'',t:t.nome,s:nome+(S.funcs[t.prof]?' · '+S.funcs[t.prof].nome:''),e:x.estado}))));
  listaAl(a=>a.tipo==='domicilio'&&a.estado!=='Inactivo').forEach(a=>aulasAluno(a,mes).filter(x=>x.data===hj).forEach(x=>aulas.push({h:a.hora||'',t:a.nome,s:'Ao domicílio'+(S.funcs[a.professor]?' · '+S.funcs[a.professor].nome:''),e:x.estado})));
  aulas.sort((p,q)=>p.h.localeCompare(q.h));
  const atr=r.L.filter(x=>!pagoDe(mes,x.id)&&estadoPag(mes,x.e)==='atraso').sort((p,q)=>q.valor-p.valor).slice(0,5),an=anivs(),pc=r.prev?r.rec/r.prev:0;
  const partes=[['Colégios',r.G.colegio.rec],['Ao domicílio',r.G.domicilio.rec],['CAD Centro',r.G.centro.rec],['Inscrições, uniformes, eventos',r.extraR]].map(([n,v],i)=>({n,v,cor:CORES[i]}));
  const hh=new Date().getHours(),sauda=hh<12?'Bom dia':hh<19?'Boa tarde':'Boa noite';
  return `<div class="heroP" ${bannerSrc()?`style="background-image:linear-gradient(110deg,rgba(255,255,255,.93),rgba(255,255,255,.8)),url('${esc(bannerSrc())}')"`:''}><div class="quem">${logoHTML('logo g')}<div><h2>${sauda}!</h2><div class="mut">${diaSemana(hj)}, ${dataPT(hj)} · ${aulas.length} aula(s) hoje</div></div></div>
   <div class="row"><button class="pri" data-a="novaInsc">${ic('mais',16)} Nova inscrição</button><button data-a="ir" data-v="sPag">${ic('pag',16)} Pagamentos</button><button data-a="ir" data-v="sCal">${ic('cal',16)} Calendário</button><button data-a="novaCompra">${ic('shirt',16)} Compra de material</button></div></div>
  <div class="triplo">
   <div class="card visual"><h3>Mensalidades recebidas</h3>${anel(pc,'Recebido','var(--green)')}<p class="small mut">${oculto(money(r.rec))} de ${oculto(money(r.prev))}</p></div>
   <div class="card visual"><h3>De onde vem o dinheiro</h3>${rosca(partes)}<ul class="leg">${partes.map(p=>`<li><i style="background:${p.cor}"></i>${p.n} · ${oculto(money(p.v))}</li>`).join('')}</ul></div>
   <div class="card visual"><h3>Aulas de hoje</h3>${aulas.length?aulas.slice(0,6).map(a=>`<div class="obj"><div><b>${esc(a.h)}</b> ${esc(a.t)}<div class="small mut">${esc(a.s)}</div></div><span class="pill ${ESTA[a.e]?.[0]||'at'}">${ESTA[a.e]?.[1]||''}</span></div>`).join(''):'<p class="mut">Sem aulas marcadas para hoje.</p>'}</div>
  </div>
  <div class="duplo">
   <div class="card"><h3>${ic('alert',20)} Quem deve</h3>${atr.map(x=>`<div class="obj"><div class="quem">${avatar(x.e)}<div><button class="lk" data-a="${x.tipo==='colegio'?'abrirCli':'abrirAluno'}" data-id="${esc(x.id)}">${esc(x.nome)}</button><div class="small mut">${TIPOA[x.tipo]} · vence dia ${vencDia(x.e)}</div></div></div><div class="row"><b>${oculto(money(x.valor))}</b><button data-a="cobrar" data-id="${esc(x.id)}" data-m="${mes}" aria-label="Cobrar por WhatsApp">${ic('whats',15)}</button></div></div>`).join('')||'<p class="ok">Ninguém em atraso. 🎉</p>'}</div>
   <div class="card"><h3>${ic('estrela',20)} Aniversários (14 dias)</h3>${an.map(x=>`<div class="obj"><div class="quem">${avatar(x.a)}<div><button class="lk" data-a="abrirAluno" data-id="${esc(x.a.id)}">${esc(x.a.nome)}</button><div class="small mut">faz ${x.idade} anos</div></div></div><span class="pill ${x.dias===0?'ok':'at'}">${x.dias===0?'hoje':'em '+x.dias+' dia(s)'}</span></div>`).join('')||'<p class="mut">Nenhum aniversário nos próximos dias.</p>'}</div>
  </div>`;
}
function vSPainel(){
  const mes=hoje().slice(0,7),r=resumoMes(mes),cs=listaCli().filter(c=>c.estado!=='Inactivo'),al=listaAl(a=>a.estado!=='Inactivo'),n=t=>al.filter(a=>a.tipo===t).length;
  const L=r.L.filter(x=>x.tipo!=='centro'),prev=cent(L.reduce((t,x)=>t+x.valor,0)),rec=cent(r.G.colegio.rec+r.G.domicilio.rec),atr=L.filter(x=>!pagoDe(mes,x.id)&&estadoPag(mes,x.e)==='atraso').sort((a,b)=>b.valor-a.valor);
  return `<div class="row between"><h2>${ic('painel',28)} Resumo geral</h2><button data-a="importRH">${ic('down',16)} Importar do RH</button></div>
  <div class="stats">${stat('Colégios',cs.length,'escola')}${stat('Alunos nos colégios',n('colegio'),'lista')}${stat('Ao domicílio',n('domicilio'),'casa')}</div>
  <div class="stats">${stat('Previsto este mês',oculto(money(prev)),'agenda')}${stat('Recebido',oculto(money(rec)),'check')}${stat('Em falta',oculto(money(cent(prev-rec))),'alert')}</div>
  <section class="card stack"><h3>${ic('alert',20)} Quem deve este mês</h3>${atr.length?atr.slice(0,8).map(x=>`<div class="obj"><div><button class="lk" data-a="${x.tipo==='colegio'?'abrirCli':'abrirAluno'}" data-id="${esc(x.id)}">${esc(x.nome)}</button><div class="small mut">${esc(TIPOA[x.tipo])} · vence dia ${vencDia(x.e)}</div></div><span class="val">${oculto(money(x.valor))}</span></div>`).join('')+(atr.length>8?`<p class="small mut">e mais ${atr.length-8}…</p>`:''):'<p class="mut">Ninguém em atraso.</p>'}<div><button data-a="ir" data-v="sPag">Ver pagamentos</button></div></section>`;
}



function conflitos(){
  const out=[],by={};
  Object.values(S.alunos).forEach(a=>{(by[norm(a.nome)]??=[]).push(a)});
  for(const l of Object.values(by))if(l.length>1){const n=[...new Set(l.map(x=>x.nascimento||'').filter(Boolean))];if(n.length>1)out.push(`O aluno “${l[0].nome}” aparece ${l.length} vezes com datas de nascimento diferentes: ${n.map(dataPT).join(' / ')}. A idade tem de ser a mesma em todo o lado.`)}
  [...Object.values(S.clientes)].forEach(c=>(c.turmas||[]).forEach(t=>{if(t.prof&&!S.funcs[t.prof])out.push(`A turma “${t.nome}” (${c.nome}) tem um professor que já não existe.`);(t.alunos||[]).forEach(i=>{if(!S.alunos[i])out.push(`A turma “${t.nome}” (${c.nome}) refere um aluno que não existe.`)})}));
  Object.values(S.alunos).forEach(a=>{if(a.professor&&!S.funcs[a.professor])out.push(`O aluno “${a.nome}” tem um professor que já não existe.`)});
  return out;
}
function chkAluno(nome,nasc,ign){
  const ns=norm(nome),l=Object.values(S.alunos).filter(x=>x.id!==ign&&norm(x.nome)===ns);
  const dif=l.find(x=>nasc&&x.nascimento&&x.nascimento!==nasc);
  if(dif)return {err:`Conflito: já existe o aluno “${dif.nome}” com nascimento ${dataPT(dif.nascimento)} e você indicou ${dataPT(nasc)}. A idade tem de ser a mesma em todos os locais. Corrija a data ou, se são pessoas diferentes, acrescente um apelido.`};
  return {ex:l[0]||null};
}
/* =====================  PERFIS (demonstração, sem segurança real)  ===================== */
const PERFIS={
  adm:{n:'Administração',d:'Acesso a tudo. Edita dados e aprova as edições dos outros.',i:'melhor',areas:['ini','ger','sec','rh','tes','com','def','apr'],ent:['ini','inicio'],cor:'#6d4bd1'},
  rh:{n:'RH',d:'Funcionários, agenda, salários, candidaturas, objectivos e reuniões.',i:'lista',areas:['rh'],ent:['rh','painel'],cor:'#2563eb'},
  com:{n:'Gestor Comercial',d:'Colégios, funil, facturas, o seu calendário de objectivos e o seu perfil.',i:'escola',areas:['com'],ent:['com','cPainel'],cor:'#f08a24'},
  sec:{n:'Secretaria',d:'O Centro CAD: alunos, turmas, calendário, materiais e pagamentos.',i:'casa',areas:['sec'],ent:['sec','sCentro'],cor:'#17a26b'},
  fin:{n:'Finanças',d:'Acompanha as entradas e as saídas.',i:'pag',areas:['tes'],ent:['tes','tResumo'],cor:'#d9a400'},
  prof:{n:'Professor',d:'O seu perfil, os seus alunos e o seu calendário. As edições esperam aprovação.',i:'user',areas:['prof'],ent:['prof','perfil'],cor:'#0e9aa7'}
};
const AREAN={ini:'Início',ger:'Direção',rh:'RH',sec:'Secretaria',tes:'Finanças',com:'Gestor Comercial',def:'Definições',apr:'Aprovações',prof:'O meu perfil'};
const NAVSECR=['sDom','sCentro','sMat','sCal'];
const pendentes=()=>Object.values(S.aprov).filter(a=>a.estado==='Pendente');
function vEntrada(){
  const h=new Date().getHours(),sd=h<12?'Bom dia':h<19?'Boa tarde':'Boa noite',hj=hoje();
  return `<div class="entrada"><section class="ent-hero"><span class="ent-logo">${logoHTML('logo g')}</span><span class="eyebrow">${diaSemana(hj)}, ${dataPT(hj)}</span><h1>${sd}.<br><span>Para onde vamos hoje?</span></h1><p>Escolha a sua área na Companhia de Artes e Desportos.</p></section>
  <div class="perfis">${Object.entries(PERFIS).map(([k,p],n)=>`<button class="pcard" style="--pc:${p.cor};--d:${n*60}ms" data-a="perfil" data-v="${k}"><span class="pic">${ic(p.i,26)}</span><b>${p.n}</b><span class="small mut">${p.d}</span><span class="entra">Entrar ${ic('dir',16)}</span></button>`).join('')}</div>
  <p class="small mut ent-nota">Versão de teste: a separação por perfis é só visual e não protege os dados.</p></div>`;
}
function entrarPerfil(k,fid){
  S.perfil=k;const [ar,vw]=PERFIS[k].ent;S.area=ar;S.view=vw;S.colegio=false;S.tab=k==='prof'?'hoje':'perfil';
  if(k==='prof'||k==='com'){S.profId=fid;S.id=fid}
  document.body.classList.remove('menu');render();scrollTo(0,0);
}
function pedidosHTML(f){
  const l=Object.values(S.aprov).filter(a=>a.func===f.id).sort((a,b)=>b.data.localeCompare(a.data)).slice(0,6);
  if(!l.length)return '';
  const pc={Pendente:'at',Aprovada:'ok',Recusada:'fa'},np=l.filter(a=>a.estado==='Pendente').length;
  return `${np?`<div class="note apv">${ic('clock',16)} <b>${np} alteração(ões) à espera da Administração.</b> Já as vê aqui, a laranja, mas só ficam definitivas depois de aprovadas.</div>`:''}<div class="card stack"><h3>${ic('clock',20)} Os meus pedidos</h3>${l.map(a=>`<div class="obj"><div><b>${esc(a.titulo||a.campos.join(', '))}</b><div class="small mut">${dataPT(a.data.slice(0,10))}</div></div><span class="pill ${pc[a.estado]}">${a.estado==='Pendente'?'À espera de aprovação':a.estado}</span></div>`).join('')}</div>`;
}
const fmtItem=o=>o&&typeof o==='object'?(o.titulo?`${o.titulo} · ${dataPT(o.data)}${o.inicio?' '+o.inicio:''}`:o.instituicao?`${o.instituicao}${o.funcao?' · '+o.funcao:''}`:o.nome||JSON.stringify(o).slice(0,60)):String(o);
const fmtV=v=>v==null||v===''||(Array.isArray(v)&&!v.length)?'<i class="mut">vazio</i>':Array.isArray(v)?v.map(x=>esc(fmtItem(x))).join('<br>'):typeof v==='object'?esc(JSON.stringify(v).slice(0,140)):esc(String(v));
function vApr(){
  const p=pendentes().sort((a,b)=>a.data.localeCompare(b.data)),h=Object.values(S.aprov).filter(a=>a.estado!=='Pendente').sort((a,b)=>(b.decidida||'').localeCompare(a.decidida||'')).slice(0,10);
  const cf=conflitos();
  return `<h2>${ic('check',28)} Aprovações</h2>
  ${cf.length?`<div class="note apv"><b>${ic('alert',16)} Conflitos de dados (${cf.length})</b><ul>${cf.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:''}
  ${p.length?p.map(a=>`<div class="card stack"><div class="row between"><div><h3>${esc(a.por)}</h3><div class="small">${esc(a.titulo||'')}</div><div class="small mut">Pediu em ${dataPT(a.data.slice(0,10))}</div></div><div class="row"><button class="grn" data-a="aprOk" data-id="${esc(a.id)}">Aprovar</button><button class="del" data-a="aprNao" data-id="${esc(a.id)}">Recusar</button></div></div>
  ${a.tipo==='doc'?`<p class="small mut">${a.op==='del'?'Pede para remover.':a.existia?'Pede para alterar o registo existente.':'Pede para criar um novo registo.'} Ao aprovar, as alterações são aplicadas e os campos que a pessoa não vê (valores, por exemplo) mantêm-se.</p>${a.op!=='del'?`<details><summary class="small">Ver o que será gravado</summary><pre class="small" style="white-space:pre-wrap;max-height:240px;overflow:auto">${esc(JSON.stringify(a.dados,null,1).slice(0,3000))}</pre></details>`:''}`:`<div class="scroll"><table><tr><th>Campo</th><th>Antes</th><th>Depois</th></tr>${a.campos.map(k=>`<tr><td>${esc(k)}</td><td>${fmtV((a.antes||{})[k])}</td><td>${fmtV((a.depois||{})[k])}</td></tr>`).join('')}</table></div>`}</div>`).join(''):'<div class="card"><p class="mut">Não há edições à espera de aprovação.</p></div>'}
  ${h.length?`<div class="card stack"><h3>Decididas recentemente</h3>${h.map(a=>`<div class="obj"><div><b>${esc(a.por)}</b><div class="small mut">${a.campos.map(esc).join(', ')}</div></div><span class="pill ${a.estado==='Aprovada'?'ok':'fa'}">${a.estado}</span></div>`).join('')}</div>`:''}`;
}
async function decidirApr(id,ok){
  const a=S.aprov[id];if(!a)return;
  if(a.tipo==='doc'){
    if(ok){const st=S[KEY[a.col]]||{},real=st[a.docId];
      if(a.op==='del'){if(!await write(a.col,a.docId,null))return}
      else{const {id:_i,...m}=fundir(a.col,real?clone(real):null,clone(a.dados));if(!await write(a.col,a.docId,m))return}}
  }else if((a.tipo||'dados')==='aluno'){
    const al=S.alunos[a.alunoId];
    if(ok&&a.novo&&!al){const {id:_i,...n}=clone(a.novo);n.pendente=false;if(!await write('alunos',a.alunoId,n))return;
      const c=a.cliId?(a.cliId==='centro-cad'?centroDoc():S.clientes[a.cliId]):null;
      if(c&&a.turmaId){const x=clone(c),t=(x.turmas||[]).find(y=>y.id===a.turmaId);if(t&&!(t.alunos||[]).includes(a.alunoId)){(t.alunos??=[]).push(a.alunoId);if(!await saveCli(x))return}}
    }else
    if(ok){if(al&&!await saveAl({...clone(al),pendente:false}))return}
    else{
      const c=a.cliId?(a.cliId==='centro-cad'?centroDoc():S.clientes[a.cliId]):null;
      if(c&&a.turmaId){const n=clone(c),t=(n.turmas||[]).find(x=>x.id===a.turmaId);if(t){t.alunos=(t.alunos||[]).filter(i=>i!==a.alunoId);await saveCli(n)}}
      if(!a.ligacao&&al)await write('alunos',a.alunoId,null);
    }
  }else if(ok){const f=S.funcs[a.func];if(f){const n=clone(f);Object.assign(n,a.depois);const {id:fid,...d}=n;if(!await write('funcionarios',fid,d))return}}
  const {id:_,...d}=clone(a);d.estado=ok?'Aprovada':'Recusada';d.decidida=new Date().toISOString();
  await write('aprovacoes',id,d);toast(ok?'Aprovado.':'Recusado.');
}
/* =====================  INÍCIO  ===================== */

/* =====================  DIREÇÃO: calendário único e gráficos  ===================== */
const CATS={dom:['Ao domicílio','#3b82f6'],cen:['Centro','#16a34a'],col:['Colégios','#db2777'],act:['Actividades','#f59e0b'],ger:['Gerais','#8b5cf6'],obj:['Objectivos','#0891b2']};
function eventosDia(d){
  const dia=diaSemana(d),out=[];
  listaAl(a=>a.tipo==='domicilio'&&a.estado!=='Inactivo'&&(a.dias||[]).includes(dia)&&(!a.inicio||a.inicio<=d)).forEach(a=>out.push({c:'dom',ini:a.hora||'',tit:a.nome,sub:[S.funcs[a.professor]?.nome,a.modalidade].filter(Boolean).join(' · '),a:'abrirAluno',id:a.id,q:S.funcs[a.professor]}));
  (centroDoc().turmas||[]).filter(t=>(t.dias||[]).includes(dia)).forEach(t=>out.push({c:'cen',ini:t.hora||'',fim:t.fim||'',tit:t.nome,sub:[S.funcs[t.prof]?.nome,t.modalidade].filter(Boolean).join(' · '),q:S.funcs[t.prof]}));
  listaCli().filter(c=>c.estado!=='Inactivo').forEach(c=>(c.turmas||[]).filter(t=>(t.dias||[]).includes(dia)).forEach(t=>out.push({c:'col',ini:t.hora||'',fim:t.fim||'',tit:c.nome,sub:[t.nome,S.funcs[t.prof]?.nome].filter(Boolean).join(' · '),a:'abrirCli',id:c.id,q:c})));
  Object.values(S.activs).filter(a=>a.data===d).forEach(a=>out.push({c:'act',ini:a.inicio||'',fim:a.fim||'',tit:a.titulo||'Actividade',sub:a.tipo||'',a:'editAct',id:a.id}));
  lista().forEach(f=>(f.agenda||[]).filter(e=>e.data===d).forEach(e=>out.push({c:'ger',ini:e.inicio||'',fim:e.fim||'',tit:e.titulo,sub:[e.tipo,f.nome].filter(Boolean).join(' · '),q:f})));
  Object.values(S.metas).forEach(m=>{(m.tarefas||[]).filter(t=>t.data===d&&!t.act).forEach(t=>out.push({c:'obj',ini:t.inicio||'',tit:t.texto,sub:m.titulo}));if(m.fim===d&&m.estado!=='Concluída')out.push({c:'obj',ini:'',tit:'Termina: '+m.titulo,sub:m.estado||''})});
  Object.values(S.objs).filter(o=>o.data===d&&!o.pend).forEach(o=>out.push({c:'obj',ini:o.hora||'',tit:o.texto,sub:[OCAT[o.cat]?.[0],S.funcs[o.func]?.nome].filter(Boolean).join(' · '),q:S.funcs[o.func]}));
  return out.sort((a,b)=>(a.ini||'00').localeCompare(b.ini||'00')||a.tit.localeCompare(b.tit));
}
function vDCal(permit){
  const hj=hoje(),vis=S.dcV||'sem',d=S.dcD||hj,off=S.dcOff||{},CT=Object.entries(CATS).filter(([k])=>!permit||permit.includes(k));
  let ini,fim,rot;
  if(vis==='dia'){ini=fim=d;rot=`${diaSemana(d)}, ${dataPT(d)}`}
  else if(vis==='sem'){ini=iniSemana(d);fim=somaDias(ini,6);rot=`${dataPT(ini)} – ${dataPT(fim)}`}
  else{const [a,m]=d.split('-').map(Number);ini=`${d.slice(0,7)}-01`;fim=`${d.slice(0,7)}-${String(new Date(a,m,0).getDate()).padStart(2,'0')}`;rot=`${MESES[m-1]} ${a}`}
  const dias=[];for(let x=ini;x<=fim;x=somaDias(x,1))dias.push(x);
  const mp=Object.fromEntries(dias.map(x=>[x,eventosDia(x).filter(e=>!off[e.c]&&(!permit||permit.includes(e.c)))]));
  const chip=e=>`<button class="chip dc" style="--c:${CATS[e.c][1]}" data-a="dcDia" data-d="${e.d}" title="${esc((e.ini?e.ini+' · ':'')+e.tit)}">${e.ini?`<b>${esc(e.ini)}</b> `:''}<span class="cn">${esc(e.tit)}</span></button>`;
  const lin=e=>`<div class="dcl" style="--c:${CATS[e.c][1]}"><div class="dch">${e.ini?`<b>${esc(e.ini)}</b>${e.fim?`<span>${esc(e.fim)}</span>`:''}`:'<span>Dia<br>todo</span>'}</div>${e.q?avatar(e.q):''}<div class="dci"><b>${esc(e.tit)}</b><div class="small mut">${esc(CATS[e.c][0])}${e.sub?' · '+esc(e.sub):''}</div></div>${e.a?`<button data-a="${e.a}" data-id="${esc(e.id)}">Abrir</button>`:''}</div>`;
  let corpo;
  if(vis==='dia')corpo=mp[d].length?`<div class="dclist">${mp[d].map(lin).join('')}</div>`:'<p class="mut">Nada marcado para este dia.</p>';
  else if(vis==='sem')corpo=`<div class="agsem">${dias.map(x=>`<div class="agcol ${x===hj?'hoje':''}"><button class="agh" data-a="dcDia" data-d="${x}"><span>${diaSemana(x).slice(0,3)}</span> <b>${x.slice(8)}</b></button>${mp[x].map(e=>chip({...e,d:x})).join('')||'<span class="small mut agvz">—</span>'}</div>`).join('')}</div>`;
  else{const pri=(new Date(ini+'T12:00:00').getDay()+6)%7,cel=[];for(let i=0;i<pri;i++)cel.push('<div class="cd vz"></div>');
    for(const x of dias){const l=mp[x];cel.push(`<div class="cd ${x===hj?'hoje':''}"><button class="dn agdn" data-a="dcDia" data-d="${x}">${+x.slice(8)}</button>${l.slice(0,3).map(e=>chip({...e,d:x})).join('')}${l.length>3?`<button class="chip mais" data-a="dcDia" data-d="${x}">+${l.length-3}</button>`:''}</div>`)}
    while(cel.length%7)cel.push('<div class="cd vz"></div>');corpo=`<div class="cal7">${DIAS.map(n=>`<div class="ch">${n.slice(0,3)}</div>`).join('')}${cel.join('')}</div>`}
  return `<div class="row between"><h2>${ic('cal',28)} ${permit?'Calendário do Centro':'Calendário'}</h2><button class="pri" data-a="novaAct" data-data="${vis==='dia'?d:hj}">${ic('mais',16)} Actividade</button></div>
  <div class="row between agbar"><div class="seg" role="group" aria-label="Ver por">${[['dia','Dia'],['sem','Semana'],['mes','Mês']].map(([k,n])=>`<button class="${vis===k?'on':''}" data-a="dcV" data-v="${k}" aria-pressed="${vis===k}">${n}</button>`).join('')}</div>
   <div class="row dianav"><button data-a="dcNav" data-n="-1" aria-label="Anterior">${ic('esq',16)}</button><button data-a="dcHoje">Hoje</button><button data-a="dcNav" data-n="1" aria-label="Seguinte">${ic('dir',16)}</button><strong class="aglabel">${esc(rot)}</strong></div></div>
  <div class="row filtros">${CT.map(([k,[n,c]])=>`<button class="fch ${off[k]?'':'on'}" style="--c:${c}" data-a="dcF" data-v="${k}" aria-pressed="${!off[k]}"><i></i>${n}</button>`).join('')}</div>
  ${corpo}`;
}
function barras(titulo,sub,labels,series,fmt){
  fmt=fmt||(v=>v);const W=640,H=190,pl=40,pb=24,pt=10,n=labels.length,bw=(W-pl)/n,max=Math.max(1,...labels.map((_,i)=>series.reduce((t,x)=>t+Math.max(0,x.v[i]||0),0)));
  const nice=m=>{const p=Math.pow(10,Math.floor(Math.log10(m))),f=m/p;return (f<=1?1:f<=2?2:f<=5?5:10)*p},top=nice(max);
  const y=v=>pt+(H-pt-pb)*(1-v/top);
  const grelha=(top<4?[0,1]:[0,.5,1]).map(f=>`<line x1="${pl}" x2="${W}" y1="${y(top*f)}" y2="${y(top*f)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(top*f)+4}" text-anchor="end" font-size="10" fill="var(--mut)">${fmt(Math.round(top*f))}</text>`).join('');
  const bars=labels.map((l,i)=>{let acc=0;const w=Math.min(26,bw*.6),x=pl+i*bw+(bw-w)/2;return series.map(sr=>{const v=Math.max(0,sr.v[i]||0),h=(H-pt-pb)*v/top,yy=y(acc+v);acc+=v;return v?`<rect x="${x}" y="${yy}" width="${w}" height="${h}" rx="3" fill="${sr.c}"><title>${esc(l)} · ${esc(sr.n)}: ${esc(String(fmt(v)))}</title></rect>`:''}).join('')+`<text x="${x+w/2}" y="${H-8}" text-anchor="middle" font-size="10" fill="var(--mut)">${esc(l)}</text>`}).join('');
  return `<div class="card grafc"><h3>${titulo}</h3><p class="small mut">${sub}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(titulo)}" style="width:100%;height:auto">${grelha}${bars}</svg>${series.length>1?`<div class="legenda">${series.map(x=>`<span class="modtag" style="--c:${x.c}"><i style="background:${x.c}"></i>${esc(x.n)}</span>`).join('')}</div>`:''}</div>`;
}
function dadosAno(ano){
  const out=[];
  for(let i=0;i<12;i++){
    const mes=`${ano}-${String(i+1).padStart(2,'0')}`,fim=`${mes}-31`,r=resumoMes(mes);
    const novos={colegio:0,domicilio:0,centro:0};listaAl().forEach(a=>{if((a.inicio||'').slice(0,7)===mes&&novos[a.tipo]!==undefined)novos[a.tipo]++});
    const activos=listaAl(a=>a.estado!=='Inactivo'&&(!a.inicio||a.inicio<=fim)).length;
    let aulas={dom:0,cen:0,col:0};const n=new Date(ano,i+1,0).getDate();
    for(let d=1;d<=n;d++){const x=`${mes}-${String(d).padStart(2,'0')}`;for(const e of eventosDia(x))if(aulas[e.c]!==undefined)aulas[e.c]++}
    out.push({mes,lab:MESES[i].slice(0,3),novos,activos,aulas,entradas:r.entradas||0,lucro:r.lucro||0});
  }
  return out;
}
function vDGraf(){
  const ano=+S.gAno||+hoje().slice(0,4),D=dadosAno(ano),L=D.map(x=>x.lab);
  const mi=D.findIndex(x=>x.mes===hoje().slice(0,7)),prev=mi>0?D[mi-1]:null,cur=mi>=0?D[mi]:null;
  const delta=(a,b)=>b===undefined||b===null?'':(a-b>0?`<span class="ok">▲ ${a-b}</span>`:a-b<0?`<span class="bad">▼ ${Math.abs(a-b)}</span>`:'<span class="mut">=</span>');
  const nv=x=>x.novos.colegio+x.novos.domicilio+x.novos.centro,au=x=>x.aulas.dom+x.aulas.cen+x.aulas.col;
  return `<div class="row between"><h2>${ic('painel',28)} Gráficos</h2><div class="row dianav"><button data-a="gAno" data-n="-1" aria-label="Ano anterior">${ic('esq',16)}</button><strong class="aglabel">${ano}</strong><button data-a="gAno" data-n="1" aria-label="Ano seguinte">${ic('dir',16)}</button></div></div>
  ${cur?`<div class="stats">${stat('Alunos activos',cur.activos+' '+delta(cur.activos,prev?.activos),'lista')}${stat('Novos alunos este mês',nv(cur)+' '+delta(nv(cur),prev&&nv(prev)),'user')}${stat('Aulas previstas este mês',au(cur)+' '+delta(au(cur),prev&&au(prev)),'agenda')}${stat('Lucro este mês',oculto(money(cur.lucro)),'check')}</div>`:''}
  <div class="grafs">${pizza('Alunos novos por mês (pizza)','Que parte dos alunos do ano entrou em cada mês',D.map(x=>({n:x.lab,v:nv(x)})))}${barras('Alunos novos por mês','Quantos alunos entraram em cada mês, por tipo',L,[{n:'Colégios',c:CATS.col[1],v:D.map(x=>x.novos.colegio)},{n:'Ao domicílio',c:CATS.dom[1],v:D.map(x=>x.novos.domicilio)},{n:'Centro',c:CATS.cen[1],v:D.map(x=>x.novos.centro)}])}
  ${barras('Alunos activos','Total de alunos no fim de cada mês',L,[{n:'Alunos',c:'#6d4bd1',v:D.map(x=>x.activos)}])}
  ${barras('Aulas por mês','Aulas previstas nos horários',L,[{n:'Colégios',c:CATS.col[1],v:D.map(x=>x.aulas.col)},{n:'Ao domicílio',c:CATS.dom[1],v:D.map(x=>x.aulas.dom)},{n:'Centro',c:CATS.cen[1],v:D.map(x=>x.aulas.cen)}])}
  ${ver()?linha('Entradas e lucro','Dinheiro que entrou e o que ficou',L,[{n:'Entradas',c:'#16a34a',v:D.map(x=>x.entradas)},{n:'Lucro',c:'#f59e0b',v:D.map(x=>x.lucro)}],k1):''}</div>`;
}
function vInicio(){
  const hj=hoje(),mes=hj.slice(0,7),r=resumoMes(mes),fs=activos(),al=listaAl(a=>a.estado!=='Inactivo'),n=t=>al.filter(a=>a.tipo===t).length;
  const atrL=r.L.filter(x=>!pagoDe(mes,x.id)&&estadoPag(mes,x.e)==='atraso'),porPagar=fs.filter(f=>!mensal(f,'pago',mes)).length;
  const cf=S.perfil==='adm'?conflitos().length:0,npd=Object.values(S.aprov).filter(a=>a.estado==='Pendente').length;
  const faltas=lista().flatMap(f=>regsDe(f.id)).filter(x=>x.data.startsWith(mes)&&(x.estado==='falta'||x.estado==='justificada')).length;
  const ms=Object.values(S.metas).filter(m=>m.estado!=='Concluída').length,cs=listaCli().filter(c=>c.estado!=='Inactivo').length;
  const nAt=l=>atrL.filter(x=>l.includes(x.tipo)).length;
  const tab=(tit,ico,linhas,ar,v)=>`<section class="card tabarea"><div class="row between"><h3>${ic(ico,20)} ${tit}</h3><button data-a="irA" data-ar="${ar}" data-v="${v}">Abrir</button></div><table class="resumo">${linhas.map(([a,b])=>`<tr><td>${a}</td><td class="n"><b>${b}</b></td></tr>`).join('')}</table></section>`;
  return `<h2>${ic('painel',28)} Início</h2>
  ${cf||npd?`<div class="note apv">${npd?`<b>${npd} pedido(s) à espera de aprovação</b> · <button class="lk" data-a="irA" data-ar="apr" data-v="apr">ver</button>`:''}${cf?` ${ic('alert',16)} <b>${cf} conflito(s) de dados</b> · <button class="lk" data-a="irA" data-ar="apr" data-v="apr">ver</button>`:''}</div>`:''}
  ${novoColHTML()}
  <div class="grafs">${pizzaLucro(r)}${crescimento()}</div>
  <div class="tabareas">
  ${tab('Direção','escola',[['Colégios',cs],['Alunos nos colégios',n('colegio')],['Alunos ao domicílio',n('domicilio')],['Pagamentos em atraso',nAt(['colegio','domicilio'])]],'ger','dMod')}
  ${tab('Secretaria · Centro','estrela',[['Alunos no Centro',n('centro')],['Turmas',(centroDoc().turmas||[]).length],['Pagamentos em atraso',nAt(['centro'])],['Aulas hoje',eventosDia(hj).filter(e=>e.c==='cen').length]],'sec','sCentro')}
  ${tab('Recursos Humanos','lista',[['Funcionários activos',fs.length],['Faltas este mês',faltas],['Salários por pagar',porPagar]],'rh','painel')}
  ${tab('Finanças','pag',[['Entradas do mês',oculto(money(r.entradas))],['Lucro do mês',oculto(money(r.lucro))],['Em falta (mensalidades)',oculto(money(r.falta))]],'tes','tResumo')}
  ${tab('Comercial','estrela',[['Colégios e parcerias',cs],['Objectivos em curso',ms]],'com','sColegios')}
  </div>`;
}
/* =====================  GESTOR COMERCIAL  ===================== */
function vFunil(){
  const cs=listaCli().filter(c=>c.estado!=='Inactivo');
  return `<div class="row between"><h2>${ic('lista',28)} Funil de parcerias</h2><button class="pri" data-a="novoCli">${ic('mais',16)} Novo colégio</button></div>
  <div class="funil">${FASES.map(fz=>{const l=cs.filter(c=>(c.fase||'Parceria fechada')===fz);return `<div class="fcol"><div class="fh"><b>${esc(fz)}</b><span class="pill">${l.length}</span></div>${l.map(c=>{const u=[...(c.hist||[])].sort((a,b)=>b.data.localeCompare(a.data))[0];return `<button class="fit" data-a="abrirCli" data-id="${esc(c.id)}">${esc(c.nome)}<small>${u?'Último contacto: '+dataPT(u.data):'Sem contactos registados'}</small></button>`}).join('')||'<span class="mut small">Nenhum</span>'}</div>`}).join('')}</div>`;
}
/* ---------- Colégios ---------- */
function vSColegios(){
  const l=listaCli();
  return `<div class="row between"><h2>${ic('escola',28)} ${com()?'Colégios e parcerias':'Colégios'}</h2><div class="row">${com()?'':btnColegio()}${com()?`<button data-a="importRH">${ic('down',16)} Importar do RH</button>`:''}<button class="pri" data-a="novoCli">${ic('mais',16)} Novo colégio</button></div></div>
  ${l.length?`<div class="grid">${l.map(c=>{const al=alunosDoCli(c.id).length,st=estadoPag(hoje().slice(0,7),c);const lc=lucroCli(c,hoje().slice(0,7));return `<div class="card"><div class="row between"><div class="quem">${avatar(c)}<h3>${esc(c.nome)}${novoCol()?.id===c.id?' <span class="pill nov">Novo</span>':''}</h3></div><span class="pill ${c.estado==='Inactivo'?'fa':c.fase&&c.fase!=='Parceria fechada'?'at':'ok'}">${esc(c.estado==='Inactivo'?'Inactivo':c.fase||'Parceria fechada')}</span></div>
  <dl><dt>Alunos</dt><dd>${al}${+c.totalAlunos?` de ${+c.totalAlunos}`:''}</dd><dt>Modalidades</dt><dd>${(c.mods||[]).map(m=>esc(m.nome)).join(', ')||'—'}</dd><dt>Professores</dt><dd>${lc.L.length}</dd>${com()?'':`<dt>Paga</dt><dd>${oculto(lc.valor?money(lc.valor)+' · dia '+vencDia(c):'Por definir')}<div class="small mut">${esc(TIPOPAG[c.tipoPag||'fixo'])}</div></dd><dt>Lucro/mês</dt><dd>${oculto(lc.valor?money(lc.lucro):'—')}</dd>`}${c.dFim?`<dt>Contrato</dt><dd>${diasAte(c.dFim)<0?'<b class="bad">terminou</b>':'até '+dataPT(c.dFim)}</dd>`:''}${com()?'':`<dt>Este mês</dt><dd><span class="pill ${pillP[st][0]}">${pillP[st][1]}</span></dd>`}</dl>
  <button data-a="abrirCli" data-id="${esc(c.id)}">Abrir colégio</button></div>`}).join('')}</div>`:'<div class="card"><h3>Ainda não há colégios</h3><p class="mut">Crie o primeiro, ou use “Importar do RH” (em cima) para trazer os colégios dos locais de trabalho.</p></div>'}`;
}
const CTABS={dados:'Dados e parceria',turmas:'Turmas',alunos:'Alunos',mods:'Modalidades',cal:'Calendário',factura:'Factura',lucro:'Pagamentos e lucro',docs:'Documentos e galeria'};
function turmasHTML(c,mes){
  const cen=!!c.centro,dc=cen?' data-c="centro"':'';
  return `<div class="row between"><span class="small mut">${(c.turmas||[]).length} turma(s)</span><button class="pri" data-a="novaTurma"${dc}>${ic('mais',16)} Criar turma</button></div><div class="grid">${(c.turmas||[]).map(t=>{const au=aulasTurma(c,t,mes),canc=au.filter(x=>x.estado==='cancelada').length,pf=S.funcs[t.prof],nomes=(t.alunos||[]).map(i=>S.alunos[i]).filter(Boolean);
    return `<div class="card modc turma" ${mstyle(t.modalidade)} data-a="verTurma" data-id="${esc(t.id)}"${dc} role="button" tabindex="0"><div class="row between"><h3>${esc(t.nome)} <span class="vt">ver ▸</span></h3>${t.hora?`<span class="pill ca">${esc(t.hora)}${t.fim?'–'+esc(t.fim):''}</span>`:''}</div><div class="small mut">${esc(t.modalidade||'—')} · ${(t.dias||[]).map(d=>d.slice(0,3)).join(', ')||'dias por definir'}</div>
    <dl><dt>Professor</dt><dd>${pf?(com()?esc(pf.nome):`<button class="lk" data-a="abrir" data-id="${esc(pf.id)}">${esc(pf.nome)}</button>`):'—'}</dd><dt>Alunos</dt><dd>${nomes.length?`<div class="nomes">${nomes.map(a=>`<button class="lk" data-a="abrirAluno" data-id="${esc(a.id)}">${esc(a.nome)}</button>`).join('')}</div>`:(+t.nAlunos?`${+t.nAlunos} (nomes por cadastrar)`:'—')}</dd>${cen||com()?'':`<dt>Paga</dt><dd>${oculto(+t.valor?money(t.valor)+' '+BASES[t.base||'mes']+' = '+money(valorTurma(t,mes,c)):'—')}</dd>`}<dt>Aulas em ${MESES[+mes.slice(5)-1]}</dt><dd>${au.length}${canc?` (${canc} cancelada(s))`:''}</dd></dl>
    <div class="row"><button class="grn" data-a="alunoTurma" data-id="${esc(t.id)}"${dc}>${ic('mais',15)} Cadastrar aluno</button><button data-a="editTurma" data-id="${esc(t.id)}"${dc}>Editar</button><button class="del" data-a="rmTurma" data-id="${esc(t.id)}"${dc}>Remover</button></div></div>`}).join('')||'<div class="card"><p class="mut">Ainda sem turmas. Crie uma e importe os dados do local de trabalho de um professor, ou preencha à mão.</p></div>'}</div>`;
}
function calColegio(c,mes){
  const mp={};let n=0,d=0,x=0;
  (c.turmas||[]).forEach(t=>aulasTurma(c,t,mes).forEach(a=>{(mp[a.data]??=[]).push([t,a.estado]);n++;if(a.estado==='dada')d++;if(a.estado==='cancelada')x++}));
  return `${mesNav()}<div class="stats">${stat('Aulas no mês',n,'cal')}${stat('Marcadas como dadas',d,'check')}${stat('Canceladas',x,'alert')}</div>
  <p class="small mut">Toque numa aula para dizer se foi dada ou cancelada. As canceladas não contam no pagamento por aula.</p>
  ${gridMes(mes,iso=>(mp[iso]||[]).sort((a,b)=>(a[0].hora||'').localeCompare(b[0].hora||'')).map(([t,e])=>`<button class="chip ${ESTA[e][0]}" ${mstyle(t.modalidade)} data-a="marcaT" data-d="${iso}" data-t="${esc(t.id)}"${c.centro?' data-c="centro"':''}><b>${esc(t.hora||'')}</b> <span class="cn">${esc(t.nome)}</span><small>${esc(S.funcs[t.prof]?.nome||'')}</small></button>`).join(''))}`;
}
function vSCliente(){
  const c=S.clientes[S.cid];if(!c){S.view='sColegios';return ''}
  if(com()&&S.cTab==='lucro')S.cTab='dados';
  const al=alunosDoCli(c.id),mes=S.sMes;
  if(!local&&S.cTab==='docs')S.cTab='dados';
  const corpo={
    dados:()=>`<div class="card"><div class="row between"><h3>Dados do colégio</h3><button class="pri" data-a="editCli">Editar</button></div><div class="campos">${[['Nome',c.nome],['Fase da parceria',c.fase||'Parceria fechada'],['NIF / contribuinte',c.nif],['Telefone',c.telefone],['E-mail',c.email],['Director / contacto',c.contacto],['Morada',c.morada],['Total de alunos do colégio',c.totalAlunos],['Alunos cadastrados',al.length]].map(([n,v])=>`<div><small>${n}</small>${esc(v||'—')}</div>`).join('')}${com()?'':`<div><small>Como paga</small>${esc(TIPOPAG[c.tipoPag||'fixo'])}${(c.tipoPag||'fixo')!=='turma'?' · '+oculto(money(c.valor)):''}</div><div><small>Quanto paga em ${MESES[+mes.slice(5)-1]}</small>${oculto(valorCli(c,mes)?money(valorCli(c,mes)):'—')}</div><div><small>Quando paga</small>Dia ${vencDia(c)} de cada mês</div>`}</div>${c.obs?`<p class="small mut">${esc(c.obs)}</p>`:''}</div>
    <div class="card"><h3>${ic('cal',20)} Datas importantes</h3><div class="tl">${DATASC.map(([k,n])=>{const d=c[k],x=diasAte(d);return `<div class="${d?'':'vz'}"><small>${n}</small><b>${d?dataPT(d):'por definir'}</b>${d&&x!=null?`<span class="small mut">${x===0?'hoje':x>0?'daqui a '+x+' dia(s)':'há '+(-x)+' dia(s)'}</span>`:''}</div>`}).join('')}</div></div>
    <div class="card"><h3>${ic('lista',20)} Histórico da parceria</h3><p class="small mut">Cada contacto, visita, carta ou aula experimental desde que se tentou fechar a parceria.</p>${[...(c.hist||[])].sort((a,b)=>b.data.localeCompare(a.data)).map(h=>`<div class="obj"><div><b>${esc(h.tipo)}</b> · ${dataPT(h.data)}<div class="small">${esc(h.nota)}</div></div><button class="del" data-a="rmHist" data-id="${esc(h.id)}">×</button></div>`).join('')||'<p class="mut">Ainda sem registos.</p>'}
    <form class="row" data-novo="histCli" style="margin-top:12px"><input name="data" type="date" required value="${hoje()}" aria-label="Data" style="width:auto"><select name="tipo" aria-label="Tipo" style="width:auto">${TIPOH.map(t=>`<option>${t}</option>`).join('')}</select><input name="nota" required aria-label="O que aconteceu" placeholder="O que aconteceu?" style="flex:2 1 220px;width:auto"><button class="grn">Adicionar</button></form></div>`,
    alunos:()=>`<div class="row between"><span class="small mut">${al.length} aluno(s) cadastrado(s)${+c.totalAlunos?` de ${+c.totalAlunos}`:''}</span><button class="pri" data-a="novoAluno" data-t="colegio">${ic('mais',16)} Novo aluno</button></div>${al.length?`<div class="scroll"><table><tr><th>Aluno</th><th>Idade</th><th>Modalidade</th><th>Turma</th><th>Nível</th><th></th></tr>${al.map(a=>`<tr><td><b>${esc(a.nome)}</b></td><td>${idadeTxt(a.nascimento)}</td><td>${esc(a.modalidade||'—')}</td><td>${esc((c.turmas||[]).filter(t=>(t.alunos||[]).includes(a.id)).map(t=>t.nome).join(', ')||'—')}</td><td>${esc(a.nivel||'—')}</td><td><button data-a="abrirAluno" data-id="${esc(a.id)}">Abrir</button></td></tr>`).join('')}</table></div>`:'<div class="card"><p class="mut">Ainda sem alunos. Adicione-os para depois formar turmas.</p></div>'}`,
    mods:()=>`<div class="card"><h3>Modalidades que leccionamos</h3><p class="small mut">Cada modalidade com o seu próprio tempo de aula.</p>${(c.mods||[]).map(m=>`<div class="obj"><div><b>${esc(m.nome)}</b><div class="small mut">${+m.min||0} minutos por aula</div></div><button class="del" data-a="rmMod" data-id="${esc(m.id)}">Remover</button></div>`).join('')||'<p class="mut">Nenhuma modalidade.</p>'}<form class="row" data-novo="modCli" style="margin-top:12px"><input name="nome" required aria-label="Modalidade" placeholder="Ex.: Ballet" style="flex:2 1 160px;width:auto"><input name="min" type="number" min="5" required aria-label="Minutos" placeholder="Minutos" style="flex:1 1 100px;width:auto"><button class="grn">Adicionar</button></form></div>`,
    turmas:()=>`${mesNav()}${turmasHTML(c,mes)}`,
    cal:()=>calColegio(c,mes),
    docs:()=>tDocs(c,[['contrato','Contrato (PDF ou foto)'],['carta','Primeira carta (PDF ou foto)'],['outro','Outro documento']]),
    factura:()=>{const L=linhasFacCli(c,mes),tot=cent(L.reduce((t,x)=>t+x.valor,0));return `<div class="row between">${mesNav()}<button class="pri" data-a="facCli">${ic('print',16)} Emitir factura</button></div>
      <div class="card stack"><h3>Factura de ${MESES[+mes.slice(5)-1]}</h3><p class="small mut">Calculada pelo que ficou acordado com o colégio (${esc(descPag(c))}). Leva em anexo o calendário das aulas ou a lista de alunos.</p><div class="scroll"><table><tr><th>Descrição</th><th class="n">Quantidade</th><th class="n">Preço unitário</th><th class="n">Valor</th></tr>${L.map(x=>`<tr><td>${esc(x.desc)}</td><td class="n">${x.qtd} ${x.un}</td><td class="n">${money(x.pu)}</td><td class="n">${money(x.valor)}</td></tr>`).join('')}<tr><td colspan="3"><b>Total</b></td><td class="n"><b>${money(tot)}</b></td></tr></table></div></div>`},
    lucro:()=>{const lc=lucroCli(c,mes),st=estadoPag(mes,c),p=pagoDe(mes,c.id);return `<div class="row between">${mesNav()}${btnColegio()}</div>
      <div class="stats">${stat('O colégio paga',oculto(lc.valor?money(lc.valor):'—'),'pag')}${stat('Custo dos professores',oculto(money(lc.custo)),'lista')}${stat('Lucro da CAD',oculto(lc.valor?money(lc.lucro):'—'),'check')}</div>
      ${(c.turmas||[]).length?`<div class="card"><h3>Valor de cada turma em ${MESES[+mes.slice(5)-1]}</h3><p class="small mut">Como paga: ${esc(TIPOPAG[c.tipoPag||'fixo'])}${(c.tipoPag||'fixo')!=='turma'?' (as turmas abaixo são só informativas)':''}.</p><div class="scroll"><table><tr><th>Turma</th><th>Professor</th><th>Base</th><th class="n">Alunos</th><th class="n">Aulas</th><th class="n">Valor</th></tr>${c.turmas.map(t=>`<tr><td>${esc(t.nome)}</td><td>${esc(S.funcs[t.prof]?.nome||'—')}</td><td>${+t.valor?money(t.valor)+' '+BASES[t.base||'mes']:'—'}</td><td class="n">${+t.nAlunos||(t.alunos||[]).length}</td><td class="n">${nAulasT(c,t,mes)}</td><td class="n">${oculto(money(valorTurma(t,mes,c)))}</td></tr>`).join('')}</table></div></div>`:''}
      ${al.some(a=>(c.turmas||[]).some(t=>(t.alunos||[]).includes(a.id)))?`<div class="card"><h3>Facturas dos alunos · ${MESES[+mes.slice(5)-1]}</h3><p class="small mut">Cada aluno com as aulas do mês e o valor a pagar (a parte da turma dividida pelos alunos).</p><div class="scroll"><table><tr><th>Aluno</th><th class="n">Aulas</th><th class="n">Valor</th><th></th></tr>${al.filter(a=>(c.turmas||[]).some(t=>(t.alunos||[]).includes(a.id))).map(a=>{const F=faturaAlunoCol(c,a,mes);return `<tr><td>${esc(a.nome)}</td><td class="n">${F.rows.reduce((t,r)=>t+r.aulas.filter(ncan).length,0)}</td><td class="n">${oculto(money(F.valor))}</td><td><button data-a="factura" data-id="${esc(a.id)}">${ic('file',15)} Emitir factura</button></td></tr>`}).join('')}</table></div></div>`:''}
      <div class="card"><div class="row between"><h3>Pagamento de ${MESES[+mes.slice(5)-1]}</h3><span class="pill ${pillP[st][0]}">${pillP[st][1]}${p?' em '+dataPT(p.data):''}</span></div><p class="small mut">Vencimento: dia ${vencDia(c)}.</p><div class="row"><button class="grn" data-a="pagar" data-id="${esc(c.id)}" data-m="${mes}">${p?'Anular pagamento':'Marcar como pago'}</button>${pagBtns(mes,c.id)}${st==='atraso'?`<button data-a="cobrar" data-id="${esc(c.id)}" data-m="${mes}">${ic('whats',15)} Cobrar</button>`:''}</div></div>
      <div class="card"><h3>Professores que trabalham aqui</h3><p class="small mut">Vem do RH: locais de trabalho com o nome “${esc(c.nome)}”.</p>${lc.L.length?`<div class="scroll"><table><tr><th>Professor</th><th>Função</th><th>Modalidade</th><th>Dias</th><th class="n">Custo no mês</th></tr>${lc.L.map(([f,l])=>`<tr><td><button class="lk" data-a="abrir" data-id="${esc(f.id)}">${esc(f.nome)}</button></td><td>${esc(l.funcao)}</td><td>${esc(l.modalidade)}</td><td>${(l.dias||[]).map(d=>d.slice(0,3)).join(', ')}</td><td class="n">${l.incluido?'incluído':oculto(money(calc(f,l,mes,'final').sal))}</td></tr>`).join('')}</table></div>`:'<p class="mut">Nenhum professor do RH com este local. Confirme que o nome do local no RH é igual ao do colégio.</p>'}</div>`}
  }[S.cTab in CTABS?S.cTab:'dados']();
  const tabs=Object.entries(CTABS).filter(([k])=>(local||k!=='docs')&&!(com()&&k==='lucro'));
  return `<div><button data-a="ir" data-v="sColegios">← Colégios</button></div>
  <div class="hero"><div class="quem">${avatar(c,true)}<div><h2>${esc(c.nome)}</h2><div class="mut">${esc(c.fase||'Parceria fechada')} · ${al.length} aluno(s) · ${(c.turmas||[]).length} turma(s)</div><div style="margin-top:6px"><label class="btnfile">${S.fotos[c.id]?'Mudar foto':'Adicionar foto'}<input type="file" accept="image/*" id="foto"></label>${S.fotos[c.id]?'<button class="del" data-a="rmFotoCli">Remover foto</button>':''}</div></div></div><div class="row"><button data-a="msgCli">${ic('whats',16)} Mensagem</button><button data-a="editCli">Editar</button><button class="del" data-a="rmCli">Eliminar</button></div></div>
  ${tira(tabs,S.cTab,'cTab',{dados:'escola',turmas:'estrela',alunos:'user',mods:'lista',cal:'cal',factura:'file',lucro:'pag',docs:'file'})}${corpo}`;
}
/* ---------- Alunos (domicílio e centro) ---------- */
function alunosGrelha(tipo){
  const q=norm(S.sq),l=listaAl(a=>a.tipo===tipo&&(!S.sNivel||a.nivel===S.sNivel)&&(!S.sMod||a.modalidade===S.sMod)&&(!q||norm(a.nome).includes(q)));
  return l.map(a=>{const pr=[...(a.prog||[])].sort((x,y)=>y.data.localeCompare(x.data))[0],st=estadoPag(hoje().slice(0,7),a),pg=pagoDe(hoje().slice(0,7),a.id);
    return `<div class="card modc${a.pendente?' apv':''}" ${mstyle(a.modalidade)}><div class="row between"><div class="quem">${avatar(a)}<div><h3>${esc(a.nome)}</h3>${a.pendente?'<span class="pill at">À espera de aprovação</span>':''}<div class="small mut">${idadeTxt(a.nascimento)} · ${esc(a.modalidade||'—')}</div></div></div><span class="pill ${a.estado==='Inactivo'?'fa':pillP[st][0]}">${a.estado==='Inactivo'?'Inactivo':pillP[st][1]}</span></div>
    <dl><dt>Nível</dt><dd>${esc(a.nivel||'—')}${a.competir?' · <b class="ok">pronto p/ competir</b>':''}</dd><dt>Aulas</dt><dd>${vezes(a)}× por semana (${diasTxt(a)})</dd><dt>Mensalidade</dt><dd>${money(valorAluno(a))}</dd><dt>Professor</dt><dd>${esc(S.funcs[a.professor]?.nome||'—')}</dd>${pr?`<dt>Progresso</dt><dd>apr. ${pr.apr} · mot. ${pr.mot} · esq. ${pr.esq}</dd>`:''}</dl>
    <button data-a="abrirAluno" data-id="${esc(a.id)}">Abrir perfil</button></div>`}).join('')||'<p class="mut">Nenhum aluno com estes filtros.</p>';
}
function vSAlunos(tipo){
  const todos=listaAl(a=>a.tipo===tipo),mods=[...new Set(todos.map(a=>a.modalidade).filter(Boolean))].sort();
  return `<div class="row between"><h2>${ic(tipo==='centro'?'estrela':'casa',28)} ${TIPOA[tipo]}</h2><button class="pri" data-a="novoAluno" data-t="${tipo}">${ic('mais',16)} Novo aluno</button></div>
  ${tipo==='centro'?`<div class="note">Preços do Centro: 1 dia por semana <b>${money(S.precos[1])}</b> · 2 dias <b>${money(S.precos[2])}</b> · 3 dias <b>${money(S.precos[3])}</b>. Mudam em Definições (RH).</div>`:''}
  <div class="row filtros"><input type="search" id="sq" aria-label="Pesquisar aluno" placeholder="Pesquisar pelo nome" value="${esc(S.sq)}" style="width:auto;flex:1 1 200px"><label class="inl">Nível <select id="sNivel"><option value="">Todos</option>${NIVEIS.map(n=>`<option ${n===S.sNivel?'selected':''}>${n}</option>`).join('')}</select></label><label class="inl">Modalidade <select id="sMod"><option value="">Todas</option>${mods.map(n=>`<option ${n===S.sMod?'selected':''}>${esc(n)}</option>`).join('')}</select></label></div>
  <p class="small mut">${todos.length} aluno(s)</p><div class="grid" id="sres">${alunosGrelha(tipo)}</div>`;
}
const ATABS={perfil:'Perfil',cal:'Calendário de aulas',prog:'Progresso',pag:'Pagamentos',roupa:'Roupas'};
function tAlProg(a){
  const p=[...(a.prog||[])].sort((x,y)=>y.data.localeCompare(x.data)),u=p[0];
  const bar=(t,v)=>`<div><div class="row between small"><span>${t}</span><b>${v==null?'—':nf(v)+'/10'}</b></div><div class="barra"><span style="width:${(v||0)*10}%"></span></div></div>`;
  return `<div class="grid"><div class="card"><h3>Nível</h3><div class="row" style="margin:10px 0 16px">${NIVEIS.map(n=>`<button class="${a.nivel===n?'pri':''}" data-a="nivel" data-v="${n}" aria-pressed="${a.nivel===n}">${n}</button>`).join('')}</div><h3>Competição</h3><div style="margin-top:10px"><button class="grande ${a.competir?'on':''}" data-a="competir" aria-pressed="${!!a.competir}">${a.competir?'✓ Pronto(a) para competir':'Ainda não está pronto(a) para competir'}</button></div><p class="small mut">Carregue para mudar.</p></div>
  <div class="card"><h3>Última avaliação ${u?'('+dataPT(u.data)+')':''}</h3>${u?`<div class="stack">${bar('Nível de aprendizagem',u.apr)}${bar('Motivação',u.mot)}${bar('Domínio do esquema (coreografia)',u.esq)}</div>${u.obs?`<p class="small mut">${esc(u.obs)}</p>`:''}`:'<p class="mut">Ainda sem avaliações.</p>'}</div></div>
  <div class="card"><h3>Nova avaliação (0 a 10)</h3><form data-novo="aval2"><div class="form"><label>Data<input name="data" type="date" required value="${hoje()}"></label><label>Nível de aprendizagem<input name="apr" type="number" min="0" max="10" step="0.5" required></label><label>Motivação<input name="mot" type="number" min="0" max="10" step="0.5" required></label><label>Domínio do esquema<input name="esq" type="number" min="0" max="10" step="0.5" required></label><label class="full">Observações<input name="obs"></label></div><button class="pri">Guardar avaliação</button></form></div>
  <h3>Histórico</h3><div class="scroll"><table><tr><th>Data</th><th class="n">Aprendizagem</th><th class="n">Motivação</th><th class="n">Esquema</th><th>Notas</th><th></th></tr>${p.map(x=>`<tr><td>${dataPT(x.data)}</td><td class="n">${nf(x.apr)}</td><td class="n">${nf(x.mot)}</td><td class="n">${nf(x.esq)}</td><td>${esc(x.obs)}</td><td><button class="del" data-a="rmAval2" data-id="${esc(x.id)}">×</button></td></tr>`).join('')||'<tr><td colspan="6" class="mut">Sem avaliações.</td></tr>'}</table></div>`;
}
function tAlPag(a){
  const ano=S.sMes.slice(0,4);
  if(a.tipo==='colegio')return '<div class="card"><p class="mut">Este aluno é de um colégio: o pagamento é feito pelo colégio.</p></div>';
  return `<div class="row between"><h3>Mensalidades de ${ano}</h3><span class="small mut">${money(valorAluno(a))} por mês · vence dia ${vencDia(a)}</span></div><div class="meses">${MESES.map((n,i)=>{const m=`${ano}-${String(i+1).padStart(2,'0')}`,fora=a.inicio&&a.inicio.slice(0,7)>m,st=estadoPag(m,a),p=pagoDe(m,a.id);return `<div class="card mes ${fora?'vz':''}"><b>${n}</b>${fora?'<span class="small mut">antes do início</span>':`<span class="pill ${pillP[st][0]}">${pillP[st][1]}</span><button data-a="pagar" data-id="${esc(a.id)}" data-m="${m}">${p?'Anular':'Marcar pago'}</button>${p?`<span class="small mut">${esc(p.nr||'')} · ${money(p.valor)}${p.forma?' · '+esc(p.forma):''}</span><div class="row">${pagBtns(m,a.id)}</div>`:''}`}</div>`}).join('')}</div>`;
}
function tAlRoupa(a){
  return `<div class="card"><h3>Roupas da CAD</h3><p class="small mut">Marque o que este aluno já comprou.</p><div class="row" style="margin:10px 0">${S.pecas.map(p=>`<button class="${a.pecas?.[p]?'on':''}" data-a="peca" data-id="${esc(a.id)}" data-p="${esc(p)}" aria-pressed="${!!a.pecas?.[p]}">${a.pecas?.[p]?'✓':'○'} ${esc(p)}</button>`).join('')}</div><p class="small">Tamanho: <b>${esc(a.tamanho||'—')}</b> <span class="mut">(mude em Editar)</span></p></div>`;
}
function vSAluno(){
  const a=S.alunos[S.aid];if(!a){S.view='sPainel';return ''}
  const c=a.clienteId?S.clientes[a.clienteId]:null,voltar=a.tipo==='colegio'?'sCliente':a.tipo==='domicilio'?'sDom':'sCentro';
  const tabs=Object.entries(ATABS).filter(([k])=>!(a.tipo==='colegio'&&(k==='pag'||k==='cal')));
  const linhas=[['Idade',idadeTxt(a.nascimento)],['Data de nascimento',dataPT(a.nascimento)],['Onde vive',a.morada],['Telefone',a.telefone],['Encarregado',a.encarregado],['Telefone do encarregado',a.telEnc],['Pratica há',tempoPratica(a.inicioPratica)],['Modalidade',a.modalidade],['Nível',a.nivel],...(a.tipo==='colegio'?[['Colégio',c?.nome]]:[['Professor',S.funcs[a.professor]?.nome],['Aulas por semana',`${vezes(a)}× (${diasTxt(a)})`],['Hora',a.hora],['Mensalidade',money(valorAluno(a))],['Cliente desde',dataPT(a.inicio)],...(Object.values(S.tes).filter(e=>e.tipo==='inscricao'&&e.alunoId===a.id).map(e=>['Inscrição',money(e.valor)+' em '+dataPT(e.data)]))]),['Estado',a.estado||'Activo'],['Observações',a.obs]];
  const corpo={perfil:()=>`<div class="card"><h3>Perfil</h3><div class="campos">${linhas.map(([n,v])=>`<div><small>${n}</small>${esc(v||'—')}</div>`).join('')}</div></div>`,prog:()=>tAlProg(a),cal:()=>tAlCal(a),pag:()=>tAlPag(a),roupa:()=>tAlRoupa(a)}[S.aTab in ATABS?S.aTab:'perfil']();
  return `<div><button data-a="ir" data-v="${voltar}">← ${a.tipo==='colegio'?esc(c?.nome||'Colégio'):TIPOA[a.tipo]}</button></div>
  <div class="hero"><div class="quem">${avatar(a,true)}<div><h2>${esc(a.nome)}</h2><div class="mut">${esc(TIPOA[a.tipo])} · ${idadeTxt(a.nascimento)} · pratica há ${tempoPratica(a.inicioPratica)}</div><div class="row" style="margin-top:6px">${a.pendente?'<span class="pill at">À espera de aprovação</span>':''}${a.modalidade?`<span class="modtag" ${mstyle(a.modalidade)}>${esc(a.modalidade)}</span>`:''}<span class="pill">${esc(a.nivel||'Sem nível')}</span>${a.competir?'<span class="pill ok">Pronto(a) para competir</span>':''}</div></div></div>
  <div class="row"><button data-a="msgAluno">${ic('whats',16)} Mensagem</button><button data-a="editAluno">Editar</button><button class="del" data-a="rmAluno">Eliminar</button></div></div>
  ${tira(tabs,S.aTab,'aTab')}${corpo}`;
}
/* ---------- Pagamentos ---------- */
const CONTAB_CSS=`.fl .flg{height:56px;width:auto;max-width:160px;object-fit:contain;border-radius:10px}.fl .flg.lg-def{width:56px}.fl .flg svg{width:56px;height:56px}.fl .flogo{margin-right:14px}.fl .topo h1{margin-right:auto}.contab{width:100%;border-collapse:collapse;font-size:13px}.contab th{background:#1c4fb5;color:#fff;text-align:left;padding:7px 9px;font-weight:600}.contab th.n,.contab td.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}.contab td{padding:5px 9px;border-bottom:1px solid #e3e8f4}
.contab tr.sec td{background:#eaf0ff;font-weight:700;color:#1c4fb5;letter-spacing:.04em;text-transform:uppercase;font-size:12px}.contab tr.sub td{font-weight:700;border-top:1px solid #1c4fb5;background:#f6f8fe}.contab tr.i1 td:first-child{padding-left:24px}.contab tr.i2 td{color:#56627c;font-size:12px}.contab tr.i2 td:first-child{padding-left:42px}
.contab tr.tot td{font-weight:700;font-size:14px;background:#fde8f1;border-top:2px solid #c71e68}.contab tr.res td{font-weight:700;font-size:15px;background:#12784a;color:#fff}.contab .neg{color:#b8321f}.contab tr.res .neg{color:#fff}`;
function contabHTML(mes,print){
  const r=resumoMes(mes),P=parc(),M=(n,sens)=>(print||!sens||ver())?money(n):'••••••',N=n=>`<td class="n">${n}</td>`;
  const cols=listaCli().filter(c=>c.estado!=='Inactivo'&&(!c.inicio||c.inicio.slice(0,7)<=mes));
  const linha=(x,sens,cls='i1')=>{const p=pagoDe(mes,x.id),rec=p?(+p.valor||x.valor):0;return `<tr class="${cls}"><td>${esc(x.nome)}${x.det?` <small>${esc(x.det)}</small>`:''}</td>${N(M(x.valor,sens))}${N(M(rec,sens))}${N(p?'—':M(x.valor,sens))}</tr>`};
  const sub=(t,g,sens)=>`<tr class="sub"><td>${t}</td>${N(M(g.prev,sens))}${N(M(g.rec,sens))}${N(M(cent(g.prev-g.rec),sens))}</tr>`;
  const grupo=(tipo)=>r.L.filter(x=>x.tipo===tipo);
  const colRows=r.L.filter(x=>x.tipo==='colegio').map(x=>{const c=x.e;let h=linha({...x,det:TIPOPAG[c.tipoPag||'fixo']},true);if((c.tipoPag||'fixo')==='turma')h+=(c.turmas||[]).filter(t=>+t.valor).map(t=>`<tr class="i2"><td>${esc(t.nome)}${S.funcs[t.prof]&&!t.nome.includes(S.funcs[t.prof].nome)?' · '+esc(S.funcs[t.prof].nome):''} · ${money(t.valor)} ${BASES[t.base||'mes']}</td>${N(M(valorTurma(t,mes,c),true))}<td></td><td></td></tr>`).join('');return h}).join('');
  const cc=(t,v,sens=true,cls='i1')=>`<tr class="${cls}"><td>${t}</td>${N(M(v,sens))}${N(M(v,sens))}<td></td></tr>`;
  return `<table class="contab"><tr><th>Rubrica</th><th class="n">Previsto</th><th class="n">Recebido / pago</th><th class="n">Em falta</th></tr>
  <tr class="sec"><td colspan="4">Receitas</td></tr>
  <tr class="sub"><td>Colégios</td>${N(M(r.G.colegio.prev,true))}${N(M(r.G.colegio.rec,true))}${N(M(cent(r.G.colegio.prev-r.G.colegio.rec),true))}</tr>${colRows||'<tr class="i1"><td class="mut" colspan="4">Sem colégios.</td></tr>'}
  ${sub('Aulas ao domicílio',r.G.domicilio,false)}${grupo('domicilio').map(x=>linha(x,false)).join('')||'<tr class="i1"><td colspan="4">—</td></tr>'}
  ${sub('CAD Centro',r.G.centro,false)}${grupo('centro').map(x=>linha(x,false)).join('')||'<tr class="i1"><td colspan="4">—</td></tr>'}
  <tr class="sub"><td>Inscrições, uniformes e eventos</td>${N(M(r.extraR,false))}${N(M(r.extraR,false))}<td></td></tr>${r.ins?cc('Inscrições',r.ins,false):''}${r.uniR?cc('Venda de uniformes',r.uniR,false):''}${r.evR?cc('Eventos',r.evR,false):''}
  <tr class="tot"><td>Total de receitas</td>${N(M(r.prev+r.extraR,true))}${N(M(r.rec+r.extraR,true))}${N(M(r.falta,true))}</tr>
  <tr class="sec"><td colspan="4">Custos</td></tr>
  ${cc('Salários dos professores · colégios',r.salCol)}${cc('Salários dos professores · CAD Centro',r.salCentro)}${cc('Salários · domicílio e outros',r.salOutros)}${(pagDoc(mes).custos||[]).map(c=>cc(esc(c.desc),+c.valor||0,true)).join('')}${r.mat?cc('Equipamento e materiais',r.mat,false):''}${r.uniC?cc('Custo dos uniformes vendidos',r.uniC,false):''}${r.evC?cc('Custos dos eventos',r.evC,false):''}
  <tr class="i1"><td>${esc(P.nome)} · ${nf(+P.pct||0)}% do ${P.base==='bruto'?'valor bruto':'lucro líquido'} do Centro${P.on?'':' (desligado)'}</td>${N(M(r.parcPrev,true))}${N(M(r.parc,true))}<td></td></tr>
  <tr class="tot"><td>Total de custos</td>${N(M(r.sal+r.outros+r.parcPrev+r.extraC,true))}${N(M(r.custo,true))}<td></td></tr>
  <tr class="res"><td>Resultado do mês (lucro)</td>${N(M(r.lucroPrev,true))}${N(M(r.lucro,true))}<td></td></tr></table>`;
}
function centroBloco(mes){
  const r=resumoMes(mes),P=parc();
  return `<div class="card"><h3>${ic('estrela',20)} CAD Centro e ${esc(P.nome)}</h3><div class="contas"><span>Recebido no Centro (mensalidades e inscrições, valor bruto)</span><span>${money(r.cB)}</span><span>Salários dos professores do Centro</span><span class="bad">− ${money(r.salCentro)}</span><span>Lucro líquido do Centro</span><span>${money(Math.max(0,r.cB-r.salCentro))}</span><span><b>${esc(P.nome)} · ${nf(+P.pct||0)}% do ${P.base==='bruto'?'bruto':'líquido'}</b></span><span><b>${money(r.parc)}</b></span></div><p class="small mut">Para mudar a percentagem, o nome ou escolher bruto/líquido, vá a Definições da Secretaria.</p></div>`;
}
function relatorioPagHTML(mes){
  const r=resumoMes(mes),[a,m]=mes.split('-');
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Relatório financeiro</small>CAD · Secretaria</h1><div class="nr">${MESES[+m-1]} de ${a}<b>Lucro: ${money(r.lucro)}</b>Emitido em ${dataPT(hoje())}</div></div>${contabHTML(mes,true)}`);
}
function vSPagMens(pre=''){
  const mes=S.sMes,r=resumoMes(mes),sec=S.area==='sec',tipos=sec?['centro']:['colegio','domicilio'],f=tipos.includes(S.sTipo)?S.sTipo:'',base=r.L.filter(x=>tipos.includes(x.tipo)),L=base.filter(x=>!f||x.tipo===f);
  const prev=cent(base.reduce((t,x)=>t+x.valor,0)),rec=cent(base.reduce((t,x)=>{const p=pagoDe(mes,x.id);return t+(p?(+p.valor||x.valor):0)},0));
  return `<div class="row between"><h2>${ic('pag',28)} Pagamentos${sec?' do Centro':''}</h2><button data-a="relPag">${ic('file',16)} Relatório</button></div>${pre}
  ${mesNav()}
  <div class="stats">${stat('Previsto',oculto(money(prev)),'agenda')}${stat('Recebido',oculto(money(rec)),'check')}${stat('Em falta',oculto(money(cent(prev-rec))),'alert')}</div>
  ${tipos.length>1?`<div class="row filtros"><label class="inl">Mostrar <select id="sTipoSel"><option value="">Todos</option>${tipos.map(k=>`<option value="${k}" ${f===k?'selected':''}>${TIPOA[k]}${k==='colegio'?'s':''}</option>`).join('')}</select></label></div>`:''}
  <div class="scroll"><table><tr><th>Cliente</th><th>Tipo</th><th>Aulas/sem.</th><th>Dias</th><th class="n">Valor</th><th>Vence</th><th>Estado</th><th></th></tr>${L.map(x=>{const st=estadoPag(mes,x.e),p=pagoDe(mes,x.id),col=x.tipo==='colegio';return `<tr><td><button class="lk" data-a="${col?'abrirCli':'abrirAluno'}" data-id="${esc(x.id)}">${esc(x.nome)}</button></td><td>${TIPOA[x.tipo]}</td><td>${x.vezes||'—'}</td><td>${x.dias.map(d=>d.slice(0,3)).join(', ')||'—'}</td><td class="n">${col?oculto(money(x.valor)):money(x.valor)}</td><td>dia ${vencDia(x.e)}</td><td><span class="pill ${pillP[st][0]}">${pillP[st][1]}</span>${p?`<div class="small mut">${dataPT(p.data)}</div>`:''}</td><td><div class="row"><button class="${p?'':'grn'}" data-a="pagar" data-id="${esc(x.id)}" data-m="${mes}">${p?'Anular':'Marcar pago'}</button>${pagBtns(mes,x.id)}${st==='atraso'?`<button data-a="cobrar" data-id="${esc(x.id)}" data-m="${mes}" aria-label="Cobrar por WhatsApp">${ic('whats',15)}</button>`:''}</div></td></tr>`}).join('')||'<tr><td colspan="8" class="mut">Sem clientes neste mês.</td></tr>'}</table></div>`;
}
/* ---------- Materiais ---------- */
function vSMat(){
  const tab=S.matTab==='venda'?'venda':'inst',todos=Object.values(S.materiais).sort(porNome),inst=todos.filter(x=>!x.venda),venda=todos.filter(x=>x.venda);
  const vend=id=>Object.values(S.tes).filter(e=>e.tipo==='uniforme'&&e.matId===id),al=listaAl(a=>a.estado!=='Inactivo'&&(S.area==='sec'?a.tipo==='centro':(!S.sTipo||a.tipo===S.sTipo)));
  const tabs=`<div class="row"><button class="${tab==='venda'?'pri':''}" data-a="matTab" data-v="venda">À venda</button><button class="${tab==='inst'?'pri':''}" data-a="matTab" data-v="inst">Da instituição</button></div>`;
  if(tab==='inst'){const un=inst.reduce((t,x)=>t+(+x.qtd||0),0);
    return `<div class="row between"><h2>${ic('caixa',28)} Materiais</h2><button class="pri" data-a="novoMat">${ic('mais',16)} Novo material</button></div>${tabs}
    <p class="small mut">O que a CAD usa nas aulas e nos eventos (colchões, colunas, aros…). Não é para vender.</p>
    <div class="stats">${stat('Tipos de material',inst.length,'caixa')}${stat('Unidades no total',un,'lista')}</div>
    <div class="scroll"><table><tr><th>Material</th><th>Categoria</th><th class="n">Quantidade</th><th>Estado</th><th>Onde está</th><th></th></tr>${inst.map(x=>`<tr><td><b>${esc(x.nome)}</b>${x.obs?`<div class="small mut">${esc(x.obs)}</div>`:''}</td><td>${esc(x.categoria||'—')}</td><td class="n"><div class="row" style="justify-content:flex-end;flex-wrap:nowrap"><button class="x2b" data-a="matQ" data-id="${esc(x.id)}" data-n="-1" aria-label="Menos">−</button><b>${+x.qtd||0}</b><button class="x2b" data-a="matQ" data-id="${esc(x.id)}" data-n="1" aria-label="Mais">+</button></div></td><td>${esc(x.estado||'—')}</td><td>${esc(x.local||'—')}</td><td><div class="row"><button data-a="editMat" data-id="${esc(x.id)}">Editar</button><button class="del" data-a="rmMat" data-id="${esc(x.id)}">×</button></div></td></tr>`).join('')||'<tr><td colspan="6" class="mut">Ainda sem materiais. Use “Novo material”.</td></tr>'}</table></div>`}
  const tot=venda.reduce((t,x)=>{const v=vend(x.id);return{q:t.q+v.reduce((a,e)=>a+(+e.qtd||0),0),r:t.r+v.reduce((a,e)=>a+e.qtd*e.preco,0),l:t.l+v.reduce((a,e)=>a+e.qtd*(e.preco-e.custo),0)}},{q:0,r:0,l:0});
  return `<div class="row between"><h2>${ic('caixa',28)} Materiais</h2><button class="pri" data-a="novoVenda">${ic('mais',16)} Novo produto à venda</button></div>${tabs}
  <p class="small mut">Produtos que a CAD vende (roupas, acessórios…). Cada venda vai logo para as Finanças.</p>
  <div class="stats">${stat('Produtos',venda.length,'shirt')}${stat('Unidades vendidas',tot.q,'lista')}${stat('Receita das vendas',oculto(money(tot.r)),'pag')}${stat('Lucro das vendas',oculto(money(tot.l)),'check')}</div>
  <div class="scroll"><table><tr><th>Produto</th><th class="n">Preço de venda</th><th class="n">Custo de produção</th><th class="n">Lucro por un.</th><th class="n">Em stock</th><th class="n">Vendidos</th><th></th></tr>${venda.map(x=>{const v=vend(x.id),q=v.reduce((a,e)=>a+(+e.qtd||0),0);return `<tr><td><b>${esc(x.nome)}</b></td><td class="n">${money(x.preco)}</td><td class="n">${money(x.custoProd)}</td><td class="n">${money((+x.preco||0)-(+x.custoProd||0))}</td><td class="n"><b class="${(+x.qtd||0)<=2?'fa':''}">${+x.qtd||0}</b></td><td class="n">${q}</td><td><div class="row"><button class="grn" data-a="vender" data-id="${esc(x.id)}">Vender</button><button data-a="editVenda" data-id="${esc(x.id)}">Editar</button><button class="del" data-a="rmMat" data-id="${esc(x.id)}">×</button></div></td></tr>`}).join('')||'<tr><td colspan="7" class="mut">Ainda sem produtos. Use “Novo produto à venda”.</td></tr>'}</table></div>
  <section class="stack"><h3>${ic('shirt',20)} Quem já comprou roupa da CAD</h3>
  ${S.area==='sec'?'':`<div class="row filtros"><label class="inl">Alunos <select id="sTipoSel2"><option value="">Todos</option>${Object.entries(TIPOA).map(([k,n])=>`<option value="${k}" ${S.sTipo===k?'selected':''}>${n}</option>`).join('')}</select></label></div>`}
  <div class="scroll"><table><tr><th>Aluno</th><th>Tipo</th>${S.pecas.map(p=>`<th class="c">${esc(p)}</th>`).join('')}<th>Tamanho</th></tr>${al.map(a=>`<tr><td><button class="lk" data-a="abrirAluno" data-id="${esc(a.id)}">${esc(a.nome)}</button></td><td>${TIPOA[a.tipo]}</td>${S.pecas.map(p=>`<td class="c"><button class="chk ${a.pecas?.[p]?'on':''}" data-a="peca" data-id="${esc(a.id)}" data-p="${esc(p)}" aria-pressed="${!!a.pecas?.[p]}" aria-label="${esc(p)} de ${esc(a.nome)}">${a.pecas?.[p]?ic('check',14):''}</button></td>`).join('')}<td>${esc(a.tamanho||'—')}</td></tr>`).join('')||`<tr><td colspan="${S.pecas.length+3}" class="mut">Ainda sem alunos.</td></tr>`}</table></div></section>`;
}
function formVenda(m){
  abrir(m?'Editar produto':'Novo produto à venda',campo('nome','Produto',m?.nome,'required')+campo('preco','Preço de venda (cada)',m?.preco,'type="number" min="0" step="any" required')+campo('custoProd','Custo de produção ou compra (cada)',m?.custoProd,'type="number" min="0" step="any" required')+campo('qtd','Quantidade em stock',m?.qtd??0,'type="number" min="0" required'),
  v=>{const n=m?{...clone(m),...v}:{id:uid(),...v};n.venda=true;n.qtd=+v.qtd||0;n.preco=+v.preco||0;n.custoProd=+v.custoProd||0;if(S.pecas&&!S.pecas.includes(n.nome)&&/camis|casaco|t-?shirt|uniforme|short|legging|colant|sapat/i.test(n.nome))S.pecas.push(n.nome);return saveMat(n)});
}
function formVender(m){
  abrir('Vender · '+esc(m.nome),`<p class="full small mut">Em stock: <b>${+m.qtd||0}</b>. A venda entra nas Finanças (Entradas › Uniformes).</p>`+campo('data','Data',hoje(),'type="date" required')+campo('qtd','Quantidade',1,'type="number" min="1" required')+campo('preco','Preço de venda (cada)',m.preco,'type="number" min="0" step="any" required')+campo('destino','Vendido a (aluno, colégio…)','', 'list="lDest"')+`<datalist id="lDest">${[...listaCli().map(c=>c.nome),...listaAl().map(a=>a.nome)].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`,
  async v=>{const q=+v.qtd||0;if(q<1){$('#erro').textContent='Indique a quantidade.';return false}if(q>(+m.qtd||0)){$('#erro').textContent=`Só tem ${+m.qtd||0} em stock.`;return false}
    const e={id:uid(),tipo:'uniforme',data:v.data,peca:m.nome,qtd:q,preco:+v.preco||0,custo:+m.custoProd||0,destino:v.destino,matId:m.id};
    const al=listaAl().find(a=>v.destino&&norm(a.nome)===norm(v.destino));if(al&&S.pecas.includes(m.nome)){const x=clone(al);(x.pecas??={})[m.nome]=true;saveAl(x)}
    if(!await saveTes(e))return false;const n=clone(m);n.qtd=(+m.qtd||0)-q;await saveMat(n);setTimeout(()=>toast('Venda registada nas Finanças.'),80);return true});
}
/* ---------- Calendário do Centro ---------- */
const TACT={Aula:'ok',Evento:'ju','Competição':'fa',Feriado:'ca','Reunião':'at'};
function vSCal(){return vDCal(['cen','act'])}
function actividadesHTML(mes){
  const [a,m]=mes.split('-').map(Number),n=new Date(a,m,0).getDate(),ini=(new Date(a,m-1,1).getDay()+6)%7;
  const as=Object.values(S.activs).filter(x=>x.data.startsWith(mes)).sort((x,y)=>(x.data+(x.inicio||'')).localeCompare(y.data+(y.inicio||'')));
  const cel=[];for(let i=0;i<ini;i++)cel.push('<td class="vz"></td>');
  for(let d=1;d<=n;d++){const iso=`${mes}-${String(d).padStart(2,'0')}`;cel.push(`<td><div class="dn">${d}</div>${as.filter(x=>x.data===iso).map(x=>`<div class="au"><b>${esc(x.inicio||'')}</b> ${esc(x.titulo)}</div>`).join('')}</td>`)}
  while(cel.length%7)cel.push('<td class="vz"></td>');
  const rows=[];for(let i=0;i<cel.length;i+=7)rows.push(`<tr>${cel.slice(i,i+7).join('')}</tr>`);
  return folhaHTML(`<style>@page{size:A4 landscape;margin:10mm}</style><div class="faixa"></div><div class="topo"><h1><small>Calendário de actividades</small>CAD Centro</h1><div class="nr">${MESES[m-1]} de ${a}<b>Emitido em ${dataPT(hoje())}</b></div></div><table class="cal"><tr>${DIAS.map(d=>`<th>${d}</th>`).join('')}</tr>${rows.join('')}</table>
  <table class="res"><tr><th>Data</th><th>Hora</th><th>Actividade</th><th>Tipo</th><th>Responsável</th></tr>${as.map(x=>`<tr><td>${dataPT(x.data)}</td><td>${esc(x.inicio||'')}${x.fim?'–'+esc(x.fim):''}</td><td>${esc(x.titulo)}${x.obs?'<br>'+esc(x.obs):''}</td><td>${esc(x.tipo||'')}</td><td>${esc(x.resp||'')}</td></tr>`).join('')||'<tr><td colspan="5">Sem actividades.</td></tr>'}</table>`);
}
function vSec(){
  return {dMod:vDMod,dCal:vDCal,dGraf:vDGraf,oCal:vObjs,cPainel:vCPainel,cObj:vCObj,cFunil:vFunil,sPainel:vSPainel,sColegios:vSColegios,sCliente:vSCliente,sDom:()=>vSAlunos('domicilio'),sCentro:vCentro,sAluno:vSAluno,sPag:vSPag,sMat:vSMat,sCal:vSCal,tResumo:vTResumo,tEntradas:vTEntradas,tSaidas:vTSaidas,sDef:()=>`<h2>Definições da Secretaria</h2>${secDefHTML()}${local?pastaHTML():''}`}[S.view]();
}
/* ---------- formulários da Secretaria ---------- */
function formCli(c){
  abrir(c?'Editar colégio':'Novo colégio',campo('nome','Nome do colégio',c?.nome,'required')+campo('nif','NIF / n.º de contribuinte',c?.nif)+campo('telefone','Telefone',c?.telefone)+campo('email','E-mail',c?.email,'type="email"')+campo('contacto','Director ou pessoa de contacto',c?.contacto)+campo('morada','Morada',c?.morada)+`<fieldset class="full"><legend>Datas</legend><div class="form">${DATASC.map(([k,n])=>campo(k,n,c?.[k]||(k==='inicio'&&!c?hoje():''),'type="date"')).join('')}</div></fieldset>`+campo('totalAlunos','Quantos alunos tem o colégio',c?.totalAlunos,'type="number" min="0"')+(com()?'':sel('tipoPag','Como o colégio paga',c?.tipoPag||'fixo',TIPOPAG)+campo('valor','Valor (fixo por mês, por aluno ou por aula; não usado se cada turma tem o seu)',c?.valor,'type="number" min="0" step="any"')+campo('diaPag','Dia do mês em que paga (1 a 28)',c?.diaPag,'type="number" min="1" max="28"'))+sel('fase','Fase da parceria',c?.fase||(c?'Parceria fechada':'Prospecção'),FASES)+sel('estado','Estado',c?.estado||'Activo',['Activo','Inactivo'])+`<label class="full">Observações<textarea name="obs" rows="2">${esc(c?.obs)}</textarea></label>`,
  async v=>{const n=c?{...clone(c),...v}:{id:uid(),mods:[],turmas:[],criadoEm:new Date().toISOString(),por:S.perfil,...v};const ok=await saveCli(n);if(ok&&!c){S.view='sCliente';S.cid=n.id;S.cTab='dados';render()}return ok});
}
function formAluno(a,tipo,cid){
  tipo=a?.tipo||tipo;const c=S.clientes[a?.clienteId||cid];
  const mods=[...new Set([...(c?.mods||[]).map(m=>m.nome),...lista().flatMap(f=>f.modalidades||[]),...listaAl().map(x=>x.modalidade).filter(Boolean)])];
  const pagoBloco=tipo==='centro'?`<fieldset class="full"><legend>Pagamento</legend><div class="grid2">${sel('vezesSem','Aulas por semana',String(a?.vezesSem||vezes(a||{})||1),{1:'1 vez por semana',2:'2 vezes por semana',3:'3 vezes por semana',4:'4 vezes por semana',5:'5 vezes por semana'})}${campo('valorManual','Quanto paga por mês',a?.valorManual,`type="number" min="0" step="any" placeholder="Usar preço do Centro"`)}${campo('diaPag','Dia do pagamento (1 a 28)',a?.diaPag,`type="number" min="1" max="28" placeholder="Padrão: dia ${S.venc||10}"`)}</div><p class="small mut">Deixe «Quanto paga» vazio para usar o preço do Centro: 1×/sem = ${money(S.precos[1]||0)} · 2× = ${money(S.precos[2]||0)} · 3× = ${money(S.precos[3]||0)}.</p></fieldset>`:`<fieldset class="full"><legend>Pagamento</legend><div class="grid2">${sel('vezesSem','Aulas por semana',String(a?.vezesSem||vezes(a||{})||1),{1:'1 vez por semana',2:'2 vezes por semana',3:'3 vezes por semana',4:'4 vezes por semana',5:'5 vezes por semana'})}${sel('base','O aluno paga',a?.base||'mes',{mes:'Mensalidade fixa',aula:'Por aula dada'})}${campo('valor','Valor (mensalidade, ou de cada aula)',a?.valor,'type="number" min="0" step="any"')}${campo('diaPag','Dia do pagamento (1 a 28)',a?.diaPag,`type="number" min="1" max="28" placeholder="Padrão: dia ${S.venc||10}"`)}</div></fieldset>`;
  const ext=tipo==='colegio'?'':`<label class="full">Professor<select name="professor"><option value="">—</option>${lista().filter(f=>f.estado!=='Inactivo').map(f=>`<option value="${esc(f.id)}" ${a?.professor===f.id?'selected':''}>${esc(f.nome)}</option>`).join('')}</select></label>${pagoBloco}
    <fieldset class="full"><legend>Dias das aulas</legend><div class="checks">${DIAS.map(d=>`<label class="check"><input type="checkbox" name="dias" value="${d}" ${(a?.dias||[]).includes(d)?'checked':''}> ${d}</label>`).join('')}</div></fieldset>`+campo('hora','Hora das aulas',a?.hora,'type="time"')+campo('inicio','Cliente da CAD desde',a?.inicio||hoje(),'type="date"');
  abrir(a?'Editar aluno':'Novo aluno'+(tipo==='colegio'&&c?` em ${esc(c.nome)}`:''),campo('nome','Nome completo',a?.nome,'required')+campo('nascimento','Data de nascimento',a?.nascimento,'type="date"')+campo('morada','Onde vive',a?.morada)+campo('telefone','Telefone do aluno',a?.telefone)+campo('encarregado','Encarregado de educação',a?.encarregado)+campo('telEnc','Telefone do encarregado',a?.telEnc)+
    campo('modalidade','Modalidade',a?.modalidade,'list="lmA"')+`<datalist id="lmA">${mods.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`+campo('inicioPratica','Pratica desde',a?.inicioPratica,'type="date"')+sel('nivel','Nível',a?.nivel||'Iniciante',NIVEIS)+campo('tamanho','Tamanho da roupa',a?.tamanho)+ext+sel('estado','Estado',a?.estado||'Activo',['Activo','Inactivo'])+`<label class="full">Observações<textarea name="obs" rows="2">${esc(a?.obs)}</textarea></label>`,
  async(v,fd)=>{const ck=chkAluno(v.nome,v.nascimento,a?.id);if(ck.err||(!a&&ck.ex)){$('#erro').textContent=ck.err||`Este aluno já existe (${TIPOA[ck.ex.tipo]}). Abra o existente em vez de o repetir.`;return false}const n=a?clone(a):{id:uid(),tipo,clienteId:tipo==='colegio'?cid:'',prog:[],pecas:{}};Object.assign(n,v);if(tipo!=='colegio')n.dias=fd.getAll('dias');const ok=await saveAl(n);if(ok&&!a){S.view='sAluno';S.aid=n.id;S.aTab='perfil';render();scrollTo(0,0)}return ok});
}
function formTurma(c,t){
  const ct=!!c.centro,al=ct?listaAl(a=>a.tipo==='centro'):alunosDoCli(c.id);
  const locs=lista().flatMap(f=>(f.locais||[]).filter(l=>l.estado!=='Inactivo').map(l=>[f,l]));
  abrir(t?'Editar turma':'Criar turma',
    `<label class="full">Importar do local de trabalho de um professor<select id="impLoc"><option value="">— preencher à mão —</option>${locs.map(([f,l])=>`<option value="${esc(f.id)}|${esc(l.id)}">${esc(f.nome)} · ${esc(l.instituicao)} · ${esc(l.modalidade||'')} · ${(l.dias||[]).map(d=>d.slice(0,3)).join('/')}</option>`).join('')}</select></label><input type="hidden" name="rh" value="${esc(t?.rh||'')}">`+
    campo('nome','Nome da turma',t?.nome,'required')+campo('modalidade','Modalidade',t?.modalidade,'list="lmT"')+`<datalist id="lmT">${(c.mods||[]).map(m=>`<option value="${esc(m.nome)}">`).join('')}</datalist>`+
    sel('prof','Professor',t?.prof||'',{'':'—',...Object.fromEntries(lista().map(f=>[f.id,f.nome]))})+campo('hora','Hora de início',t?.hora,'type="time"')+campo('fim','Hora de fim',t?.fim,'type="time"')+campo('inicio','Data da primeira aula desta turma',t?.inicio,'type="date"')+campo('ate','Data da última aula (se já acabou)',t?.ate,'type="date"')+
    (ct||com()?'':campo('valor','Quanto o colégio paga por esta turma',t?.valor,'type="number" min="0" step="any"')+sel('base','Paga',t?.base||'mes',BASES))+(ct?'':campo('nAlunos','N.º de alunos (se não os cadastrar um a um)',t?.nAlunos,'type="number" min="0"'))+
    `<fieldset class="full"><legend>Dias</legend><div class="checks">${DIAS.map(d=>`<label class="check"><input type="checkbox" name="dias" value="${d}" ${(t?.dias||[]).includes(d)?'checked':''}> ${d}</label>`).join('')}</div></fieldset>
    <fieldset class="full"><legend>Alunos ${ct?'do Centro':'do colégio'} (${al.length})</legend><div class="checks">${al.map(x=>`<label class="check"><input type="checkbox" name="al" value="${esc(x.id)}" ${(t?.alunos||[]).includes(x.id)?'checked':''}> ${esc(x.nome)}</label>`).join('')||'<span class="mut small">Cadastre primeiro os alunos.</span>'}</div></fieldset>`,
  async(v,fd)=>{const n=clone(c);n.turmas??=[];const item={...(t||{}),id:t?.id||uid(),nome:v.nome.trim(),modalidade:v.modalidade,prof:v.prof,hora:v.hora,fim:v.fim,inicio:v.inicio,ate:v.ate,rh:v.rh,dias:fd.getAll('dias'),alunos:fd.getAll('al')};if(!ct){if(!com()){item.valor=+v.valor||0;item.base=v.base}item.nAlunos=+v.nAlunos||0}const i=n.turmas.findIndex(x=>x.id===item.id);i<0?n.turmas.push(item):n.turmas[i]=item;const ok=await saveCli(n);if(ok){const m=await sincTurma(n,item);if(m)setTimeout(()=>toast(m),80)}return ok});
}
function formAulaT(c,t,iso){
  const k=iso+'|'+t.id,cur=(c.cal||{})[k]||'prevista';
  abrir(`${esc(t.nome)} · ${dataPT(iso)}`,`<p class="full small mut">Professor: ${esc(S.funcs[t.prof]?.nome||'—')}${t.hora?' · '+esc(t.hora):''}</p>`+sel('estado','Esta aula',cur,{prevista:'Prevista (ainda por dar)',dada:'Dada',cancelada:'Cancelada (não conta no pagamento por aula)'}),
  v=>{const n=clone(c);n.cal??={};v.estado==='prevista'?delete n.cal[k]:n.cal[k]=v.estado;return saveCli(n)});
}
function formAulaA(a,iso){
  const prev=aulasAluno(a,iso.slice(0,7)).find(x=>x.data===iso&&x.estado!=='extra'),cur=(a.cal||{})[iso]||(prev?'prevista':'nenhuma');
  const op=prev?{prevista:'Prevista (ainda por dar)',dada:'Dada',cancelada:'Cancelada'}:{nenhuma:'Sem aula',extra:'Aula extra / reposição'};
  abrir(`${esc(a.nome)} · ${dataPT(iso)}`,sel('estado','Aula deste dia',op[cur]?cur:Object.keys(op)[0],op),
  v=>{const n=clone(a);n.cal??={};(v.estado==='prevista'||v.estado==='nenhuma')?delete n.cal[iso]:n.cal[iso]=v.estado;return saveAl(n)});
}
function tAlCal(a){
  const mes=S.sMes,au=aulasAluno(a,mes),mp={};au.forEach(x=>mp[x.data]=x.estado);
  const dev=au.filter(x=>x.estado!=='cancelada').length,canc=au.filter(x=>x.estado==='cancelada').length,dad=au.filter(x=>x.estado==='dada').length;
  return `${mesNav()}<div class="stats">${stat('Aulas que deve este mês',dev,'cal')}${stat('Dadas',dad,'check')}${stat('Canceladas',canc,'alert')}</div>
  <p class="small mut">Toque numa aula para marcar como dada ou cancelada. Use + para uma aula extra ou reposição.${a.base==='aula'&&a.tipo==='domicilio'?` Este aluno paga por aula: <b>${money(valorAluno(a,mes))}</b> este mês.`:''}</p>
  ${gridMes(mes,iso=>mp[iso]?`<button class="chip ${ESTA[mp[iso]][0]}" ${mstyle(a.modalidade)} data-a="marcaA" data-d="${iso}"><b>${esc(a.hora||'')}</b> <span class="cn">${ESTA[mp[iso]][1]}</span></button>`:'','marcaA')}`;
}
function semanaCentro(){
  const c=centroDoc();
  return `<div class="semana7">${DIAS.map(d=>{const ts=(c.turmas||[]).filter(t=>(t.dias||[]).includes(d)).sort((a,b)=>(a.hora||'').localeCompare(b.hora||''));return `<div class="card"><h3>${d}</h3>${ts.map(t=>`<div class="obj"><div><b>${esc(t.hora||'—')}${t.fim?'–'+esc(t.fim):''}</b> ${esc(t.nome)}<div class="small mut">${esc(t.modalidade||'')} · ${esc(S.funcs[t.prof]?.nome||'sem professor')} · ${(t.alunos||[]).length||+t.nAlunos||0} aluno(s)</div></div></div>`).join('')||'<p class="small mut">Sem aulas.</p>'}</div>`}).join('')}</div>`;
}
const CENTABS={alunos:'Alunos',turmas:'Turmas'};
function vCentro(){
  const c=centroDoc(),tab=S.cenTab in CENTABS?S.cenTab:'alunos';
  const corpo=tab==='alunos'?vSAlunos('centro'):`<h2>${ic('estrela',28)} CAD Centro · ${CENTABS[tab]}</h2>`+(mesNav()+turmasHTML(c,S.sMes));
  return `<div class="row">${Object.entries(CENTABS).map(([k,v])=>`<button class="${tab===k?'pri':''}" data-a="cenTab" data-v="${k}">${v}</button>`).join('')}</div>${corpo}`;
}

const ncan=x=>x.estado!=='cancelada';
function faturaAlunoCol(c,a,mes){
  const ts=(c.turmas||[]).filter(t=>(t.alunos||[]).includes(a.id)),tp=c.tipoPag||'fixo',v=+c.valor||0,rows=[];
  const meus=t=>aulasTurma(c,t,mes).filter(x=>(!a.inicio||x.data>=a.inicio)&&(!(a.dias||[]).length||a.dias.includes(diaSemana(x.data))));
  if(tp==='turma')ts.forEach(t=>{const tot=aulasTurma(c,t,mes),m=meus(t),N=Math.max(1,(t.alunos||[]).length||+t.nAlunos||1),vt=+t.valor||0,b=t.base||'mes';let val=0;
    if(m.length)val=b==='aluno'?vt:b==='aula'?vt*m.filter(ncan).length/N:(vt/N)*(m.filter(ncan).length/Math.max(1,tot.filter(ncan).length));
    rows.push({t,aulas:m,valor:cent(val)})});
  else{const m=ts.flatMap(t=>meus(t).map(x=>({...x,t}))),n=Math.max(1,alunosDoCli(c.id).length||+c.totalAlunos||1),val=!m.length?0:tp==='aluno'?v:tp==='aula'?v*m.filter(ncan).length:v/n;
    if(ts.length)rows.push({t:null,aulas:m,valor:cent(val),multi:true})}
  return {rows,valor:cent(rows.reduce((t,r)=>t+r.valor,0))};
}
function facturaHTML(c,a,mes){
  const F=faturaAlunoCol(c,a,mes),seq=alunosDoCli(c.id).findIndex(x=>x.id===a.id)+1,[y,m]=mes.split('-');
  const linhas=F.rows.flatMap(r=>r.aulas.map(x=>({...x,t:r.t||x.t}))).sort((p,q)=>p.data.localeCompare(q.data));
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Factura</small>CAD · Companhia de Artes e Desportos</h1><div class="nr">FT ${y}${m}/${c.nome.slice(0,3).toUpperCase()}-${seq}<b>${money(F.valor)}</b>Emitida em ${dataPT(hoje())}</div></div>
  <p><b>Cliente:</b> ${esc(c.nome)}${c.nif?' · NIF '+esc(c.nif):''}<br><b>Aluno:</b> ${esc(a.nome)}${a.encarregado?' · Encarregado: '+esc(a.encarregado):''}<br><b>Período:</b> ${MESES[+m-1]} de ${y}${a.inicio?' · começou a '+dataPT(a.inicio):''}</p>
  <table class="contab"><tr><th>Data</th><th>Dia</th><th>Turma</th><th>Hora</th><th>Estado</th></tr>${linhas.map(x=>`<tr${x.estado==='cancelada'?' class="i2"':''}><td>${dataPT(x.data)}</td><td>${diaSemana(x.data)}</td><td>${esc(x.t?.nome||'')}</td><td>${esc(x.t?.hora||'')}</td><td>${x.estado==='cancelada'?'Cancelada (não cobrada)':'Aula'}</td></tr>`).join('')||'<tr><td colspan="5">Sem aulas neste mês.</td></tr>'}
  <tr class="sub"><td colspan="4">Aulas cobradas</td><td class="n">${linhas.filter(ncan).length}</td></tr>
  <tr class="res"><td colspan="4">Valor a pagar</td><td class="n">${money(F.valor)}</td></tr></table>`);
}

function linhasFacCli(c,mes){
  const tp=c.tipoPag||'fixo',v=+c.valor||0,L=[],nAl=t=>(+t.nAlunos||(t.alunos||[]).length);
  if(tp==='turma')(c.turmas||[]).forEach(t=>{const b=t.base||'mes',q=b==='aluno'?nAl(t):b==='aula'?nAulasT(c,t,mes):1;L.push({t,modo:b==='aluno'?'aluno':b==='aula'?'aula':'mes',desc:`${t.nome}${t.modalidade?' · '+t.modalidade:''}`,qtd:q,un:b==='aluno'?'aluno(s)':b==='aula'?'aula(s)':'mês',pu:+t.valor||0,valor:valorTurma(t,mes,c)})});
  else if(tp==='aluno'){const q=+c.totalAlunos||alunosDoCli(c.id).length;L.push({modo:'aluno',desc:'Alunos do mês',qtd:q,un:'aluno(s)',pu:v,valor:cent(v*q)})}
  else if(tp==='aula'){const ts=c.turmas||[],q=ts.length?ts.reduce((t,x)=>t+nAulasT(c,x,mes),0):contaDias(mes,diasCli(c));L.push({modo:'aula',desc:'Aulas do mês',qtd:q,un:'aula(s)',pu:v,valor:cent(v*q)})}
  else L.push({modo:'mes',desc:'Mensalidade',qtd:1,un:'mês',pu:v,valor:cent(v)});
  return L;
}
function facturaCliHTML(c,mes){
  const L=linhasFacCli(c,mes),tot=cent(L.reduce((t,x)=>t+x.valor,0)),[y,m]=mes.split('-');
  const tAula=L.some(x=>x.modo==='aula')?(c.tipoPag==='turma'?L.filter(x=>x.modo==='aula').map(x=>x.t):(c.turmas||[])):[];
  const tAlun=L.some(x=>x.modo==='aluno')?(c.tipoPag==='turma'?L.filter(x=>x.modo==='aluno').map(x=>x.t):null):[];
  const aulasT=tAula.map(t=>({t,a:aulasTurma(c,t,mes)})).filter(x=>x.a.length);
  const nomesAl=t=>(t.alunos||[]).map(i=>S.alunos[i]?.nome).filter(Boolean);
  let anexo='';
  if(aulasT.length)anexo+=`<h3 style="margin-top:18px">Aulas do mês · ${MESES[+m-1]} de ${y}</h3><table class="contab"><tr><th>Data</th><th>Dia</th><th>Turma</th><th>Hora</th><th>Estado</th></tr>${aulasT.flatMap(x=>x.a.map(a=>({...a,t:x.t}))).sort((p,q)=>p.data.localeCompare(q.data)||p.t.nome.localeCompare(q.t.nome)).map(a=>`<tr${a.estado==='cancelada'?' class="i2"':''}><td>${dataPT(a.data)}</td><td>${diaSemana(a.data)}</td><td>${esc(a.t.nome)}</td><td>${esc(a.t.hora||'')}</td><td>${a.estado==='cancelada'?'Cancelada (não cobrada)':'Aula'}</td></tr>`).join('')}</table>`;
  if(L.some(x=>x.modo==='aluno')){
    const grupos=c.tipoPag==='turma'?L.filter(x=>x.modo==='aluno').map(x=>({nome:x.t.nome,n:x.qtd,nomes:nomesAl(x.t)})):[{nome:'Alunos',n:L[0].qtd,nomes:alunosDoCli(c.id).map(a=>a.nome)}];
    anexo+=`<h3 style="margin-top:18px">Alunos facturados</h3><table class="contab"><tr><th>Turma</th><th class="n">N.º de alunos</th><th>Nomes</th></tr>${grupos.map(g=>`<tr><td>${esc(g.nome)}</td><td class="n">${g.n}</td><td>${g.nomes.map(esc).join(', ')||'—'}</td></tr>`).join('')}</table>`;
  }
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Factura</small>CAD · Companhia de Artes e Desportos</h1><div class="nr">FC ${y}${m}/${c.nome.slice(0,3).toUpperCase()}<b>${money(tot)}</b>Emitida em ${dataPT(hoje())}</div></div>
  <p><b>Cliente:</b> ${esc(c.nome)}${c.nif?' · NIF '+esc(c.nif):''}${c.morada?'<br>'+esc(c.morada):''}<br><b>Período:</b> ${MESES[+m-1]} de ${y}</p>
  <table class="contab"><tr><th>Descrição</th><th class="n">Quantidade</th><th class="n">Preço unitário</th><th class="n">Valor</th></tr>${L.map(x=>`<tr><td>${esc(x.desc)}</td><td class="n">${x.qtd} ${x.un}</td><td class="n">${money(x.pu)}</td><td class="n">${money(x.valor)}</td></tr>`).join('')}<tr class="res"><td colspan="3">Total a pagar</td><td class="n">${money(tot)}</td></tr></table>${anexo}`);
}

function tMeusAlunos(f){
  const ts=[...listaCli(),centroDoc()].flatMap(c=>(c.turmas||[]).filter(t=>t.prof===f.id).map(t=>[c,t])),dom=listaAl(a=>a.tipo==='domicilio'&&a.professor===f.id&&a.estado!=='Inactivo');
  const card=a=>{const u=[...(a.prog||[])].sort((x,y)=>y.data.localeCompare(x.data))[0];return `<div class="card aluno-p${a.pendente?' apv':''}"><div class="quem">${avatar(a)}<div><h3>${esc(a.nome)}</h3><div class="small mut">${idadeTxt(a.nascimento)} · ${esc(a.morada||'Sem morada')}</div>${a.pendente?'<span class="pill at">À espera de aprovação</span>':''}</div></div><div class="small mut">${u?`Última avaliação ${dataPT(u.data)}: ${nf((u.apr+u.mot+u.esq)/3)}/10`:'Ainda sem avaliações'}</div><button data-a="avalAluno" data-id="${esc(a.id)}">Avaliar</button></div>`};
  const bloco=(tit,sub,als,c,t)=>`<div class="card stack"><div class="row between"><div><h3>${esc(tit)}</h3><div class="small mut">${esc(sub)}</div></div><button class="pri" data-a="novoAlProf" data-c="${esc(c)}" data-t="${esc(t)}">${ic('mais',16)} Adicionar aluno</button></div>${als.length?`<div class="grid">${als.map(card).join('')}</div>`:'<p class="mut">Ainda sem alunos.</p>'}</div>`;
  return `<p class="small mut">Aqui só vê o nome, a foto, onde mora e a idade dos alunos. Um aluno que adicionar aparece já, a laranja, até a Administração aprovar.</p>
  ${ts.map(([c,t])=>bloco(t.nome,`${c.nome}${t.modalidade?' · '+t.modalidade:''}${t.hora?' · '+t.hora:''}`,(t.alunos||[]).map(i=>S.alunos[i]).filter(Boolean),c.id,t.id)).join('')}
  ${bloco('Aulas ao domicílio','Os seus alunos ao domicílio',dom,'','')}`;
}
function formAvalAluno(a){
  abrir('Avaliar '+esc(a.nome),campo('data','Data',hoje(),'type="date" required')+campo('apr','Nível de aprendizagem (0 a 10)',null,'type="number" min="0" max="10" step="0.5" required')+campo('mot','Motivação (0 a 10)',null,'type="number" min="0" max="10" step="0.5" required')+campo('esq','Domínio do esquema (0 a 10)',null,'type="number" min="0" max="10" step="0.5" required')+'<label class="full">Observações<textarea name="obs" rows="2"></textarea></label>',
  async v=>{const e={id:uid(),data:v.data,apr:+v.apr,mot:+v.mot,esq:+v.esq,obs:v.obs,por:S.profId};if(S.nuvem){try{await CADNUVEM.profProgresso(a.id,e)}catch{toast('Não foi possível guardar a avaliação.');return false}const x=S.alunos[a.id];if(x)(x.prog??=[]).push(e);render();setTimeout(()=>toast('Avaliação guardada.'),80);return true}const x=clone(S.alunos[a.id]);(x.prog??=[]).push(e);if(await saveAl(x))toast('Avaliação guardada.')});
}
function formAlunoProf(cid,tid){
  const f=S.funcs[S.profId],c=cid?(cid==='centro-cad'?centroDoc():S.clientes[cid]):null,t=c?(c.turmas||[]).find(x=>x.id===tid):null;
  abrir('Adicionar aluno'+(t?' à turma '+esc(t.nome):' ao domicílio'),`<p class="full small mut">Preencha só estes dados. A Administração completa o resto e aprova. O aluno aparece já, a laranja.</p>`+campo('nome','Nome completo',null,'required')+campo('nascimento','Data de nascimento',null,'type="date" required')+campo('morada','Onde vive',null),
  async v=>{
    const ck=chkAluno(v.nome,v.nascimento);if(ck.err){$('#erro').textContent=ck.err;return false}
    const aprov=(al,lig,novo)=>write('aprovacoes',uid(),{tipo:'aluno',...(novo?{novo}:{}),alunoId:al.id,cliId:c?.id||'',turmaId:t?.id||'',ligacao:!!lig,por:f.nome,func:f.id,data:new Date().toISOString(),estado:'Pendente',titulo:`${lig?'Ligar o aluno':'Novo aluno'}: ${al.nome}${t?' · '+t.nome:' · domicílio'}`,campos:['nome','nascimento','morada',t?'turma':'tipo'],antes:{},depois:{nome:al.nome,nascimento:al.nascimento,morada:al.morada,turma:t?`${t.nome} (${c.nome})`:undefined,tipo:t?undefined:'Aula ao domicílio'}});
    let al=ck.ex;
    if(al){if(!t){$('#erro').textContent=`Este aluno já existe (${TIPOA[al.tipo]}). Peça à Administração para o ligar a si.`;return false}
      if((t.alunos||[]).includes(al.id)){$('#erro').textContent='Este aluno já está nesta turma.';return false}}
    else if(S.nuvem){const ct=!!c?.centro,id=uid(),novo={tipo:t?(ct?'centro':'colegio'):'domicilio',clienteId:t&&!ct?c.id:'',nome:v.nome.trim(),nascimento:v.nascimento,morada:v.morada,modalidade:t?.modalidade||'',professor:f.id,dias:t?[...(t.dias||[])]:[],hora:t?.hora||'',inicio:hoje(),inicioPratica:hoje(),turmaId:t?.id||'',nivel:'Iniciante',estado:'Activo',prog:[],pecas:{},criadoPor:f.id,base:'mes',valor:0};
      al={id,...novo};if(!await aprov(al,false,novo))return false;setTimeout(()=>toast('Aluno adicionado. Fica a laranja até a Administração aprovar.'),80);return true}
    else{const ct=!!c?.centro;al={id:uid(),tipo:t?(ct?'centro':'colegio'):'domicilio',clienteId:t&&!ct?c.id:'',nome:v.nome.trim(),nascimento:v.nascimento,morada:v.morada,modalidade:t?.modalidade||'',professor:f.id,dias:t?[...(t.dias||[])]:[],hora:t?.hora||'',inicio:hoje(),inicioPratica:hoje(),turmaId:t?.id||'',nivel:'Iniciante',estado:'Activo',prog:[],pecas:{},pendente:true,criadoPor:f.id,base:'mes',valor:0};if(!await saveAl(al))return false}
    if(t&&!S.nuvem){const n=clone(c);const i=n.turmas.findIndex(x=>x.id===t.id);(n.turmas[i].alunos??=[]).push(al.id);if(!await saveCli(n))return false}
    if(S.nuvem&&ck.ex){if(!await aprov(al,true))return false;setTimeout(()=>toast('Pedido enviado à Administração.'),80);return true}
    await aprov(al,!!ck.ex);toast('Aluno adicionado. Fica a laranja até a Administração aprovar.');return true});
}

function calMeta(id,mes){
  const m=S.metas[id];if(!m)return;mes=mes||S.metaMes||(m.inicio||hoje()).slice(0,7);S.metaMes=mes;
  const [a,mm]=mes.split('-').map(Number),n=new Date(a,mm,0).getDate(),ini=(new Date(a,mm-1,1).getDay()+6)%7,hj=hoje(),cel=[];
  for(let i=0;i<ini;i++)cel.push('<div class="cd vz"></div>');
  for(let d=1;d<=n;d++){const iso=`${mes}-${String(d).padStart(2,'0')}`,ts=(m.tarefas||[]).filter(t=>t.data===iso);
    cel.push(`<div class="cd ${iso===hj?'hoje':''}"><div class="row between" style="flex-wrap:nowrap"><span class="dn">${d}</span><button type="button" class="x2b" data-a="metaTarAdd" data-id="${esc(id)}" data-d="${iso}" aria-label="Adicionar em ${d}">+</button></div>${ts.map(t=>`<button type="button" class="chip ag${t.act?'':' ev'}" data-a="metaTarEdit" data-id="${esc(id)}" data-t="${esc(t.id)}"><b>${t.func&&S.funcs[t.func]?esc(S.funcs[t.func].nome.split(' ')[0]):'Todos'}</b> <span class="cn">${esc(t.texto)}</span></button>`).join('')}</div>`)}
  while(cel.length%7)cel.push('<div class="cd vz"></div>');
  abrir(`Calendário · ${esc(m.titulo)}`,`<div class="full stack"><div class="row"><button type="button" data-a="metaMes" data-id="${esc(id)}" data-n="-1" aria-label="Mês anterior">${ic('esq',16)}</button><strong>${MESES[mm-1]} ${a}</strong><button type="button" data-a="metaMes" data-id="${esc(id)}" data-n="1" aria-label="Mês seguinte">${ic('dir',16)}</button></div><p class="small mut">Carregue no + de um dia para marcar o que o funcionário deve fazer, ou uma actividade do Centro. Aparece na agenda de quem está ligado ao objectivo.</p><div class="cal7">${DIAS.map(x=>`<div class="ch">${x.slice(0,3)}</div>`).join('')}${cel.join('')}</div></div>`,()=>true,'Fechar');
  $('#dlg').classList.add('larga');
}
function formTarefa(m,t,d){
  const alvo=(m.funcs||[]).length?(m.funcs||[]).map(i=>S.funcs[i]).filter(Boolean):lista();
  abrir(t?'Editar tarefa':'Nova tarefa no calendário',campo('texto','O que deve ser feito',t?.texto,'required')+campo('data','Data',t?.data||d,'type="date" required')+sel('tipo','Tipo',t?.tipo||'Tarefa do funcionário',['Tarefa do funcionário','Actividade do Centro'])+sel('func','Para quem',t?.func||'',{'':'Todos os ligados ao objectivo',...Object.fromEntries(alvo.map(f=>[f.id,f.nome]))})+campo('inicio','Hora (opcional)',t?.inicio,'type="time"')+(t?`<div class="full"><button type="button" class="del" data-a="metaTarDel" data-id="${esc(m.id)}" data-t="${esc(t.id)}">Remover tarefa</button></div>`:''),
  async v=>{const n=clone(S.metas[m.id]);n.tarefas??=[];const item={...(t||{}),id:t?.id||uid(),texto:v.texto.trim(),data:v.data,tipo:v.tipo,func:v.func,inicio:v.inicio},ids=item.func?[item.func]:(n.funcs||[]);
    if(item.tipo==='Actividade do Centro'){const aid=item.act||uid();await saveAct({id:aid,titulo:item.texto,data:item.data,tipo:'Evento',inicio:item.inicio||'',fim:'',modalidade:'',resp:'',obs:'Objectivo: '+n.titulo,ment:ids});item.act=aid}
    else if(item.act){await write('actividades',item.act,null);delete item.act}
    const i=n.tarefas.findIndex(x=>x.id===item.id);i<0?n.tarefas.push(item):n.tarefas[i]=item;
    const ok=await saveMeta(n);if(ok)setTimeout(()=>calMeta(m.id),90);return ok});
}
/* Gestor Comercial: objectivos e calendário */
function vCObj(){
  const adm=S.perfil!=='com',gs=lista(),f=adm?(S.funcs[S.agFunc]||gs.find(x=>norm((x.funcoes||[]).join(' ')).includes('comercial'))||null):S.funcs[S.profId];
  const sel=adm?`<select id="agFunc" aria-label="Funcionário" style="width:auto"><option value="">— escolha o funcionário —</option>${gs.map(x=>`<option value="${esc(x.id)}" ${f&&f.id===x.id?'selected':''}>${esc(x.nome)}</option>`).join('')}</select>`:'';
  if(!f)return `<div class="row between"><h2>${ic('agenda',28)} Objectivos e calendário</h2>${sel}</div><div class="card"><p class="mut">Escolha o funcionário (por exemplo, o Gestor Comercial) para ver e marcar os seus objectivos.</p></div>`;
  const ms=Object.values(S.metas).filter(m=>(m.funcs||[]).includes(f.id));
  return `<div class="row between"><h2>${ic('agenda',28)} Objectivos · ${esc(f.nome)}</h2><div class="row">${sel}${adm?`<button class="pri" data-a="novaMetaPara" data-f="${esc(f.id)}">${ic('mais',16)} Novo objectivo</button>`:''}</div></div>
  ${ms.length?`<div class="grid">${ms.map(m=>{const p=prog(m);return `<div class="card"><div class="row between"><h3>${esc(m.titulo)}</h3><span class="pill ${pillM[m.estado]||''}">${esc(m.estado)}</span></div><div class="small mut">${m.inicio?dataPT(m.inicio):'—'} → ${m.fim?dataPT(m.fim):'—'}</div>${m.descricao?`<p class="small">${esc(m.descricao)}</p>`:''}<div class="barra"><span style="width:${p}%"></span></div><div class="small mut">${p}%</div>${adm?`<div class="row"><button data-a="metaCal" data-id="${esc(m.id)}">${ic('agenda',15)} Calendário${(m.tarefas||[]).length?' ('+m.tarefas.length+')':''}</button></div>`:''}</div>`}).join('')}</div>`:'<div class="card"><p class="mut">Ainda sem objectivos marcados.</p></div>'}
  ${vAgenda([f],false)}`;
}
/* ---- alunos numa turma: dias e pagamento de cada um ---- */
function blocoAlTurma(c,t,a){
  const ct=!!c.centro,td=t.dias||[],cur=a?(a.dias||[]).filter(d=>td.includes(d)):td;
  return `<fieldset class="full"><legend>Dias em que este aluno vem</legend><div class="checks">${td.map(d=>`<label class="check"><input type="checkbox" name="dias" value="${d}" ${cur.includes(d)?'checked':''}> ${d}</label>`).join('')||'<span class="mut small">A turma ainda não tem dias definidos.</span>'}</div><p class="small" id="nvz"></p></fieldset>`
   +(ct?campo('valorManual','Quanto paga por mês',a?.valorManual,'type="number" min="0" step="any"')+campo('diaPag','Dia do pagamento (1 a 28)',a?.diaPag,`type="number" min="1" max="28" placeholder="Padrão: dia ${S.venc||10}"`):'<p class="full small mut">Neste colégio quem paga é o colégio. Aqui só escolhe os dias do aluno.</p>');
}
function ligaDiasAl(ct){
  const fm=$('#dlg form');if(!fm)return;const nv=$('#nvz'),vm=fm.elements.valorManual;
  const at=()=>{const n=fm.querySelectorAll('input[name=dias]:checked').length,pr=money(S.precos[Math.min(3,n)]||0);nv.textContent=n?`${n} ${n===1?'vez':'vezes'} por semana`+(ct?` · preço do Centro: ${pr}`:''):'Escolha pelo menos um dia.';if(vm)vm.placeholder=n?'Preço do Centro: '+pr:''};
  fm.addEventListener('change',at);at();
}
function camposPagAl(c,t,v,fd,n){
  const td=t.dias||[],dias=fd.getAll('dias').filter(d=>td.includes(d));
  if(td.length&&!dias.length){$('#erro').textContent='Escolha pelo menos um dia em que o aluno vem.';return false}
  n.dias=dias.length?dias:[...td];n.vezesSem=n.dias.length;
  if(c.centro){n.valorManual=v.valorManual===''||v.valorManual==null?'':+v.valorManual;n.diaPag=v.diaPag||''}
  return true;
}
function formAlunoNaTurma(c,t,a){
  abrir(`${esc(a.nome)} · ${esc(t.nome)}`,`<p class="full small mut">Escolha em que dias da turma este aluno vem${c.centro?' e quanto paga':''}.</p>`+blocoAlTurma(c,t,a),
  async(v,fd)=>{const n=clone(a);if(!camposPagAl(c,t,v,fd,n))return false;return saveAl(n)});
  ligaDiasAl(!!c.centro);
}
function formAlunoTurma(c,t){
  const ct=!!c.centro;
  abrir(`Novo aluno na turma ${esc(t.nome)}`,`<p class="full small mut">A turma dá aulas às ${(t.dias||[]).map(d=>d.slice(0,3)).join(', ')||'—'}${t.hora?' · '+esc(t.hora):''}. Escolha os dias em que <b>este</b> aluno vem: nem todos vêm em todos os dias.</p>`+campo('nome','Nome completo',null,'required')+campo('nascimento','Data de nascimento',null,'type="date"')+campo('telefone','Telefone do aluno',null)+campo('encarregado','Encarregado de educação',null)+campo('telEnc','Telefone do encarregado',null)+campo('inicio','Começou as actividades em (vazio = hoje)',null,'type="date"')+blocoAlTurma(c,t,null)+(ct?campo('insc',`Inscrição (${S.moeda}) · apague para não cobrar`,inscPreco(),'type="number" min="0" step="any"'):''),
  async(v,fd)=>{
    {const ck=chkAluno(v.nome,v.nascimento);if(ck.err||ck.ex){$('#erro').textContent=ck.err||`Este aluno já existe (${TIPOA[ck.ex.tipo]}). Não o repita: peça à Administração para o ligar a esta turma.`;return false}}
    const ini=v.inicio||hoje(),a={id:uid(),tipo:ct?'centro':'colegio',clienteId:ct?'':c.id,nome:v.nome.trim(),nascimento:v.nascimento,telefone:v.telefone,encarregado:v.encarregado,telEnc:v.telEnc,modalidade:t.modalidade||'',professor:t.prof||'',dias:[...(t.dias||[])],hora:t.hora||'',inicio:ini,inicioPratica:ini,turmaId:t.id,nivel:'Iniciante',estado:'Activo',prog:[],pecas:{}};
    if(!camposPagAl(c,t,v,fd,a))return false;
    if(!await saveAl(a))return false;
    const n=clone(c);const i=n.turmas.findIndex(x=>x.id===t.id);(n.turmas[i].alunos??=[]).push(a.id);
    if(ct&&v.insc!==''&&+v.insc>0)await saveTes({id:uid(),tipo:'inscricao',data:ini,alunoId:a.id,nome:a.nome,valor:+v.insc,al:'centro',turma:t.nome});
    return saveCli(n)});
  ligaDiasAl(ct);
}
/* ---- ficha da turma (animada, a cores) ---- */
const CORES_AL=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa','#f783ac','#38d9a9'];
const bolasDias=(td,ad)=>DIAS.map(d=>`<i class="dbol${td.includes(d)?' t':''}${ad&&ad.includes(d)?' a':''}" title="${d}">${d[0]}</i>`).join('');
function fichaTurma(c,t){
  const mes=hoje().slice(0,7),ct=!!c.centro,pf=S.funcs[t.prof],td=t.dias||[],nomes=(t.alunos||[]).map(i=>S.alunos[i]).filter(Boolean),mc=corMod(t.modalidade);
  const din=x=>com()?'':x;
  const tot=ct&&!com()?nomes.reduce((q,a)=>q+valorAluno(a,mes),0):0;
  const cart=(a,i)=>{
    const ad=(a.dias||[]).filter(d=>td.includes(d)),v=ct?valorAluno(a,mes):0,cor=CORES_AL[i%CORES_AL.length];
    return `<div class="talu" style="--i:${i};--k:${cor}"><div class="tav">${avatar(a)}</div><div class="tinfo"><b>${esc(a.nome)}</b><div class="small mut">${idadeTxt(a.nascimento)}${a.nivel?' · '+esc(a.nivel):''}</div>
      <div class="tbol">${bolasDias(td,ad)}</div><div class="small">${ad.length||vezes(a)||'?'} ${(ad.length||vezes(a))===1?'vez':'vezes'} por semana</div></div>
      <div class="tcx"><span class="tq">Começou<b>${a.inicio?dataPT(a.inicio):'—'}</b></span>${ct&&!com()?`<span class="tq pg">Paga<b>${oculto(v?money(v):'—')}</b>${a.diaPag?`<small>dia ${esc(a.diaPag)}</small>`:''}</span>`:''}</div>
      <div class="row tbt"><button data-a="alTurma" data-id="${esc(t.id)}" data-al="${esc(a.id)}"${ct?' data-c="centro"':''}>Dias${ct&&!com()?' e preço':''}</button><button data-a="abrirAluno" data-id="${esc(a.id)}">Abrir</button></div></div>`};
  abrir(`${esc(t.nome)}`,`<div class="full tficha" style="--mc:${mc}">
    <span class="deco d1">★</span><span class="deco d2">♪</span><span class="deco d3">✦</span><span class="deco d4">♫</span>
    <div class="tcab"><div class="tprof"><div class="tpav">${pf?avatar(pf,true):'<span class="tvz">?</span>'}</div><div><small>Professor(a)</small><h3>${pf?esc(pf.nome):'Por definir'}</h3></div></div>
      <div class="tcx2"><span class="tcp">${esc(t.modalidade||'Aula')}</span>${t.hora?`<span class="tcp h">${esc(t.hora)}${t.fim?' – '+esc(t.fim):''}</span>`:''}</div></div>
    <div class="tdias">${bolasDias(td,null)}</div>
    <div class="tres"><div><b>${nomes.length}</b><small>${nomes.length===1?'aluno':'alunos'}</small></div><div><b>${td.length}</b><small>dias por semana</small></div>${ct&&!com()?`<div><b>${oculto(money(tot))}</b><small>por mês</small></div>`:''}</div>
    <div class="tlista">${nomes.map(cart).join('')||'<p class="mut tvaz">Ainda não há alunos nesta turma. Toque em “Cadastrar aluno”!</p>'}</div>
    <div class="row"><button class="grn" data-a="alunoTurma" data-id="${esc(t.id)}"${ct?' data-c="centro"':''}>${ic('mais',15)} Cadastrar aluno</button></div></div>`,()=>{},'Fechar');
  $('#dlg').classList.add('larga','tfd');
}
function formInscricao(e){
  if(e){abrir('Editar inscrição',campo('data','Data',e.data,'type="date" required')+campo('valor','Valor da inscrição',e.valor,'type="number" min="0" step="any" required')+`<label class="full">Notas<input name="obs" value="${esc(e.obs)}"></label>`+compField(e),async v=>saveTes({...clone(e),data:v.data,valor:+v.valor||0,obs:v.obs,comp:await compNovo(v,e.comp)}));return}
  const cc=centroDoc(),turmas=cc.turmas||[];
  abrir('Nova inscrição · cadastrar aluno',campo('nome','Nome completo',null,'required')+campo('nascimento','Data de nascimento',null,'type="date"')+campo('telefone','Telefone do aluno',null)+campo('encarregado','Encarregado de educação',null)+campo('telEnc','Telefone do encarregado',null)+
    sel('al','Onde vai ter aulas',  'centro',{centro:'CAD Centro',domicilio:'Ao domicílio'})+
    sel('turma','Turma do Centro (os dias e a hora vêm da turma)','',{'':'— sem turma —',...Object.fromEntries(turmas.map(t=>[t.id,`${t.nome} · ${(t.dias||[]).map(d=>d.slice(0,3)).join('/')} ${t.hora||''}`]))})+
    campo('modalidade','Modalidade',null)+sel('professor','Professor (se não houver turma)','',{'':'—',...Object.fromEntries(lista().map(f=>[f.id,f.nome]))})+campo('hora','Hora (se não houver turma)',null,'type="time"')+
    `<fieldset class="full"><legend>Dias das aulas (se não houver turma)</legend><div class="checks">${DIAS.map(d=>`<label class="check"><input type="checkbox" name="dias" value="${d}"> ${d}</label>`).join('')}</div></fieldset>`+
    campo('data','Data da inscrição e início',hoje(),'type="date" required')+campo('valor',`Valor da inscrição (${S.moeda})`,inscPreco(),'type="number" min="0" step="any" required')+compField(null),
  async(v,fd)=>{
    {const ck=chkAluno(v.nome,v.nascimento);if(ck.err||ck.ex){$('#erro').textContent=ck.err||`Este aluno já existe (${TIPOA[ck.ex.tipo]}). Não o repita.`;return false}}
    const t=turmas.find(x=>x.id===v.turma),a={id:uid(),tipo:v.al,clienteId:'',nome:v.nome.trim(),nascimento:v.nascimento,telefone:v.telefone,encarregado:v.encarregado,telEnc:v.telEnc,modalidade:t?t.modalidade:v.modalidade,professor:t?t.prof:v.professor,dias:t?[...(t.dias||[])]:fd.getAll('dias'),hora:t?t.hora:v.hora,inicio:v.data,inicioPratica:v.data,turmaId:t?.id||'',nivel:'Iniciante',estado:'Activo',prog:[],pecas:{}};
    if(!await saveAl(a))return false;
    if(t){const n=clone(cc);n.turmas.find(x=>x.id===t.id).alunos.push(a.id);await saveCli(n)}
    return saveTes({id:uid(),tipo:'inscricao',data:v.data,alunoId:a.id,nome:a.nome,valor:+v.valor||0,al:v.al,turma:t?.nome||'',comp:await compNovo(v,null)})});
}
function formUniforme(e){
  abrir(e?'Editar venda':'Venda de uniformes',campo('data','Data',e?.data||hoje(),'type="date" required')+campo('peca','Peça',e?.peca,'required list="lPeca"')+`<datalist id="lPeca">${S.pecas.map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`+campo('qtd','Quantidade vendida',e?.qtd||1,'type="number" min="1" required')+campo('preco','Preço de venda (cada)',e?.preco,'type="number" min="0" step="any" required')+campo('custo','Custo de compra (cada)',e?.custo,'type="number" min="0" step="any" required')+campo('destino','Vendido para onde / quem (aluno, colégio, Centro…)',e?.destino,'list="lDest"')+`<datalist id="lDest">${[...listaCli().map(c=>c.nome),...listaAl().map(a=>a.nome)].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`+compField(e),
  async v=>{const n=e?{...clone(e),...v}:{id:uid(),tipo:'uniforme',...v};n.qtd=+v.qtd||0;n.preco=+v.preco||0;n.custo=+v.custo||0;delete n.comp;{const cp=await compNovo(v,e?.comp);if(cp)n.comp=cp}
    if(!e){const al=listaAl().find(a=>norm(a.nome)===norm(v.destino));if(al&&S.pecas.includes(v.peca)){const x=clone(al);(x.pecas??={})[v.peca]=true;saveAl(x)}}
    return saveTes(n)});
}
function formEvento(e){
  abrir(e?'Editar evento':'Novo evento',campo('nome','Evento',e?.nome,'required')+campo('data','Data em que se realizou',e?.data||hoje(),'type="date" required')+campo('receita','Quanto entrou',e?.receita,'type="number" min="0" step="any" required')+campo('custo','Quanto custou',e?.custo,'type="number" min="0" step="any" required')+`<label class="full">Como foi o evento<textarea name="descricao" rows="3">${esc(e?.descricao)}</textarea></label>`+compField(e),
  async v=>{const n=e?{...clone(e),...v}:{id:uid(),tipo:'evento',...(S.area==='sec'?{al:'centro'}:{}),...v};n.receita=+v.receita||0;n.custo=+v.custo||0;delete n.comp;{const cp=await compNovo(v,e?.comp);if(cp)n.comp=cp}return saveTes(n)});
}
function formCompra(e){
  abrir(e?'Editar compra':'Compra de equipamento ou material',campo('desc','O que se comprou',e?.desc,'required')+campo('data','Data',e?.data||hoje(),'type="date" required')+campo('qtd','Quantidade',e?.qtd||1,'type="number" min="1" required')+campo('valor','Valor total pago',e?.valor,'type="number" min="0" step="any" required')+(e?'':'<label class="check full"><input type="checkbox" name="inv" checked> Juntar ao inventário (Materiais)</label>')+compField(e),
  async v=>{const n=e?{...clone(e),desc:v.desc,data:v.data,qtd:+v.qtd||1,valor:+v.valor||0}:{id:uid(),tipo:'material',desc:v.desc.trim(),data:v.data,qtd:+v.qtd||1,valor:+v.valor||0};{const cp=await compNovo(v,e?.comp);if(cp)n.comp=cp}
    if(!e&&v.inv){const m=Object.values(S.materiais).find(x=>norm(x.nome)===norm(v.desc));await saveMat(m?{...clone(m),qtd:(+m.qtd||0)+n.qtd}:{id:uid(),nome:v.desc.trim(),categoria:'Compras',qtd:n.qtd,estado:'Novo',local:''})}
    return saveTes(n)});
}
/* ---------- Tesouraria ---------- */
const TABT={insc:'Inscrições',mens:'Mensalidades',uni:'Uniformes',ev:'Eventos'};
const cab=(t,p)=>`<div class="faixa"></div><div class="topo"><h1><small>${t}</small>CAD · Tesouraria</h1><div class="nr">${p}<b>Emitido em ${dataPT(hoje())}</b></div></div>`;
const acT=(e,print)=>print?'':`<td><div class="row">${compBtn(e)}<button data-a="editTes" data-id="${esc(e.id)}">Editar</button><button class="del" data-a="rmTes" data-id="${esc(e.id)}" aria-label="Remover">×</button></div></td>`;
const thA=print=>print?'':'<th></th>';
const totRow=(n,cols,print)=>`<tr class="res"><td colspan="${n}">Total</td>${cols.map(x=>`<td class="n">${x}</td>`).join('')}${print?'':'<td></td>'}</tr>`;
function tabInsc(mes,print){
  const L=tesMes(mes,'inscricao'),vz='<tr><td colspan="6" class="mut">Sem inscrições neste mês.</td></tr>';
  return `<table class="contab"><tr><th>Data</th><th>Aluno</th><th>Onde</th><th>Turma</th><th class="n">Valor</th>${thA(print)}</tr>${L.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${S.alunos[e.alunoId]?`<button class="lk" data-a="abrirAluno" data-id="${esc(e.alunoId)}">${esc(e.nome)}</button>`:esc(e.nome)}</td><td>${e.al==='domicilio'?'Ao domicílio':'CAD Centro'}</td><td>${esc(e.turma||'—')}</td><td class="n">${money(e.valor)}</td>${acT(e,print)}</tr>`).join('')||vz}${L.length?totRow(4,[money(somaT(L,e=>+e.valor||0))],print):''}</table>`;
}
function tabMens(mes,print){
  const r=resumoMes(mes),M=(n,sens)=>(print||!sens||ver())?money(n):'••••••',g=Object.entries({colegio:'Colégios',domicilio:'Ao domicílio',centro:'CAD Centro'});
  return `<table class="contab"><tr><th>Cliente</th><th>Estado</th><th>Data</th><th class="n">Previsto</th><th class="n">Pago</th></tr>${g.map(([k,n])=>{const L=r.L.filter(x=>x.tipo===k),sens=k==='colegio';return `<tr class="sub"><td colspan="3">${n}</td><td class="n">${M(r.G[k].prev,sens)}</td><td class="n">${M(r.G[k].rec,sens)}</td></tr>`+(L.map(x=>{const p=pagoDe(mes,x.id),st=estadoPag(mes,x.e);return `<tr class="i1"><td>${esc(x.nome)}</td><td>${pillP[st][1]}${p&&!print?`<div class="row">${pagBtns(mes,x.id)}</div>`:''}</td><td>${p?dataPT(p.data):'—'}</td><td class="n">${M(x.valor,sens)}</td><td class="n">${M(p?(+p.valor||x.valor):0,sens)}</td></tr>`}).join('')||'<tr class="i1"><td colspan="5">—</td></tr>')}).join('')}${totRow(3,[M(r.prev,true),M(r.rec,true)],true)}</table>`;
}
function tabUni(mes,print){
  const L=tesMes(mes,'uniforme'),q=L.reduce((t,e)=>t+(+e.qtd||0),0),R=somaT(L,e=>e.qtd*e.preco),C=somaT(L,e=>e.qtd*e.custo);
  const dest={};L.forEach(e=>{const k=e.destino||'Sem destino';dest[k]=(dest[k]||0)+(+e.qtd||0)});
  return `<table class="contab"><tr><th>Data</th><th>Peça</th><th>Vendido para</th><th class="n">Qtd</th><th class="n">Preço</th><th class="n">Custo un.</th><th class="n">Receita</th><th class="n">Custo</th><th class="n">Lucro</th>${thA(print)}</tr>${L.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${esc(e.peca)}</td><td>${esc(e.destino||'—')}</td><td class="n">${e.qtd}</td><td class="n">${money(e.preco)}</td><td class="n">${money(e.custo)}</td><td class="n">${money(e.qtd*e.preco)}</td><td class="n">${money(e.qtd*e.custo)}</td><td class="n">${money(e.qtd*(e.preco-e.custo))}</td>${acT(e,print)}</tr>`).join('')||'<tr><td colspan="10" class="mut">Sem vendas neste mês.</td></tr>'}${L.length?`<tr class="res"><td colspan="3">Total · ${q} uniforme(s) vendido(s)</td><td class="n">${q}</td><td></td><td></td><td class="n">${money(R)}</td><td class="n">${money(C)}</td><td class="n">${money(cent(R-C))}</td>${print?'':'<td></td>'}</tr>`:''}</table>${L.length?`<p class="small mut">Para onde se vendeu: ${Object.entries(dest).map(([k,v])=>`${esc(k)} (${v})`).join(' · ')}</p>`:''}`;
}
function tabEv(mes,print){
  const L=tesMes(mes,'evento');
  return `<table class="contab"><tr><th>Data</th><th>Evento</th><th>Como foi</th><th class="n">Entrou</th><th class="n">Custou</th><th class="n">Lucro</th>${thA(print)}</tr>${L.map(e=>`<tr><td>${dataPT(e.data)}</td><td><b>${esc(e.nome)}</b></td><td>${esc(e.descricao||'—')}</td><td class="n">${money(e.receita)}</td><td class="n">${money(e.custo)}</td><td class="n">${money(e.receita-e.custo)}</td>${acT(e,print)}</tr>`).join('')||'<tr><td colspan="7" class="mut">Sem eventos neste mês.</td></tr>'}${L.length?totRow(3,[money(somaT(L,e=>e.receita)),money(somaT(L,e=>e.custo)),money(somaT(L,e=>e.receita-e.custo))],print):''}</table>`;
}
function tabSai(mes,print){
  const r=resumoMes(mes),P=parc(),M=(n,sens=true)=>(print||!sens||ver())?money(n):'••••••',L=tesMes(mes,'material'),cs=pagDoc(mes).custos||[];
  const li=(t,v,sens=true)=>`<tr class="i1"><td>${t}</td><td class="n">${M(v,sens)}</td></tr>`;
  return `<table class="contab"><tr><th>Rubrica</th><th class="n">Valor</th></tr>
  <tr class="sec"><td colspan="2">Custo com o pessoal (do RH)</td></tr>${li('Professores dos colégios',r.salCol)}${li('Professores do CAD Centro',r.salCentro)}${li('Domicílio e outros',r.salOutros)}<tr class="sub"><td>Total do pessoal</td><td class="n">${M(r.sal)}</td></tr>
  <tr class="sec"><td colspan="2">Custo com o espaço (${esc(P.nome)})</td></tr>${li(`${nf(+P.pct||0)}% do ${P.base==='bruto'?'valor bruto':'lucro líquido'} do Centro${P.on?'':' (desligado)'}`,r.parc)}
  <tr class="sec"><td colspan="2">Equipamento e materiais</td></tr>${L.map(e=>`<tr class="i1"><td>${dataPT(e.data)} · ${esc(e.desc)} (${e.qtd})${print?'':` ${compBtn(e)}<button class="lk" data-a="editTes" data-id="${esc(e.id)}">editar</button> <button class="del" data-a="rmTes" data-id="${esc(e.id)}" aria-label="Remover">×</button>`}</td><td class="n">${money(e.valor)}</td></tr>`).join('')||'<tr class="i1"><td colspan="2" class="mut">Nenhuma compra neste mês.</td></tr>'}<tr class="sub"><td>Total de equipamento e materiais</td><td class="n">${money(r.mat)}</td></tr>
  <tr class="sec"><td colspan="2">Outros custos</td></tr>${cs.map(c=>`<tr class="i1"><td>${esc(c.desc)}${print?'':` <button class="del" data-a="rmCusto" data-id="${esc(c.id)}" aria-label="Remover">×</button>`}</td><td class="n">${money(c.valor)}</td></tr>`).join('')||'<tr class="i1"><td colspan="2" class="mut">Nenhum custo adicionado.</td></tr>'}${r.uniC?li('Custo dos uniformes vendidos',r.uniC,false):''}${r.evC?li('Custos dos eventos',r.evC,false):''}<tr class="sub"><td>Total de outros custos</td><td class="n">${M(r.outros+r.uniC+r.evC)}</td></tr>
  <tr class="res"><td>Total de saídas</td><td class="n">${M(r.custo)}</td></tr></table>`;
}
function anualTes(ano,print){
  const M=n=>(print||ver())?money(n):'••••••',R=MESES.map((n,i)=>({n,r:resumoMes(`${ano}-${String(i+1).padStart(2,'0')}`)})),b=R.reduce((x,y)=>y.r.lucro>x.r.lucro?y:x,R[0]);
  return `<table class="contab"><tr><th>Mês</th><th class="n">Entradas</th><th class="n">Saídas</th><th class="n">Lucro</th></tr>${R.map(x=>`<tr class="${x===b&&x.r.lucro>0?'sub':''}"><td>${x.n}${x===b&&x.r.lucro>0?' · melhor mês':''}</td><td class="n">${M(x.r.entradas)}</td><td class="n">${M(x.r.custo)}</td><td class="n">${M(x.r.lucro)}</td></tr>`).join('')}<tr class="res"><td>Total de ${ano}</td><td class="n">${M(cent(R.reduce((t,x)=>t+x.r.entradas,0)))}</td><td class="n">${M(cent(R.reduce((t,x)=>t+x.r.custo,0)))}</td><td class="n">${M(cent(R.reduce((t,x)=>t+x.r.lucro,0)))}</td></tr></table>`;
}
const perT=mes=>`${MESES[+mes.slice(5)-1]} de ${mes.slice(0,4)}`;
function tesFolhaHTML(k,mes){
  if(k==='res')return folhaHTML(cab('Resumo da tesouraria',perT(mes))+contabHTML(mes,true));
  if(k==='ano')return folhaHTML(cab('Resumo anual',mes.slice(0,4))+anualTes(mes.slice(0,4),true));
  if(k==='sai')return folhaHTML(cab('Saídas',perT(mes))+tabSai(mes,true));
  const f={insc:[tabInsc,'Inscrições'],mens:[tabMens,'Mensalidades'],uni:[tabUni,'Venda de uniformes'],ev:[tabEv,'Eventos']}[k];
  return folhaHTML(cab(f[1],perT(mes))+f[0](mes,true));
}
const btnImp=(k,t='Imprimir resumo')=>`<button data-a="tesFolha" data-k="${k}">${ic('print',16)} ${t}</button>`;
function vTResumo(){
  const mes=S.sMes,r=resumoMes(mes),P=parc();
  return `<div class="row between"><h2>${ic('painel',28)} Tesouraria · Resumo</h2><div class="row">${btnColegio()}${btnImp('res','Imprimir mês')}${btnImp('ano','Imprimir ano')}</div></div>${mesNav()}
  <div class="stats">${stat('Entradas',oculto(money(r.entradas)),'check')}${stat('Saídas',oculto(money(r.custo)),'alert')}${stat('Lucro do mês',oculto(money(r.lucro)),'pag')}${stat(esc(P.nome),oculto(money(r.parc)),'estrela')}</div>
  <div class="stats">${stat('Mensalidades recebidas',oculto(money(r.rec)),'pag')}${stat('Inscrições',money(r.ins),'lista')}${stat('Uniformes (lucro)',money(cent(r.uniR-r.uniC)),'shirt')}${stat('Eventos (lucro)',money(cent(r.evR-r.evC)),'estrela')}</div>
  <div class="card"><h3>Demonstração de ${perT(mes)}</h3><div class="scroll">${contabHTML(mes,false)}</div></div>
  <div class="card"><div class="row between"><h3>Ano ${mes.slice(0,4)}</h3></div><div class="scroll">${anualTes(mes.slice(0,4),false)}</div></div>`;
}
function vTEntradas(){
  const mes=S.sMes,t=S.tTab in TABT?S.tTab:'insc',acao={insc:['novaInsc','Nova inscrição'],uni:['novoUni','Registar venda'],ev:['novoEv','Novo evento']}[t];
  const corpo={insc:tabInsc,mens:tabMens,uni:tabUni,ev:tabEv}[t](mes,false);
  return `<div class="row between"><h2>${ic('pag',28)} Tesouraria · Entradas</h2><div class="row">${t==='mens'?btnColegio():''}${btnImp(t,'Imprimir')}${acao?`<button class="pri" data-a="${acao[0]}">${ic('mais',16)} ${acao[1]}</button>`:''}</div></div>
  <div class="row">${Object.entries(TABT).map(([k,v])=>`<button class="${t===k?'pri':''}" data-a="tTab" data-v="${k}">${v}</button>`).join('')}</div>${mesNav()}
  ${t==='insc'?`<p class="small mut">Ao cadastrar uma inscrição, o aluno fica logo registado na Secretaria (CAD Centro ou ao domicílio). O valor normal é ${money(inscPreco())} e muda em Definições.</p>`:t==='mens'?'<p class="small mut">Resumo do que cada aluno e colégio pagou. Para marcar pagamentos, use Secretaria › Pagamentos.</p>':''}
  <div class="card"><div class="scroll">${corpo}</div></div>`;
}
function vTSaidas(){
  const mes=S.sMes;
  return `<div class="row between"><h2>${ic('caixa',28)} Tesouraria · Saídas</h2><div class="row">${btnColegio()}${btnImp('sai','Imprimir')}<button class="pri" data-a="novaCompra">${ic('mais',16)} Compra de material</button></div></div>${mesNav()}
  <div class="card"><div class="scroll">${tabSai(mes,false)}</div></div>
  <div class="card"><h3>Outros custos</h3><p class="small mut">Escreva o nome e o valor que quiser: renda, água, transporte…</p><form class="row" data-novo="custo"><input name="desc" required aria-label="Nome do custo" placeholder="Nome do custo" style="flex:2 1 200px;width:auto"><input name="valor" type="number" min="0" step="any" required aria-label="Valor" placeholder="Valor" style="flex:1 1 120px;width:auto"><button class="grn">Adicionar custo</button></form></div>`;
}
function formMat(m){
  abrir(m?'Editar material':'Novo material',campo('nome','Material',m?.nome,'required')+campo('categoria','Categoria (ex.: Som, Ginástica, Dança)',m?.categoria)+campo('qtd','Quantidade',m?.qtd??1,'type="number" min="0" required')+sel('estado','Estado',m?.estado||'Bom',['Novo','Bom','Usado','Danificado'])+campo('local','Onde está guardado',m?.local)+`<label class="full">Observações<input name="obs" value="${esc(m?.obs)}"></label>`,
  v=>{const n=m?{...clone(m),...v}:{id:uid(),...v};n.qtd=+v.qtd||0;return saveMat(n)});
}
function formAct(a,data){
  abrir(a?'Editar actividade':'Nova actividade',campo('titulo','Actividade',a?.titulo,'required')+campo('data','Data',a?.data||data,'type="date" required')+sel('tipo','Tipo',a?.tipo||'Aula',Object.keys(TACT))+campo('inicio','Hora de início',a?.inicio,'type="time"')+campo('fim','Hora de fim',a?.fim,'type="time"')+campo('modalidade','Modalidade',a?.modalidade)+campo('resp','Responsável',a?.resp,'list="lmod2"')+`<datalist id="lmod2">${lista().map(f=>`<option value="${esc(f.nome)}">`).join('')}</datalist><fieldset class="full"><legend>Quem é mencionado (vê esta actividade na sua agenda)</legend><div class="checks">${lista().map(f=>`<label class="check"><input type="checkbox" name="ment" value="${esc(f.id)}" ${(a?.ment||[]).includes(f.id)?'checked':''}> ${esc(f.nome)}</label>`).join('')}</div></fieldset><label class="full">Observações<textarea name="obs" rows="2">${esc(a?.obs)}</textarea></label>`+(a?'<div class="full"><button type="button" class="del" data-a="rmAct" data-id="'+esc(a.id)+'">Eliminar actividade</button></div>':''),
  (v,fd)=>{const n=a?{...clone(a),...v}:{id:uid(),...v};n.ment=fd.getAll('ment');return saveAct(n)});
}
const FORMAS=['Dinheiro','Transferência','Multicaixa','Cheque','Outro'];
async function anexarComp(file){
  if(file.size>MAX_MB*1048576){toast(`Ficheiro demasiado grande (máximo ${MAX_MB} MB).`);return null}
  if(file.type!=='application/pdf'&&!file.type.startsWith('image/')){toast('Use uma foto ou um PDF.');return null}
  const id='comp-'+uid();try{await blobPut(id,file);return {id,nome:file.name,tipo:file.type,tam:file.size}}catch{toast('Não foi possível guardar o comprovativo.');return null}
}
async function compNovo(v,ant){if(!(v.comp&&v.comp.size))return ant||null;const c=await anexarComp(v.comp);if(c&&ant)blobDel(ant.id).catch(()=>{});return c||ant||null}
const compField=e=>local?`<label class="full">Comprovativo (foto ou PDF)${e?.comp?` · já anexado: ${esc(e.comp.nome)}`:''}<input type="file" name="comp" accept="image/*,application/pdf"></label>`:'';
const compBtn=e=>local&&e.comp?`<button data-a="verComp" data-id="${esc(e.comp.id)}">${ic('file',15)} Comprovativo</button>`:'';
const proxNr=ano=>'RC '+ano+'/'+String(Math.max(0,...Object.values(S.pagos).flatMap(d=>Object.values(d.itens||{})).map(i=>i.nr&&i.nr.startsWith('RC '+ano+'/')?+i.nr.slice(8):0))+1).padStart(4,'0');
const pagBtns=(m,id)=>{const p=pagoDe(m,id);if(!p)return '';return `<button data-a="recibo" data-id="${esc(id)}" data-m="${m}">${ic('print',15)} Recibo</button>${compBtn(p)}${local?`<button data-a="formComp" data-id="${esc(id)}" data-m="${m}">${ic('mais',15)} ${p.comp?'Trocar':'Anexar'} comprovativo</button>`:''}`};
function formComp(mes,e){
  const p=pagoDe(mes,e.id);
  abrir('Comprovativo · '+esc(e.nome),`<p class="full small mut">${MESES[+mes.slice(5)-1]} de ${mes.slice(0,4)} · ${p?money(p.valor):''}</p>`+compField(p),
  async v=>{if(!(v.comp&&v.comp.size))return false;const c=await anexarComp(v.comp);if(!c)return false;const ant=p?.comp;const ok=await mudaPag(mes,d=>{if(d.itens[e.id])d.itens[e.id].comp=c});if(ok&&ant)blobDel(ant.id).catch(()=>{});return ok});
}
function reciboCliHTML(mes,e){
  const p=pagoDe(mes,e.id),col=!e.tipo,[y,m]=mes.split('-'),val=+p.valor||0;
  let linhas='',extra='';
  if(col){const tp=e.tipoPag||'fixo';
    linhas=tp==='turma'?(e.turmas||[]).filter(t=>+t.valor).map(t=>`<tr><td>${esc(t.nome)} · ${money(t.valor)} ${BASES[t.base||'mes']}${t.base==='aula'?' · '+nAulasT(e,t,mes)+' aula(s)':t.base==='aluno'?' · '+(+t.nAlunos||(t.alunos||[]).length)+' aluno(s)':''}</td><td class="n">${money(valorTurma(t,mes,e))}</td></tr>`).join(''):`<tr><td>Serviços de ensino · ${esc(TIPOPAG[tp])}</td><td class="n">${money(valorCli(e,mes))}</td></tr>`;}
  else if(e.tipo==='domicilio'){const au=aulasAluno(e,mes);
    linhas=`<tr><td>Aulas ao domicílio${e.modalidade?' · '+esc(e.modalidade):''} · ${au.filter(x=>x.estado!=='cancelada').length} aula(s)${e.base==='aula'?' a '+money(e.valor):' · mensalidade'}</td><td class="n">${money(valorAluno(e,mes))}</td></tr>`;
    extra=`<h3 style="margin:16px 0 6px">Aulas do mês</h3><table class="contab"><tr><th>Data</th><th>Dia</th><th>Hora</th><th>Estado</th></tr>${au.map(x=>`<tr${x.estado==='cancelada'?' class="i2"':''}><td>${dataPT(x.data)}</td><td>${diaSemana(x.data)}</td><td>${esc(e.hora||'')}</td><td>${ESTA[x.estado]?.[1]||x.estado}</td></tr>`).join('')||'<tr><td colspan="4">—</td></tr>'}</table>`}
  else linhas=`<tr><td>Mensalidade CAD Centro${e.modalidade?' · '+esc(e.modalidade):''} · ${vezes(e)||'—'} aula(s) por semana (${(e.dias||[]).map(d=>d.slice(0,3)).join(', ')||'—'})</td><td class="n">${money(valorAluno(e,mes))}</td></tr>`;
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Recibo de pagamento</small>CAD · Companhia de Artes e Desportos</h1><div class="nr">${esc(p.nr||'Recibo')}<b>${money(val)}</b>Emitido em ${dataPT(hoje())}</div></div>
  <p><b>Recebemos de:</b> ${esc(e.nome)}${col&&e.nif?' · NIF '+esc(e.nif):''}${!col&&e.encarregado?'<br><b>Encarregado:</b> '+esc(e.encarregado):''}${col&&e.morada?'<br>'+esc(e.morada):''}<br><b>Referente a:</b> ${MESES[+m-1]} de ${y}</p>
  <table class="contab"><tr><th>Descrição</th><th class="n">Valor</th></tr>${linhas}<tr class="sub"><td>Pago em ${dataPT(p.data)} · ${esc(p.forma||'—')}</td><td class="n"></td></tr><tr class="res"><td>Valor recebido</td><td class="n">${money(val)}</td></tr></table>${extra}<p class="small" style="margin-top:14px;color:#56627c">Obrigado pela confiança. CAD · Companhia de Artes e Desportos.</p>`);
}
function formPago(mes,e,valor){
  abrir('Marcar como pago · '+esc(e.nome),`<p class="full">${MESES[+mes.slice(5)-1]} de ${mes.slice(0,4)} · valor previsto <b>${money(valor)}</b></p>`+campo('data','Data do pagamento',hoje(),'type="date" required')+campo('valor','Valor recebido',valor,'type="number" min="0" step="any" required')+sel('forma','Forma de pagamento','Dinheiro',FORMAS)+compField(null),
  async v=>{const comp=await compNovo(v,null),nr=proxNr(v.data.slice(0,4));return mudaPag(mes,d=>{d.itens[e.id]={data:v.data,valor:+v.valor||0,forma:v.forma,nr,...(comp?{comp}:{})}})});
}
const minLoc=l=>{const h=x=>{const m=/^(\d+):(\d+)/.exec(x||'');return m?+m[1]*60+ +m[2]:null},a=h(l.entrada),b=h(l.saida);return a!=null&&b!=null&&b>a?b-a:45};
async function sincLocal(f,l){   // o local do funcionário muda a turma do colégio (e cria o colégio se ainda não existe)
  if(souPessoa()||!l||l.estado==='Inactivo'||!['Colégio','Centro CAD'].includes(l.tipo)||(l.tipo==='Colégio'&&!l.instituicao))return '';
  const chave=f.id+'|'+l.id,centro=l.tipo==='Centro CAD';
  let c=centro?clone(centroDoc()):listaCli().find(x=>norm(x.nome)===norm(l.instituicao)),novo=false;
  if(!c){c={id:uid(),criadoEm:new Date().toISOString(),por:S.perfil,nome:l.instituicao,inicio:l.inicio||hoje(),valor:0,tipoPag:'turma',totalAlunos:'',mods:[],turmas:[],estado:'Activo'};novo=true}else c=clone(c);
  c.turmas??=[];c.mods??=[];
  const nova={modalidade:l.modalidade||'',hora:l.entrada||'',fim:l.saida||'',dias:l.dias||[],prof:f.id,nAlunos:+l.alunos||0,...(centro?{}:{valor:+l.valorColegio||0,base:l.baseColegio||'mes'})};
  let t=c.turmas.find(x=>x.rh===chave);
  if(!t){c.turmas.push({id:uid(),rh:chave,nome:`${l.modalidade||'Turma'} · ${f.nome}`,alunos:[],...nova})}
  else{const k=x=>JSON.stringify([x.modalidade,x.hora,x.fim,x.dias,x.prof,x.valor,x.base,x.nAlunos]);const a=k(t);Object.assign(t,nova);if(k(t)===a&&!novo)return ''}
  if(l.modalidade&&!c.mods.some(m=>norm(m.nome)===norm(l.modalidade)))c.mods.push({id:uid(),nome:l.modalidade,min:minLoc(l)});
  if(!c.tipoPag)c.tipoPag=c.turmas.some(x=>+x.valor)?'turma':'fixo';
  return await saveCli(c)?(novo?`Colégio «${c.nome}» criado com este horário.`:`Atualizado também no ${centro?'Centro CAD':'colégio «'+c.nome+'»'}.`):'';
}
async function sincTurma(c,t){   // a turma do colégio muda o local do funcionário
  if(souPessoa()||!t||!t.rh)return '';
  const [fid,lid]=String(t.rh).split('|'),f0=S.funcs[fid],l0=f0?.locais?.find(x=>x.id===lid);if(!l0)return '';
  const f=clone(f0),l=f.locais.find(x=>x.id===lid);
  const nv={modalidade:t.modalidade||'',entrada:t.hora||'',saida:t.fim||'',dias:t.dias||[],alunos:+t.nAlunos||0};
  if(!c.centro&&!com()){nv.valorColegio=+t.valor||0;nv.baseColegio=t.base||'mes'}
  const k=x=>JSON.stringify(Object.keys(nv).map(y=>x[y]??''));const a=k(l);
  if((t.hora||'')!==(l.entrada||'')||(t.fim||'')!==(l.saida||'')){l.horas={};(t.dias||[]).forEach(d=>{l.horas[d]={entrada:t.hora||'',saida:t.fim||''}})}
  else{const h={};(t.dias||[]).forEach(d=>{h[d]=l.horas?.[d]||{entrada:t.hora||'',saida:t.fim||''}});l.horas=h}
  Object.assign(l,nv);
  if(k(l)===a&&JSON.stringify(l.horas)===JSON.stringify(l0.horas))return '';
  return await saveFunc(f)?`Atualizado também na ficha de ${f.nome} (RH).`:'';
}
async function importarRH(){
  let nc=0,nt=0,na=0,nm=0;
  for(const f of lista())for(const l of (f.locais||[])){
    if(l.estado==='Inactivo')continue;
    if(l.tipo==='Colégio'&&l.instituicao){
      let c=listaCli().find(x=>norm(x.nome)===norm(l.instituicao)),novo=false;
      if(!c){c={id:uid(),criadoEm:new Date().toISOString(),por:S.perfil,nome:l.instituicao,inicio:l.inicio||hoje(),valor:0,tipoPag:'turma',totalAlunos:'',mods:[],turmas:[],estado:'Activo'};novo=true}else c=clone(c);
      c.mods??=[];c.turmas??=[];
      if(l.modalidade&&!c.mods.some(m=>norm(m.nome)===norm(l.modalidade))){c.mods.push({id:uid(),nome:l.modalidade,min:minLoc(l)});nm++}
      const chave=f.id+'|'+l.id;
      if(!c.turmas.some(t=>t.rh===chave)){c.turmas.push({id:uid(),rh:chave,nome:`${l.modalidade||'Turma'} · ${f.nome}`,modalidade:l.modalidade||'',hora:l.entrada||'',fim:l.saida||'',dias:l.dias||[],prof:f.id,valor:+l.valorColegio||0,base:l.baseColegio||'mes',nAlunos:+l.alunos||0,alunos:[]});nt++}
      if(!+c.totalAlunos&&+l.alunos)c.totalAlunos=+l.alunos;
      if(!c.tipoPag)c.tipoPag=c.turmas.some(t=>+t.valor)?'turma':'fixo';
      if(c.tipoPag==='turma'||!c.tipoPag){}
      if(await saveCli(c)&&novo)nc++}
    if(l.tipo==='Centro CAD'){
      const c=clone(centroDoc()),chave=f.id+'|'+l.id;c.turmas??=[];
      if(!c.turmas.some(t=>t.rh===chave)){c.turmas.push({id:uid(),rh:chave,nome:`${l.modalidade||'Turma'} · ${f.nome}`,modalidade:l.modalidade||'',hora:l.entrada||'',fim:l.saida||'',dias:l.dias||[],prof:f.id,nAlunos:+l.alunos||0,alunos:[]});if(await saveCli(c))nt++}}
    if(l.tipo==='Ao domicílio'&&l.instituicao&&!listaAl().some(a=>a.tipo==='domicilio'&&norm(a.nome)===norm(l.instituicao))){
      if(await saveAl({id:uid(),tipo:'domicilio',nome:l.instituicao,modalidade:l.modalidade||'',professor:f.id,dias:l.dias||[],hora:l.entrada||'',valor:+l.valorColegio||0,inicio:l.inicio||hoje(),nivel:'Iniciante',estado:'Activo',prog:[],pecas:{}}))na++}
  }
  toast(nc||nt||na||nm?`Importado do RH: ${nc} colégio(s) novo(s), ${nt} turma(s) com valores, ${nm} modalidade(s), ${na} aluno(s) ao domicílio.`:'Nada de novo para importar do RH.');
}
function rotular(){
  document.querySelectorAll('#app table:not(.contab)').forEach(t=>{
    const rows=[...t.querySelectorAll('tr')],head=rows.find(r=>r.querySelector('th'));if(!head)return;
    const ths=[...head.children].map(x=>x.textContent.trim());head.classList.add('thr');t.classList.add('rt');
    rows.forEach(r=>{if(r===head||[...r.children].some(c=>c.colSpan>1))return;[...r.children].forEach((c,i)=>{if(c.tagName==='TD'&&ths[i])c.setAttribute('data-l',ths[i])})});
  });
}
function render(){
  if(!S.ready)return;
  aplicarPend();
  const foco=document.activeElement?.id;
  if(S.perfil&&!PERFIS[S.perfil].areas.includes(S.area)){entrarPerfil(S.perfil,S.profId);return}
  document.body.classList.toggle('landing',!S.perfil);document.body.dataset.area=S.area||'';document.body.className=document.body.className.replace(/\bp-\w+/g,'').trim()+(S.perfil?' p-'+S.perfil:'');
  const pm=S.perfil?PERFIS[S.perfil]:null,npd=pendentes().length;
  const verAreas=S.perfil==='adm'?pm.areas.filter(k=>['ini','ger'].includes(k)||k===S.area):pm?.areas||[];
  const hic=S.perfil==='adm'?`<span class="hic"><button class="${S.area==='def'?'on':''}" data-a="area" data-v="def" title="Definições" aria-label="Definições">${ic('def',20)}</button><button class="${S.area==='apr'?'on':''}" data-a="area" data-v="apr" title="Aprovações" aria-label="Aprovações">${ic('check',20)}${npd?`<span class="badge">${npd}</span>`:''}</button></span>`:'';
  $('#areas').innerHTML=pm&&pm.areas.length>1?verAreas.filter(k=>S.perfil!=='adm'||(k!=='def'&&k!=='apr')).map(k=>`<button class="${S.area===k?'pri':''}" data-a="area" data-v="${k}" aria-pressed="${S.area===k}">${AREAN[k]}${k==='apr'&&npd?` <span class="badge">${npd}</span>`:''}</button>`).join('')+hic:'';
  let nv=S.area==='tes'?NAVTES:S.area==='sec'?NAVSEC:S.area==='ger'?NAVGER:S.area==='com'?NAVCOM:S.area==='rh'?NAVRH:[];
  if(S.area==='com'&&S.perfil==='com')nv=[...nv,['perfil','O meu perfil','user']];
  $('#nav').innerHTML=nv.map(([v,n,i])=>`<button data-a="ir" data-v="${v}" aria-current="${viewNav()===v}">${ic(i,18)}<span>${n}</span></button>`).join('');
  {let bn=$('#bnav');if(!bn){bn=document.createElement('div');bn.id='bnav';bn.setAttribute('role','navigation');bn.setAttribute('aria-label','Atalhos');document.body.appendChild(bn)}
   const cur=viewNav(),prim=nv.length>5?[...nv.slice(0,4)]:nv.slice(0,5);
   if(nv.length>5&&!prim.some(x=>x[0]===cur)){const at=nv.find(x=>x[0]===cur);if(at)prim[3]=at}
   bn.hidden=nv.length<2||document.body.classList.contains('landing');
   bn.innerHTML=prim.map(([v,n,i])=>`<button data-a="ir" data-v="${v}" aria-current="${cur===v}">${ic(i,22)}<span>${n.replace(/ e /,' · ').split(' · ')[0]}</span></button>`).join('')+(nv.length>5?`<button data-a="menu" aria-label="Mais opções">${ic('lista',22)}<span>Mais</span></button>`:'')}
  $('#quem').innerHTML=pm?`<span class="small mut">${pm.n}${S.perfil==='prof'&&S.funcs[S.profId]?' · '+esc(S.funcs[S.profId].nome):''}</span>${S.travado?'':'<button data-a="trocar">Trocar perfil</button>'}${S.nuvem?'<button data-a="sairNuvem">Sair</button>':''}`:'';
  $('#logo').innerHTML=logoHTML('hlogo');
  document.querySelector('header .marca small').textContent=S.perfil?{ini:'Companhia de Artes e Desportos',ger:'Direção',rh:'Recursos Humanos',sec:'Secretaria · CAD Centro',tes:'Finanças',com:'Gestor Comercial',def:'Definições',apr:'Aprovações',prof:'O meu perfil'}[S.area]:'Companhia de Artes e Desportos';
  $('#banner').innerHTML=S.view==='inicio'&&bannerSrc()?`<img class="faixa" src="${bannerSrc()}" alt="">`:'';
  let h;
  if(!S.perfil){$('#app').classList.add('anim');$('#app').innerHTML=vEntrada();$('#banner').innerHTML='';return}
  if(S.view==='inicio')h=vInicio();
  if(S.view==='apr')h=vApr();
  if(S.view==='perfil')h=vPerfil();
  if(S.view==='melhor')h=vMelhor();
  if(S.view==='cand')h=vCand();
  if(S.view==='candidato')h=vCandidato();
  if(S.view==='metas')h=vObjs();
  if(S.view==='reunioes')h=vReunioes();
  if(S.view==='reuniao')h=vReuniao();
  if(SECV.includes(S.view))h=vSec();
  if(S.area==='ger'&&['sDom','sCentro','sColegios'].includes(S.view))h=backMod()+h;
  if(S.view==='painel')h=lista().length?vPainel():'<div class="card"><h2>Bem-vindo</h2><p>Ainda não há funcionários.</p><button class="pri" data-a="novoFunc">Adicionar funcionário</button></div>';
  if(S.view==='lista')h=`<div class="row between"><h2>Funcionários</h2><button class="pri" data-a="novoFunc">Adicionar funcionário</button></div><input type="search" id="q" aria-label="Pesquisar" placeholder="Pesquisar nome, função, modalidade ou instituição" value="${esc(S.q)}"><div class="grid" id="res">${vLista()}</div>`;
  if(S.view==='agenda'){const fs=S.agFunc&&S.funcs[S.agFunc]?[S.funcs[S.agFunc]]:lista();h=`<h2>${ic('agenda',28)} Agenda geral</h2>${vAgenda(fs,true)}`}
  if(S.view==='pag')h=`<h2>${ic('pag',28)} Pagamentos</h2>${tabelaPag(lista())}`;
  if(S.view==='def')h=vDefs();
  {const kv=S.area+'|'+S.view+'|'+S.id+'|'+S.cid+'|'+S.aid;$('#app').classList.toggle('anim',kv!==S._kv);S._kv=kv}
  $('#app').innerHTML=h;rotular();carregarBlobs();
  {const k=S.area+'|'+S.view,ap=$('#app');if(k!==S._k){S._k=k;ap.classList.add('vin');clearTimeout(S._vt);S._vt=setTimeout(()=>ap.classList.remove('vin'),360)}}
  if(foco){const e=document.getElementById(foco);if(e)e.focus({preventScroll:true})}
}

/* ---------- formulários ---------- */
const PERF_N={adm:'Administração',rh:'RH',sec:'Secretaria',fin:'Finanças',com:'Gestor Comercial',prof:'Professor',pendente:'Pendente'};
function utilHTML(){
  if(!S.nuvem||S.perfil!=='adm')return '';
  if(!S._utilOk){S._utilOk=1;Promise.all([CADNUVEM.listar(),CADNUVEM.admins()]).then(([l,a])=>{S.util=l;S.admEm=a;render()}).catch(()=>{S._utilOk=0;S.util=[]})}
  const l=S.util||[],pend=l.filter(u=>u.perfil==='pendente'&&!u.ativo),resto=l.filter(u=>!(u.perfil==='pendente'&&!u.ativo));
  return `<div class="card stack"><div class="row between"><h3>${ic('user',20)} Utilizadores</h3><button class="pri" data-a="uNovo">Nova conta</button></div>
  <p class="small mut">Quem pode entrar no sistema. Só a Administração cria contas. Quem estiver "Pendente" ou inativo não tem acesso.</p>
  ${pend.length?`<div class="note apv"><b>${pend.length} pedido(s) à espera de aprovação</b></div><div class="stack">${pend.map(u=>`<div class="obj"><div><b>${esc(u.nome||u.email)}</b><div class="small mut">${esc(u.email)} · pede acesso a ${PERF_N[u.pedido]||'(não indicou)'}</div></div><div class="row">${u.pedido?`<button class="pri" data-a="uAprova" data-id="${u.id}">Aprovar</button>`:`<button data-a="uEdit" data-id="${u.id}">Escolher área</button>`}<button class="de" data-a="uRecusa" data-id="${u.id}">Recusar</button></div></div>`).join('')}</div>`:''}
  ${resto.length?`<div class="stack">${resto.map(u=>`<div class="obj"><div><b>${esc(u.nome||u.email)}</b><div class="small mut">${esc(u.email)} · ${PERF_N[u.perfil]||u.perfil}${u.id===S.nuvem.id?' · (você)':''}</div></div><div class="row"><span class="pill ${u.ativo?'ok':'at'}">${u.ativo?'Ativo':'Inativo'}</span><button data-a="uEdit" data-id="${u.id}">Editar</button></div></div>`).join('')}</div>`:(pend.length?'':'<p class="mut">A carregar…</p>')}
  <div class="stack"><h4>Administradores por e-mail</h4><p class="small mut">Quem se registar com um destes e-mails e confirmar o e-mail entra logo como Administração, sem aprovação.</p>
  <div class="row">${(S.admEm||[]).map(e=>`<span class="pill">${esc(e)} <button class="x" data-a="aDel" data-id="${esc(e)}" aria-label="Remover">×</button></span>`).join('')}<button data-a="aNovo">Adicionar e-mail</button></div></div></div>`;
}
const recarregaUtil=()=>{S._utilOk=0;render()};
const gerarSenha=()=>{const c='abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';const r=crypto.getRandomValues(new Uint8Array(14));return [...r].map(x=>c[x%c.length]).join('')};
const campoSenha=()=>`<label class="full">Palavra-passe (mínimo 10 caracteres)<input name="password" value="${gerarSenha()}" minlength="10" autocomplete="off"></label><p class="small mut full">Anote-a e envie-a à pessoa. Depois de gravar já não é possível vê-la, só mudar para outra.</p>`;
const optPerf=()=>Object.fromEntries(Object.entries(PERF_N).filter(([k])=>k!=='pendente'));
const fichas=()=>Object.fromEntries([['','— escolher —'],...lista().map(f=>[f.id,f.nome])]);
function uAprova(id){const u=(S.util||[]).find(x=>x.id===id);if(!u||!u.pedido)return;
  if(u.pedido==='prof'||u.pedido==='com')return abrir('Aprovar · '+esc(u.email),`<p class="full small mut">${PERF_N[u.pedido]}: indique qual é a ficha desta pessoa em RH. Só vê os seus próprios dados.</p>`+sel('fid','Ficha do funcionário','',fichas()),async v=>{if(!v.fid){$('#erro').textContent='Escolha a ficha.';return false}try{await CADNUVEM.atualizar(id,{perfil:u.pedido,ativo:true,funcionario_id:v.fid});recarregaUtil()}catch{$('#erro').textContent='Não foi possível aprovar.';return false}},'Aprovar');
  CADNUVEM.atualizar(id,{perfil:u.pedido,ativo:true}).then(()=>{recarregaUtil();toast('Acesso aprovado: '+PERF_N[u.pedido]+'.')}).catch(()=>toast('Não foi possível aprovar.'))}
function uRecusa(id){const u=(S.util||[]).find(x=>x.id===id);
  abrir('Recusar pedido',`<p class="full">Recusar o pedido de <b>${esc(u?.email||'')}</b>? A conta é apagada e a pessoa não consegue entrar.</p>`,async()=>{try{await CADNUVEM.fn({acao:'apagar',id});recarregaUtil();toast('Pedido recusado.')}catch(e){$('#erro').textContent=e.message;return false}},'Sim, recusar')}
function aNovo(){abrir('Novo administrador',campo('email','E-mail','','type="email" required'),async v=>{try{await CADNUVEM.addAdmin(v.email);recarregaUtil()}catch{$('#erro').textContent='Não foi possível adicionar.';return false}},'Adicionar')}
function aDel(e){if(e===S.nuvem.email)return toast('Não pode remover o seu próprio e-mail.');CADNUVEM.delAdmin(e).then(recarregaUtil).catch(()=>toast('Não foi possível remover.'))}
function uNovo(){
  abrir('Nova conta',campo('email','E-mail','','type="email" required')+campo('nome','Nome','')+sel('perfil','Perfil','rh',optPerf())+sel('fid','Ficha (só para Professor e Gestor Comercial)','',fichas())+campoSenha(),async v=>{
    try{await CADNUVEM.fn({acao:'criar',email:v.email,nome:v.nome,perfil:v.perfil,password:v.password,funcionario_id:v.fid||null});recarregaUtil();toast('Conta criada. Envie o e-mail e a palavra-passe à pessoa.')}
    catch(e){$('#erro').textContent=e.message;return false}},'Criar conta');
}
function uEdit(id){
  const u=(S.util||[]).find(x=>x.id===id);if(!u)return;const eu=id===S.nuvem.id;
  abrir('Conta · '+esc(u.email),campo('nome','Nome',u.nome||'')+(eu?'':sel('perfil','Perfil',u.perfil,{pendente:'Pendente',...optPerf()})+sel('ativo','Estado',u.ativo?'1':'0',{1:'Ativo',0:'Inativo'})+(['prof','com'].includes(u.perfil)||u.pedido?sel('fid','Ficha do funcionário (Professor / Gestor Comercial)',u.funcionario_id||'',fichas()):''))+
    `<div class="full row"><button type="button" data-a="uSenha" data-id="${id}">Mudar palavra-passe</button>${eu?'':`<button type="button" class="de" data-a="uDel" data-id="${id}">Apagar conta</button>`}</div>`,
    async v=>{try{const c={nome:v.nome||null};if(!eu){c.perfil=v.perfil;c.ativo=v.ativo==='1'&&v.perfil!=='pendente';if(v.fid!==undefined)c.funcionario_id=v.fid||null;if(['prof','com'].includes(v.perfil)&&c.ativo&&!c.funcionario_id){$('#erro').textContent='Escolha a ficha do funcionário.';return false}}await CADNUVEM.atualizar(id,c);recarregaUtil()}catch{$('#erro').textContent='Não foi possível guardar.';return false}});
}
function uSenha(id){
  abrir('Nova palavra-passe',campoSenha(),async v=>{try{await CADNUVEM.fn({acao:'senha',id,password:v.password});toast('Palavra-passe mudada.')}catch(e){$('#erro').textContent=e.message;return false}},'Mudar');
}
function uDel(id){
  const u=(S.util||[]).find(x=>x.id===id);
  abrir('Apagar conta',`<p class="full">Apagar a conta de <b>${esc(u?.email||'')}</b>? A pessoa deixa de poder entrar. Os dados que criou ficam.</p>`,async()=>{try{await CADNUVEM.fn({acao:'apagar',id});recarregaUtil();toast('Conta apagada.')}catch(e){$('#erro').textContent=e.message;return false}},'Sim, apagar');
}
const campo=(n,t,v,x='')=>`<label>${t}<input name="${n}" value="${esc(v)}" ${x}></label>`;
const sel=(n,t,v,o)=>`<label>${t}<select name="${n}">${(Array.isArray(o)?o.map(x=>[x,x]):Object.entries(o)).map(([k,l])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
function abrir(titulo,corpo,onSave,ok='Guardar'){
  const d=$('#dlg');if(d.open)d.close();d.className='';d.innerHTML=`<form><h2>${titulo}</h2><div class="form">${corpo}</div><p id="erro" class="bad" role="alert"></p><div class="row between"><button type="button" data-a="fechar">Cancelar</button><button class="pri">${ok}</button></div></form>`;
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const b=e.submitter;if(b)b.disabled=true;const fd=new FormData(e.target);
    const r=await onSave(Object.fromEntries(fd),fd);if(r===false){if(b)b.disabled=false}else d.close()};
  d.showModal();
}
const confirmar=(texto,fn)=>abrir('Confirmar',`<p class="full">${esc(texto)}</p>`,fn,'Sim, remover');
const grelha=(l,dia)=>`<fieldset class="full"><legend>Dias e horas de trabalho (marque os dias)</legend><div class="dia small mut"><span>Dia</span><span>Entrada</span><span>Saída</span></div>${DIAS.map((d,i)=>{const on=(l.dias||[]).includes(d)||d===dia,h=l.id?hd(l,d):{};return `<div class="dia"><label><input type="checkbox" name="dias" value="${d}" ${on?'checked':''}> ${d}</label><input type="time" name="e${i}" aria-label="Entrada ${d}" value="${esc(h.entrada||'')}"><input type="time" name="s${i}" aria-label="Saída ${d}" value="${esc(h.saida||'')}"></div>`}).join('')}<p class="small mut">Se deixar as horas de um dia vazias, usa as do primeiro dia preenchido. Pode deixar as horas por definir.</p></fieldset>`;
function lerHorario(v,fd){
  const dias=fd.getAll('dias');
  const par=d=>({entrada:v['e'+DIAS.indexOf(d)],saida:v['s'+DIAS.indexOf(d)]});
  const modelo=dias.map(par).find(h=>h.entrada&&h.saida);
  const horas={};
  for(const d of dias){const p=par(d),h={entrada:p.entrada||modelo?.entrada||'',saida:p.saida||modelo?.saida||''};
    if(!h.entrada!==!h.saida){toast(d+': indique a entrada e a saída.');return null}
    if(h.entrada&&h.saida<=h.entrada){toast(d+': a saída tem de ser depois da entrada.');return null}horas[d]=h}
  DIAS.forEach((d,i)=>{delete v['e'+i];delete v['s'+i]});
  return {dias,horas,entrada:horas[dias[0]]?.entrada||'',saida:horas[dias[0]]?.saida||''};
}
function formHorario(f,l){
  abrir('Editar horário',`<p class="full">${esc(f.nome)} · ${esc(l.instituicao)} · ${esc(l.funcao)}</p>`+grelha(l),async(v,fd)=>{const h=lerHorario(v,fd);if(!h)return false;
    const n=clone(S.funcs[f.id]);Object.assign(n.locais.find(x=>x.id===l.id),h);const ok=await saveFunc(n);if(ok){const m=await sincLocal(n,n.locais.find(x=>x.id===l.id));if(m)setTimeout(()=>toast(m),80)}return ok});
}
function escolherFunc(){
  if(!lista().length)return formFunc();
  abrir('Adicionar horário',sel('func','Funcionário',lista()[0].id,Object.fromEntries(lista().map(f=>[f.id,f.nome]))),v=>{setTimeout(()=>formLocal(S.funcs[v.func]));return true},'Continuar');
}
function formFunc(f){
  abrir(f?'Editar dados':'Novo funcionário',campo('nome','Nome completo',f?.nome,'required')+campo('telefone','Telefone',f?.telefone)+campo('email','E-mail',f?.email,'type="email"')+campo('doc','N.º do documento',f?.doc)+sel('estado','Estado',f?.estado||'Activo',['Activo','Inactivo']),
  async v=>{if(!f&&lista().some(x=>x.nome.trim().toLowerCase()===v.nome.trim().toLowerCase())){toast('Já existe um funcionário com este nome. Abra a ficha dele para adicionar locais.');return false}
    const n=f?{...f,...v}:{id:uid(),...v,funcoes:[],modalidades:[],locais:[]};
    if(!await saveFunc(n))return false;if(!f){S.view='perfil';S.id=n.id;S.tab='perfil';render()}});
}
function formLocal(f,l={},nota=''){
  const dl_=(id,k)=>`<datalist id="${id}">${[...new Set(lista().flatMap(x=>x[k]||[]))].map(x=>`<option value="${esc(x)}">`).join('')}</datalist>`;
  abrir(l.id?'Editar local de trabalho':'Adicionar Local de Trabalho',
  (nota?`<p class="full note">${esc(nota)}</p>`:'')+campo('instituicao','Nome da instituição ou local',l.instituicao,'required')+sel('tipo','Tipo de local',l.tipo||'Colégio',TIPOS)+campo('endereco','Endereço ou localização',l.endereco)+
  campo('funcao','Função exercida',l.funcao,'required list="lf"')+campo('modalidade','Modalidade ou actividade',l.modalidade,'list="lm"')+dl_('lf','funcoes')+dl_('lm','modalidades')+
  grelha(l)+sel('vinculo','Tipo de vínculo',l.vinculo||VINC[2],VINC)+
  sel('pagoEm','Pagamento deste local',l.incluido?l.pagoEm:'',Object.fromEntries([['','Tem salário próprio'],...(f.locais||[]).filter(x=>!x.incluido&&x.id!==l.id).map(x=>[x.id,`Incluído em: ${x.instituicao} (${BASES[x.base]}, ${x.salario})`])]))+campo('salario','Salário do professor',l.salario,'type="number" min="0" step="any"')+campo('previstas','Aulas a dar por mês (opcional: se vazio, conta pelo horário)',l.previstas,'type="number" min="0"')+campo('diasMes','Dias de trabalho no mês (pago por mês)',l.diasMes,'type="number" min="1" max="31"')+sel('base','Salário pago',l.base||'mes',BASES)+
  campo('valorColegio','Valor que o colégio/cliente paga',l.valorColegio,'type="number" min="0" step="any"')+sel('baseColegio','Colégio/cliente paga',l.baseColegio||'mes',BASES)+
  campo('alunos','Número de alunos',l.alunos,'type="number" min="0"')+campo('inicio','Data de início',l.inicio||hoje(),'type="date"')+sel('irt','Descontar IRT neste local?',l.irt===false?'nao':'sim',{sim:'Sim',nao:'Não'})+sel('estado','Estado',l.estado||'Activo',['Activo','Inactivo'])+
  `<label class="full">Observações<textarea name="obs" rows="2">${esc(l.obs)}</textarea></label>`,
  async(v,fd)=>{const h=lerHorario(v,fd);if(!h)return false;Object.assign(v,h);v.incluido=!!v.pagoEm;v.irt=v.irt!=='nao';
    const n=clone(S.funcs[f.id]);const item={...v,id:l.id||uid()};const i=n.locais.findIndex(x=>x.id===item.id);i<0?n.locais.push(item):n.locais[i]=item;
    for(const [k,x] of [['funcoes',v.funcao],['modalidades',v.modalidade]])if(x&&!(n[k]??=[]).includes(x))n[k].push(x);
    const ok=await saveFunc(n);if(ok){const m=await sincLocal(n,item);if(m)setTimeout(()=>toast(m),80)}return ok});
}
function formRegisto(f,{local,dia,data:dIn,reg}={}){
  if(!f)return;
  if(!(f.locais||[]).length)return formLocal(f,{},`Para registar faltas, indique primeiro onde e quando ${f.nome} trabalha. Depois de guardar, carregue de novo em “Registar falta”.`);
  const l0=f.locais.find(l=>l.id===(reg?.local||local))||f.locais[0];
  let data=reg?.data||dIn||hoje();
  if(!reg&&!dIn&&dia){const d=new Date(data+'T12:00:00');while(DIAS[(d.getDay()+6)%7]!==dia)d.setDate(d.getDate()-1);data=d.toISOString().slice(0,10)}
  const estado=reg?.estado||'falta';
  abrir(reg?'Editar registo':'Registar falta ou presença',`<p class="full"><b>${esc(f.nome)}</b></p>`+sel('local','Local e função',l0.id,Object.fromEntries(f.locais.map(l=>[l.id,`${l.instituicao} · ${l.funcao}`])))+campo('data','Data',data,'type="date" required')+sel('estado','Estado',estado,EST)+sel('descontar','Descontar no salário?',reg?(desconta(reg)?'sim':'nao'):'sim',{sim:'Sim',nao:'Não'})+campo('min','Minutos de atraso',reg?.min,'type="number" min="0"')+`<label class="full">Observações<input name="nota" value="${esc(reg?.nota)}"></label><p class="full small warn" id="dica"></p>`,
  async v=>{
    const key=f.id+'_'+v.data.slice(0,4),antiga=reg?f.id+'_'+reg.data.slice(0,4):null;
    const ler=k=>{const d=clone(S.regs[k]||{func:f.id,items:{}});delete d.id;d.items??={};return d};
    const doc=ler(key);
    if(Object.values(doc.items).some(r=>r&&r.id!==reg?.id&&r.local===v.local&&r.data===v.data)){toast('Já há um registo para este local nesta data. Edite-o no separador Assiduidade.');return false}
    const id=reg?.id||uid();doc.items[id]={...v,id,min:v.estado==='atraso'?v.min:''};
    if(!await write('registos',key,doc))return false;
    if(antiga&&antiga!==key){const d=ler(antiga);delete d.items[id];if(!await write('registos',antiga,d))return false}
    toast('Registo guardado.');
  });
  const form=$('#dlg form');
  const dica=()=>{const e=form.elements,l=f.locais.find(x=>x.id===e.local.value),falta=e.estado.value==='falta'||e.estado.value==='justificada';
    e.descontar.closest('label').hidden=!falta;e.min.closest('label').hidden=e.estado.value!=='atraso';
    const m=[];if(e.data.value&&!(l.dias||[]).includes(diaSemana(e.data.value)))m.push(`Atenção: ${diaSemana(e.data.value)} não está no horário deste local.`);
    const pg=l.incluido?f.locais.find(x=>x.id===l.pagoEm):l;if(falta&&!pg)m.push('Este local não tem pagamento associado, por isso não haverá desconto.');else if(falta&&pg.base==='aula')m.push('Pago por aula: a falta retira o valor de uma aula (se não escreveu à mão as aulas dadas).');
    $('#dica').textContent=m.join(' ')};
  form.addEventListener('change',ev=>{if(ev.target.name==='estado')form.elements.descontar.value=ev.target.value==='falta'?'sim':'nao';dica()});dica();
}
async function exemplo(){
  const mk=(instituicao,tipo,funcao,modalidade,dias,entrada,saida,salario,base,valorColegio,baseColegio,alunos)=>({id:uid(),instituicao,tipo,endereco:'',funcao,modalidade,dias,entrada,saida,vinculo:'Prestação de serviços',salario,base,valorColegio,baseColegio,alunos,inicio:hoje().slice(0,8)+'01',estado:'Activo',obs:'Valores fictícios'});
  await saveFunc({id:uid(),nome:'António (exemplo)',telefone:'',email:'',doc:'',estado:'Activo',funcoes:['Professor de Ballet','Professor de Ginástica','Coordenador'],modalidades:['Ballet','Ginástica','Actividades'],locais:[
    mk('Colégio Atlântico','Colégio','Professor de Ballet','Ballet',['Segunda','Quarta'],'14:00','16:00',3000,'aluno',5000,'aluno',12),
    mk('CAD Alvalade','Centro CAD','Professor de Ginástica','Ginástica',['Terça','Quinta'],'09:00','11:00',5000,'aula',8000,'aula',0),
    mk('Jardim dos Sonhos','Colégio','Coordenador','Actividades',['Sábado'],'08:00','12:00',40000,'mes',70000,'mes',0)]});
}
async function guardarFicheiro(filename,data){try{await dl.save({filename,data})}catch(e){if(e.code!=='declined')toast('Não foi possível descarregar o ficheiro.')}}
function csv(){
  const q=v=>{let s=String(v??'');if(/^[=+\-@]/.test(s)&&typeof v!=='number')s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
  const fs=S.view==='perfil'?[S.funcs[S.id]]:lista();
  const rows=[['Mês','Funcionário','Local','Modalidade','Bruto','Desconto faltas','IRT','Líquido','Moeda',...(S.colegio?['Colégio paga','Margem']:[])]];
  fs.forEach(f=>{pagaveis(f).forEach(l=>{const c=calc(f,l,S.mes);rows.push([S.mes,f.nome,l.instituicao,l.modalidade,c.bruto,c.desc,c.irt,c.liq,S.moeda,...(S.colegio?[c.col,c.col?c.col-c.sal:'']:[])])});
    const x=+mensal(f,'extra',S.mes)||0;if(x)rows.push([S.mes,f.nome,'Outros rendimentos','',x,0,0,x,S.moeda])});
  guardarFicheiro(`pagamentos-${S.mes}.csv`,'﻿'+rows.map(r=>r.map(q).join(';')).join('\r\n'));
}

/* ---------- eventos ---------- */
function doMes(fid,fn){const key=fid+'_'+S.mes.slice(0,4);const doc=clone(S.regs[key]||{func:fid,items:{}});delete doc.id;fn(doc);return write('registos',key,doc)}
const config=(k,v)=>write('config','geral',{metaAnual:S.metaAnual,rhWhats:S.rhWhats,snapLucro:S.snapLucro,moeda:S.moeda,divisor:S.divisor,irtOn:S.irtOn,irtMin:S.irtMin,equip:S.equip,critCand:S.critCand,precos:S.precos,venc:S.venc,pecas:S.pecas,inscricao:S.inscricao,ocultar:S.ocultar,parc:S.parc,coresMod:S.coresMod,[k]:v});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||!S.ready)return;
  const {a,id,v}=b.dataset,f=S.funcs[b.dataset.f||S.id];
  if(a==='fechar')$('#dlg').close();
  if(a==='editPerfil')formPerfil(f);
  if(a==='equip'){const n=clone(f),e2=S.equip[+b.dataset.n];(n.equip??={})[e2]=!n.equip[e2];saveFunc(n)}
  if(a==='rmOutro'){const n=clone(f);n.outros.splice(+b.dataset.n,1);saveFunc(n)}
  if(a==='rmFoto')confirmar('Remover a foto?',()=>write('fotos',f.id,null));
  if(a==='semana'){S.semana=+b.dataset.n?somaDias(semanaActual(),+b.dataset.n):'';render()}
  if(a==='obj')mudaSemana(f.id,w=>{const o=w.objectivos[id];o.estado=o.estado===v?'':v});
  if(a==='rmObj')confirmar('Remover este objectivo?',()=>mudaSemana(f.id,w=>delete w.objectivos[id]));
  if(a==='verAval'){S.view='perfil';S.id=f.id;S.tab='aval';render();scrollTo(0,0)}
  if(a==='perfil'){if(v==='prof'||v==='com'){const fs=lista();if(!fs.length)return toast('Ainda não há funcionários cadastrados. Entre como RH ou Administração para os adicionar.');abrir(v==='com'?'Entrar como Gestor Comercial':'Entrar como professor',sel('fid','Quem é?',(v==='com'&&fs.find(f=>norm((f.funcoes||[]).join(' ')).includes('comercial'))?.id)||fs[0].id,Object.fromEntries(fs.map(f=>[f.id,f.nome]))),x=>{entrarPerfil(v,x.fid)},'Entrar')}else entrarPerfil(v)}
  if(a==='sairNuvem')return CADNUVEM.sair();
  if(a==='uNovo')return uNovo();
  if(a==='uAprova')return uAprova(id);
  if(a==='uRecusa')return uRecusa(id);
  if(a==='aNovo')return aNovo();
  if(a==='aDel')return aDel(id);
  if(a==='uEdit')return uEdit(id);
  if(a==='uSenha')return uSenha(id);
  if(a==='uDel')return uDel(id);
  if(a==='trocar'){S.perfil='';document.body.classList.remove('menu');render();scrollTo(0,0)}
  if(a==='aprOk')decidirApr(id,true);
  if(a==='aprNao')decidirApr(id,false);
  if(a==='facCli'){const c=S.clientes[S.cid];folha('Factura · '+c.nome,facturaCliHTML(c,S.sMes),`factura-${nomeSeguro(c.nome)}-${S.sMes}.html`)}
  if(a==='avalAluno'){const x=S.alunos[id];if(x)formAvalAluno(x)}
  if(a==='novoAlProf')formAlunoProf(b.dataset.c,b.dataset.t);
  if(a==='metaCal')calMeta(id);
  if(a==='metaMes'){const m=S.metaMes||hoje().slice(0,7),x=new Date(m+'-15T12:00:00');x.setMonth(x.getMonth()+(+b.dataset.n));calMeta(id,x.toISOString().slice(0,7))}
  if(a==='metaTarAdd'){const m=S.metas[id];if(m)formTarefa(m,null,b.dataset.d)}
  if(a==='metaTarEdit'){const m=S.metas[id],t=(m?.tarefas||[]).find(x=>x.id===b.dataset.t);if(m&&t)formTarefa(m,t)}
  if(a==='metaTarDel')confirmar('Remover esta tarefa?',async()=>{const n=clone(S.metas[id]),t=(n.tarefas||[]).find(x=>x.id===b.dataset.t);if(t?.act)await write('actividades',t.act,null);n.tarefas=(n.tarefas||[]).filter(x=>x.id!==b.dataset.t);const ok=await saveMeta(n);setTimeout(()=>calMeta(id),80);return ok});
  if(a==='novaMetaPara')formMeta('meta',null,{funcs:[b.dataset.f]});
  if(a==='agModo'){S.agModo=v;render()}
  if(a==='agNav'){const n=+b.dataset.n,m=S.agModo||'semana',d=S.agData||hoje();if(m==='dia')S.agData=somaDias(d,n);else if(m==='semana')S.agData=somaDias(d,7*n);else{const x=new Date(d.slice(0,7)+'-15T12:00:00');x.setMonth(x.getMonth()+n);S.agData=x.toISOString().slice(0,7)+'-01'}render()}
  if(a==='agHoje'){S.agData='';render()}
  if(a==='agDia'){S.agData=b.dataset.d;S.agModo='dia';render()}
  if(a==='agNovo')formEv(b.dataset.f||'',null,b.dataset.d||hoje());
  if(a==='agEdit'){const e=(S.funcs[b.dataset.f]?.agenda||[]).find(x=>x.id===id);if(e)formEv(b.dataset.f,e)}
  if(a==='agDel')confirmar('Remover este compromisso?',()=>{const n=clone(S.funcs[b.dataset.f]);n.agenda=(n.agenda||[]).filter(x=>x.id!==id);return saveFunc(n)});
  if(a==='repCores')config('coresMod',{});
  if(a==='menu'){const o=document.body.classList.toggle('menu');const mb=$('#menuBtn');if(mb)mb.setAttribute('aria-expanded',o)}
  if(a==='inicio'){S.area='ini';S.view='inicio';S.colegio=false;document.body.classList.remove('menu');render();scrollTo(0,0)}
  if(a==='irA'){S.area=b.dataset.ar;S.view=v;S.colegio=false;render();scrollTo(0,0)}
  if(a==='ir'){S.view=v;S.colegio=false;document.body.classList.remove('menu');render();scrollTo(0,0)}
  if(a==='acc'){S.abertos[b.dataset.k]=!S.abertos[b.dataset.k];render()}
  if(a==='recibo')recibo(f);
  if(a==='imprimir'&&S.folha)imprimir(S.folha.html);
  if(a==='pdf')baixarPDF();
  if(a==='baixarFolha'&&S.folha)guardarFicheiro(S.folha.ficheiro,FOLHA_DOC(S.folha.titulo,S.folha.html));
  if(a==='plano'&&S.perfil==='com')return toast('O Gestor Comercial não pode imprimir o plano mensal.');
  if(a==='plano')planoMensal(S.view==='perfil'?S.funcs[S.id]:(S.agFunc&&S.funcs[S.agFunc])||null,(S.agData||hoje()).slice(0,7));
  if(a==='pend'){S.pend=S.pend===b.dataset.k?'':b.dataset.k;render()}
  if(a==='dia'){const n=+b.dataset.n;S.dData=n?somaDias(S.dData||hoje(),n):'';render()}
  if(a==='pago')doMes(f.id,d=>{(d.pago??={})[S.mes]=!d.pago?.[S.mes]});
  if(a==='abrir'){S.area='rh';S.view='perfil';S.id=id;S.tab=b.dataset.tab||'perfil';S.semana='';S.colegio=false;render();scrollTo(0,0)}
  if(a==='tab'){S.tab=v;render()}
  if(a==='colegio'){S.colegio=!S.colegio;render()}
  if(a==='rmMarca')confirmar('Remover esta imagem?',()=>write('fotos',b.dataset.k,null));
  if(a==='novoFunc')formFunc();
  if(a==='editFunc')formFunc(f);
  if(a==='exemplo'){b.disabled=true;exemplo()}
  if(a==='rmFunc')confirmar(`Eliminar ${f.nome} e todos os seus registos?`,async()=>{for(const k of Object.keys(S.regs).filter(k=>S.regs[k].func===f.id))if(!await write('registos',k,null))return false;for(const k of Object.keys(S.avals).filter(k=>S.avals[k].func===f.id))if(!await write('avaliacoes',k,null))return false;if(S.fotos[f.id]&&!await write('fotos',f.id,null))return false;await limparBlobs(f);S.view='lista';return write('funcionarios',f.id,null)});
  if(a==='local')formLocal(f,(f.locais||[]).find(l=>l.id===id));
  if(a==='rmLocal')confirmar('Remover este local de trabalho? Se o professor apenas deixou de lá trabalhar, é melhor marcá-lo como Inactivo.',()=>{const n=clone(S.funcs[S.id]);n.locais=n.locais.filter(l=>l.id!==id);return saveFunc(n)});
  if(a==='rmChip'){const n=clone(f);n[b.dataset.c].splice(+b.dataset.i,1);saveFunc(n)}
  if(a==='registo'){const alvo=S.view==='perfil'||b.dataset.f?f:null;formRegisto(alvo,{local:id,dia:b.dataset.dia,data:b.dataset.data||''})}
  if(a==='editReg')formRegisto(f,{reg:regsDe(f.id).find(r=>r.id===id)});
  if(a==='horario')formHorario(f,f.locais.find(l=>l.id===id));
  if(a==='addHorario')S.view==='perfil'?formLocal(f):escolherFunc();
  if(a==='rmReg')confirmar('Remover este registo de assiduidade?',()=>{const key=f.id+'_'+b.dataset.d.slice(0,4);const doc=clone(S.regs[key]);delete doc.id;delete doc.items[id];return write('registos',key,doc)});
  if(a==='csv')csv();
  if(a==='qf'){S.qf=v;render()}
  if(a==='poss'){const l=(f.locais||[]).find(x=>x.id===id);if(l)marcarPoss(f,l,b.dataset.data||hoje(),v)}
  if(a==='confPoss'){const l=(f.locais||[]).find(x=>x.id===id);if(l){const iso=b.dataset.data;if(v==='falta')formDia(f,l,iso);else{const key=f.id+'_'+iso.slice(0,4),doc=clone(S.regs[key]||{func:f.id,items:{}});delete doc.id;for(const x of Object.values(doc.items||{}))if(x&&x.local===l.id&&x.data===iso)x.estado='presente';write('registos',key,doc).then(()=>toast('Presença confirmada.'))}}}
  if(a==='avisosOn'){try{Notification.requestPermission().then(p=>{toast(p==='granted'?'Avisos ativados.':'Não foi permitido. Ative as notificações nas definições do navegador.');render()})}catch{toast('Este navegador não suporta notificações.')}}
  if(a==='marcar'){const l=(f.locais||[]).find(x=>x.id===id);if(l)formDia(f,l,b.dataset.data||hoje())}
  if(a==='msg'){const l=(f.locais||[]).find(x=>x.id===id);if(l)mensagemAula(f,l,b.dataset.data||hoje())}
  if(a==='msgFunc'){const n=String(f.nome).split(' ')[0];whats(f.nome,f.telefone,{livre:`Olá ${n}, `},'livre')}
  if(a==='mesN'){S.mes=somaMes(S.mes,+b.dataset.n);render()}
  if(a==='mesHoje'){S.mes=hoje().slice(0,7);render()}
  if(a==='calFolha')calFolha(f);
  if(a==='candTab'){S.candTab=v;render()}
  if(a==='candDet'){S.candDet=v;render()}
  if(a==='novaCand')formCand();
  if(a==='abrirCand'){S.view='candidato';S.id=id;S.candDet='perfil';render();scrollTo(0,0)}
  if(a==='editCand')formCand(S.cands[S.id]);
  if(a==='rmCand'){const c=S.cands[S.id];confirmar(`Eliminar a candidatura de ${c.nome}?`,async()=>{await limparBlobs(c);S.view='cand';return write('candidatos',c.id,null)})}
  if(a==='rejeitar'||a==='reabrir'){const c=clone(S.cands[S.id]);c.estado=a==='rejeitar'?'Rejeitado':'Pendente';saveCand(c)}
  if(a==='aprovar'){const c=S.cands[S.id];abrir('Aprovar candidatura',`<p class="full">Aprovar <b>${esc(c.nome)}</b>? Será criada a ficha de funcionário com os dados, documentos e galeria desta candidatura. Depois preenche os locais de trabalho e o salário.</p>`,()=>aprovar(c),'Sim, aprovar')}
  if(a==='msgCand'){const c=S.cands[S.id],n=String(c.nome).split(' ')[0];whats(c.nome,c.telefone,{contacto:`Olá ${n}, recebemos a sua candidatura à CAD (Companhia de Artes e Desportos). Podemos falar?`,entrevista:`Olá ${n}, gostaríamos de o(a) convidar para uma entrevista na CAD no dia ____ às ____. Confirma a sua presença? — CAD`,aprovado:`Olá ${n}, parabéns! A sua candidatura à CAD foi aprovada. Entraremos em contacto com os próximos passos. — CAD`,livre:`Olá ${n}, `},'contacto')}
  if(a==='rmCrit'){const k=S.critCand[+b.dataset.i];confirmar(`Remover o critério “${k}”?`,()=>config('critCand',S.critCand.filter((_,i)=>i!==+b.dataset.i)))}
  if(a==='metaTab'){S.metaTab=v;render()}
  if(a==='area'){S.area=v;S.view={ini:'inicio',sec:'sCentro',ger:'dMod',tes:'tResumo',com:'cPainel',rh:'painel',def:'def',apr:'apr',prof:'perfil'}[v];if(v==='prof')S.id=S.profId;S.colegio=false;if(v==='ini')document.body.classList.remove('menu');render();scrollTo(0,0)}
  if(a==='sMesN'){S.sMes=somaMes(S.sMes,+b.dataset.n);render()}
  if(a==='sMesHoje'){S.sMes=hoje().slice(0,7);render()}
  if(a==='importRH')importarRH();
  if(a==='sAnoN'){S.sAno=String(+(S.sAno||hoje().slice(0,4))+ +b.dataset.n);render()}
  if(a==='gMet'){S.gMet=v;render()}
  if(a==='novoCli')formCli();
  if(a==='editCli')formCli(S.clientes[S.cid]);
  if(a==='abrirCli'){S.area=com()?'com':'ger';S.view='sCliente';S.cid=id;S.cTab='dados';render();scrollTo(0,0)}
  if(a==='cTab'){S.cTab=v;render()}
  if(a==='rmCli'){const c=S.clientes[S.cid];confirmar(`Eliminar o colégio ${c.nome} e os seus alunos?`,async()=>{await limparBlobs(c);for(const x of alunosDoCli(c.id))if(!await write('alunos',x.id,null))return false;S.view='sColegios';return write('clientes',c.id,null)})}
  if(a==='msgCli'){const c=S.clientes[S.cid];whats(c.contacto||c.nome,c.telefone,{recado:`Olá, fala a CAD (Companhia de Artes e Desportos). `,livre:`Olá, `},'recado')}
  if(a==='rmMod'){const c=clone(S.clientes[S.cid]);c.mods=c.mods.filter(m=>m.id!==id);saveCli(c)}
  if(a==='novaTurma')formTurma(cliDe(b));
  if(a==='verTurma'){const c=cliDe(b),t=(c.turmas||[]).find(x=>x.id===id);if(t)fichaTurma(c,t)}
  if(a==='alTurma'){const c=cliDe(b),t=(c.turmas||[]).find(x=>x.id===id),al=S.alunos[b.dataset.al];if(t&&al)formAlunoNaTurma(c,t,al)}
  if(a==='alunoTurma'){const c=cliDe(b),t=(c.turmas||[]).find(x=>x.id===id);if(t)formAlunoTurma(c,t)}
  if(a==='factura'){const c=S.clientes[S.cid],al=S.alunos[id];folha('Factura · '+al.nome,facturaHTML(c,al,S.sMes),`factura-${nomeSeguro(al.nome)}-${S.sMes}.html`)}
  if(a==='tTab'){S.tTab=v;render()}
  if(a==='recibo'){const e=S.clientes[id]||S.alunos[id];if(e&&pagoDe(b.dataset.m,id))folha('Recibo · '+e.nome,reciboCliHTML(b.dataset.m,e),`recibo-${nomeSeguro(e.nome)}-${b.dataset.m}.html`)}
  if(a==='formComp'){const e=S.clientes[id]||S.alunos[id];if(e)formComp(b.dataset.m,e)}
  if(a==='verComp')blobGet(id).then(bl=>{const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.target='_blank';l.rel='noopener';l.click()}).catch(()=>toast('Não foi possível abrir o comprovativo.'));
  if(a==='novaInsc')formInscricao();
  if(a==='novoUni')formUniforme();
  if(a==='novoEv')formEvento();
  if(a==='novaCompra')formCompra();
  if(a==='editTes'){const e=S.tes[id];({inscricao:formInscricao,uniforme:formUniforme,evento:formEvento,material:formCompra})[e.tipo](e)}
  if(a==='rmTes')confirmar('Remover este registo?',async()=>{const c=S.tes[id]?.comp,ok=await write('tesouraria',id,null);if(ok&&c)blobDel(c.id).catch(()=>{});return ok});
  if(a==='tesFolha')folha('Tesouraria · '+({res:'Resumo',ano:'Resumo anual',sai:'Saídas',insc:'Inscrições',mens:'Mensalidades',uni:'Uniformes',ev:'Eventos'})[b.dataset.k],tesFolhaHTML(b.dataset.k,S.sMes),`tesouraria-${b.dataset.k}-${S.sMes}.html`);
  if(a==='editTurma'){const c=cliDe(b);formTurma(c,(c.turmas||[]).find(t=>t.id===id))}
  if(a==='marcaT'){const c=cliDe(b),t=(c.turmas||[]).find(x=>x.id===b.dataset.t);if(t)formAulaT(c,t,b.dataset.d)}
  if(a==='marcaA')formAulaA(S.alunos[S.aid],b.dataset.d);
  if(a==='cenTab'){S.cenTab=v;render()}
  if(a==='rmHist'){const c=clone(S.clientes[S.cid]);c.hist=(c.hist||[]).filter(h=>h.id!==id);saveCli(c)}
  if(a==='rmFotoCli')confirmar('Remover a foto?',()=>write('fotos',S.cid,null));
  if(a==='rmTurma')confirmar('Remover esta turma?',()=>{const c=clone(cliDe(b));c.turmas=c.turmas.filter(t=>t.id!==id);return saveCli(c)});
  if(a==='novoAluno')formAluno(null,b.dataset.t,S.cid);
  if(a==='editAluno')formAluno(S.alunos[S.aid]);
  if(a==='abrirAluno'){S.area=com()?'com':(S.alunos[id]?.tipo==='centro'||S.perfil==='sec')?'sec':'ger';S.view='sAluno';S.aid=id;S.aTab='perfil';render();scrollTo(0,0)}
  if(a==='aTab'){S.aTab=v;render()}
  if(a==='rmAluno'){const x=S.alunos[S.aid];confirmar(`Eliminar ${x.nome}?`,()=>{S.view=x.tipo==='colegio'?'sCliente':x.tipo==='domicilio'?'sDom':'sCentro';return write('alunos',x.id,null)})}
  if(a==='msgAluno'){const x=S.alunos[S.aid],n=String(x.encarregado||x.nome).split(' ')[0];whats(x.encarregado||x.nome,x.telEnc||x.telefone,{recado:`Olá ${n}, fala a CAD. `,livre:`Olá ${n}, `},'recado')}
  if(a==='nivel'){const x=clone(S.alunos[S.aid]);x.nivel=v;saveAl(x)}
  if(a==='competir'){const x=clone(S.alunos[S.aid]);x.competir=!x.competir;saveAl(x)}
  if(a==='rmAval2'){const x=clone(S.alunos[S.aid]);x.prog=(x.prog||[]).filter(p=>p.id!==id);saveAl(x)}
  if(a==='peca'){const x=clone(S.alunos[id]);(x.pecas??={})[b.dataset.p]=!x.pecas[b.dataset.p];saveAl(x)}
  if(a==='pagar'){const m=b.dataset.m,e=S.clientes[id]||S.alunos[id];if(e){const val=e.tipo?valorAluno(e,m):valorCli(e,m);if(pagoDe(m,id))confirmar('Anular este pagamento?',async()=>{const c=pagoDe(m,id)?.comp,ok=await mudaPag(m,d=>{delete d.itens[id]});if(ok&&c)blobDel(c.id).catch(()=>{});return ok});else formPago(m,e,val)}}
  if(a==='cobrar'){const m=b.dataset.m,e=S.clientes[id]||S.alunos[id],val=e.tipo?valorAluno(e,m):valorCli(e,m),n=String(e.encarregado||e.contacto||e.nome).split(' ')[0];whats(e.nome,e.telEnc||e.telefone,{cobranca:`Olá ${n}, a CAD recorda que a mensalidade de ${MESES[+m.slice(5)-1]} (${money(val)}) ainda não foi regularizada. Pode confirmar o pagamento? Obrigado! — CAD`,livre:`Olá ${n}, `},'cobranca')}
  if(a==='rmCusto')mudaPag(S.sMes,d=>{d.custos=d.custos.filter(c=>c.id!==id)});
  if(a==='relPag'){folha('Relatório de pagamentos · '+S.sMes,(S.area==='sec'?relatorioCentroHTML:relatorioPagHTML)(S.sMes),`pagamentos-secretaria-${S.sMes}.html`)}
  if(a==='novoMat')formMat();
  if(a==='novoVenda')formVenda();
  if(a==='editVenda')formVenda(S.materiais[id]);
  if(a==='vender')formVender(S.materiais[id]);
  if(a==='dcV'){S.dcV=v;render()}
  if(a==='dcNav'){const x=+b.dataset.n,vis=S.dcV||'sem',d=S.dcD||hoje();S.dcD=vis==='dia'?somaDias(d,x):vis==='sem'?somaDias(d,7*x):(()=>{const t=new Date(d.slice(0,7)+'-01T12:00:00');t.setMonth(t.getMonth()+x);return t.toISOString().slice(0,10)})();render()}
  if(a==='dcHoje'){S.dcD=hoje();render()}
  if(a==='dcDia'){S.dcD=b.dataset.d;S.dcV='dia';render();scrollTo(0,0)}
  if(a==='dcF'){S.dcOff={...(S.dcOff||{}),[v]:!(S.dcOff||{})[v]};render()}
  if(a==='gAno'){S.gAno=(+S.gAno||+hoje().slice(0,4))+ +b.dataset.n;render()}
  if(a==='matTab'){S.matTab=v;render()}
  if(a==='editMat')formMat(S.materiais[id]);
  if(a==='rmMat')confirmar('Remover este material?',()=>write('materiais',id,null));
  if(a==='matQ'){const m=clone(S.materiais[id]);m.qtd=Math.max(0,(+m.qtd||0)+(+b.dataset.n));saveMat(m)}
  if(a==='novaAct')formAct(null,b.dataset.data);
  if(a==='editAct')formAct(S.activs[id]);
  if(a==='rmAct')confirmar('Eliminar esta actividade?',()=>write('actividades',id,null));
  if(a==='actFolha')folha('Calendário do Centro · '+S.sMes,actividadesHTML(S.sMes),`calendario-centro-${S.sMes}.html`);
  if(a==='limpaCand'){S.candFun='';S.candMod='';render()}
  if(a==='lembrarMeta')lembrarMeta(S.metas[id]);
  if(a==='lembrarF')lembrarF(S.metas[id],f);
  if(a==='novaReun')formReun();
  if(a==='abrirReun'){S.view='reuniao';S.id=id;render();scrollTo(0,0)}
  if(a==='editReun')formReun(S.reun[S.id]);
  if(a==='rmReun'){const r=S.reun[S.id];confirmar(`Eliminar a reunião “${r.titulo}”?`,async()=>{await limparBlobs(r);S.view='reunioes';return write('reunioes',r.id,null)})}
  if(a==='pres'){const r=clone(S.reun[S.id]);lerAta(r);r.pres??={};if(r.pres[b.dataset.f]===v)delete r.pres[b.dataset.f];else r.pres[b.dataset.f]=v;saveReun(r)}
  if(a==='todosPres'){const r=clone(S.reun[S.id]);lerAta(r);r.pres??={};activos().forEach(x=>r.pres[x.id]='presente');saveReun(r)}
  if(a==='ataFolha'){const r=S.reun[S.id];folha('Acta · '+r.titulo,reuniaoHTML(r),`acta-${r.data}-${nomeSeguro(r.titulo)}.html`)}
  if(a==='novaMeta')formMeta(b.dataset.t);
  if(a==='editMeta'){const m=S.metas[id];formMeta(m.tipo||'meta',m)}
  if(a==='rmMeta')confirmar('Eliminar esta meta ou projecto?',()=>write('metas',id,null));
  if(a==='etapa'){const m=clone(S.metas[id]);const x=m.etapas.find(y=>y.id===b.dataset.e);x.feito=!x.feito;saveMeta(m)}
  if(a==='rmEtapa'){const m=clone(S.metas[id]);m.etapas=m.etapas.filter(y=>y.id!==b.dataset.e);saveMeta(m)}
  if(a==='backup')guardarFicheiro(`cad-rh-${hoje()}.json`,JSON.stringify({moeda:S.moeda,funcionarios:S.funcs,registos:S.regs,avaliacoes:S.avals,fotos:S.fotos,equipamentos:S.equip,candidatos:S.cands,metas:S.metas,objectivos:S.objs,metaAnual:S.metaAnual,rhWhats:S.rhWhats,snapLucro:S.snapLucro,reunioes:S.reun,critCand:S.critCand,clientes:S.clientes,alunos:S.alunos,pagos:S.pagos,materiais:S.materiais,tes:S.tes,actividades:S.activs,precos:S.precos,venc:S.venc,pecas:S.pecas,inscricao:S.inscricao,ocultar:S.ocultar,parc:S.parc},null,1));
});
document.addEventListener('submit',async e=>{
  const tipo=e.target.dataset.novo;
  if(tipo){e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),f=S.funcs[S.id];
    if(tipo==='equip'){const x=e.target.querySelector('input').value.trim();e.target.reset();if(x&&!S.equip.includes(x))config('equip',[...S.equip,x])}
    if(tipo==='outro'){const n=clone(f);(n.outros??=[]).push({k:v.k.trim(),v:v.v.trim()});e.target.reset();saveFunc(n)}
    if(tipo==='objectivo'){if(segundaDe(v.data)!==semanaActual())return toast('Escolha uma data dentro desta semana.');e.target.reset();mudaSemana(f.id,w=>w.objectivos[uid()]={texto:v.texto.trim(),data:v.data,estado:''})}
    if(tipo==='notaSemana'){if(await mudaSemana(f.id,w=>{w.nota=v.nota===''?null:+v.nota;w.comentario=v.comentario}))toast('Nota guardada.')}
    if(tipo==='aval'){const c={};for(const k in CRIT)if(v[k]!=='')c[k]=+v[k];if(await mudaAval(f.id,S.mes.slice(0,4),d=>d.meses[S.mes]={criterios:c,comentario:v.comentario}))toast('Avaliação guardada.')}
    if(tipo==='histCli'){const c=clone(S.clientes[S.cid]);(c.hist??=[]).push({id:uid(),data:v.data,tipo:v.tipo,nota:v.nota.trim()});e.target.reset();saveCli(c)}
    if(tipo==='modCli'){const c=clone(S.clientes[S.cid]);(c.mods??=[]).push({id:uid(),nome:v.nome.trim(),min:+v.min||0});e.target.reset();saveCli(c)}
    if(tipo==='aval2'){const x=clone(S.alunos[S.aid]);(x.prog??=[]).push({id:uid(),data:v.data,apr:+v.apr,mot:+v.mot,esq:+v.esq,obs:v.obs});if(await saveAl(x))toast('Avaliação guardada.')}
    if(tipo==='custo'){e.target.reset();mudaPag(S.sMes,d=>{d.custos.push({id:uid(),desc:v.desc.trim(),valor:+v.valor||0})})}
    if(tipo==='peca'){const x=v.nome.trim();e.target.reset();if(x&&!S.pecas.includes(x))config('pecas',[...S.pecas,x])}
    if(tipo==='ata'){const r=clone(S.reun[S.id]);for(const [k] of CAMPOS_ATA)r[k]=v[k]||'';if(await saveReun(r))toast('Registo guardado.')}
    if(tipo==='etapa'){const m=clone(S.metas[e.target.dataset.id]);(m.etapas??=[]).push({id:uid(),texto:v.texto.trim(),feito:false});e.target.reset();saveMeta(m)}
    if(tipo==='critCand'){const x=v.nome.trim();e.target.reset();if(x&&!S.critCand.includes(x))config('critCand',[...S.critCand,x])}
    if(tipo==='avalCand'){const c=clone(S.cands[S.id]);c.notas=c.notas||{};S.critCand.forEach((k,i)=>{if(v['n'+i]!==undefined)c.notas[k]=v['n'+i]===''?'':+v['n'+i]});c.comentario=v.comentario;if(await saveCand(c))toast('Avaliação guardada.')}
    return}
  const k=e.target.dataset.chip;if(!k)return;e.preventDefault();
  const n=clone(S.funcs[S.id]),i=e.target.querySelector('input'),x=i.value.trim();i.value='';
  if(x&&!(n[k]??=[]).includes(x)){n[k].push(x);saveFunc(n)}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#res').innerHTML=vLista()}if(e.target.id==='sq'){S.sq=e.target.value;$('#sres').innerHTML=alunosGrelha(S.view==='sDom'?'domicilio':'centro')}});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='impLoc'&&t.value){const [fid,lid]=t.value.split('|'),f=S.funcs[fid],l=(f?.locais||[]).find(x=>x.id===lid);
    if(l){const F=n=>document.querySelector('#dlg [name='+n+']'),put=(n,v)=>{const el=F(n);if(el&&v!=null&&v!=='')el.value=v};
      put('nome',`${l.modalidade||'Turma'} · ${f.nome}`);put('modalidade',l.modalidade);put('prof',f.id);put('hora',l.entrada);put('fim',l.saida);put('valor',l.valorColegio);put('base',l.baseColegio);put('nAlunos',l.alunos);put('rh',fid+'|'+lid);
      document.querySelectorAll('#dlg input[name=dias]').forEach(i=>i.checked=(l.dias||[]).includes(i.value))}}
  if(t.id==='logoUp'&&t.files[0])guardarMarca('__logo',t.files[0],420,'png');
  if(t.id==='bannerUp'&&t.files[0])guardarMarca('__banner',t.files[0],1400,'jpeg');
  if(t.id==='mes'&&t.value){S.mes=t.value;render()}
  if(t.id==='foto'&&t.files[0])guardarFoto(idEnt(),t.files[0]);
  if(t.id==='periodo'){S.periodo=t.value;render()}
  if(/^preco[123]$/.test(t.id))config('precos',{...S.precos,[t.id.slice(5)]:Math.max(0,+t.value||0)});
  if(t.id==='venc')config('venc',Math.min(28,Math.max(1,+t.value||10)));
  if(t.dataset.cor)config('coresMod',{...S.coresMod,[t.dataset.cor]:t.value});
  if(t.id==='agFunc'){S.agFunc=t.value;render()}
  if(t.id==='ocultar'){S.colegio=false;config('ocultar',t.value==='1')}
  if(t.id==='inscricao')config('inscricao',Math.max(0,+t.value||0));
  if(['parcNome','parcPct','parcBase','parcOn'].includes(t.id)){const v={nome:$('#parcNome').value.trim()||'Parceiro',pct:Math.min(100,Math.max(0,+$('#parcPct').value||0)),base:$('#parcBase').value,on:$('#parcOn').value==='1'};config('parc',v)}
  if(t.id==='sNivel'||t.id==='sMod'){S[t.id]=t.value;render()}
  if(t.id==='sTipoSel'||t.id==='sTipoSel2'){S.sTipo=t.value;render()}
  if(t.id==='sMesIn'&&t.value){S.sMes=t.value;render()}
  if(t.id==='candFun'){S.candFun=t.value;render()}
  if(t.id==='candMod'){S.candMod=t.value;render()}
  if(t.id==='dData'&&t.value){S.dData=t.value===hoje()?'':t.value;render()}
  if(t.id==='moeda'||t.id==='divisor')config(t.id,t.value);
  if(t.id==='rhWhats')config('rhWhats',t.value.trim()||'938121855');
  if(t.id==='irtMin')config('irtMin',Math.max(0,+t.value||0));
  if(t.id==='irtOn')config('irtOn',t.checked);
  if(t.dataset.irt){const f=clone(S.funcs[t.dataset.irt]);f.irt=t.checked;saveFunc(f)}
  if(t.dataset.irtl){const [fid,lid]=t.dataset.irtl.split('|'),f=clone(S.funcs[fid]),l=f?.locais?.find(x=>x.id===lid);if(l){l.irt=t.checked;saveFunc(f)}}
  if(t.dataset.em)doMes(t.dataset.em,d=>{d.emissao??={};if(t.value)d.emissao[S.mes]=t.value;else delete d.emissao[S.mes]});
  if(t.dataset.emfull)doMes(t.dataset.emfull,d=>{(d.emissaoFull??={})[S.mes]=t.checked});
  if(t.dataset.ex)doMes(t.dataset.ex,d=>{(d.extra??={})[S.mes]=Math.max(0,+t.value||0)});
  if(t.dataset.al){const [fid,lid]=t.dataset.al.split('|');const key=fid+'_'+S.mes.slice(0,4);const doc=clone(S.regs[key]||{func:fid,items:{}});delete doc.id;(doc.alunos??={})[S.mes+'_'+lid]=Math.max(0,+t.value||0);write('registos',key,doc)}
  if(t.dataset.au){const [fid,lid]=t.dataset.au.split('|');const key=fid+'_'+S.mes.slice(0,4);const doc=clone(S.regs[key]||{func:fid,items:{}});delete doc.id;doc.aulas??={};
    if(t.value==='')delete doc.aulas[S.mes+'_'+lid];else doc.aulas[S.mes+'_'+lid]=Math.max(0,+t.value||0);write('registos',key,doc)}
});

/* =====================  OBJECTIVOS (calendário), PAINEL GC, GRÁFICOS, FUNCIONÁRIO  ===================== */
const OCAT={centro:['Centro','#16a34a'],prof:['Professores','#0e9aa7'],rh:['RH','#2563eb'],dir:['Direção','#db2777'],sec:['Secretaria','#84cc16'],fin:['Finanças','#d9a400'],com:['Comercial','#f08a24']};
const catsPerm=()=>({adm:Object.keys(OCAT),rh:['rh','prof'],sec:['sec','centro'],fin:['fin'],com:['com'],prof:['prof']}[S.perfil]||[]);
const catsVer=()=>S.perfil==='adm'||S.perfil==='rh'?Object.keys(OCAT):catsPerm();
const aprovaObj=()=>S.perfil==='adm'||S.perfil==='rh';
/* mensagens ao RH e "já cheguei": gravam-se directamente na ficha, sem pedido de aprovação */
const rhNum=()=>S.rhWhats||'938121855';
function waRH(f,l){
  const n=waNum(rhNum());if(!n)return toast('O número do WhatsApp do RH não é válido. Corrija-o em Definições.');
  const h=l?hd(l,diaSemana(hoje())):null,txt=`Olá Adilson (RH), aqui é ${f.nome}. `+(l?`Sobre a aula de hoje${h&&h.entrada?' ('+h.entrada+')':''} em ${l.instituicao||'—'}: `:'');
  const a=document.createElement('a');a.href=`https://wa.me/${n}?text=${encodeURIComponent(txt)}`;a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove();
}
const novoCol=()=>listaCli().filter(c=>c.criadoEm).sort((a,b)=>b.criadoEm.localeCompare(a.criadoEm))[0]||null;
const gravaMsg=async(fid,m)=>{if(S.nuvem&&souPessoa()){try{await CADNUVEM.profMensagem(m);const f=S.funcs[fid];if(f)(f.msgs??=[]).push(m);return true}catch{toast('Não foi possível enviar. Tente outra vez.');return false}}const base=clone(S._raw[fid]||S.funcs[fid]),{id,...d}=base;(d.msgs??=[]).push(m);return write('funcionarios',fid,d)};
const saveObj=o=>{const {id,...d}=o;return write('objectivos',id,d)};
const objsVis=()=>Object.values(S.objs).filter(o=>catsVer().includes(o.cat)&&(S.perfil!=='prof'||o.func===S.profId)&&(!o.pend||aprovaObj()||o.func===S.profId)).sort((a,b)=>(a.data+(a.hora||'')).localeCompare(b.data+(b.hora||'')));
function faltaObj(o){
  if(o.estado==='sim')return ['Cumprido','ok'];if(o.estado==='nao')return ['Não cumprido','bad'];
  const n=diasPara(o.data);
  return n>0?[`Faltam ${n} dia${n>1?'s':''}`,'']:n===0?['É hoje','at']:[`Atrasado ${-n} dia${n<-1?'s':''}`,'bad'];
}
const pillO={ok:'ok',bad:'fa',at:'at','':''};
function itemObj(o){
  const f=o.func?S.funcs[o.func]:null,[t,tc]=faltaObj(o),ed=catsPerm().includes(o.cat)&&S.perfil!=='prof',own=S.perfil==='prof'&&o.pend;
  const bt=o.pend&&aprovaObj()?`<button class="pri" data-a="oApr" data-id="${esc(o.id)}" data-v="1">Aprovar</button><button class="del" data-a="oApr" data-id="${esc(o.id)}" data-v="0">Recusar</button>`
    :ed?`<button class="${o.estado==='sim'?'on':''}" aria-pressed="${o.estado==='sim'}" data-a="oEst" data-id="${esc(o.id)}" data-v="sim">Cumpriu</button><button class="${o.estado==='nao'?'off':''}" aria-pressed="${o.estado==='nao'}" data-a="oEst" data-id="${esc(o.id)}" data-v="nao">Não cumpriu</button><button data-a="oEdit" data-id="${esc(o.id)}">Editar</button><button class="del" data-a="oDel" data-id="${esc(o.id)}" aria-label="Remover objectivo">×</button>`
    :own?`<button class="del" data-a="oDel" data-id="${esc(o.id)}" aria-label="Remover objectivo">×</button>`:'';
  return `<div class="oitem${o.pend?' pend':''}" style="--c:${OCAT[o.cat]?OCAT[o.cat][1]:'#888'}"><div class="row between"><div class="oq">${f?avatar(f):''}<div><b>${esc(o.texto)}</b><div class="small mut">${dataPT(o.data)}${o.hora?' · '+esc(o.hora):''} · ${esc(OCAT[o.cat]?OCAT[o.cat][0]:'')}${f?' · '+esc(f.nome):''}${aulaDeObj(o,f)?' · Aula: '+esc(aulaDeObj(o,f).instituicao):''}</div></div></div><span class="pill ${pillO[tc]}">${t}</span></div>
  ${o.desc?`<p class="small odesc">${esc(o.desc)}</p>`:''}${o.pend?'<span class="pill at">À espera de aprovação</span>':''}${bt?`<div class="row">${bt}</div>`:''}</div>`;
}
function vObjs(){
  const hj=hoje(),seg=S.oSem||segundaDe(hj),dias=[...Array(7)].map((_,i)=>somaDias(seg,i)),all=objsVis().filter(o=>!S.oCat||o.cat===S.oCat),sel=S.oDia&&dias.includes(S.oDia)?S.oDia:'',cats=catsVer(),pode=catsPerm().length>0;
  const cel=(d,i)=>{const l=all.filter(o=>o.data===d);return `<button class="oday${d===hj?' hoje':''}${d===sel?' sel':''}" data-a="oDia" data-d="${d}" aria-pressed="${d===sel}" aria-label="${DIAS[i]} ${dataPT(d)}, ${l.length} objectivo(s)"><small>${DIAS[i].slice(0,3)}</small><b>${+d.slice(8)}</b><span class="odots">${l.slice(0,4).map(o=>`<i style="background:${OCAT[o.cat]?OCAT[o.cat][1]:'#888'}${o.pend?';opacity:.4':''}"></i>`).join('')}</span>${l.length?`<em>${l.length}</em>`:''}</button>`};
  const lista=sel?all.filter(o=>o.data===sel):all.filter(o=>dias.includes(o.data));
  const atras=all.filter(o=>!o.pend&&!o.estado&&o.data<hj).length;
  return `<div class="row between"><h2>${ic('meta',28)} Objectivos</h2><div class="row"><button data-a="planoSem" data-f="">${ic('print',16)} Imprimir plano semanal</button>${pode?`<button class="pri" data-a="oNovo" data-d="${sel||''}">${ic('mais',16)} Objectivo</button>`:''}</div></div>
  <div class="row filtros"><button class="fch ${S.oCat?'':'on'}" style="--c:#6d4bd1" data-a="oCat" data-v=""><i></i>Todos</button>${cats.map(k=>`<button class="fch ${S.oCat===k?'on':''}" style="--c:${OCAT[k][1]}" data-a="oCat" data-v="${k}" aria-pressed="${S.oCat===k}"><i></i>${OCAT[k][0]}</button>`).join('')}</div>
  <div class="row dianav"><button data-a="oSem" data-n="-1" aria-label="Semana anterior">${ic('esq',16)}</button><strong class="aglabel">${dataPT(dias[0]).slice(0,5)} – ${dataPT(dias[6]).slice(0,5)}</strong><button data-a="oSem" data-n="1" aria-label="Semana seguinte">${ic('dir',16)}</button><button data-a="oHoje">Hoje</button></div>
  <div class="ocal">${dias.map(cel).join('')}</div>
  <p class="small mut">${pode?'Toque num dia para ver os objectivos desse dia e adicionar um novo.':'Toque num dia para ver os objectivos.'}${atras?` <b class="bad">${atras} por marcar (já passaram).</b>`:''}</p>
  <div class="row between"><h3>${sel?`${DIAS[dias.indexOf(sel)]}, ${dataPT(sel)}`:'Objectivos da semana'}</h3>${sel&&pode?`<button class="pri grande" data-a="oNovo" data-d="${sel}">${ic('mais',16)} Adicionar neste dia</button>`:''}</div>
  <div class="stack">${lista.map(itemObj).join('')||`<div class="card"><p class="mut">Nenhum objectivo ${sel?'neste dia':'nesta semana'}.</p>${pode?`<button class="pri" data-a="oNovo" data-d="${sel||''}">${ic('mais',16)} Adicionar objectivo</button>`:''}</div>`}</div>`;
}
function formObj(o,d,fid,aula){
  const cats=catsPerm(),prof=S.perfil==='prof',fs=lista().filter(f=>f.estado!=='Inactivo'),fx=prof?S.profId:(o?.func||fid||'');
  const auOpts=id=>{const g=S.funcs[id];return {'':'— nenhuma —',...Object.fromEntries(((g&&g.locais)||[]).filter(l=>l.estado!=='Inactivo').map(l=>[l.id,[l.instituicao,l.modalidade].filter(Boolean).join(' · ')]))}};
  abrir(o?'Editar objectivo':'Novo objectivo',
    (prof?'':sel('cat','Categoria',o?.cat||(fid&&cats.includes('prof')?'prof':cats[0]),Object.fromEntries(cats.map(k=>[k,OCAT[k][0]]))))+
    (prof?'':sel('func','Funcionário (opcional)',fx,{'':'— ninguém em especial —',...Object.fromEntries(fs.map(f=>[f.id,f.nome]))}))+
    sel('aula','Aula associada (opcional)',o?.aula||aula||'',auOpts(fx))+
    campo('data','Dia',o?.data||d||hoje(),'type="date" required')+campo('hora','Hora (opcional)',o?.hora,'type="time"')+
    `<label class="full">Objectivo<input name="texto" value="${esc(o?.texto)}" required placeholder="Ex.: Fechar 2 colégios novos"></label><label class="full">Descrição<textarea name="desc" rows="3">${esc(o?.desc)}</textarea></label>`+(prof&&!S.nuvem?'<p class="small mut full">O objectivo fica à espera de aprovação do RH ou da Administração.</p>':''),
    v=>{if(!String(v.texto||'').trim()){$('#erro').textContent='Escreva o objectivo.';return false}
      const n={...(o?clone(o):{id:uid(),estado:''}),cat:prof?'prof':v.cat,func:prof?S.profId:(v.func||''),aula:v.aula||'',data:v.data,hora:v.hora||'',texto:v.texto.trim(),desc:v.desc||''};
      if(prof&&!o&&!S.nuvem)n.pend=true;return saveObj(n)});
  const fm=$('#dlg form'),sf=fm&&fm.elements.func,sa=fm&&fm.elements.aula;
  if(sf&&sa)sf.addEventListener('change',()=>{const cur=sa.value;sa.innerHTML=Object.entries(auOpts(sf.value)).map(([k,l])=>`<option value="${esc(k)}">${esc(l)}</option>`).join('');sa.value=[...sa.options].some(x=>x.value===cur)?cur:''});
}
/* ---- notas automáticas: objectivos cumpridos + faltas ---- */
function notaSemana(f,seg){
  const fim=somaDias(seg,6),os=Object.values(S.objs).filter(o=>o.func===f.id&&!o.pend&&o.estado&&o.data>=seg&&o.data<=fim),rs=regsDe(f.id).filter(r=>r.data>=seg&&r.data<=fim),feitos=os.filter(o=>o.estado==='sim').length,as=assiduidade(rs),ob=os.length?feitos/os.length*20:null;
  return {geral:os.length||rs.length?(ob!=null?(ob*60+as*40)/100:as):null,feitos,total:os.length,assid:as,faltas:rs.filter(r=>r.estado==='falta'||r.estado==='justificada').length};
}
/* ---- gráficos ---- */
const PAL=['#6d4bd1','#3b82f6','#16a34a','#f59e0b','#db2777','#0891b2','#8b5cf6','#ef4444','#84cc16','#d9a400','#0e9aa7','#f08a24'];
function pizza(titulo,sub,fat){
  const tot=fat.reduce((t,x)=>t+x.v,0);
  if(!tot)return `<div class="card grafc"><h3>${titulo}</h3><p class="small mut">${sub}</p><p class="mut">Ainda não há dados.</p></div>`;
  const R=80,cx=90,cy=90;let ang=-Math.PI/2;
  const sl=fat.map((x,i)=>({...x,c:PAL[i%12]})).filter(x=>x.v>0),P=sl.map(x=>{
    if(sl.length===1)return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${x.c}"><title>${esc(x.n)}: ${x.v}</title></circle>`;
    const a2=ang+x.v/tot*2*Math.PI,p=(a)=>`${cx+R*Math.cos(a)} ${cy+R*Math.sin(a)}`,d=`M${cx} ${cy} L${p(ang)} A${R} ${R} 0 ${a2-ang>Math.PI?1:0} 1 ${p(a2)} Z`;ang=a2;
    return `<path d="${d}" fill="${x.c}" stroke="var(--card,#fff)" stroke-width="2"><title>${esc(x.n)}: ${x.v}</title></path>`}).join('');
  return `<div class="card grafc"><h3>${titulo}</h3><p class="small mut">${sub}</p><div class="pizza"><svg viewBox="0 0 180 180" role="img" aria-label="${esc(titulo)}">${P}</svg><div class="legenda">${sl.map(x=>`<span class="modtag"><i style="background:${x.c}"></i>${esc(x.n)} · ${x.v} (${Math.round(x.v/tot*100)}%)</span>`).join('')}</div></div></div>`;
}
function linha(titulo,sub,labels,series,fmt,meta){
  fmt=fmt||(v=>v);const W=640,H=200,pl=46,pb=24,pt=12,n=labels.length,st=(W-pl-12)/Math.max(1,n-1);
  const vs=series.flatMap(s=>s.v).concat(meta!=null?[meta]:[]),nice=m=>{if(m<=0)return 1;const p=Math.pow(10,Math.floor(Math.log10(m))),f=m/p;return (f<=1?1:f<=2?2:f<=5?5:10)*p};
  const top=nice(Math.max(1,...vs)),bot=Math.min(0,...vs)<0?-nice(-Math.min(0,...vs)):0,y=v=>pt+(H-pt-pb)*(1-(v-bot)/(top-bot)),x=i=>pl+i*st;
  const gr=(bot<0?[bot,0,top]:top<4?[0,top]:[0,top/2,top]).map(v=>`<line x1="${pl}" x2="${W-6}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${pl-6}" y="${y(v)+4}" text-anchor="end" font-size="10" fill="var(--mut)">${fmt(Math.round(v))}</text>`).join('');
  const lb=labels.map((l,i)=>`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="10" fill="var(--mut)">${esc(l)}</text>`).join('');
  const ln=series.map(s=>`<polyline fill="none" stroke="${s.c}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" points="${s.v.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>${s.v.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${s.c}"><title>${esc(labels[i])} · ${esc(s.n)}: ${esc(String(fmt(v)))}</title></circle>`).join('')}`).join('');
  const mt=meta!=null?`<line x1="${pl}" x2="${W-6}" y1="${y(meta)}" y2="${y(meta)}" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="6 4"/><text x="${W-8}" y="${y(meta)-5}" text-anchor="end" font-size="10" fill="#ef4444">Meta ${meta}</text>`:'';
  return `<div class="card grafc"><h3>${titulo}</h3><p class="small mut">${sub}</p><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(titulo)}" style="width:100%;height:auto">${gr}${mt}${ln}${lb}</svg>${series.length>1?`<div class="legenda">${series.map(s=>`<span class="modtag"><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div>`:''}</div>`;
}
const k1=v=>Math.abs(v)>=1000?Math.round(v/1000)+'k':v;
/* ---- painel do Gestor Comercial ---- */
function vCPainel(){
  const hj=hoje(),ano=+hj.slice(0,4),mi=+hj.slice(5,7),cs=listaCli().filter(c=>c.estado!=='Inactivo'),fech=cs.filter(c=>(c.fase||'Parceria fechada')==='Parceria fechada');
  const ma=S.metaAnual&&+S.metaAnual.ano===ano?+S.metaAnual.alvo||0:0,tem=fech.length,falta=Math.max(0,ma-tem),pct=ma?Math.min(100,Math.round(tem/ma*100)):0;
  const acum=MESES.slice(0,mi).map((_,i)=>{const fim=`${ano}-${String(i+1).padStart(2,'0')}-31`;return fech.filter(c=>!c.inicio||c.inicio<=fim).length});
  const nf2=f=>cs.filter(c=>(c.fase||'Parceria fechada')===f).length,prox=objsVis().filter(o=>!o.pend&&!o.estado&&o.data>=hj).slice(0,3);
  return `<div class="row between"><h2>${ic('painel',28)} Painel comercial</h2><button class="pri" data-a="cMeta">${ic('meta',16)} ${ma?'Mudar meta anual':'Definir meta anual'}</button></div>
  <div class="stats">${stat('Colégios parceiros',tem,'escola')}${stat('Meta de '+ano,ma||'—','meta')}${stat('Faltam',ma?falta:'—','alert')}${stat('Em negociação',nf2('Prospecção')+nf2('Em negociação')+nf2('Aula experimental'),'lista')}</div>
  ${ma?`<div class="card"><div class="row between"><b>${tem} de ${ma} parceiros</b><span class="pill ${tem>=ma?'ok':'at'}">${tem>=ma?'Meta atingida':pct+'%'}</span></div><div class="bt" style="margin-top:8px"><i style="width:${pct}%"></i></div></div>`:`<div class="note">Ainda não definiu a meta anual. Carregue em <b>Definir meta anual</b> e escreva quantos parceiros quer ter até ao fim do ano.</div>`}
  <div class="grafs">${linha('Parceiros ao longo do ano','Sobe sempre que fecha uma parceria',MESES.map(m=>m.slice(0,3)),[{n:'Parceiros',c:'#f08a24',v:acum}],v=>v,ma||null)}</div>
  <div class="card"><h3>Objectivos próximos</h3>${prox.map(itemObj).join('')||'<p class="mut">Sem objectivos marcados.</p>'}<div class="row"><button data-a="ir" data-v="oCal">Abrir o calendário de objectivos</button><button data-a="ir" data-v="sColegios">Ver colégios</button></div></div>`;
}
function formMetaAnual(){
  const ano=+hoje().slice(0,4),ma=S.metaAnual&&+S.metaAnual.ano===ano?S.metaAnual.alvo:'';
  abrir('Meta anual de parcerias',campo('alvo',`Quantos parceiros quer ter até ao fim de ${ano}?`,ma,'type="number" min="1" step="1" required'),async v=>{const m={ano,alvo:Math.max(1,Math.round(+v.alvo)||1)};if(S.nuvem&&souPessoa()){try{await CADNUVEM.metaAnual(m.ano,m.alvo);S.metaAnual=m;render();return true}catch{toast('Não foi possível guardar a meta.');return false}}return config('metaAnual',m)});
}
/* ---- painel do funcionário ---- */
function tHoje(f){
  const hj=hoje(),mes=hj.slice(0,7),aulas=itensAg([f],hj).filter(i=>i.k==='aula'),n=notas(f,mes),t=total(f,mes,'final'),seg=segundaDe(hj),ns=notaSemana(f,seg),ms=(f.msgs||[]),cheg=ms.filter(m=>m.tipo==='chegou'&&m.data.slice(0,10)===hj);
  const desc=regsDe(f.id).filter(r=>r.data.startsWith(mes)&&desconta(r)).length,sem=objsVis().filter(o=>o.func===f.id&&o.data>=seg&&o.data<=somaDias(seg,6));
  return `<div class="card"><h3>${ic('agenda',20)} Aulas de hoje · ${diaSemana(hj)}, ${dataPT(hj)}</h3>${aulas.map(i=>{const l=i.l,v=cent(calc(f,l,mes,'final').valorAula||0),ja=cheg.find(m=>m.local===l.id);
    return `<div class="obj"><div><b>${esc(i.ini||'—')}${i.fim?'–'+esc(i.fim):''} · ${esc(i.tit)}</b><div class="small mut">${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</div><div class="small ${v?'bad':'mut'}">${v?`Se faltar hoje: − ${money(v)}`:'Valor por aula não definido'}</div></div><div class="row">${ja?`<span class="pill ok">Chegou às ${esc(new Date(ja.data).toTimeString().slice(0,5))}</span>`:`<button class="pri" data-a="cheguei" data-id="${esc(l.id)}">${ic('check',15)} Já cheguei</button>`}<button data-a="waRH" data-id="${esc(l.id)}">${ic('whats',15)} Mensagem ao RH</button></div></div>`}).join('')||'<p class="mut">Hoje não tem aulas.</p>'}</div>
  <div class="stats">${stat('Faltas este mês',n.faltas,'alert')}${stat('Faltas a descontar',desc,'alert')}${stat('Desconto do mês',oculto(money(t.desc)),'pag')}${stat('Nota da semana',ns.geral==null?'—':nf(ns.geral)+' / 20','melhor')}</div>
  <div class="card"><h3>${ic('melhor',20)} Nota semanal</h3><p class="small mut">Calculada sozinha: 60% pelos objectivos cumpridos e 40% pelas faltas.</p><p>Objectivos cumpridos: <b>${ns.total?`${ns.feitos} de ${ns.total}`:'—'}</b> · Faltas na semana: <b>${ns.faltas}</b> · Nota: <b>${ns.geral==null?'sem dados ainda':nf(ns.geral)+' / 20 · '+classif(ns.geral)}</b></p></div>
  <div class="card"><div class="row between"><h3>${ic('meta',20)} Objectivos desta semana</h3><button class="pri" data-a="oNovo">${ic('mais',16)} O meu objectivo</button></div><div class="stack">${sem.map(itemObj).join('')||'<p class="mut">Ainda não há objectivos esta semana.</p>'}</div></div>
  <div class="card"><div class="row between"><h3>${ic('whats',20)} Mensagens para o RH</h3><div class="row"><button data-a="waRH" data-id="">${ic('whats',15)} WhatsApp do RH</button><button data-a="msgRH">Nota interna</button></div></div>${ms.filter(m=>m.tipo==='msg').slice(-4).reverse().map(m=>`<div class="obj"><div><div class="small mut">${dataPT(m.data.slice(0,10))} ${esc(new Date(m.data).toTimeString().slice(0,5))}${m.lida?' · visto pelo RH':''}</div>${esc(m.txt)}</div></div>`).join('')||'<p class="mut">Ainda não enviou mensagens.</p>'}</div>`;
}
function msgsPainel(){
  const l=lista().flatMap(f=>(f.msgs||[]).filter(m=>!m.lida).map(m=>({f,m}))).sort((a,b)=>b.m.data.localeCompare(a.m.data)).slice(0,10);
  if(!l.length)return '';
  return `<section class="card stack"><h3>${ic('whats',20)} Mensagens e chegadas</h3>${l.map(({f,m})=>`<div class="obj"><div class="oq">${avatar(f)}<div><b>${esc(f.nome)}</b> <span class="small mut">${dataPT(m.data.slice(0,10))} ${esc(new Date(m.data).toTimeString().slice(0,5))}</span><div>${m.tipo==='chegou'?`Já chegou · ${esc(m.txt||'')}`:esc(m.txt)}</div></div></div><button data-a="msgLida" data-f="${esc(f.id)}" data-id="${esc(m.id)}">Visto</button></div>`).join('')}</section>`;
}
function objectivosPainel(){
  const hj=hoje(),O=Object.values(S.objs),pend=O.filter(o=>o.pend),prox=O.filter(o=>!o.pend&&!o.estado&&o.data>=hj).sort((a,b)=>a.data.localeCompare(b.data)).slice(0,4),atr=O.filter(o=>!o.pend&&!o.estado&&o.data<hj).length;
  if(!pend.length&&!prox.length&&!atr)return '';
  return `<section class="stack"><div class="row between"><h3>${ic('meta',20)} Objectivos</h3><button data-a="ir" data-v="metas">Abrir calendário</button></div>${atr?`<div class="note"><b>${ic('alert',16)} ${atr} objectivo(s) passaram e ainda não foram marcados.</b></div>`:''}${pend.map(itemObj).join('')}${prox.map(itemObj).join('')}</section>`;
}
/* ---- Definições por separadores ---- */
function vDefs(){
  const t0=S.defTab||'geral',tabs=[['geral','Geral'],['visual','Aparência'],['centro','Secretaria'],['dados','Dados e cópias']];if(S.nuvem&&S.perfil==='adm')tabs.push(['util','Utilizadores']);
  const t=tabs.some(x=>x[0]===t0)?t0:'geral';
  const corpo={
    geral:()=>`<div class="card stack"><label>IRT: só descontar em serviços acima de <input type="number" min="0" id="irtMin" value="${+S.irtMin}"></label><label>Aulas a dar no mês (para descontar faltas a quem recebe por mês ou por aluno) <select id="divisor">${[['horario','Valor do mês ÷ aulas do horário nesse mês (recomendado)'],['22','Valor do mês ÷ 22'],['30','Valor do mês ÷ 30']].map(([v,n])=>`<option value="${v}" ${v===S.divisor?'selected':''}>${n}</option>`).join('')}</select></label><label>Moeda <select id="moeda">${['Kz','€','MT','R$','CVE','USD'].map(m=>`<option ${m===S.moeda?'selected':''}>${m}</option>`).join('')}</select></label><label>WhatsApp do RH (os funcionários enviam mensagens para este número) <input type="tel" id="rhWhats" value="${esc(S.rhWhats||'938121855')}"></label></div>`,
    visual:()=>marcaDefHTML()+coresDefHTML(),
    centro:()=>centroDefHTML(),
    dados:()=>`<div class="card stack"><h3>Dados e cópias de segurança</h3>${local?pastaHTML():''}${dl&&!S.nuvem?'<div><button data-a="backup">Descarregar cópia de segurança</button></div>':''}</div>${S.nuvem&&S.perfil==='adm'?copiaNuvemHTML():''}`,
    util:()=>utilHTML()}[t]();
  return `<h2>${ic('def',28)} Definições</h2><div class="row deftabs">${tabs.map(([k,n])=>`<button class="${t===k?'pri':''}" data-a="defTab" data-v="${k}" aria-pressed="${t===k}">${n}</button>`).join('')}</div>${corpo}`;
}
/* ---- Pagamentos da Secretaria (só Centro) ---- */
const alCentro=e=>{const a=listaAl().find(x=>norm(x.nome)===norm(e.destino||e.nome||''));return !a||a.tipo==='centro'};
const tesCentro=mes=>({TI:tesMes(mes,'inscricao').filter(e=>e.al!=='domicilio'),TU:tesMes(mes,'uniforme').filter(alCentro),TE:tesMes(mes,'evento').filter(e=>e.al==='centro'),TM:tesMes(mes,'material')});
function vSPag(){
  if(S.area!=='sec')return vSPagMens();
  const t=S.pgTab||'mens',tabs=[['mens','Mensalidades'],['insc','Inscrições'],['mat','Materiais'],['outros','Outros lucros']];
  const bar=tira(tabs,t,'pgTab',{mens:'pag',insc:'user',mat:'estrela',outros:'mais'});
  if(t==='mens')return vSPagMens(bar);
  const mes=S.sMes,{TI,TU,TE,TM}=tesCentro(mes),sm=(l,f)=>somaT(l,f),nota='<p class="small mut">Tudo o que registar aqui entra automaticamente nas Finanças.</p>';
  const head=(tit,btn)=>`<div class="row between"><h2>${ic('pag',28)} Pagamentos do Centro</h2><button data-a="relPag">${ic('file',16)} Relatório</button></div>${bar}${mesNav()}<div class="row between"><h3>${tit}</h3>${btn}</div>${nota}`;
  const tb=(cab,linhas)=>`<div class="scroll"><table><tr>${cab.map(c=>`<th${/^(Valor|Total|Preço|Entrou|Custou|Lucro)/.test(c)?' class="n"':''}>${c}</th>`).join('')}<th></th></tr>${linhas||`<tr><td colspan="${cab.length+1}" class="mut">Nada registado neste mês.</td></tr>`}</table></div>`;
  if(t==='insc'){const tot=sm(TI,e=>+e.valor||0);
    return head('Inscrições',`<button class="pri" data-a="novaInsc">${ic('mais',16)} Nova inscrição</button>`)+`<div class="stats">${stat('Inscrições',TI.length,'user')}${stat('Recebido',oculto(money(tot)),'check')}</div>`+tb(['Data','Aluno','Turma','Valor'],TI.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${esc(e.nome)}</td><td>${esc(e.turma||'—')}</td><td class="n">${oculto(money(e.valor))}</td>${acT(e)}</tr>`).join(''))}
  if(t==='mat'){const tv=sm(TU,e=>(+e.qtd||0)*(+e.preco||0)),tc=sm(TM,e=>+e.valor||0);
    return head('Materiais',`<div class="row"><button class="pri" data-a="novaVendaMat">${ic('mais',16)} Venda a aluno</button><button data-a="novaCompraMat">${ic('mais',16)} Compra da CAD</button></div>`)+`<div class="stats">${stat('Vendido a alunos',oculto(money(tv)),'check')}${stat('Comprado pela CAD',oculto(money(tc)),'caixa')}</div><h4>Comprado pelos alunos (entra)</h4>`+tb(['Data','Peça','Qtd','Preço','Total','Aluno'],TU.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${esc(e.peca)}</td><td>${+e.qtd||0}</td><td class="n">${oculto(money(e.preco))}</td><td class="n">${oculto(money((+e.qtd||0)*(+e.preco||0)))}</td><td>${esc(e.destino||'—')}</td>${acT(e)}</tr>`).join(''))+`<h4>Comprado pela CAD (sai)</h4>`+tb(['Data','O que','Qtd','Valor'],TM.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${esc(e.desc)}</td><td>${+e.qtd||0}</td><td class="n">${oculto(money(e.valor))}</td>${acT(e)}</tr>`).join(''))}
  const rec=sm(TE,e=>+e.receita||0),cus=sm(TE,e=>+e.custo||0);
  return head('Outros lucros',`<button class="pri" data-a="novoOutro">${ic('mais',16)} Novo lucro</button>`)+`<p class="small mut">Eventos, aulas extra, doações e outras entradas do Centro.</p><div class="stats">${stat('Entrou',oculto(money(rec)),'check')}${stat('Custou',oculto(money(cus)),'alert')}${stat('Lucro',oculto(money(cent(rec-cus))),'pag')}</div>`+tb(['Data','Origem','Entrou','Custou','Lucro'],TE.map(e=>`<tr><td>${dataPT(e.data)}</td><td>${esc(e.nome)}</td><td class="n">${oculto(money(e.receita))}</td><td class="n">${oculto(money(e.custo))}</td><td class="n">${oculto(money(cent((+e.receita||0)-(+e.custo||0))))}</td>${acT(e)}</tr>`).join(''));
}
function relatorioCentroHTML(mes){
  const r=resumoMes(mes),[a,m]=mes.split('-'),P=parc(),{TI,TU,TE}=tesCentro(mes);
  const vi=somaT(TI,e=>+e.valor||0),vu=somaT(TU,e=>(+e.qtd||0)*(+e.preco||0)),cu=somaT(TU,e=>(+e.qtd||0)*(+e.custo||0)),ve=somaT(TE,e=>+e.receita||0),ce=somaT(TE,e=>+e.custo||0),men=r.G.centro.rec,prev=r.G.centro.prev;
  const ent=cent(men+vi+vu+ve),cus=cent(r.salCentro+cu+ce+r.parc),atr=r.L.filter(x=>x.tipo==='centro'&&!pagoDe(mes,x.id)&&estadoPag(mes,x.e)==='atraso');
  const L=(n,v,c)=>`<tr class="i1"><td>${n}</td><td class="n${c?' bad':''}">${c?'− ':''}${money(v)}</td></tr>`;
  return folhaHTML(`<div class="faixa"></div><div class="topo"><h1><small>Relatório do Centro</small>CAD · Secretaria</h1><div class="nr">${MESES[+m-1]} de ${a}<b>Lucro: ${money(cent(ent-cus))}</b>Emitido em ${dataPT(hoje())}</div></div>
  <table><tr class="sec"><td colspan="2">Entradas do Centro</td></tr>${L('Mensalidades recebidas (previsto '+money(prev)+')',men)}${L('Inscrições ('+TI.length+')',vi)}${L('Venda de materiais',vu)}${L('Outros lucros',ve)}<tr class="sub"><td>Total de entradas</td><td class="n">${money(ent)}</td></tr>
  <tr class="sec"><td colspan="2">Custos do Centro</td></tr>${L('Salários dos professores do Centro',r.salCentro,1)}${L('Custo do material vendido',cu,1)}${L('Custo dos outros lucros',ce,1)}${L(esc(P.nome)+' · '+nf(+P.pct||0)+'%',r.parc,1)}<tr class="sub"><td>Total de custos</td><td class="n">${money(cus)}</td></tr>
  <tr class="res"><td>Resultado do mês (lucro do Centro)</td><td class="n">${money(cent(ent-cus))}</td></tr></table>
  ${atr.length?`<h3>Mensalidades em atraso</h3><table>${atr.map(x=>`<tr class="i1"><td>${esc(x.nome)}</td><td class="n">${money(x.valor)}</td></tr>`).join('')}</table>`:''}`);
}
/* ---- acções ---- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-a]');if(!b||!S.ready)return;
  const {a,id,v}=b.dataset,hj=hoje();
  if(a==='glow'){b.classList.remove('go');void b.offsetWidth;b.classList.add('go')}
  if(a==='modAbrir'){S.view=v;render();scrollTo(0,0)}
  if(a==='novoAlUni')escolherNovoAluno();
  if(a==='naEsc'){$('#dlg').close();if(v==='colegio')formCli();else formAluno(null,v)}
  if(a==='waRH'){const f=S.funcs[S.profId];if(f)waRH(f,id?(f.locais||[]).find(x=>x.id===id):null)}
  if(a==='oSem'){S.oSem=somaDias(S.oSem||segundaDe(hj),7*(+b.dataset.n));S.oDia='';render()}
  if(a==='oHoje'){S.oSem='';S.oDia=hj;render()}
  if(a==='oDia'){const novo=S.oDia!==b.dataset.d;S.oDia=novo?b.dataset.d:'';render();if(novo&&S.perfil==='com'&&!objsVis().some(o=>o.data===b.dataset.d))formObj(null,b.dataset.d)}
  if(a==='oCat'){S.oCat=v;render()}
  if(a==='oNovo')formObj(null,b.dataset.d||'');
  if(a==='pNovo')formObj(null,b.dataset.d||'',b.dataset.f||'',b.dataset.aula||'');
  if(a==='planoSem'){const g=b.dataset.f?S.funcs[b.dataset.f]:null;planoSemanal(g,b.dataset.f?semanaActual():(S.oSem||segundaDe(hoje())))}
  if(a==='oEdit'){const o=S.objs[id];if(o)formObj(o)}
  if(a==='oEst'){const o=S.objs[id];if(o){const n=clone(o);n.estado=n.estado===v?'':v;saveObj(n)}}
  if(a==='oDel')confirmar('Remover este objectivo?',()=>write('objectivos',id,null));
  if(a==='oApr'){const o=S.objs[id];if(o){if(v==='1'){const n=clone(o);delete n.pend;saveObj(n)}else confirmar('Recusar e apagar este objectivo?',()=>write('objectivos',id,null))}}
  if(a==='cMeta')formMetaAnual();
  if(a==='defTab'){S.defTab=v;render()}
  if(a==='pgTab'){S.pgTab=v;render()}
  if(a==='novaInsc')formInscricao();
  if(a==='novaVendaMat')formUniforme();
  if(a==='novaCompraMat')formCompra();
  if(a==='novoOutro')formEvento();
  if(a==='msgRH'){const f=S.funcs[S.profId];if(f)abrir('Mensagem para o RH',`<label class="full">Mensagem<textarea name="txt" rows="4" required placeholder="Ex.: Vou chegar 15 minutos atrasado."></textarea></label>`,v2=>{if(!String(v2.txt||'').trim()){$('#erro').textContent='Escreva a mensagem.';return false}return gravaMsg(S.profId,{id:uid(),data:new Date().toISOString(),tipo:'msg',txt:v2.txt.trim()})},'Enviar')}
  if(a==='cheguei'){const f=S.funcs[S.profId],l=(f?.locais||[]).find(x=>x.id===id);if(f&&l){gravaMsg(S.profId,{id:uid(),data:new Date().toISOString(),tipo:'chegou',local:l.id,txt:l.instituicao||''}).then(()=>toast('O RH foi avisado de que já chegou.'))}}
  if(a==='msgLida'){const f=S.funcs[b.dataset.f];if(f){const n=clone(f);const m=(n.msgs||[]).find(x=>x.id===id);if(m){m.lida=true;saveFunc(n)}}}
});

/* =====================  DIREÇÃO: lucro por modalidade, crescimento, modalidades  ===================== */
const segAtual=()=>segundaDe(hoje());
function lucrosMod(r){
  return {dom:cent(r.G.domicilio.rec+(r.ins-r.insCentro)-r.salOutros),col:cent(r.G.colegio.rec-r.salCol),cen:cent(r.G.centro.rec+r.insCentro+r.uniR+r.evR-r.uniC-r.evC-r.mat-r.salCentro-r.parc),ger:cent(r.lucro)};
}
function snapBase(){const s=S.snapLucro;if(!s||s.mes!==hoje().slice(0,7))return null;return s.sem===segAtual()?s.base:s.last}
function snapGuardar(cur){
  if(S.nuvem&&S.perfil!=='adm')return;
  const s=S.snapLucro,mes=hoje().slice(0,7),sem=segAtual();let n;
  if(!s||s.mes!==mes)n={mes,sem,base:cur,last:cur};
  else if(s.sem!==sem)n={mes,sem,base:s.last,last:cur};
  else if(JSON.stringify(s.last)!==JSON.stringify(cur))n={...s,last:cur};
  else return;
  config('snapLucro',n);
}
const dirCor=(a,b)=>b==null?'eq':Math.round(a)>Math.round(b)?'up':Math.round(a)<Math.round(b)?'dn':'eq';
const SETA={up:'▲',eq:'■',dn:'▼'};
function dif(v,base,fmt){
  const k=dirCor(v,base),d=base==null?0:Math.round(v-base);
  return `<span class="vd ${k}">${SETA[k]} ${k==='eq'?'igual':(d>0?'+':'−')+fmt(Math.abs(d))}</span>`;
}
function pizzaLucro(r){
  const mes=hoje().slice(0,7),tit=`Lucro por modalidade`;
  if(!ver())return `<div class="card grafc"><h3>${tit}</h3><p class="mut">Os valores estão ocultos.</p></div>`;
  const v=lucrosMod(r),base=snapBase(),M=[['col','Colégios','escola',CATS.col[1]],['dom','Ao domicílio','casa',CATS.dom[1]],['cen','Alunos da CAD (Centro)','estrela',CATS.cen[1]]];
  setTimeout(()=>snapGuardar(v),0);
  const pos=M.map(([k,n,i,c])=>({k,n,c,v:Math.max(0,v[k])})),tot=pos.reduce((t,x)=>t+x.v,0),R=80,cx=90,cy=90;let ang=-Math.PI/2;
  const sl=pos.filter(x=>x.v>0),P=!tot?`<circle cx="${cx}" cy="${cy}" r="${R}" fill="var(--soft-n)"/>`:sl.map(x=>{
    if(sl.length===1)return `<circle cx="${cx}" cy="${cy}" r="${R}" fill="${x.c}"/>`;
    const a2=ang+x.v/tot*2*Math.PI,p=a=>`${cx+R*Math.cos(a)} ${cy+R*Math.sin(a)}`,d=`M${cx} ${cy} L${p(ang)} A${R} ${R} 0 ${a2-ang>Math.PI?1:0} 1 ${p(a2)} Z`;ang=a2;
    return `<path d="${d}" fill="${x.c}" stroke="var(--card)" stroke-width="2"><title>${esc(x.n)}</title></path>`}).join('');
  const kg=dirCor(v.ger,base&&base.ger);
  return `<div class="card grafc"><h3>${tit}</h3><p class="small mut">${MESES[+mes.slice(5)-1]} ${mes.slice(0,4)} · a cor compara com o início da semana: <b class="up">aumentou</b>, <b class="eq">igual</b>, <b class="dn">diminuiu</b></p>
  <div class="pizza"><svg viewBox="0 0 180 180" role="img" aria-label="${tit}">${P}</svg><div class="legenda lmod">${M.map(([k,n,i,c])=>`<div class="lrow"><span class="lic" style="background:${c}">${ic(i,15)}</span><span class="ln">${n}</span><b class="vv ${dirCor(v[k],base&&base[k])}">${money(v[k])}</b>${dif(v[k],base&&base[k],money)}</div>`).join('')}</div></div>
  <div class="lgeral ${kg}"><span>Lucro geral do mês</span><b>${money(v.ger)}</b>${dif(v.ger,base&&base.ger,money)}</div></div>`;
}
function crescimento(){
  const ano=+hoje().slice(0,4),mi=+hoje().slice(5,7)-1,ALL=listaAl(a=>a.estado!=='Inactivo');
  const T=[['col','Colégios','escola','colegio'],['dom','Ao domicílio','casa','domicilio'],['cen','Centro','estrela','centro']];
  const S3=T.map(([k,n,i,t])=>({k,n,i,c:CATS[k][1],v:[...Array(mi+1)].map((_,m)=>{const fim=`${ano}-${String(m+1).padStart(2,'0')}-31`;return ALL.filter(a=>a.tipo===t&&(!a.inicio||a.inicio<=fim)).length})}));
  const mx=Math.max(1,...S3.flatMap(s=>s.v)),step=mx<=6?1:mx<=12?2:Math.ceil(mx/5),top=Math.max(4,Math.ceil(mx/step)*step),W=640,H=240,pl=40,pr=26,pt=16,pb=28,x=i=>pl+i*(W-pl-pr)/11,y=v=>pt+(H-pt-pb)*(1-v/top);
  const ticks=[];for(let t=0;t<=top;t+=step)ticks.push(t);
  const gr=ticks.map(t=>`<line x1="${pl}" x2="${W-pr+6}" y1="${y(t)}" y2="${y(t)}" stroke="var(--line)"/><text x="${pl-8}" y="${y(t)+4}" text-anchor="end" font-size="11" fill="var(--mut)">${t}</text>`).join('');
  const lb=MESES.map((m,i)=>`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="11" fill="${i===mi?'var(--fg)':'var(--mut)'}" ${i===mi?'font-weight="700"':''}>${m.slice(0,3)}</text>`).join('');
  const usados=[];
  const ln=S3.map((s,si)=>{
    const pts=s.v.map((v,i)=>x(i)+','+y(v)).join(' '),ex=x(mi);let ey=y(s.v[mi]);while(usados.some(u=>Math.abs(u-ey)<22))ey-=22;usados.push(ey);
    return `<g style="color:${s.c}"><polyline class="gl" pathLength="100" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" points="${pts}"/>${s.v.map((v,i)=>`<circle cx="${x(i)}" cy="${y(v)}" r="3.2" fill="currentColor"><title>${MESES[i]} · ${s.n}: ${v}</title></circle>`).join('')}
    <circle class="gb" cx="${ex+(mi<11?0:0)}" cy="${ey}" r="12" fill="currentColor" stroke="var(--card)" stroke-width="2"/><g transform="translate(${ex-8},${ey-8}) scale(.67)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${IC[s.i]||''}</g></g>`}).join('');
  const chips=S3.map(s=>{const a=s.v[mi],b=mi>0?s.v[mi-1]:null,d=b==null?0:a-b,k=d>0?'up':d<0?'dn':'eq';
    return `<div class="cchip" style="--c:${s.c}"><span class="lic" style="background:${s.c}">${ic(s.i,15)}</span><div><b>${a}</b> ${s.n}<div class="vd ${k}">${SETA[k]} ${d>0?'+'+d:d<0?'−'+Math.abs(d):'igual'} que no mês anterior</div></div></div>`}).join('');
  return `<div class="card grafc cresc" data-a="glow"><h3>Crescimento por modalidade</h3><p class="small mut">Número de alunos em cada mês de ${ano}. Toque no gráfico para ver as linhas a crescer.</p>
  <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Alunos por modalidade, mês a mês" style="width:100%;height:auto">${gr}${lb}${ln}</svg><div class="cchips">${chips}</div></div>`;
}
const novoColHTML=()=>{const c=novoCol();return c?`<div class="card novocol"><div class="quem">${avatar(c)}<div><span class="pill nov">Novo colégio</span><h3>${esc(c.nome)}</h3><div class="small mut">Registado ${c.por?'pelo perfil '+esc(PERF_N[c.por]||c.por)+' ':''}em ${dataPT(c.criadoEm.slice(0,10))}</div></div></div><button data-a="abrirCli" data-id="${esc(c.id)}">Abrir</button></div>`:''};
function vDMod(){
  const hj=hoje(),mes=hj.slice(0,7),r=resumoMes(mes),al=listaAl(a=>a.estado!=='Inactivo'),n=t=>al.filter(a=>a.tipo===t).length,cs=listaCli().filter(c=>c.estado!=='Inactivo'),ev=e=>eventosDia(hj).filter(x=>x.c===e).length;
  const atr=t=>r.L.filter(x=>x.tipo===t&&!pagoDe(mes,x.id)&&estadoPag(mes,x.e)==='atraso').length;
  const card=(v,nome,i,c,linhas)=>`<button class="modc" style="--c:${c}" data-a="modAbrir" data-v="${v}"><span class="lic big" style="background:${c}">${ic(i,26)}</span><b class="mt">${nome}</b><dl>${linhas.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl><span class="ver">Ver tudo ${ic('dir',14)}</span></button>`;
  return `<div class="row between"><h2>${ic('lista',28)} Modalidades</h2></div>
  <button class="novoal" data-a="novoAlUni">${ic('mais',22)}<span>Novo aluno</span><small>Ao domicílio, no Centro ou num colégio</small></button>
  <div class="modgrid">${card('sDom','Ao domicílio','casa',CATS.dom[1],[['Alunos',n('domicilio')],['Aulas hoje',ev('dom')],['Pagamentos em atraso',atr('domicilio')]])}
  ${card('sCentro','Alunos da CAD (Centro)','estrela',CATS.cen[1],[['Alunos',n('centro')],['Turmas',(centroDoc().turmas||[]).length],['Aulas hoje',ev('cen')],['Pagamentos em atraso',atr('centro')]])}
  ${card('sColegios','Colégios','escola',CATS.col[1],[['Colégios',cs.length],['Alunos',n('colegio')],['Aulas hoje',ev('col')],['Pagamentos em atraso',atr('colegio')]])}</div>`;
}
const backMod=()=>`<div class="row"><button class="voltar" data-a="irA" data-ar="ger" data-v="dMod">${ic('esq',16)} Modalidades</button></div>`;
function escolherNovoAluno(){
  abrir('Novo aluno',`<p class="full mut">Onde vai ter aulas?</p><div class="full escs">${[['domicilio','Ao domicílio','casa',CATS.dom[1],'Aulas em casa do aluno'],['centro','No Centro','estrela',CATS.cen[1],'Aluno do CAD Centro'],['colegio','Colégio','escola',CATS.col[1],'Adicionar um colégio novo']].map(([v,n,i,c,d])=>`<button type="button" class="esc" style="--c:${c}" data-a="naEsc" data-v="${v}"><span class="lic big" style="background:${c}">${ic(i,24)}</span><span><b>${n}</b><small>${d}</small></span></button>`).join('')}</div>`,()=>false,'Continuar');
  $('#dlg').classList.add('escolha');
}

/* menu ⋯ fecha ao tocar fora */
document.addEventListener('click',e=>{document.querySelectorAll('details.mais[open]').forEach(d=>{if(!d.contains(e.target)||e.target.closest('.menu2 button'))d.open=false})});
/* ecrãs vazios com desenho + cabeçalho por cor */
const VAZIO=['🎈','🧸','🌈','⭐','🎨','🦋'];
function decora(){
  document.querySelectorAll('#app .card:not(.vazio)').forEach(c=>{const k=[...c.children].filter(x=>!x.matches('h3,h4,.row'));if(k.length===1&&k[0].matches('p.mut')&&c.querySelectorAll('button,input,select').length===0&&k[0].textContent.length<160){c.classList.add('vazio');c.dataset.em=VAZIO[(k[0].textContent.length)%VAZIO.length]}});
}
{let rq=0;const mo=new MutationObserver(()=>{cancelAnimationFrame(rq);rq=requestAnimationFrame(decora)});const ap=document.getElementById('app');if(ap)mo.observe(ap,{childList:true})}
/* pulsar ao tocar numa caixa de informação */
document.addEventListener('click',e=>{
  const c=e.target.closest('.card,.pcard,.oitem,.pdia,.pend,.obj');if(!c||e.target.closest('input,textarea,select,dialog'))return;
  c.classList.remove('pulsa');void c.offsetWidth;c.classList.add('pulsa');setTimeout(()=>c.classList.remove('pulsa'),600);
});
/* ---------- arranque ---------- */
const aviso=m=>$('#banner').innerHTML=`<p class="note">${m}</p>`;
const semGuardar=()=>aviso('Modo de demonstração: os dados não ficam guardados. Abra o site no claude.ai com a sua conta para os guardar.');
(async()=>{
  const use=async n=>{try{return window.claude?await claude.use(n):null}catch{return null}};
  let nuvem=null;
  if(window.CADNUVEM&&CADNUVEM.ativo){nuvem=await CADNUVEM.iniciar();dl=descarregarNavegador;S.nuvem=nuvem}
  const [d,u,down]=nuvem?[nuvem.db,null,dl]:await Promise.all([use('db'),use('user'),use('downloads')]);if(!nuvem)dl=down;
  if(u&&await u.canEdit()===false){$('#app').textContent='Acesso reservado. Só a direcção autorizada pode ver estes dados.';return}
  db=d;
  if(nuvem){S.perfil=nuvem.perfil;if((nuvem.perfil==='prof'||nuvem.perfil==='com')&&nuvem.funcionario)S.profId=S.id=nuvem.funcionario;const [ar,vw]=PERFIS[nuvem.perfil].ent;S.area=ar;S.view=vw;S.tab='perfil';S.travado=nuvem.perfil!=='adm'}
  if(!db){
    if(!window.claude){local=true;dl=descarregarNavegador;
      try{aplicar(JSON.parse(localStorage.getItem(CHAVE))||{})}catch{}
      aviso('Os dados ficam guardados apenas neste navegador. Faça cópias de segurança em Definições.');
      if(temPasta()){const h=await idbGet();if(h){
        try{if(await h.queryPermission({mode:'readwrite'})==='granted'){pasta=h;await lerPasta();$('#banner').innerHTML=''}
          else aviso('Os dados estão ligados a uma pasta do computador. <button class="pri" data-a="pastaPermitir">Ligar à pasta '+esc(h.name)+'</button>')}catch{aviso('Não foi possível abrir a pasta guardada. Em Definições, escolha-a de novo.')}}}}
    else semGuardar();
    S.ready=true;render();return}
  const falta=new Set(['funcionarios','registos']);
  const timer=setTimeout(()=>aviso('Ainda não foi possível carregar os dados. Verifique a ligação.'),10000);
  const falha=()=>{clearTimeout(timer);aviso('Não foi possível ler os dados. Recarregue a página.')};
  let rt;const renderSoon=()=>{clearTimeout(rt);rt=setTimeout(render,60)};
  const ouvir=(col,key)=>db.collection(col).limit(1000).onSnapshot(s=>{
    S[key]=Object.fromEntries(s.docs.map(x=>[x.id,{...clone(x.data()),id:x.id}]));
    falta.delete(col);if(!falta.size){clearTimeout(timer);$('#banner').innerHTML='';S.ready=true;render()}
  },falha);
  ouvir('funcionarios','funcs');ouvir('registos','regs');
  for(const [col,key] of [['avaliacoes','avals'],['fotos','fotos'],['candidatos','cands'],['metas','metas'],['reunioes','reun'],['clientes','clientes'],['alunos','alunos'],['pagos','pagos'],['materiais','materiais'],['tesouraria','tes'],['actividades','activs'],['aprovacoes','aprov']])db.collection(col).limit(1000).onSnapshot(s=>{S[key]=Object.fromEntries(s.docs.map(x=>[x.id,{...clone(x.data()),id:x.id}]));renderSoon()},falha);
  db.doc('config/geral').onSnapshot(s=>{if(s.exists){Object.assign(S,s.data());if(!S.equip.includes('Cartão'))S.equip.push('Cartão');renderSoon()}},falha);
})();
