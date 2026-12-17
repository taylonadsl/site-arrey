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

// Abertura
const abre=$('.abre');
if(abre){
 const T=7000,fotos=$('.fotos',abre),bot=all('.indice button'),frase=$('.frase'),nome=$('.quem b'),cid=$('.quem span span'),logo=$('.quem img'),ver=$('.acoes .ver'),res=$('.acoes .res');
 let at=0,rel,parou=calmo;abre.style.setProperty('--t',T+'ms');abre.classList.toggle('parou',parou);
 const carrega=h=>{const i=new Image();i.src=h.foto;return i};
 function vai(k,mao){
  if(mao){parou=true;abre.classList.add('parou')}
  at=(k+H.length)%H.length;const h=H[at];abre.style.setProperty('--c',h.cor);
  bot.forEach((b,i)=>b.setAttribute('aria-current',i===at));const b=bot[at],p=b.parentNode;p.scrollTo({left:b.offsetLeft-(p.clientWidth-b.offsetWidth)/2,behavior:calmo?'auto':'smooth'});
  const i=document.createElement('img');i.alt=h.nome+', '+h.cidade;i.className='on';i.src=h.foto;fotos.append(i);
  if(!calmo){i.animate([{clipPath:'inset(0 0 0 100%)',scale:1.14},{clipPath:'inset(0 0 0 0)',scale:1}],{duration:1300,easing:'cubic-bezier(.16,1,.3,1)'});
   all('.texto>*',abre).forEach((e,n)=>e.animate([{translate:'-70px 0',opacity:0},{translate:'0 0',opacity:1}],{duration:900,delay:120+n*70,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}
  setTimeout(()=>{while(fotos.children.length>1&&fotos.lastChild===i)fotos.firstChild.remove()},1400);
  frase.textContent=h.frase;nome.textContent=h.nome;cid.textContent=h.cidade+', Piauí';logo.style.display='';logo.hidden=false;logo.alt='';logo.src=h.logo;ver.href=h.link;res.dataset.hotel=h.id;
  carrega(H[(at+1)%H.length]);clearTimeout(rel);if(!parou)rel=setTimeout(function g(){document.hidden||scrollY>innerHeight?rel=setTimeout(g,1500):vai(at+1)},T)}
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
})();
