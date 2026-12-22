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
 const cartao=(o,i)=>{const h=H[o.hotel],l=url(o.link)||url(h.link),fora=/^https?:/.test(l),d=hd(o);
  return `<a class="oferta" data-d="${i*90}" style="--h:${esc(h.cor)}" href="${esc(l)}"${fora?' target="_blank" rel="noopener"':''}><div><img loading="lazy" src="${esc(url(o.foto||h.mini))}"${d?` data-hd="${esc(d)}"`:''} alt=""></div><h3>${esc(o.titulo)}</h3><p>${(o.hoteis||[]).length>1?'Em '+o.hoteis.length+' hotéis Arrey, você escolhe':esc(h.nome)+', '+esc(h.cidade)}</p></a>`};
 document.querySelectorAll('[data-ofertas]').forEach(c=>{
  const l=c.dataset.ofertas==='inicial'?ativas.filter(o=>o.inicial):ativas;
  c.querySelectorAll('.oferta').forEach(a=>a.remove());c.insertAdjacentHTML('beforeend',l.map(cartao).join(''))});
 const cx=document.querySelector('#ofertas .cartoes');
 if(cx&&ID){const meu=ativas.filter(o=>o.hotel===ID||(o.hoteis||[]).includes(ID)),cent=cx.querySelector('.ask');
  if(meu.length){[...cx.children].slice(1).forEach(a=>a.remove());cx.insertAdjacentHTML('beforeend','\n'+meu.map(o=>`<a class="place" ${/^https?:/.test(o.link)?'target="_blank" rel="noopener" ':''}href="${esc(url(o.link)||'#desconto')}"><small>${esc(o.categoria||'Oferta')}</small><h3>${esc(o.titulo)}</h3><p>${esc(o.descricao||'')}</p><span class="link">Ver o pacote ↗︎</span></a>`).join('\n'))}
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
