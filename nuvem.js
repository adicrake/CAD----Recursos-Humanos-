/* CAD · ligação ao Supabase (login + base de dados).
   Só usa a chave pública (publishable). A segurança vem das regras RLS na base de dados. */
(function(){
  const CFG={url:'https://ylaelefbmzacxeeycqjh.supabase.co',key:'sb_publishable_PZctqsnyzEQzuVhupv9hkw_xBqwCGFa'};
  const N={ativo:!!(CFG.url&&CFG.key&&window.supabase),sb:null,eu:null};
  if(!N.ativo){window.CADNUVEM=N;return}
  const manter=()=>{try{return localStorage.getItem('cad-manter')==='1'}catch{return false}};
  const arm=()=>manter()?localStorage:sessionStorage;
  const storage={getItem:k=>{try{return arm().getItem(k)}catch{return null}},setItem:(k,v)=>{try{arm().setItem(k,v)}catch{}},removeItem:k=>{try{localStorage.removeItem(k);sessionStorage.removeItem(k)}catch{}}};
  const sb=N.sb=window.supabase.createClient(CFG.url,CFG.key,{auth:{persistSession:true,autoRefreshToken:true,storage}});
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const PERFIL_MAX=new Set(['adm','rh','sec','fin','prof','com']);
  let restrito=false;           // prof e com: só leem por funções que filtram o que podem ver

  /* adaptador com a mesma forma que a app já usa (db.collection().doc().set ...)
     Cada colecção é lida UMA vez e fica em memória; depois só se aplicam as alterações (as nossas e as dos outros). */
  const mem={};                 // col -> Map(id -> dados)
  const lida={};                // col -> Promise da leitura inicial
  const ouvintes={};            // col -> [{cb,err,cfg}]
  const timers={};
  const lerBruto=async col=>{
    if(restrito){
      if(col==='config'){const {data,error}=await sb.rpc('ler_config');if(error)throw error;return data&&Object.keys(data).length?[['geral',data]]:[]}
      const {data,error}=await sb.rpc('ler_colecao',{c:col});if(error)throw error;
      return (data||[]).map(r=>[r.id,r.data]);
    }
    if(col==='config'){const {data,error}=await sb.from('config').select('k,v');if(error)throw error;return (data||[]).map(r=>[r.k,r.v])}
    const {data,error}=await sb.from('docs').select('id,data').eq('col',col).limit(5000);if(error)throw error;
    return (data||[]).map(r=>[r.id,r.data]);
  };
  const carregar=col=>lida[col]??=lerBruto(col).then(l=>{mem[col]=new Map(l)}).catch(e=>{delete lida[col];throw e});
  const emitir=col=>{
    clearTimeout(timers[col]);
    timers[col]=setTimeout(()=>{
      const m=mem[col];if(!m)return;
      const docs=[...m].map(([id,d])=>({id,data:()=>d}));
      for(const o of (ouvintes[col]||[]))o.cb(o.cfg?{exists:m.has('geral'),data:()=>m.get('geral')}:{docs});
    },25);
  };
  const escutar=(col,cb,err,cfg)=>{
    (ouvintes[col]??=[]).push({cb,err,cfg});
    carregar(col).then(()=>emitir(col)).catch(e=>err&&err(e));
    return()=>{ouvintes[col]=ouvintes[col].filter(o=>o.cb!==cb)};
  };
  const aplicar=(col,id,dados)=>{          // devolve true se algo mudou
    const m=mem[col];if(!m)return false;
    if(dados===null){if(!m.has(id))return false;m.delete(id);return true}
    if(m.has(id)&&JSON.stringify(m.get(id))===JSON.stringify(dados))return false;
    m.set(id,dados);return true;
  };
  N.db={
    collection:col=>({
      doc:id=>({
        set:async data=>{
          await carregar(col);const antes=mem[col].get(id);
          const agora=new Date().toISOString();
          const r=col==='config'?await sb.from('config').upsert({k:id,v:data,atualizado_em:agora}):await sb.from('docs').upsert({col,id,data,atualizado_em:agora});
          if(r.error)throw r.error;
          if(aplicar(col,id,data))emitir(col);
        },
        delete:async()=>{
          const r=await sb.from('docs').delete().eq('col',col).eq('id',id);if(r.error)throw r.error;
          if(aplicar(col,id,null))emitir(col);
        }
      }),
      limit:()=>({onSnapshot:(cb,err)=>escutar(col,cb,err)})
    }),
    doc:path=>({onSnapshot:(cb,err)=>escutar(path.split('/')[0],cb,err,true)})
  };
  N.enviar=async mapa=>{          // mapa: {coleccao:{id:doc}} -> envia tudo para a nuvem
    const linhas=[];
    for(const [col,docs] of Object.entries(mapa)){
      if(col==='config')continue;
      for(const [id,d] of Object.entries(docs||{})){const x={...d};delete x.id;linhas.push({col,id,data:x})}
    }
    for(let i=0;i<linhas.length;i+=100){const {error}=await sb.from('docs').upsert(linhas.slice(i,i+100));if(error)throw error}
    return linhas.length;
  };
  /* realtime: o que outra pessoa altera chega já pronto, sem voltar a ler a colecção */
  const realtime=()=>{
    sb.channel('cad').on('postgres_changes',{event:'*',schema:'public',table:'docs'},p=>{
      const n=p.new&&p.new.col?p.new:null,o=p.old&&p.old.col?p.old:null,col=(n||o||{}).col;if(!col||!mem[col])return;
      if(p.eventType==='DELETE'){if(o&&aplicar(col,o.id,null))emitir(col)}
      else if(n&&aplicar(col,n.id,n.data))emitir(col);
    }).on('postgres_changes',{event:'*',schema:'public',table:'config'},p=>{
      if(!mem.config)return;const n=p.new&&p.new.k?p.new:null;if(n&&aplicar('config',n.k,n.v))emitir('config');
    }).subscribe();
  };
  /* prof/com não têm tempo real: voltam a ler de minuto a minuto (e quando o separador volta a ficar visível) */
  const refrescar=async()=>{
    for(const col of Object.keys(lida)){
      if(!mem[col])continue;
      try{
        const nova=new Map(await lerBruto(col));let mudou=nova.size!==mem[col].size;
        if(!mudou)for(const [id,d] of nova)if(JSON.stringify(mem[col].get(id))!==JSON.stringify(d)){mudou=true;break}
        if(mudou){mem[col]=nova;emitir(col)}
      }catch{}
    }
  };
  N.refrescar=refrescar;
  const sondar=()=>{setInterval(()=>{if(!document.hidden)refrescar()},60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)refrescar()})};
  N.profProgresso=async(alunoId,entrada)=>{const {error}=await sb.rpc('prof_progresso',{aluno_id:alunoId,entrada});if(error)throw error};
  N.profMensagem=async m=>{const {error}=await sb.rpc('prof_mensagem',{entrada:m});if(error)throw error};
  N.metaAnual=async(ano,alvo)=>{const {error}=await sb.rpc('definir_meta_anual',{ano,alvo});if(error)throw error;try{await N.refrescar()}catch{}};
  N.listar=async()=>{const {data,error}=await sb.from('perfis').select('id,email,nome,perfil,pedido,funcionario_id,ativo,criado_em').order('criado_em');if(error)throw error;return data||[]};
  N.atualizar=async(id,campos)=>{const {error}=await sb.from('perfis').update(campos).eq('id',id);if(error)throw error};
  N.fn=async corpo=>{  // chama a função de servidor 'utilizadores' (só a Administração é aceite)
    const {data:{session}}=await sb.auth.getSession();
    const r=await fetch(CFG.url+'/functions/v1/utilizadores',{method:'POST',headers:{'Content-Type':'application/json',apikey:CFG.key,Authorization:'Bearer '+session.access_token},body:JSON.stringify(corpo)});
    const j=await r.json().catch(()=>({}));if(!r.ok||j.erro)throw new Error(j.erro||'Não foi possível concluir.');return j;
  };
  N.admins=async()=>{const {data,error}=await sb.from('admin_emails').select('email').order('email');if(error)throw error;return (data||[]).map(x=>x.email)};
  N.addAdmin=async e=>{const {error}=await sb.from('admin_emails').insert({email:e.trim().toLowerCase()});if(error)throw error};
  N.delAdmin=async e=>{const {error}=await sb.from('admin_emails').delete().eq('email',e);if(error)throw error};
  /* ficheiros (documentos, fotos, comprovativos) no armazenamento privado da nuvem */
  N.blobPut=async(id,blob)=>{const {error}=await sb.storage.from('ficheiros').upload(id,blob,{upsert:true,contentType:blob.type||'application/octet-stream'});if(error)throw error};
  N.blobGet=async id=>{const {data,error}=await sb.storage.from('ficheiros').download(id);if(error)throw error;return data};
  N.blobDel=async id=>{const {error}=await sb.storage.from('ficheiros').remove([id]);if(error)throw error};
  N.sair=async()=>{await sb.auth.signOut();location.reload()};

  /* ecrãs de entrada */
  const ecra=h=>{document.body.classList.add('landing');document.querySelector('#banner').innerHTML='';document.querySelector('#app').innerHTML=`<div class="login card stack"><span class="login-logo">CAD</span>${h}</div>`};
  const AREAS={rh:'RH',sec:'Secretaria',fin:'Finanças',com:'Gestor Comercial',prof:'Professor'};
  const formLogin=(msg,modo='entrar')=>new Promise(ok=>{
    const tabs=`<div class="seg"><button type="button" class="${modo==='entrar'?'on':''}" id="t-e">Entrar</button><button type="button" class="${modo==='criar'?'on':''}" id="t-c">Criar conta</button></div>`;
    if(modo==='entrar'){
      ecra(`${tabs}<p class="small mut">Companhia de Artes e Desportos</p>
        <label>E-mail<input type="email" id="lg-e" autocomplete="username"></label>
        <label>Palavra-passe<input type="password" id="lg-p" autocomplete="current-password"></label>
        <label class="inl"><input type="checkbox" id="lg-m"> Manter sessão iniciada neste computador</label>
        <p class="erro" id="lg-x" role="alert">${esc(msg||'')}</p><button class="pri" id="lg-b">Entrar</button>`);
      const b=document.querySelector('#lg-b'),m=document.querySelector('#lg-x');
      const go=async()=>{
        try{localStorage.setItem('cad-manter',document.querySelector('#lg-m').checked?'1':'0')}catch{}
        b.disabled=true;b.textContent='A entrar…';m.textContent='';
        const {error}=await sb.auth.signInWithPassword({email:document.querySelector('#lg-e').value.trim(),password:document.querySelector('#lg-p').value});
        if(error){b.disabled=false;b.textContent='Entrar';m.textContent=/confirm/i.test(error.message)?'Confirme primeiro o seu e-mail (veja a caixa de entrada).':'E-mail ou palavra-passe inválidos.';return}
        ok();
      };
      b.onclick=go;document.querySelector('#lg-p').onkeydown=e=>{if(e.key==='Enter')go()};
    }else{
      ecra(`${tabs}<p class="small mut">Escolha a sua área. A Administração aprova o acesso depois.</p>
        <label>Nome<input id="cc-n" autocomplete="name"></label>
        <label>Área<select id="cc-a">${Object.entries(AREAS).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
        <label>E-mail<input type="email" id="cc-e" autocomplete="username"></label>
        <label>Palavra-passe (mínimo 10 caracteres)<input type="password" id="cc-p" autocomplete="new-password" minlength="10"></label>
        <label>Repita a palavra-passe<input type="password" id="cc-q" autocomplete="new-password"></label>
        <p class="erro" id="lg-x" role="alert"></p><button class="pri" id="lg-b">Criar conta</button>`);
      const b=document.querySelector('#lg-b'),m=document.querySelector('#lg-x');
      b.onclick=async()=>{
        const nome=document.querySelector('#cc-n').value.trim(),email=document.querySelector('#cc-e').value.trim().toLowerCase(),p=document.querySelector('#cc-p').value;
        if(!nome)return m.textContent='Escreva o seu nome.';
        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return m.textContent='E-mail inválido.';
        if(p.length<10)return m.textContent='A palavra-passe precisa de pelo menos 10 caracteres.';
        if(p!==document.querySelector('#cc-q').value)return m.textContent='As palavras-passe não são iguais.';
        b.disabled=true;b.textContent='A criar…';m.textContent='';
        try{localStorage.setItem('cad-manter','0')}catch{}
        const {data,error}=await sb.auth.signUp({email,password:p,options:{data:{nome,perfil_pedido:document.querySelector('#cc-a').value}}});
        if(error){b.disabled=false;b.textContent='Criar conta';m.textContent=/registered|already/i.test(error.message)?'Já existe uma conta com este e-mail.':'Não foi possível criar a conta. Tente de novo.';return}
        if(data.session)return ok();   // sem confirmação de e-mail: segue para o ecrã "à espera de aprovação"
        formLogin('Conta criada. Confirme o e-mail que enviámos e depois entre. A Administração tem de aprovar o seu acesso.','entrar').then(ok);
      };
    }
    document.querySelector('#t-e').onclick=()=>formLogin('','entrar').then(ok);
    document.querySelector('#t-c').onclick=()=>formLogin('','criar').then(ok);
  });
  const bloqueio=(titulo,txt)=>{ecra(`<h2>${esc(titulo)}</h2><p>${esc(txt)}</p><button id="lg-s">Sair</button>`);document.querySelector('#lg-s').onclick=N.sair;return new Promise(()=>{})};

  /* devolve {db,perfil,funcionario,email} ou nunca resolve (fica no ecrã de login/bloqueio) */
  N.iniciar=async()=>{
    let {data:{session}}=await sb.auth.getSession();
    if(!session){await formLogin();({data:{session}}=await sb.auth.getSession())}
    const {data:p,error}=await sb.from('perfis').select('email,nome,perfil,funcionario_id,ativo,pedido').eq('id',session.user.id).maybeSingle();
    if(error||!p)return bloqueio('Sem acesso','Não foi possível ler o seu perfil. Tente de novo mais tarde.');
    if(!p.ativo||p.perfil==='pendente')return bloqueio('Conta à espera de aprovação','A Administração ainda não aprovou o seu acesso'+(p.pedido?' à área '+AREAS[p.pedido]:'')+'. Volte a entrar mais tarde.');
    if(!PERFIL_MAX.has(p.perfil))return bloqueio('Perfil ainda não disponível','O acesso deste perfil chega na próxima fase. Fale com a Administração.');
    if((p.perfil==='prof'||p.perfil==='com')&&!p.funcionario_id)return bloqueio('Falta associar a sua ficha','A Administração ainda não ligou a sua conta à sua ficha de funcionário. Fale com a Administração.');
    N.eu=p;restrito=(p.perfil==='prof'||p.perfil==='com');if(restrito)sondar();else realtime();document.body.classList.remove('landing');
    return {db:N.db,restrito,id:session.user.id,perfil:p.perfil,funcionario:p.funcionario_id,email:p.email,nome:p.nome};
  };
  window.CADNUVEM=N;
})();
