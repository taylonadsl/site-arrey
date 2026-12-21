/* Rede Arrey: página inicial e institucionais. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches,H=window.HOTEIS||[];
const FUNDO='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="9" height="9"><rect width="9" height="9" fill="#ffffff" fill-opacity=".12"/></svg>');
// Logo que ainda não existe some e fica o nome; foto que não carrega vira um fundo suave.
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG')return;if(i.dataset.logo!==undefined){i.hidden=true;i.style.display='none'}else if(!i.dataset.falhou){i.dataset.falhou=1;i.src=FUNDO}},true);
all('img[data-logo]').forEach(i=>{if(i.complete&&!i.naturalWidth)i.style.display='none'});

const topo=$('.topo'),rola=()=>topo.classList.toggle('rolou',scrollY>70);addEventListener('scroll',rola,{passive:true});rola();
const menu=$('.menu');all('[data-menu]').forEach(b=>b.onclick=()=>menu.showModal());$('.menu .fechar').onclick=()=>menu.close();all('.menu a').forEach(a=>a.addEventListener('click',()=>menu.close()));

// Entrada pelas laterais: data-e vem da esquerda, data-d da direita.
if(!calmo){const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const el=e.target,l=el.dataset.e!==undefined?-1:1;el.classList.remove('antes');
 el.animate([{translate:l*innerWidth*.35+'px 0',opacity:0},{opacity:1,offset:.5},{translate:'0 0',opacity:1}],{duration:1100,delay:+(el.dataset.e||el.dataset.d||0),easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'})}),{rootMargin:'0px 100% -8% 100%'});
 all('[data-e],[data-d]').forEach(el=>{el.classList.add('antes');io.observe(el)})}

// Fotos: a cópia guardada no site aparece na hora; a original, maior, entra quando carrega (e só se a tela pedir).
const grande=()=>innerWidth*devicePixelRatio>900;
function nitida(i,hd){if(!hd||!grande()||navigator.connection?.saveData)return;const n=new Image();n.onload=()=>{if(n.naturalWidth>i.naturalWidth&&i.isConnected)i.src=hd};n.src=hd}
{const ih=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ih.unobserve(e.target);nitida(e.target,e.target.dataset.hd)}),{rootMargin:'250px'});all('img[data-hd]').forEach(i=>ih.observe(i))}

// Frase da abertura: as palavras sobem uma a uma
function escreve(el,txt){const s=document.createElement('span');txt.split(' ').forEach((p,n)=>{const a=document.createElement('span'),b=document.createElement('span');a.className='pal';b.textContent=p;b.style.setProperty('--n',n);a.append(b);s.append(a,' ')});el.replaceChildren(s)}

// Abertura
const abre=$('.abre');
if(abre){
 // Frase de uma linha: o nome do hotel desce junto, sem deixar buraco
 const folga=()=>{const q=$('.quem',abre),f=$('.frase',abre),c=f.firstElementChild;q.style.transform=c?`translateY(${Math.max(0,f.clientHeight-c.offsetHeight)}px)`:''};addEventListener('resize',folga);document.fonts?.ready.then(folga);
 const T=7000,fotos=$('.fotos',abre),bot=all('.indice button'),frase=$('.frase'),nome=$('.quem b'),cid=$('.quem span span'),logo=$('.quem img'),ver=$('.acoes .ver'),res=$('.acoes .res');
 let at=0,rel,sub,parou=calmo;const P=4500,nomeF=f=>String(f||'').split('/').pop().replace(/\.\w+$/,'').toLowerCase();
 // fotos do hotel no carrossel: a principal e as do painel, sem repetir
 const lista=h=>{const L=[h.foto],vistos=new Set([nomeF(h.foto),nomeF(h.hd)]);(h.fotos||[]).forEach(f=>{const n=nomeF(f);if(f&&!vistos.has(n)){vistos.add(n);L.push(f)}});return L.slice(0,5)};
 function poe(src,hd,alt,primeira){const i=document.createElement('img');i.alt=alt;i.className='on';i.src=src;if(hd)nitida(i,hd);fotos.append(i);
  if(!calmo)i.animate(primeira?[{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}]:[{opacity:0},{opacity:1}],{duration:primeira?1300:1600,easing:'cubic-bezier(.16,1,.3,1)'});
  setTimeout(()=>{while(fotos.children.length>1&&fotos.lastChild===i)fotos.firstChild.remove()},1700)}abre.style.setProperty('--t',T+'ms');abre.classList.toggle('parou',parou);
 const carrega=h=>{const i=new Image();i.src=h.foto;if(h.hd&&grande()){const j=new Image();j.src=h.hd}};
 function vai(k,mao){
  if(mao){parou=true;abre.classList.add('parou')}
  at=(k+H.length)%H.length;const h=H[at];abre.style.setProperty('--c',h.cor);document.body.classList.toggle('sol',h.cor==='#fe7f17');
  bot.forEach((b,i)=>b.setAttribute('aria-current',i===at));const b=bot[at],p=b.parentNode;p.scrollTo({left:b.offsetLeft-(p.clientWidth-b.offsetWidth)/2,behavior:calmo?'auto':'smooth'});
  const vid=h.video&&!calmo?(innerWidth<=780&&h.video_celular?h.video_celular:h.video):'';
  const L=vid?[h.foto]:lista(h),Tt=vid?Math.max(T,14000):Math.max(T,L.length*P);abre.style.setProperty('--t',Tt+'ms');clearInterval(sub);
  if(vid){// hotel com vídeo: o vídeo passa no lugar das fotos
   const v=document.createElement('video');v.className='on';v.muted=true;v.loop=true;v.playsInline=true;v.autoplay=true;v.setAttribute('playsinline','');v.poster=h.foto;v.src=vid;fotos.append(v);v.play?.().catch(()=>{});
   v.animate([{clipPath:'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}],{duration:1300,easing:'cubic-bezier(.16,1,.3,1)'});
   setTimeout(()=>{while(fotos.children.length>1&&fotos.lastChild===v)fotos.firstChild.remove()},1700)}
  else poe(L[0],h.hd,h.nome+', '+h.cidade,true);L.slice(1).forEach(f=>{const x=new Image();x.src=f});
  if(!calmo&&L.length>1){let n=0;sub=setInterval(()=>{if(document.hidden)return;n=(n+1)%L.length;poe(L[n],'',h.nome+', '+h.cidade,false)},P)}
  if(!calmo){
   all('.texto>:not(.frase)',abre).forEach((e,n)=>e.animate([{translate:'-70px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:900,delay:120+n*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}
  escreve(frase,h.frase);folga();nome.textContent=h.nome;cid.textContent=h.cidade+', Piauí';logo.style.display='';logo.hidden=false;logo.alt='';logo.src=h.logo;ver.href=h.link;res.dataset.hotel=h.id;
  carrega(H[(at+1)%H.length]);clearTimeout(rel);if(!parou)rel=setTimeout(function g(){document.hidden||scrollY>innerHeight?rel=setTimeout(g,1500):vai(at+1)},Tt)}
 bot.forEach((b,i)=>b.onclick=()=>vai(i,1));vai(0);
 let tx;abre.addEventListener('touchstart',e=>tx=e.target.closest('.indice')?null:e.touches[0].clientX,{passive:true});abre.addEventListener('touchend',e=>{if(tx==null)return;const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)vai(at+(d<0?1:-1),1)});
 res.onclick=e=>{e.preventDefault();const s=$('#hotel-sel');s.value=res.dataset.hotel;s.dispatchEvent(new Event('change'));$('.reserva').scrollIntoView({block:'center'});$('.chega').focus({preventScroll:true})};
}
// A foto responde ao mouse
if(!calmo&&matchMedia('(pointer:fine)').matches)all('.casa').forEach(c=>{const box=c.closest('section,header'),p=all('svg path',c),f=$('.fotos',c);box.addEventListener('pointermove',e=>{const r=box.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.forEach((q,i)=>{q.style.transition='transform .5s cubic-bezier(.16,1,.3,1)';q.style.transform=`translate(${x*(i+1)*1.6}px,${y*(i+1)*1.2}px)`});f.style.transition='translate .6s cubic-bezier(.16,1,.3,1)';f.style.translate=x*-22+'px '+y*-12+'px'})});

// Reserva: cada hotel abre no sistema que já usa
const iso=d=>new Intl.DateTimeFormat('sv-SE').format(d);
const fr=$('.reserva form');if(fr){
 const a=$('.chega'),b=$('.sai'),s=$('#hotel-sel'),aj=()=>{const t=new Date(a.value+'T12:00');t.setDate(t.getDate()+1);b.min=iso(t);if(b.value<b.min)b.value=b.min};
 a.min=iso(new Date());a.value=a.min;aj();a.onchange=()=>a.value&&aj();s.onchange=()=>{const h=H.find(x=>x.id===s.value);$('[name=qts]').disabled=!!(h&&h.desb)};
 fr.onsubmit=e=>{e.preventDefault();const h=H.find(x=>x.id===s.value),n=$('[name=hos]').value,o=v=>v.split('-').reverse().join('');
  open(h.desb?`https://reservas.desbravador.com.br/hotel-app/${h.desb}/reservation?checkin=${a.value}&checkout=${b.value}&adults=${n}&child1=0&child2=0&child3=0&voucher=&resident=0`:`https://book.omnibees.com/hotelresults?c=3015&q=${h.q}&lang=pt-BR&CheckIn=${o(a.value)}&CheckOut=${o(b.value)}&NRooms=${$('[name=qts]').value}&ad=${n}`,'_blank','noopener')}}
all('[data-reserva]').forEach(b=>b.addEventListener('click',e=>{if(!fr)return;e.preventDefault();$('.reserva').scrollIntoView({block:'center'});$('#hotel-sel').focus({preventScroll:true})}));

// Leque
const lq=$('.leque');if(lq){const it=all('article',lq);const liga=x=>it.forEach(a=>a.classList.toggle('on',a===x));let esp;
 it.forEach(a=>{a.onclick=()=>{const abriu=!a.classList.contains("on");liga(a);if(abriu&&innerWidth<=900){const v=it.filter(x=>!x.hidden);scrollTo({top:lq.getBoundingClientRect().top+scrollY+v.indexOf(a)*74-84,behavior:calmo?"auto":"smooth"})}};a.addEventListener('focusin',()=>liga(a));a.onpointerenter=e=>{if(e.pointerType==='mouse'&&innerWidth>780){clearTimeout(esp);esp=setTimeout(()=>liga(a),110)}};a.onpointerleave=()=>clearTimeout(esp);
  $('[data-hotel]',a).onclick=e=>{e.preventDefault();const s=$('#hotel-sel');s.value=e.target.dataset.hotel;s.onchange();$('.reserva').scrollIntoView({block:'center'});$('.chega').focus({preventScroll:true})}});
 all('.filtros button').forEach(b=>b.onclick=()=>{all('.filtros button').forEach(x=>x.setAttribute('aria-pressed',x===b));const r=b.dataset.r;it.forEach(a=>a.hidden=r!=='todos'&&a.dataset.r!==r);lq.scrollTo({left:0});liga(it.find(a=>!a.hidden))});}

// No celular, o WhatsApp some enquanto há campos ou a abertura na tela, para não cobrir nada
const zap=$('.zap');if(zap&&innerWidth<=780){const vis=new Set(),iz=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));zap.classList.toggle('some',vis.size>0)});all('.abre,.reserva,.ficha,.pe').forEach(x=>iz.observe(x))}

// Vídeo só toca quando aparece
const v=$('.indica video');if(v&&!calmo)new IntersectionObserver(e=>e.at(-1).isIntersecting?v.play().catch(()=>{}):v.pause(),{rootMargin:'150px'}).observe(v);

// Formulários
all('input[type=tel]').forEach(i=>window.arreyTelefone?.(i));
all('form.ficha').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const c={};for(const el of f.elements){if(!el.name)continue;if(el.type==='checkbox'){if(el.name!=='Privacidade')c[el.name]=el.checked?'sim':'não'}else c[el.name]=el.value.trim()}const av=$('.aviso',f);
 try{const r=await window.arreyEnvia(f.dataset.titulo,c);av.textContent=r==='whatsapp'?'Sua mensagem está pronta no WhatsApp. É só enviar.':'Recebemos seu contato.';if(r!=='whatsapp')f.reset()}catch{av.textContent='Não foi enviado. Tente de novo ou chame no WhatsApp.'}});

// Busca de salas
const br=$('#pessoas');if(br){const fm=$('#formato'),out=$('.busca output'),cnt=$('#achou');const ve=()=>{const p=+br.value;out.textContent=p+(p===1?' pessoa':' pessoas');let n=0;all('.sal li').forEach(l=>{const q=+(JSON.parse(l.dataset.cap)[fm.value]||0),ok=q>=p;l.classList.toggle('nao',!ok);$('.cap',l).textContent=q?'Até '+q+' pessoas':'Não atende neste formato';n+=ok});cnt.textContent=n?n+(n===1?' sala do Gran Hotel atende':' salas do Gran Hotel atendem')+' este evento.':'Fale com a equipe: o centro de eventos recebe até 1.500 pessoas.'};br.oninput=fm.onchange=ve;ve()}

// Topo: some ao descer e volta ao subir (celular)
{let y0=scrollY;addEventListener('scroll',()=>{const y=scrollY;if(Math.abs(y-y0)<8)return;topo.classList.toggle('sobe',innerWidth<=780&&y>y0&&y>500);y0=y},{passive:true})}

// Cartões que se inclinam para o mouse, com a luz acompanhando, como no pop-up
if(!calmo&&matchMedia('(pointer:fine)').matches)all('.oferta,.vale,.solar a,.uni-l.fo li').forEach(c=>{
 c.classList.add('incl');
 c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');c.style.setProperty('--iy',(x-.5)*13+'deg');c.style.setProperty('--ix',(.5-y)*13+'deg')});
 c.addEventListener('pointerleave',()=>{c.style.setProperty('--iy','0deg');c.style.setProperty('--ix','0deg')})});

// Mapa do Piauí
const mp=$('.mapa');if(mp){
 const pins=all('.pin',mp),pn=$('.painel',mp),pl=$('.placa',mp),av=$('.avm',mp),por=c=>H.filter(h=>h.cidade===c);
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
 const foto=h=>{const i=el('img');i.src=h.mini;i.alt='';return i};
 function mostra(c){
  pins.forEach(p=>p.setAttribute('aria-pressed',p.dataset.c===c));const p=pins.find(x=>x.dataset.c===c);p.parentNode.append(p);
  const l=por(c),cx=el('div','cx'+(l.length>1?' varios':''));
  if(l.length===1){const h=l[0],f=el('div','im');const g=el('img','lg');g.src=h.logo;g.alt='';f.append(foto(h),g);const t=el('div','tx');t.append(el('h3','',h.nome),el('p','',h.end));const a=el('div','acoes'),v=el('a','bt','Conhecer'),r=el('a','bt oco','Traçar rota');v.href=h.link;r.href='https://www.google.com/maps/dir/?api=1&destination='+h.geo;r.target='_blank';r.rel='noopener';a.append(v,r);t.append(a);cx.append(f,t)}
  else{cx.append(el('h3','',l.length+' hotéis em '+c));l.forEach(h=>{const a=el('a','lin');a.href=h.link;const s=el('span');s.append(el('b','',h.nome),h.end.split(',').slice(0,2).join(','));a.append(foto(h),s);cx.append(a)})}
  pn.replaceChildren(cx)}
 pins.forEach(p=>{p.addEventListener('click',()=>mostra(p.dataset.c));p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();mostra(p.dataset.c);pins.find(x=>x===p).focus()}})});
 mostra('Barra Grande');
 new IntersectionObserver((e,o)=>{if(e.at(-1).isIntersecting){o.disconnect();mp.classList.add('viu')}},{threshold:.25}).observe(pl);
 if(!calmo&&matchMedia('(pointer:fine)').matches){mp.addEventListener('pointermove',e=>{const r=pl.getBoundingClientRect();pl.style.setProperty('--iy',Math.max(-1,Math.min(1,(e.clientX-r.left-r.width/2)/innerWidth*2))*16+'deg');pl.style.setProperty('--ix',-Math.max(-1,Math.min(1,(e.clientY-r.top-r.height/2)/innerHeight*2))*12+'deg')})}
 // Distância em linha reta, calculada no próprio aparelho: a localização não é enviada a ninguém.
 const km=([a,b],[c,d])=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
 const bp=$('.perto',mp);bp.onclick=()=>{if(!navigator.geolocation){av.textContent='Seu navegador não informa a localização. Escolha uma cidade no mapa.';return}
  bp.disabled=true;av.textContent='Procurando o hotel mais perto...';
  navigator.geolocation.getCurrentPosition(g=>{bp.disabled=false;const eu=[g.coords.latitude,g.coords.longitude],m=H.map(h=>[km(eu,h.geo),h]).sort((a,b)=>a[0]-b[0])[0];mostra(m[1].cidade);
   av.textContent=`O mais perto é o ${m[1].nome}, em ${m[1].cidade}, a cerca de ${m[0]<1?'1':Math.round(m[0]).toLocaleString('pt-BR')} km em linha reta.`;
   const v=$('.voce',mp),x=(eu[1]+45.99)/5.62*437.6,y=(-2.74-eu[0])/8.19*640;if(x>0&&x<437&&y>0&&y<640){v.setAttribute('cx',x);v.setAttribute('cy',y);v.removeAttribute('hidden')}
   if(innerWidth<=900)pl.scrollIntoView({block:'start',behavior:'smooth'})
  },()=>{bp.disabled=false;av.textContent='Não consegui a sua localização. Libere no navegador ou escolha uma cidade no mapa.'},{timeout:9000,maximumAge:3e5})};
}
})();
