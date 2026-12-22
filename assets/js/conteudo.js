/* Lê os textos e as fotos da pasta "conteudo" (editados pelo painel Pages CMS)
   e depois carrega os outros scripts da página. */
(()=>{
const me=document.currentScript,R=me.dataset.raiz||'',ID=me.dataset.hotel,V=(me.src.split('?')[1]||''),PAG=me.dataset.pagina;
const url=p=>!p?'':/^(https?:|data:|\/\/)/.test(p)?p:R+String(p).replace(/^\.?\/+/,'');
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/\*(.+?)\*/g,'<i>$1</i>').replace(/\r?\n/g,'<br>');
const lista=v=>(Array.isArray(v)?v:v?[v]:[]).filter(Boolean);
const pega=n=>fetch(R+'conteudo/'+n+'.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw new Error(n+' '+r.status);return r.json()});
const roda=l=>l.reduce((p,s)=>p.then(()=>new Promise(ok=>{const e=document.createElement('script');e.src=R+s+(V?'?'+V:'');e.onload=e.onerror=ok;document.body.append(e)})),Promise.resolve());
// a foto maior (hd) só vale enquanto a foto não foi trocada no painel
const hd=o=>o.hd&&o.foto===o.foto_base?o.hd:'';

function ofertas(rede,of){
 const H=Object.fromEntries(rede.map(h=>[h.id,h]));
 const ativas=of.filter(o=>o.ativa!==false&&o.titulo&&H[o.hotel]);
 // Um pacote pode estar em mais de um hotel: o cartão é um só e a pessoa escolhe o hotel
 const chave=o=>o.slug||o.titulo,pag=o=>R+'hotel/'+o.hotel+'/index.html'+(o.slug?'#pacote-'+o.slug:''),grupo=o=>ativas.filter(x=>chave(x)===chave(o));
 const cartao=(o,i)=>{const h=H[o.hotel],g=grupo(o),d=hd(o),l=o.slug?pag(o):(url(o.link)||url(h.link)),fora=/^https?:/.test(l);
  return `<a class="oferta" data-d="${i*90}" style="--h:${esc(h.cor)}" href="${esc(l)}"${g.length>1?` data-escolha="${esc(chave(o))}"`:''}${fora?' target="_blank" rel="noopener"':''}><div><img loading="lazy" src="${esc(url(o.foto||h.mini))}"${d?` data-hd="${esc(d)}"`:''} alt=""></div><h3>${esc(o.titulo)}</h3><p>${g.length>1?g.map(x=>esc(H[x.hotel].nome.replace('Arrey ',''))).join(' ou '):esc(h.nome)+', '+esc(h.cidade)}</p></a>`};
 document.querySelectorAll('[data-ofertas]').forEach(c=>{
  const l=c.dataset.ofertas==='inicial'?ativas.filter(o=>o.inicial):ativas,vis=new Set(),u=l.filter(o=>!vis.has(chave(o))&&vis.add(chave(o)));
  c.querySelectorAll('.oferta').forEach(a=>a.remove());c.insertAdjacentHTML('beforeend',u.map(cartao).join(''))});
 // Janela de escolha do hotel
 document.addEventListener('click',e=>{const a=e.target.closest('[data-escolha]');if(!a)return;e.preventDefault();
  const g=ativas.filter(x=>chave(x)===a.dataset.escolha);let dl=document.querySelector('dialog.escolha');if(!dl){dl=document.createElement('dialog');dl.className='escolha';document.body.append(dl);dl.onclick=ev=>{if(ev.target===dl)dl.close()}}
  dl.innerHTML=`<button class="x" aria-label="Fechar">×</button><small>${esc(g[0].titulo)}</small><h2>Em qual hotel?</h2><p>Escolha o hotel para ver o pacote.</p><div class="ops">${g.map(x=>`<a href="${esc(pag(x))}" style="--h:${esc(H[x.hotel].cor)}"><img src="${esc(url(x.foto_pacote||x.foto))}" alt=""><span><b>${esc(H[x.hotel].nome)}</b>${esc(H[x.hotel].cidade)}${x.precos&&x.precos[0]?' · a partir de '+esc(x.precos[0].valor):''}</span></a>`).join('')}</div>`;
  dl.querySelector('.x').onclick=()=>dl.close();dl.showModal()});
 const cx=document.querySelector('#ofertas .cartoes');
 if(cx&&ID){const meu=ativas.filter(o=>o.hotel===ID),cent=cx.querySelector('.ask');
  if(meu.length){[...cx.children].slice(1).forEach(a=>a.remove());cx.insertAdjacentHTML('beforeend','\n'+meu.map(o=>`<a class="place" href="${o.slug?'#pacote-'+esc(o.slug):esc(url(o.link)||'#desconto')}"><small>${esc(o.categoria||'Oferta')}</small><h3>${esc(o.titulo)}</h3><p>${esc(o.subtitulo||o.descricao||'')}</p><span class="link">Ver o pacote ↓</span></a>`).join('\n'))}
  else if(!cent){[...cx.children].slice(1).forEach(a=>a.remove());cx.insertAdjacentHTML('beforeend','\n<a class="place ask" target="_blank" rel="noopener" href="#"><small>Atendimento</small><h3>Fale com a central</h3><p>Tire dúvidas e peça sua reserva pelo WhatsApp.</p><span class="link">Chamar no WhatsApp ↗︎</span></a>')}}
}

function hotel(h,rede){
 document.querySelectorAll('[data-t]').forEach(e=>{const k=e.dataset.t;if(!(k in h))return;const v=h[k];e.style.display=v?'':'none';if(v)e.innerHTML=fmt(v)});
 document.querySelectorAll('[data-f]').forEach(e=>{const v=h[e.dataset.f];if(v)e.src=url(v)});
 document.querySelectorAll('[data-tel]').forEach(a=>{const v=(h.telefone||'').trim();a.style.display=v?'':'none';a.textContent='Hotel '+v;a.href='tel:+55'+v.replace(/\D/g,'')});
 const tr=document.querySelector('#carrossel .trilho'),fc=lista(h.fotos_carrossel);
 if(tr&&fc.length)tr.innerHTML=fc.map((f,i)=>`<figure><img draggable="false" src="${esc(url(f))}" alt="${esc(h.nome)}, foto ${i+1}"></figure>`).join('');
 window.HOTEL={nome:h.nome,cidade:h.cidade,geo:h.geo,tour:h.tour_360||null,desbravador:!!h.desbravador,
  hero:lista(h.fotos_abertura).map(url),galeria:lista(h.galeria).map(url),
  rede:rede.filter(r=>r.id!==ID).map(r=>[r.nome,r.cidade,'../'+r.id+'/index.html']),
  quartos:(h.quartos||[]).filter(q=>q.nome).map(q=>[q.nome,lista(q.fotos).map(url),q.hospedes??null,q.texto||'',q.area??null]),
  experiencias:(h.no_hotel||[]).filter(e=>e.nome).map(e=>[e.nome,e.texto||'',lista(e.fotos).map(url),e.link_salas||null])};
}

const depois=(me.dataset.depois||'').split(/\s+/).filter(Boolean);
const pede=[pega('rede'),pega('ofertas')];if(ID)pede.push(pega('hoteis/'+ID));
Promise.all(pede).then(([rede,of,h])=>{
 if(PAG==='inicial')window.HOTEIS=rede.map(r=>{const o={...r};o.hd=hd(r);if(!o.hd)delete o.hd;return o});
 if(ID)hotel(h,rede);
 ofertas(rede,of);
}).catch(e=>console.error('Conteúdo não carregou:',e)).then(()=>roda(depois));
})();
