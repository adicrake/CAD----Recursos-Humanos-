const DIAS=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
const BASES={mes:'por mês',aula:'por aula',aluno:'por aluno'};
const TIPOS=['Colégio','Centro CAD','Ao domicílio','Outro'];
const VINC=['Efectivo','Contrato a termo','Prestação de serviços','Part-time','Estágio','Outro'];
const EST={presente:'Presente',atraso:'Atraso',falta:'Falta injustificada',justificada:'Falta justificada'};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hoje=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const S={funcs:{},regs:{},avals:{},fotos:{},equip:['Uniforme','Passe'],periodo:'mes',semana:'',moeda:'Kz',divisor:'horario',irtOn:true,irtMin:20000,abertos:{},view:'painel',id:null,tab:'perfil',mes:hoje().slice(0,7),colegio:false,q:'',ready:false};
let db=null,dl=null,local=false;
const CHAVE='cad-rh-dados';
const dadosJSON=()=>JSON.stringify({funcs:S.funcs,regs:S.regs,avals:S.avals,fotos:S.fotos,equip:S.equip,moeda:S.moeda,divisor:S.divisor,irtOn:S.irtOn,irtMin:S.irtMin});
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
  S.funcs=d.funcs||d.funcionarios||{};S.regs=d.regs||d.registos||{};S.avals=d.avals||d.avaliacoes||{};S.fotos=d.fotos||{};
  if(d.equip||d.equipamentos)S.equip=d.equip||d.equipamentos;
  for(const k of ['moeda','divisor','irtOn','irtMin'])if(d[k]!==undefined)S[k]=d[k];
}
const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('cad-rh-pasta',2);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains('h'))d.createObjectStore('h');if(!d.objectStoreNames.contains('b'))d.createObjectStore('b')};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
async function idbGet(){try{const d=await idb();return await new Promise(ok=>{const q=d.transaction('h').objectStore('h').get('pasta');q.onsuccess=()=>ok(q.result);q.onerror=()=>ok(null)})}catch{return null}}
async function idbSet(v){try{const d=await idb();await new Promise((ok,no)=>{const t=d.transaction('h','readwrite');t.objectStore('h').put(v,'pasta');t.oncomplete=ok;t.onerror=no})}catch{}}
async function lerPasta(){
  try{const fh=await pasta.getFileHandle(FICHEIRO),txt=await(await fh.getFile()).text();aplicar(JSON.parse(txt));guardarLocal();return 'lido'}
  catch(e){if(e.name==='NotFoundError'){await escreverPasta();return 'criado'}throw e}
}
/* ---------- ficheiros: CV, BI e galeria ---------- */
const MAX_MB=20,urls={};
const nomeSeguro=n=>String(n).replace(/[\\/:*?"<>|]+/g,'_').trim()||'ficheiro';
const bTx=async(modo,fn)=>{const d=await idb();return new Promise((ok,no)=>{const t=d.transaction('b',modo),q=fn(t.objectStore('b'));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})};
const blobPut=(id,b)=>bTx('readwrite',s=>s.put(b,id));
const blobGet=id=>bTx('readonly',s=>s.get(id));
const blobDel=id=>bTx('readwrite',s=>s.delete(id));
async function espelhar(f,sub,nome,blob){
  if(!pasta)return;
  try{
    let d=await (await pasta.getDirectoryHandle('Professores',{create:true})).getDirectoryHandle(nomeSeguro(f.nome),{create:true});
    if(sub)d=await d.getDirectoryHandle(sub,{create:true});
    const w=await (await d.getFileHandle(nomeSeguro(nome),{create:true})).createWritable();await w.write(blob);await w.close();
  }catch(e){toast('Guardado no navegador, mas não foi possível copiar para a pasta.')}
}
async function limparBlobs(f){for(const id of [...Object.values(f.docs||{}).map(d=>d.id),...(f.galeria||[]).map(g=>g.id)])try{await blobDel(id)}catch{}}
async function guardarDoc(fid,k,file){
  const f=S.funcs[fid];
  if(file.size>MAX_MB*1048576)return toast(`Ficheiro demasiado grande (máximo ${MAX_MB} MB).`);
  if(file.type!=='application/pdf'&&!file.type.startsWith('image/'))return toast('Use um PDF ou uma imagem.');
  const id='doc-'+uid(),n=clone(f),ant=n.docs?.[k];
  try{
    await blobPut(id,file);
    (n.docs??={})[k]={id,nome:file.name,tipo:file.type,tam:file.size};
    if(await saveFunc(n)){if(ant)blobDel(ant.id).catch(()=>{});espelhar(f,'',(k==='cv'?'CV':'BI')+' - '+file.name,file);toast('Ficheiro guardado.')}else await blobDel(id);
  }catch(e){toast('Não foi possível guardar o ficheiro. O navegador pode estar sem espaço.')}
}
async function reduzir(file){
  const img=await createImageBitmap(file),e=Math.min(1,1600/Math.max(img.width,img.height)),c=document.createElement('canvas');
  c.width=Math.round(img.width*e);c.height=Math.round(img.height*e);c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  return new Promise(ok=>c.toBlob(ok,'image/jpeg',.85));
}
async function guardarGaleria(fid,files){
  const n=clone(S.funcs[fid]);n.galeria??=[];let c=0;
  for(const file of files){
    if(!file.type.startsWith('image/'))continue;
    try{const b=await reduzir(file),id='img-'+uid(),nome=file.name.replace(/\.[^.]+$/,'')+'.jpg';await blobPut(id,b);n.galeria.push({id,nome});espelhar(S.funcs[fid],'Galeria',id.slice(-5)+' - '+nome,b);c++}catch{}
  }
  if(c&&await saveFunc(n))toast(c+' foto(s) adicionada(s).');else if(!c)toast('Não foi possível ler as imagens. Use JPG ou PNG.');
}
async function carregarBlobs(){
  for(const im of document.querySelectorAll('img[data-blob]')){
    const id=im.dataset.blob;
    try{if(!urls[id]){const b=await blobGet(id);if(b)urls[id]=URL.createObjectURL(b)}if(urls[id])im.src=urls[id]}catch{}
  }
}
function cartaoDoc(f,k,titulo){
  const d=f.docs?.[k];
  return `<div class="card doc"><h3>${titulo}</h3>${d?`<div class="docinfo"><span class="tipo">${d.tipo==='application/pdf'?'PDF':'IMG'}</span><div><b>${esc(d.nome)}</b><div class="small mut">${(d.tam/1048576).toFixed(2).replace('.',',')} MB</div></div></div>
    <div class="row"><button class="pri" data-a="abrirDoc" data-k="${k}">Abrir</button><label class="btnfile">Substituir<input type="file" accept="application/pdf,image/*" data-doc="${k}"></label><button class="del" data-a="rmDoc" data-k="${k}">Remover</button></div>`
    :`<p class="mut">Nenhum ficheiro carregado.</p><div><label class="btnfile pri">Carregar ${titulo}<input type="file" accept="application/pdf,image/*" data-doc="${k}"></label></div>`}</div>`;
}
function tDocs(f){
  const g=f.galeria||[];
  return `<div class="grid">${cartaoDoc(f,'cv','CV (PDF)')}${cartaoDoc(f,'bi','BI (PDF ou foto)')}</div>
  <div class="card"><div class="row between"><h3>Galeria de actividades (${g.length})</h3><label class="btnfile pri">Adicionar fotos<input type="file" accept="image/*" multiple data-gal></label></div>
  <div class="gal">${g.map(x=>`<figure><button class="thumb" data-a="verImg" data-id="${esc(x.id)}" aria-label="Ampliar ${esc(x.nome)}"><img data-blob="${esc(x.id)}" alt="${esc(x.nome)}"></button><button class="del x" data-a="rmImg" data-id="${esc(x.id)}" aria-label="Remover ${esc(x.nome)}">×</button></figure>`).join('')||'<p class="mut">Ainda sem fotos. Use “Adicionar fotos” para escolher várias de uma vez.</p>'}</div></div>`;
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-a="abrirDoc"],[data-a="rmDoc"],[data-a="verImg"],[data-a="rmImg"]');if(!b||!local)return;
  const f=S.funcs[S.id],{a,k,id}=b.dataset;
  if(a==='abrirDoc'){try{const bl=await blobGet(f.docs[k].id);const l=document.createElement('a');l.href=URL.createObjectURL(bl);l.target='_blank';l.rel='noopener';l.click()}catch{toast('Não foi possível abrir o ficheiro.')}}
  if(a==='rmDoc')confirmar('Remover este ficheiro?',async()=>{const n=clone(f),d=n.docs[k];delete n.docs[k];const ok=await saveFunc(n);if(ok)blobDel(d.id).catch(()=>{});return ok});
  if(a==='verImg'){abrir(esc((f.galeria.find(x=>x.id===id)||{}).nome||'Foto'),`<img class="full" src="${esc(urls[id]||'')}" alt="" style="max-width:100%;border-radius:12px">`,()=>{},'Fechar')}
  if(a==='rmImg')confirmar('Remover esta foto da galeria?',async()=>{const n=clone(f);n.galeria=n.galeria.filter(x=>x.id!==id);const ok=await saveFunc(n);if(ok)blobDel(id).catch(()=>{});return ok});
});
document.addEventListener('change',e=>{
  const t=e.target;if(!local||!S.id)return;
  if(t.dataset.doc&&t.files[0]){guardarDoc(S.id,t.dataset.doc,t.files[0]);t.value=''}
  if('gal' in t.dataset&&t.files.length){guardarGaleria(S.id,[...t.files]);t.value=''}
});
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
  if(e.target.id!=='repor'||!local||!e.target.files[0])return;
  const f=e.target.files[0];e.target.value='';
  f.text().then(t=>{
    let d;try{d=JSON.parse(t)}catch{return toast('Este ficheiro não é uma cópia de segurança válida.')}
    if(!(d.funcs||d.funcionarios))return toast('Este ficheiro não é uma cópia de segurança válida.');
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
const irtActivo=f=>S.irtOn!==false&&f.irt!==false;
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
function calc(f,l,mes){
  const ids=new Set((f.locais||[]).filter(x=>x.id===l.id||(x.incluido&&x.pagoEm===l.id)).map(x=>x.id));
  const rs=regsDe(f.id).filter(r=>ids.has(r.local)&&r.data.startsWith(mes));
  const registadas=rs.filter(r=>r.estado==='presente'||r.estado==='atraso').length;
  const manual=aulasManual(f,l,mes),previstas=+l.previstas||0;
  const descontaveis=rs.filter(desconta);
  const faltas=l.base==='mes'?new Set(descontaveis.map(r=>r.data)).size:descontaveis.length;
  const alunos=alunosDe(f,l,mes),dias=+l.diasMes||diasNoMes(l,mes)||22;
  const comecou=!l.inicio||l.inicio.slice(0,7)<=mes;
  const activo=l.estado!=='Inactivo'&&f.estado!=='Inactivo';
  const aulas=manual??(previstas?Math.max(0,previstas-faltas):registadas);
  const base=(tipo,valor)=>{valor=+valor||0;if(!comecou)return 0;if(tipo==='aula')return (manual??(activo?previstas||registadas:registadas))*valor;if(!activo)return 0;return tipo==='aluno'?alunos*valor:valor};
  const bruto=base(l.base,l.salario);
  const porDia=l.base==='mes'?bruto/dias:l.base==='aluno'?(+l.salario||0):(manual==null&&previstas?+l.salario||0:0);
  const desc=cent(Math.min(bruto,porDia*faltas));
  const sal=cent(bruto-desc);
  const irt=irtActivo(f)&&sal>(+S.irtMin||0)?cent(sal*IRT):0;
  const col=l.baseColegio==='aula'?(comecou?aulas*(+l.valorColegio||0):0):base(l.baseColegio,l.valorColegio);
  return {aulas,manual,previstas,registadas,alunos,dias,faltas,porDia,bruto,desc,sal,irt,liq:cent(sal-irt),col};
}
function total(f,mes){
  const t={bruto:0,desc:0,irt:0,liq:0,col:0,margem:0,extra:+mensal(f,'extra',mes)||0};
  for(const l of pagaveis(f)){const c=calc(f,l,mes);t.bruto+=c.bruto;t.desc+=c.desc;t.irt+=c.irt;t.liq+=c.liq;t.col+=c.col;if(c.col)t.margem+=c.col-c.sal}
  t.liq=cent(t.liq+t.extra);return t;
}
function stats(rs){
  const c=e=>rs.filter(r=>r.estado===e).length;
  const faltas=c('falta')+c('justificada'),atrasos=c('atraso');
  return {total:rs.length,faltas,just:c('justificada'),atrasos,pct:rs.length?Math.round((rs.length-faltas)/rs.length*100)+'%':'—'};
}
function toast(m){const er=$('#dlg').open&&$('#erro');if(er){er.textContent=m;er.scrollIntoView({block:'nearest'});return}const t=$('#toast');t.textContent=m;t.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>t.hidden=true,4000)}
async function write(col,id,data){
  const store={funcionarios:S.funcs,registos:S.regs,avaliacoes:S.avals,fotos:S.fotos}[col];
  try{
    if(db){const ref=db.collection(col).doc(id);data?await ref.set(data):await ref.delete()}
    if(store){data?store[id]={...data,id}:delete store[id]}else if(data)Object.assign(S,data);
    if(local)guardarLocal();
    render();return true;
  }catch(e){toast('Não foi possível guardar. Verifique a ligação e as permissões, depois tente de novo.');return false}
}
const saveFunc=f=>{const {id,...d}=f;return write('funcionarios',id,d)};
const clone=o=>JSON.parse(JSON.stringify(o));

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
  const sem=semanasDe(f.id).filter(([k])=>somaDias(k,3).startsWith(periodo)),objs=sem.flatMap(([,w])=>Object.values(w.objectivos||{})).filter(o=>o.estado);
  const semanal=media(sem.filter(([,w])=>w.nota!=null).map(([,w])=>w.nota));
  const objectivos=objs.length?objs.filter(o=>o.estado==='sim').length/objs.length*20:null;
  const individual=media(mesesDe(f.id).filter(([k])=>k.startsWith(periodo)).flatMap(([,m])=>Object.values(m.criterios||{})));
  const rs=regsDe(f.id).filter(r=>r.data.startsWith(periodo));
  const assid=assiduidade(rs);
  const avaliado=semanal!=null||individual!=null||objectivos!=null;
  const partes=[[semanal,30],[objectivos,25],[individual,25],[assid,20]].filter(p=>p[0]!=null);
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
  <div class="card"><h3>Outras informações</h3>${(f.outros||[]).map((o,n)=>`<div class="obj"><div><small class="mut">${esc(o.k)}</small><div>${esc(o.v)}</div></div><button class="del" data-a="rmOutro" data-n="${n}">Remover</button></div>`).join('')||'<p class="mut">Nada adicionado.</p>'}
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
function tPlano(f){
  const ini=semanaActual(),fim=somaDias(ini,6),w=S.avals[f.id+'_'+ini.slice(0,4)]?.semanas?.[ini]||{};
  const objs=Object.entries(w.objectivos||{}).sort((a,b)=>a[1].data.localeCompare(b[1].data));
  const rs=regsDe(f.id).filter(r=>r.data>=ini&&r.data<=fim),faltas=rs.filter(r=>r.estado==='falta'||r.estado==='justificada').length,atrasos=rs.filter(r=>r.estado==='atraso').length;
  const feitos=objs.filter(([,o])=>o.estado==='sim').length,avaliados=objs.filter(([,o])=>o.estado).length;
  const sug=avaliados?(feitos/avaliados*20+assiduidade(rs))/2:null;
  const aulas=DIAS.flatMap((d,i)=>(f.locais||[]).filter(l=>l.estado!=='Inactivo'&&(l.dias||[]).includes(d)).map(l=>`<tr><td>${d} ${dataPT(somaDias(ini,i)).slice(0,5)}</td><td>${hora(hd(l,d))}</td><td>${esc(l.instituicao)}<div class="small mut">${esc(l.modalidade)}</div></td></tr>`)).join('');
  return `<div class="row between"><div class="row"><button data-a="semana" data-n="-7">← Anterior</button><b>${dataPT(ini)} a ${dataPT(fim)}</b><button data-a="semana" data-n="7">Seguinte →</button></div><button data-a="semana" data-n="0">Semana actual</button></div>
  <div class="card"><h3>Objectivos da semana</h3>${objs.map(([id,o])=>`<div class="obj"><div><b>${dataPT(o.data)}</b><div>${esc(o.texto)}</div></div><div class="row"><button class="${o.estado==='sim'?'on':''}" aria-pressed="${o.estado==='sim'}" data-a="obj" data-id="${esc(id)}" data-v="sim">Cumpriu</button><button class="${o.estado==='nao'?'off':''}" aria-pressed="${o.estado==='nao'}" data-a="obj" data-id="${esc(id)}" data-v="nao">Não cumpriu</button><button class="del" data-a="rmObj" data-id="${esc(id)}" aria-label="Remover objectivo">×</button></div></div>`).join('')||'<p class="mut">Ainda não há objectivos nesta semana.</p>'}
    <form class="row" data-novo="objectivo" style="margin-top:12px"><input id="obj-texto" name="texto" required aria-label="Objectivo" placeholder="Escreva o objectivo" style="flex:3 1 220px;width:auto"><input id="obj-data" name="data" type="date" required aria-label="Data" min="${ini}" max="${fim}" value="${hoje()>=ini&&hoje()<=fim?hoje():ini}" style="flex:1 1 140px;width:auto"><button class="grn">Adicionar objectivo</button></form></div>
  <div class="card"><h3>Nota da semana</h3><p class="small">${feitos} objectivo(s) cumprido(s) de ${objs.length} · ${faltas} falta(s) · ${atrasos} atraso(s)${sug!=null?` · <b>nota sugerida: ${nf(sug)}</b>`:''}</p>
    <form class="form" data-novo="notaSemana"><label>A sua nota (0 a 20)<input id="ns-nota" name="nota" type="number" min="0" max="20" step="0.5" value="${w.nota??''}"></label><label>Comentário<input id="ns-com" name="comentario" value="${esc(w.comentario)}"></label><div><button class="pri">Guardar nota</button></div></form></div>
  <h3>Aulas da semana</h3><div class="scroll"><table><tr><th>Dia</th><th>Hora</th><th>Local</th></tr>${aulas||'<tr><td colspan="3" class="mut">Sem aulas no horário.</td></tr>'}</table></div>`;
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
const btnColegio=()=>`<button data-a="colegio" aria-pressed="${S.colegio}">${S.colegio?'Ocultar':'Mostrar'} valor do colégio</button>`;
const oculto=h=>S.colegio?h:'••••••';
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
function slot(f,l,d,s,comNome){
  const h=hd(l,d);
  const choque=h.entrada&&s.some(([g,m])=>m!==l&&g.id===f.id&&hd(m,d).entrada&&h.entrada<hd(m,d).saida&&hd(m,d).entrada<h.saida);
  const ids=`data-f="${esc(f.id)}" data-id="${esc(l.id)}"`;
  return `<div class="card slot"><b>${hora(h)}</b>${comNome?`<div><strong>${esc(f.nome)}</strong></div>`:''}<div>${esc(l.instituicao)}</div><div class="small mut">${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</div>${choque?'<div class="small bad">Sobreposição de horário</div>':''}
  <div class="row"><button data-a="horario" ${ids}>Editar horário</button><button data-a="registo" ${ids} data-dia="${d}">Falta</button></div></div>`;
}
function acc(chave,titulo,direita,corpo){
  const on=!!S.abertos[chave];
  return `<div class="acc"><button id="acc-${esc(chave)}" data-a="acc" data-k="${esc(chave)}" aria-expanded="${on}"><span>${on?'▾':'▸'} ${titulo}</span><span class="val">${direita}</span></button>${on?`<div class="in">${corpo()}</div>`:''}</div>`;
}
function agendaHTML(pares,comNome){
  return `<div class="row between"><span class="mut small">Carregue num dia para ver as aulas.</span><button class="grn" data-a="addHorario">Adicionar horário</button></div>
  ${DIAS.map(d=>{const s=aulasDe(pares,d);return acc('dia-'+d,d,`<span class="small mut">${s.length} aula(s)</span>`,()=>s.length?`<div class="week" style="margin-top:10px">${s.map(([f,l])=>slot(f,l,d,s,comNome)).join('')}</div>`:'<p class="mut">Sem aulas neste dia.</p>')}).join('')}`;
}
const todosPares=()=>lista().flatMap(f=>(f.locais||[]).map(l=>[f,l]));
function vPainel(){
  const mes=hoje().slice(0,7),d=diaSemana(hoje()),fs=lista(),s=aulasDe(todosPares(),d);
  const faltas=fs.flatMap(f=>regsDe(f.id)).filter(r=>r.data.startsWith(mes)&&(r.estado==='falta'||r.estado==='justificada')).length;
  const liq=fs.reduce((a,f)=>a+total(f,mes).liq,0);
  const semSal=fs.filter(f=>f.estado!=='Inactivo'&&!pagaveis(f).some(l=>+l.salario));
  const pagos=fs.filter(f=>mensal(f,'pago',mes)).length;
  return `<h2>Painel</h2><div class="stats">${[['Funcionários activos',fs.filter(f=>f.estado!=='Inactivo').length],['Aulas hoje',s.length],['Faltas este mês',faltas],['Líquido a pagar este mês',money(liq)],['Marcados como pagos',pagos+' de '+fs.length]].map(([a,b])=>`<div class="card stat">${a}<b>${b}</b></div>`).join('')}</div>
  ${semSal.length?`<div class="note"><b>Sem salário definido:</b> ${semSal.map(f=>`<button data-a="abrir" data-id="${esc(f.id)}">${esc(f.nome)}</button>`).join(' ')}</div>`:''}
  <h3>Equipamento entregue</h3><div class="stats">${S.equip.map(e=>{const a=fs.filter(f=>f.estado!=='Inactivo'),com=a.filter(f=>f.equip?.[e]).length;return `<div class="card stat">${esc(e)}<b>${com} de ${a.length}</b><span class="small mut">${a.length-com} por entregar</span></div>`}).join('')}</div>
  ${(()=>{const niver=fs.filter(f=>f.perfil?.nascimento?.slice(5,7)===mes.slice(5)).sort((a,b)=>a.perfil.nascimento.slice(8).localeCompare(b.perfil.nascimento.slice(8))),fim=fs.filter(f=>f.perfil?.fimContrato&&f.perfil.fimContrato<=somaDias(hoje(),60)&&f.estado!=='Inactivo');
    return (niver.length?`<div class="card"><h3>🎂 Aniversários este mês</h3>${niver.map(f=>`<p>${esc(f.nome)} · dia ${esc(f.perfil.nascimento.slice(8))}</p>`).join('')}</div>`:'')+(fim.length?`<div class="note"><b>Contratos a terminar (60 dias) ou terminados:</b> ${fim.map(f=>`${esc(f.nome)} (${dataPT(f.perfil.fimContrato)})`).join(', ')}</div>`:'')})()}
  <h3>Aulas de hoje (${d})</h3>${s.length?`<div class="week">${s.map(([f,l])=>slot(f,l,d,s,true)).join('')}</div>`:'<p class="mut">Sem aulas hoje.</p>'}`;
}
function chips(f,campo,titulo,ex){
  return `<div class="card"><h3>${titulo}</h3><div class="row" style="margin:10px 0">${(f[campo]||[]).map((x,i)=>`<span class="tag">${esc(x)}<button data-a="rmChip" data-c="${campo}" data-i="${i}" aria-label="Remover ${esc(x)}">×</button></span>`).join('')||'<span class="mut">Nenhuma</span>'}</div>
  <form class="row" data-chip="${campo}"><input id="chip-${campo}" aria-label="${titulo}" placeholder="${ex}" style="flex:1 1 160px;width:auto" required><button>Adicionar</button></form></div>`;
}
function tLocais(f){
  return `<div class="row between">${btnColegio()}<button class="pri" data-a="local">Adicionar Local de Trabalho</button></div>
  <div class="grid">${(f.locais||[]).map(l=>`<div class="card"><div class="row between"><h3>${esc(l.instituicao)}</h3><span class="small ${l.estado==='Inactivo'?'bad':'ok'}">${esc(l.estado)}</span></div>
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
  const aulas=l.base==='aula'||l.baseColegio==='aula'?`<label>Aulas dadas <input class="mini" type="number" min="0" id="au-${k}" data-au="${k}" value="${c.manual??''}" placeholder="${+(c.manual??c.aulas)}"></label>`:'';
  const alunos=l.base==='aluno'||l.baseColegio==='aluno'?`<label>Alunos <input class="mini" type="number" min="0" id="al-${k}" data-al="${k}" value="${+c.alunos}"></label>`:'';
  const conta=l.base==='aula'?(c.manual!=null?`${+c.manual} aulas dadas × ${money(l.salario)}`:c.previstas?`${c.previstas} aulas previstas × ${money(l.salario)}`:`${c.registadas} presenças × ${money(l.salario)}`):l.base==='aluno'?`${+c.alunos} alunos × ${money(l.salario)}`:`Mensal, ${c.dias} dias de trabalho`;
  return `<div class="serv"><b>${esc(l.instituicao)}</b> <span class="small mut">${[l.funcao,l.modalidade].filter(Boolean).map(esc).join(' · ')}</span><div class="small mut">${conta}</div>
  <div class="contas"><span>Valor bruto</span><span>${money(c.bruto)}</span><span>Faltas (${c.faltas})</span><span class="bad">− ${money(c.desc)}</span><span>IRT 6,5%</span><span class="bad">− ${money(c.irt)}</span><span><b>Líquido</b></span><span><b>${money(c.liq)}</b></span>
  <span class="sec">Colégio paga</span><span class="sec">${oculto(c.col?money(c.col):'Por definir')}</span><span class="sec">Margem CAD</span><span class="sec">${oculto(c.col?money(c.col-c.sal):'—')}</span></div>
  <div class="row">${aulas}${alunos}<button data-a="registo" data-f="${esc(f.id)}" data-id="${esc(l.id)}">Registar falta</button></div></div>`;
}
function pessoa(f){
  const t=total(f,S.mes),pago=mensal(f,'pago',S.mes);
  return acc('pag-'+f.id,`${esc(f.nome)}${pago?' <span class="small ok">✓ Pago</span>':''}`,`<b>${money(t.liq)}</b>`,()=>`${pagaveis(f).map(l=>servico(f,l)).join('')||'<p class="mut">Sem salário definido. Abra a ficha e adicione um local de trabalho.</p>'}
    <div class="row" style="margin-top:10px"><label>Outros rendimentos (bónus, subsídios)<input class="mini" type="number" min="0" step="any" id="ex-${esc(f.id)}" data-ex="${esc(f.id)}" value="${t.extra||''}"></label>
    <label class="check"><input type="checkbox" id="irt-${esc(f.id)}" data-irt="${esc(f.id)}" ${f.irt!==false?'checked':''}> Descontar IRT a ${esc(f.nome)}</label></div>
    <div class="contas"><span>Total bruto</span><span>${money(t.bruto)}</span><span>Faltas</span><span class="bad">− ${money(t.desc)}</span><span>IRT</span><span class="bad">− ${money(t.irt)}</span><span>Outros rendimentos</span><span>+ ${money(t.extra)}</span><span><b>Total líquido</b></span><span><b>${money(t.liq)}</b></span></div>
    <div class="row"><button class="grn" data-a="pago" data-f="${esc(f.id)}">${pago?'Anular “Pago”':'Marcar como pago'}</button><button data-a="recibo" data-f="${esc(f.id)}">Ver recibo</button><button data-a="abrir" data-id="${esc(f.id)}">Abrir ficha</button></div>`);
}
function tabelaPag(fs){
  const t={bruto:0,desc:0,irt:0,liq:0,col:0,margem:0,extra:0};
  fs.forEach(f=>{const x=total(f,S.mes);for(const k in t)t[k]+=x[k]});
  return `<div class="row between"><label>Mês <input type="month" id="mes" value="${S.mes}"></label><label class="check"><input type="checkbox" id="irtOn" ${S.irtOn!==false?'checked':''}> IRT 6,5% activo</label><div class="row">${btnColegio()}${dl?'<button data-a="csv">Descarregar CSV</button>':''}</div></div>
  ${acc('total',fs.length>1?'Total geral a pagar':'Total do mês',`<b>${money(t.liq)}</b>`,()=>`<div class="contas"><span>Total bruto</span><span>${money(t.bruto)}</span><span>Descontos por faltas</span><span>− ${money(t.desc)}</span><span>IRT retido</span><span>− ${money(t.irt)}</span><span>Outros rendimentos</span><span>+ ${money(t.extra)}</span><span><b>Líquido a pagar</b></span><span><b>${money(t.liq)}</b></span><span class="sec">Colégios pagam</span><span class="sec">${oculto(money(t.col))}</span><span class="sec">Margem (serviços com valor do colégio)</span><span class="sec">${oculto(money(t.margem))}</span></div>`)}
  <p class="small mut">Carregue num nome para ver os rendimentos, faltas e IRT. O IRT aplica-se a cada serviço acima de ${money(S.irtMin)}.</p>
  ${fs.map(pessoa).join('')}`;
}
function linhasRecibo(f){
  const t=total(f,S.mes);
  return `<table class="rec" border="1" cellpadding="6" style="border-collapse:collapse"><tr><th>Serviço</th><th>Aulas / alunos</th><th>Bruto</th><th>Faltas</th><th>IRT</th><th>Líquido</th></tr>${pagaveis(f).map(l=>{const c=calc(f,l,S.mes);return `<tr><td>${esc(l.instituicao)}<br>${esc(l.modalidade)}</td><td>${l.base==='aula'?`${c.manual??(c.previstas||c.registadas)} aula(s)${c.manual!=null?' dadas':''} × ${money(l.salario)}`:l.base==='aluno'?`${+c.alunos} aluno(s) × ${money(l.salario)}`:`Mensal (${c.dias} dias de trabalho)`}</td><td>${money(c.bruto)}</td><td>${c.faltas} falta(s)<br>${money(c.desc)}</td><td>${money(c.irt)}</td><td>${money(c.liq)}</td></tr>`}).join('')}${t.extra?`<tr><td colspan="5">Outros rendimentos</td><td>${money(t.extra)}</td></tr>`:''}<tr><td colspan="5"><b>Total líquido</b></td><td><b>${money(t.liq)}</b></td></tr></table>`;
}
function recibo(f){
  const corpo=`<h2>CAD · Companhia de Artes e Desportos</h2><p>Recibo de pagamento · ${esc(S.mes)}<br><b>${esc(f.nome)}</b></p>${linhasRecibo(f)}<p style="margin-top:32px">Assinatura da CAD: ______________________<br><br>Assinatura do funcionário: ______________________</p>`;
  abrir('Recibo',`<div class="full scroll" style="padding:10px">${corpo}</div>`,async()=>{if(dl)await guardarFicheiro(`recibo-${S.mes}-${f.id}.html`,'<!doctype html><meta charset="utf-8"><title>Recibo</title>'+corpo)},dl?'Descarregar recibo':'Fechar');
}
function vPerfil(){
  const f=S.funcs[S.id];if(!f){S.view='lista';return ''}
  const tabs={perfil:'Perfil',docs:'Documentos e galeria',plano:'Plano semanal',aval:'Avaliação',locais:'Locais de Trabalho',funcoes:'Funções e modalidades',agenda:'Agenda',assid:'Assiduidade',pag:'Remuneração'};
  const corpo={perfil:()=>tPerfil(f),docs:()=>tDocs(f),plano:()=>tPlano(f),aval:()=>tAval(f),locais:()=>tLocais(f),funcoes:()=>`<div class="grid">${chips(f,'funcoes','Funções','Ex.: Professor de Ballet')}${chips(f,'modalidades','Modalidades','Ex.: Hip Hop')}</div>`,agenda:()=>agendaHTML((f.locais||[]).map(l=>[f,l])),assid:()=>tAssid(f),pag:()=>tabelaPag([f])}[S.tab]();
  return `<div><button data-a="ir" data-v="lista">← Funcionários</button></div>
  <div class="hero"><div class="quem">${avatar(f,true)}<div><h2>${esc(f.nome)}</h2><div class="mut">${(f.funcoes||[]).map(esc).join(' · ')}</div><div class="mut small">${[f.telefone,f.email].filter(Boolean).map(esc).join(' · ')}</div><label class="btnfile" style="margin:6px 8px 0 0">${S.fotos[f.id]?'Mudar foto':'Adicionar foto'}<input type="file" accept="image/*" id="foto"></label>${S.fotos[f.id]?'<button class="del" data-a="rmFoto">Remover foto</button>':''}</div></div><div class="row"><button class="pri" data-a="registo">Registar falta</button><button data-a="editFunc">Editar dados</button><button class="del" data-a="rmFunc">Eliminar</button></div></div>
  <div class="row">${Object.entries(tabs).map(([k,v])=>`<button class="${S.tab===k?'pri':''}" data-a="tab" data-v="${k}">${v}</button>`).join('')}</div>${corpo}`;
}
function render(){
  if(!S.ready)return;
  const foco=document.activeElement?.id;
  $('#nav').innerHTML=[['painel','Painel'],['lista','Funcionários'],['agenda','Agenda geral'],['pag','Pagamentos'],['melhor','Melhor funcionário'],['def','Definições']].map(([v,n])=>`<button data-a="ir" data-v="${v}" aria-current="${S.view===v||(S.view==='perfil'&&v==='lista')}">${n}</button>`).join('');
  let h;
  if(S.view==='perfil')h=vPerfil();
  if(S.view==='melhor')h=vMelhor();
  if(S.view==='painel')h=lista().length?vPainel():'<div class="card"><h2>Bem-vindo</h2><p>Ainda não há funcionários.</p><button class="pri" data-a="novoFunc">Adicionar funcionário</button></div>';
  if(S.view==='lista')h=`<div class="row between"><h2>Funcionários</h2><button class="pri" data-a="novoFunc">Adicionar funcionário</button></div><input type="search" id="q" aria-label="Pesquisar" placeholder="Pesquisar nome, função, modalidade ou instituição" value="${esc(S.q)}"><div class="grid" id="res">${vLista()}</div>`;
  if(S.view==='agenda')h=`<h2>Agenda geral</h2>${agendaHTML(todosPares(),true)}`;
  if(S.view==='pag')h=`<h2>Pagamentos</h2>${tabelaPag(lista())}`;
  if(S.view==='def')h=`<h2>Definições</h2><div class="card stack"><label>IRT: só descontar em serviços acima de <input type="number" min="0" id="irtMin" value="${+S.irtMin}"></label><label>Valor de um dia de trabalho (para descontos) <select id="divisor">${[['horario','Valor do mês ÷ dias do horário nesse mês'],['22','Valor do mês ÷ 22'],['30','Valor do mês ÷ 30']].map(([v,n])=>`<option value="${v}" ${v===S.divisor?'selected':''}>${n}</option>`).join('')}</select></label><label>Moeda <select id="moeda">${['Kz','€','MT','R$','CVE','USD'].map(m=>`<option ${m===S.moeda?'selected':''}>${m}</option>`).join('')}</select></label>${local?pastaHTML():''}${dl?'<div><button data-a="backup">Descarregar cópia de segurança</button></div>':''}</div>`;
  $('#app').innerHTML=h;carregarBlobs();
  if(foco){const e=document.getElementById(foco);if(e)e.focus({preventScroll:true})}
}

/* ---------- formulários ---------- */
const campo=(n,t,v,x='')=>`<label>${t}<input name="${n}" value="${esc(v)}" ${x}></label>`;
const sel=(n,t,v,o)=>`<label>${t}<select name="${n}">${(Array.isArray(o)?o.map(x=>[x,x]):Object.entries(o)).map(([k,l])=>`<option value="${esc(k)}" ${k===v?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
function abrir(titulo,corpo,onSave,ok='Guardar'){
  const d=$('#dlg');d.innerHTML=`<form><h2>${titulo}</h2><div class="form">${corpo}</div><p id="erro" class="bad" role="alert"></p><div class="row between"><button type="button" data-a="fechar">Cancelar</button><button class="pri">${ok}</button></div></form>`;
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
  abrir('Editar horário',`<p class="full">${esc(f.nome)} · ${esc(l.instituicao)} · ${esc(l.funcao)}</p>`+grelha(l),(v,fd)=>{const h=lerHorario(v,fd);if(!h)return false;
    const n=clone(S.funcs[f.id]);Object.assign(n.locais.find(x=>x.id===l.id),h);return saveFunc(n)});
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
  sel('pagoEm','Pagamento deste local',l.incluido?l.pagoEm:'',Object.fromEntries([['','Tem salário próprio'],...(f.locais||[]).filter(x=>!x.incluido&&x.id!==l.id).map(x=>[x.id,`Incluído em: ${x.instituicao} (${BASES[x.base]}, ${x.salario})`])]))+campo('salario','Salário do professor',l.salario,'type="number" min="0" step="any"')+campo('previstas','Aulas previstas por mês (pago por aula)',l.previstas,'type="number" min="0"')+campo('diasMes','Dias de trabalho no mês (pago por mês)',l.diasMes,'type="number" min="1" max="31"')+sel('base','Salário pago',l.base||'mes',BASES)+
  campo('valorColegio','Valor que o colégio/cliente paga',l.valorColegio,'type="number" min="0" step="any"')+sel('baseColegio','Colégio/cliente paga',l.baseColegio||'mes',BASES)+
  campo('alunos','Número de alunos',l.alunos,'type="number" min="0"')+campo('inicio','Data de início',l.inicio||hoje(),'type="date"')+sel('estado','Estado',l.estado||'Activo',['Activo','Inactivo'])+
  `<label class="full">Observações<textarea name="obs" rows="2">${esc(l.obs)}</textarea></label>`,
  async(v,fd)=>{const h=lerHorario(v,fd);if(!h)return false;Object.assign(v,h);v.incluido=!!v.pagoEm;
    const n=clone(S.funcs[f.id]);const item={...v,id:l.id||uid()};const i=n.locais.findIndex(x=>x.id===item.id);i<0?n.locais.push(item):n.locais[i]=item;
    for(const [k,x] of [['funcoes',v.funcao],['modalidades',v.modalidade]])if(x&&!(n[k]??=[]).includes(x))n[k].push(x);
    return saveFunc(n)});
}
function formRegisto(f,{local,dia,reg}={}){
  if(!f)return;
  if(!(f.locais||[]).length)return formLocal(f,{},`Para registar faltas, indique primeiro onde e quando ${f.nome} trabalha. Depois de guardar, carregue de novo em “Registar falta”.`);
  const l0=f.locais.find(l=>l.id===(reg?.local||local))||f.locais[0];
  let data=reg?.data||hoje();
  if(!reg&&dia){const d=new Date(data+'T12:00:00');while(DIAS[(d.getDay()+6)%7]!==dia)d.setDate(d.getDate()-1);data=d.toISOString().slice(0,10)}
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
const config=(k,v)=>write('config','geral',{moeda:S.moeda,divisor:S.divisor,irtOn:S.irtOn,irtMin:S.irtMin,equip:S.equip,[k]:v});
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
  if(a==='ir'){S.view=v;S.colegio=false;render()}
  if(a==='acc'){S.abertos[b.dataset.k]=!S.abertos[b.dataset.k];render()}
  if(a==='recibo')recibo(f);
  if(a==='pago')doMes(f.id,d=>{(d.pago??={})[S.mes]=!d.pago?.[S.mes]});
  if(a==='abrir'){S.view='perfil';S.id=id;S.tab='perfil';S.semana='';S.colegio=false;render();scrollTo(0,0)}
  if(a==='tab'){S.tab=v;render()}
  if(a==='colegio'){S.colegio=!S.colegio;render()}
  if(a==='novoFunc')formFunc();
  if(a==='editFunc')formFunc(f);
  if(a==='exemplo'){b.disabled=true;exemplo()}
  if(a==='rmFunc')confirmar(`Eliminar ${f.nome} e todos os seus registos?`,async()=>{for(const k of Object.keys(S.regs).filter(k=>S.regs[k].func===f.id))if(!await write('registos',k,null))return false;for(const k of Object.keys(S.avals).filter(k=>S.avals[k].func===f.id))if(!await write('avaliacoes',k,null))return false;if(S.fotos[f.id]&&!await write('fotos',f.id,null))return false;await limparBlobs(f);S.view='lista';return write('funcionarios',f.id,null)});
  if(a==='local')formLocal(f,(f.locais||[]).find(l=>l.id===id));
  if(a==='rmLocal')confirmar('Remover este local de trabalho? Se o professor apenas deixou de lá trabalhar, é melhor marcá-lo como Inactivo.',()=>{const n=clone(S.funcs[S.id]);n.locais=n.locais.filter(l=>l.id!==id);return saveFunc(n)});
  if(a==='rmChip'){const n=clone(f);n[b.dataset.c].splice(+b.dataset.i,1);saveFunc(n)}
  if(a==='registo'){const alvo=S.view==='perfil'||b.dataset.f?f:null;formRegisto(alvo,{local:id,dia:b.dataset.dia})}
  if(a==='editReg')formRegisto(f,{reg:regsDe(f.id).find(r=>r.id===id)});
  if(a==='horario')formHorario(f,f.locais.find(l=>l.id===id));
  if(a==='addHorario')S.view==='perfil'?formLocal(f):escolherFunc();
  if(a==='rmReg')confirmar('Remover este registo de assiduidade?',()=>{const key=f.id+'_'+b.dataset.d.slice(0,4);const doc=clone(S.regs[key]);delete doc.id;delete doc.items[id];return write('registos',key,doc)});
  if(a==='csv')csv();
  if(a==='backup')guardarFicheiro(`cad-rh-${hoje()}.json`,JSON.stringify({moeda:S.moeda,funcionarios:S.funcs,registos:S.regs,avaliacoes:S.avals,fotos:S.fotos,equipamentos:S.equip},null,1));
});
document.addEventListener('submit',async e=>{
  const tipo=e.target.dataset.novo;
  if(tipo){e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),f=S.funcs[S.id];
    if(tipo==='equip'){const x=e.target.querySelector('input').value.trim();e.target.reset();if(x&&!S.equip.includes(x))config('equip',[...S.equip,x])}
    if(tipo==='outro'){const n=clone(f);(n.outros??=[]).push({k:v.k.trim(),v:v.v.trim()});e.target.reset();saveFunc(n)}
    if(tipo==='objectivo'){if(segundaDe(v.data)!==semanaActual())return toast('Escolha uma data dentro desta semana.');e.target.reset();mudaSemana(f.id,w=>w.objectivos[uid()]={texto:v.texto.trim(),data:v.data,estado:''})}
    if(tipo==='notaSemana'){if(await mudaSemana(f.id,w=>{w.nota=v.nota===''?null:+v.nota;w.comentario=v.comentario}))toast('Nota guardada.')}
    if(tipo==='aval'){const c={};for(const k in CRIT)if(v[k]!=='')c[k]=+v[k];if(await mudaAval(f.id,S.mes.slice(0,4),d=>d.meses[S.mes]={criterios:c,comentario:v.comentario}))toast('Avaliação guardada.')}
    return}
  const k=e.target.dataset.chip;if(!k)return;e.preventDefault();
  const n=clone(S.funcs[S.id]),i=e.target.querySelector('input'),x=i.value.trim();i.value='';
  if(x&&!(n[k]??=[]).includes(x)){n[k].push(x);saveFunc(n)}
});
document.addEventListener('input',e=>{if(e.target.id==='q'){S.q=e.target.value;$('#res').innerHTML=vLista()}});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='mes'&&t.value){S.mes=t.value;render()}
  if(t.id==='foto'&&t.files[0])guardarFoto(S.id,t.files[0]);
  if(t.id==='periodo'){S.periodo=t.value;render()}
  if(t.id==='moeda'||t.id==='divisor')config(t.id,t.value);
  if(t.id==='irtMin')config('irtMin',Math.max(0,+t.value||0));
  if(t.id==='irtOn')config('irtOn',t.checked);
  if(t.dataset.irt){const f=clone(S.funcs[t.dataset.irt]);f.irt=t.checked;saveFunc(f)}
  if(t.dataset.ex)doMes(t.dataset.ex,d=>{(d.extra??={})[S.mes]=Math.max(0,+t.value||0)});
  if(t.dataset.al){const [fid,lid]=t.dataset.al.split('|');const key=fid+'_'+S.mes.slice(0,4);const doc=clone(S.regs[key]||{func:fid,items:{}});delete doc.id;(doc.alunos??={})[S.mes+'_'+lid]=Math.max(0,+t.value||0);write('registos',key,doc)}
  if(t.dataset.au){const [fid,lid]=t.dataset.au.split('|');const key=fid+'_'+S.mes.slice(0,4);const doc=clone(S.regs[key]||{func:fid,items:{}});delete doc.id;doc.aulas??={};
    if(t.value==='')delete doc.aulas[S.mes+'_'+lid];else doc.aulas[S.mes+'_'+lid]=Math.max(0,+t.value||0);write('registos',key,doc)}
});

