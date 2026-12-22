/* Pacotes do hotel: lê conteudo/ofertas.json e mostra, na página do hotel, os pacotes dele.
   Uso: <script src="../../assets/js/pacotes.js" data-hotel="arrey-beach-hotel" data-cor="#1b756d" data-antes="#ofertas"></script> */
(()=>{
 const me=document.currentScript,R=me.src.replace(/assets\/js\/pacotes\.js.*$/,''),ID=me.dataset.hotel,COR=me.dataset.cor||'#0b3b9c';
 const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const url=p=>!p?'':/^(https?:|data:|\/\/)/.test(p)?p:R+String(p).replace(/^\.?\/+/,'');
 const vai=()=>{const h=decodeURIComponent(location.hash||'');if(!h.startsWith('#pacote-'))return;const el=document.getElementById(h.slice(1));if(el)[200,1200,2600].forEach(t=>setTimeout(()=>{const y=el.getBoundingClientRect().top;if(Math.abs(y)>40)el.scrollIntoView({behavior:t>200?'auto':'smooth',block:'start'})},t))};
 fetch(R+'conteudo/ofertas.json',{cache:'no-cache'}).then(r=>r.json()).then(of=>{
  const meu=of.filter(o=>o.ativa!==false&&o.hotel===ID&&o.slug);if(!meu.length)return;
  const nomeHotel=document.title.split('•')[0].trim();
  const art=o=>{const msg=encodeURIComponent(`Olá! Quero reservar o ${o.titulo} no ${nomeHotel}.`);
   return `<article class="pk" id="pacote-${esc(o.slug)}"><div class="pk-foto"><img loading="lazy" src="${esc(url(o.foto_pacote||o.foto))}" alt="${esc(o.titulo)}"></div><div class="pk-txt">
   <h3>${esc(o.titulo)}</h3>${o.subtitulo?`<p class="pk-sub">${esc(o.subtitulo)}</p>`:''}${String(o.texto||'').split(/\n+/).filter(Boolean).map(t=>`<p>${esc(t)}</p>`).join('')}
   ${(o.inclui||[]).length?`<h4>O pacote inclui</h4><ul class="pk-inc">${o.inclui.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   ${(o.precos||[]).length?`<div class="pk-precos">${o.precos.map(p=>`<div><span>${esc(p.nome)}</span>${p.valor?`<b>${esc(p.valor)}</b>`:''}${p.detalhe?`<p>${esc(p.detalhe)}</p>`:''}</div>`).join('')}</div>`:''}
   ${(o.condicoes||[]).length?`<ul class="pk-cond">${o.condicoes.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}
   <a class="pk-bt" href="https://wa.me/5586999961090?text=${msg}" target="_blank" rel="noopener">Reservar pelo WhatsApp</a></div></article>`};
  const s=document.createElement('section');s.id='pacotes';s.className='wrap pacotes';s.style.setProperty('--pk',COR);
  s.innerHTML=`<small class="pk-k">Pacotes</small><h2 class="pk-h"><span>Pacotes</span> <i>especiais</i></h2>${meu.map(art).join('')}`;
  const antes=document.querySelector(me.dataset.antes||'#local');antes?antes.before(s):document.querySelector('footer')?.before(s);
  anima(s);vai()}).catch(()=>{});

 // Movimento: revela ao rolar, foto com parallax, lista em cascata, valor contando
 const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function anima(s){
  s.querySelectorAll('.pk').forEach((a,k)=>{a.classList.toggle('inv',k%2===1);a.querySelectorAll('.pk-txt>*').forEach((el,i)=>el.style.setProperty('--i',i));a.querySelectorAll('.pk-inc li').forEach((el,i)=>el.style.setProperty('--j',i))});
  if(calmo||!('IntersectionObserver' in window)){s.classList.add('pk-on');s.querySelectorAll('.pk').forEach(a=>a.classList.add('vis'));return}
  const conta=el=>{const t=el.textContent,m=t.match(/([\d.]+),(\d{2})/);if(!m)return;const fim=+m[1].replace(/\./g,''),t0=performance.now(),D=1100;
   const f=n=>n.toLocaleString('pt-BR');const passo=now=>{const p=Math.min(1,(now-t0)/D),e=1-Math.pow(1-p,3);el.textContent=t.replace(m[0],f(Math.round(fim*e))+','+(p<1?'00':m[2]));if(p<1)requestAnimationFrame(passo)};requestAnimationFrame(passo)};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;io.unobserve(el);
   if(el===s){s.classList.add('pk-on');return}el.classList.add('vis');setTimeout(()=>el.querySelectorAll('.pk-precos b').forEach((b,i)=>setTimeout(()=>conta(b),i*140)),450)}),{threshold:.18,rootMargin:'0px 0px -8% 0px'});
  io.observe(s);s.querySelectorAll('.pk').forEach(a=>io.observe(a));
  // parallax leve na foto
  const fotos=[...s.querySelectorAll('.pk-foto img')];let pend=false;
  const mexe=()=>{pend=false;const h=innerHeight;fotos.forEach(img=>{const r=img.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const p=(r.top+r.height/2-h/2)/h;img.style.setProperty('--py',(p*-38).toFixed(1)+'px')})};
  addEventListener('scroll',()=>{if(!pend){pend=true;requestAnimationFrame(mexe)}},{passive:true});mexe();
 }
 addEventListener('hashchange',vai);
})();