/* ---------- arranque ---------- */
const aviso=m=>$('#banner').innerHTML=`<p class="note">${m}</p>`;
const semGuardar=()=>aviso('Modo de demonstração: os dados não ficam guardados. Abra o site no claude.ai com a sua conta para os guardar.');
(async()=>{
  const use=async n=>{try{return window.claude?await claude.use(n):null}catch{return null}};
  const [d,u,down]=await Promise.all([use('db'),use('user'),use('downloads')]);dl=down;
  if(u&&await u.canEdit()===false){$('#app').textContent='Acesso reservado. Só a direcção autorizada pode ver estes dados.';return}
  db=d;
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
  const ouvir=(col,key)=>db.collection(col).limit(1000).onSnapshot(s=>{
    S[key]=Object.fromEntries(s.docs.map(x=>[x.id,{...clone(x.data()),id:x.id}]));
    falta.delete(col);if(!falta.size){clearTimeout(timer);$('#banner').innerHTML='';S.ready=true;render()}
  },falha);
  ouvir('funcionarios','funcs');ouvir('registos','regs');
  for(const [col,key] of [['avaliacoes','avals'],['fotos','fotos']])db.collection(col).limit(1000).onSnapshot(s=>{S[key]=Object.fromEntries(s.docs.map(x=>[x.id,{...clone(x.data()),id:x.id}]));render()},falha);
  db.doc('config/geral').onSnapshot(s=>{if(s.exists){Object.assign(S,s.data());render()}},falha);
})();
