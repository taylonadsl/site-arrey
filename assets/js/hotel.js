/* Mesma dinâmica das páginas Arrey Boutique e Arrey Beach. Os textos e fotos de cada hotel ficam no bloco window.HOTEL de cada página. */
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const H=window.HOTEL, media=n=>n;
const modal=$('dialog'), content=$('#content');
function show(html,wide=false){
 modal.classList.toggle('wide',wide);modal.classList.remove('passeio');content.innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=content.scrollTop=0;
}
function panel(title,html){show('<div class="panel"><small>'+H.nome+'</small><h2>'+title+'</h2>'+html+'</div>')}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{if(!modal.open){content.replaceChildren();modal.className=''}};
$('#hamb').onclick=()=>{panel('Menu',all('nav a').map(a=>'<a class="row" href="'+a.getAttribute('href')+'">'+a.textContent+' <span>↗︎</span></a>').join(''));all('.panel a').forEach(a=>a.onclick=()=>modal.close())};
const scrollHeader=()=>$('header').classList.toggle('scrolled',scrollY>60);
addEventListener('scroll',scrollHeader);scrollHeader();
// Abertura: fotos que se alternam. Só entram na sequência depois de carregadas.
const abertura=H.hero,TROCA=6500;
(()=>{
 const caixa=$('#slides'),prontas=[];let atual=-1;
 const mostra=k=>{prontas.forEach((im,j)=>{im.classList.toggle('sai',j===atual&&j!==k);im.classList.toggle('on',j===k)});atual=k};
 // Uma por vez: a primeira aparece logo e as outras vêm em seguida.
 const carrega=k=>{const n=abertura[k];if(!n)return;const im=new Image();let foi;const segue=()=>{if(!foi){foi=1;carrega(k+1)}};im.onerror=segue;im.alt='';im.onload=()=>{if(im.naturalHeight>im.naturalWidth*1.05)im.classList.add('alta');prontas.push(im);if(atual<0)requestAnimationFrame(()=>mostra(0));segue()};im.src=media(n);caixa.append(im)};carrega(0);
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(prontas.length>1&&!document.hidden&&scrollY<innerHeight)mostra((atual+1)%prontas.length)},TROCA);
})();
const tour=H.tour;
if($('#tour'))$('#tour').onclick=()=>!tour?viewer(H.galeria,0,H.nome):show('<iframe title="Tour virtual" allowfullscreen src="'+tour+'"></iframe><div class="row"><a href="'+tour+'" target="_blank" rel="noopener">Abrir visita em outra aba ↗︎</a></div>',true);
const origin=H.geo;
$('#showMap').onclick=()=>$('.map').innerHTML='<iframe title="Localização do hotel" src="https://www.google.com/maps?q='+origin+'&output=embed"></iframe>';
const msg=t=>'https://wa.me/5586999961090?text='+encodeURIComponent(t);
all('.ask').forEach(a=>a.href=msg('Olá! Gostaria de fazer uma reserva no '+H.nome+' ('+H.cidade+').'));
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function dates(form){
 const a=form.querySelector('.chega'),b=form.querySelector('.sai');
 a.min=iso(new Date());if(a.value<a.min)a.value=a.min;
 a.onchange=()=>{if(!a.value)return;const t=new Date(a.value+'T12:00:00');t.setDate(t.getDate()+1);b.min=iso(t);if(b.value<b.min)b.value=b.min};a.onchange();
 const omni=v=>v.split('-').reverse().join(''); // a Omnibees recebe a data como DDMMAAAA
 form.onsubmit=()=>{a.min=iso(new Date());if(!form.reportValidity())return false;if(H.desbravador){form.elements.checkin.value=a.value;form.elements.checkout.value=b.value}else{form.elements.CheckIn.value=omni(a.value);form.elements.CheckOut.value=omni(b.value)}return true};
}
dates($('#booking'));
function book(quarto,pessoas){
 const base=$('#booking'),copy=base.cloneNode(true);copy.removeAttribute('id');copy.classList.remove('fora');
 const n=H.desbravador?'adults':'ad';copy.elements[n].value=pessoas||base.elements[n].value;
 panel(quarto||'Sua estadia','<p>'+(quarto?'Escolha as datas e confira a tarifa deste quarto no sistema de reservas.':'Confira os quartos e as tarifas disponíveis no sistema de reservas.')+'</p>');$('.panel').append(copy);dates(copy);
}
$('#rede').onclick=()=>panel('Nossos hotéis',H.rede.map(([n,c,u])=>'<a class="row" href="'+u+'">'+n+'<em>'+c+'</em></a>').join(''));
all('.reserve').forEach(b=>b.onclick=()=>book());
function viewer(list,i,label){
 show('<div class="viewer"><img alt=""><div class="row"><button aria-label="Anterior">←</button><span></span><button aria-label="Próxima">→</button></div></div>',true);
 function render(step){i=(i+step+list.length)%list.length;$('.viewer img').src=media(list[i]);$('.viewer img').alt=label+' '+(i+1);$('.viewer span').textContent=label+' · '+(i+1)+' / '+list.length}
 all('.viewer button').forEach((b,j)=>{b.onclick=()=>render(j?1:-1);b.hidden=list.length<2});render(0);
 let x;$('.viewer img').ontouchstart=e=>x=e.touches[0].clientX;$('.viewer img').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)render(dx<0?1:-1)}
}
document.addEventListener('keydown',e=>{if($('.viewer')&&['ArrowLeft','ArrowRight'].includes(e.key))all('.viewer button')[+(e.key==='ArrowRight')].click()});
// Nome, fotos, hóspedes, texto
const rooms=H.quartos;$('#rooms').className=rooms.length%3===0?'tres':rooms.length%2===0&&rooms.length<5?'pares':'';
rooms.forEach(([title,pics,cabe,desc,area])=>{
 const el=document.createElement('article');el.className='room';
 el.innerHTML='<button class="frame"><img loading="lazy" src="'+media(pics[0])+'" alt="'+title+'"><span>Ver '+pics.length+(pics.length>1?' fotos':' foto')+' ＋</span></button><small>'+(area?area+' m² &nbsp; · &nbsp; ':'')+(cabe>1?'até '+cabe+' hóspedes':'1 hóspede')+'</small><h3>'+title+'</h3><p>'+desc+'</p><button class="link">Consultar disponibilidade ↗︎</button>';
 el.firstChild.onclick=()=>viewer(pics,0,title);el.lastChild.onclick=()=>book(title,cabe);$('#rooms').append(el)
});
// Nome, texto, fotos, botão [texto, link], miniaturas (true). Sem botão: deixe vazio. Para incluir fotos, acrescente o número na lista.
if(!H.experiencias.length){document.getElementById('experiencias')?.remove();document.querySelectorAll('a[href="#experiencias"]').forEach(a=>(a.closest('li')||a).remove())}
const experiences=H.experiencias.map(e=>[e[0],e[1],e[2],e[3]&&[/wa\.me/.test(e[3])?'Reservas pelo WhatsApp':'Conhecer as salas',e[3]],e[2].length>1]);
experiences.forEach(([name,desc,pics,cta,mostra],i)=>{
 const el=document.createElement('details');el.name='experience';el.open=!i;
 el.innerHTML='<summary>'+name+'</summary>'+(desc?'<p>'+desc+'</p>':'')+(mostra?'<div class="minis'+(pics.length>7?' muitas':'')+'">'+pics.map((n,k)=>'<button aria-label="Ver foto '+(k+1)+' de '+name+'"><img loading="lazy" src="'+media(n)+'" alt=""></button>').join('')+'</div>':'')+(cta?'<a class="link" href="'+cta[1]+'"'+(/^https?:/.test(cta[1])?' target="_blank" rel="noopener"':'')+'>'+cta[0]+' ↗︎</a>':'');
 const minis=[...el.querySelectorAll('.minis button')];
 function select(k=0){ $('#expImage').src=media(pics[k]);$('#expImage').alt=name;$('#expPhoto').onclick=()=>viewer(pics,k,name);minis.forEach((b,n)=>b.setAttribute('aria-pressed',n===k)) }
 minis.forEach((b,k)=>b.onclick=()=>{select(k);if(innerWidth<=780)viewer(pics,k,name)});
 el.ontoggle=()=>{if(el.open)select()};if(!i)select();$('#accordion').append(el)
});
const photos=H.galeria; // a 1ª e a 4ª aparecem em destaque
const focos={}; // enquadramento na grade, ex.: {lazer1:'50% 80%'}
photos.forEach((n,i)=>{const b=document.createElement('button');b.innerHTML='<img loading="lazy" style="object-position:'+(focos[n]||'50% 50%')+'" src="'+media(n)+'" alt="Ampliar foto '+(i+1)+' do hotel">';b.onclick=()=>viewer(photos,i,H.nome);$('#photos').append(b)});
// Horário aproximado pelo ângulo horário solar e equação do tempo, UTC−3.
function sunset(){
 const day=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Fortaleza'}),n=(Date.parse(day)-Date.parse(day.slice(0,4)+'-01-01'))/864e5;
 const r=Math.PI/180,g=2*Math.PI*n/365,lat=+H.geo.split(",")[0]*r;
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
 const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const angle=Math.acos(Math.cos(90.833*r)/Math.cos(lat)/Math.cos(dec)-Math.tan(lat)*Math.tan(dec))/r;
 const minutes=Math.round(720+4*(-H.geo.split(",")[1]+angle)-eq-180);
 return Math.floor(minutes/60)+'h'+String(minutes%60).padStart(2,'0')
}
$('#sun').textContent='Pôr do sol hoje por volta das '+sunset()+' (hora local).';


/* Movimento V6. Ajustes rápidos: DURACAO (ms), PASSO (intervalo entre itens, ms) e distancia(). */
(()=>{
 if(matchMedia('(prefers-reduced-motion:reduce)').matches||!Element.prototype.animate)return;
 const DURACAO=1150,PASSO=80,CURVA='cubic-bezier(.16,1,.3,1)';
 const distancia=()=>innerWidth*(innerWidth>780?.5:.8);
 const q=s=>[...document.querySelectorAll(s)];
 const alvos=new Map(); // elemento -> {lado:-1 esquerda | 1 direita, gira}

 // Divide os títulos: a primeira parte vem da esquerda e a parte em itálico, da direita.
 q('main h1,main h2').forEach(h=>{
  const t=h.firstChild;if(!t||t.nodeType!==3||!t.data.trim())return;
  const s=document.createElement('span');s.className='parte';s.textContent=t.data.trim();
  t.replaceWith(s,' ');h.querySelector('i')?.classList.add('parte');
 });

 function entra(el,lado,atraso=0,gira=0){
  el.getAnimations().forEach(a=>a.id==='entrada'&&a.cancel());
  el.classList.remove('fora');
  el.animate([
   {translate:lado*distancia()+'px 0',rotate:lado*gira+'deg',opacity:0},
   {opacity:1,offset:.45},
   {translate:'0 0',rotate:'0deg',opacity:1}
  ],{id:'entrada',duration:DURACAO,delay:atraso,easing:CURVA,fill:'backwards'});
 }
 function add(sel,lado,gira=0){q(sel).forEach(el=>{alvos.set(el,{lado,gira});el.classList.add('fora')})}

 // Grades: cada linha vem de um lado, alternando; no celular, alterna item a item.
 function grade(sel,inicio,gira){
  const itens=q(sel);let linha=-1,topo=null;
  itens.forEach(el=>{
   if(topo===null||Math.abs(el.offsetTop-topo)>8){linha++;topo=el.offsetTop}
   alvos.set(el,{lado:linha%2?-inicio:inicio,gira});el.classList.add('fora');
  });
 }

 add('#sobre small',-1);add('#sobre p',1);add('.comum',-1);add('#ofertas .text>small,#ofertas .text>p',-1);add('.cartoes .place',1,2);add('.contatos>div:first-child',-1);add('.contatos>div:nth-child(n+2),.legal',1);add('#booking',1);add('#carrossel',1);
 add('#suites>small,#guia .guidehead small,#three,#galeria .guidehead .parte:first-child,#local .text>*',-1);
 add('main h2>.parte:first-child',-1);
 add('main h2>i',1);
 add('#plan,#filters button,#experiencias small,#accordion details,#galeria .guidehead .link,.map',1);
 add('#expPhoto',-1,2);add('.guiaTexto>small,.guiaTexto>p',-1);add('.guiaTexto>.btn',1);
 add('#hotel small,footer>small',-1);add('#tour,footer>.btn',1);
 add('.credit,#guia .end a:first-child,footer .end a:first-child',-1);
 add('#guia .end a:last-child,footer .end a:nth-child(n+2)',1);
 grade('#rooms>article',1,3);grade('#photos>button',-1,2);

 function confere(){
  const alt=innerHeight,fim=scrollY+alt>=document.documentElement.scrollHeight-4,lote=[];
  for(const [el,o] of alvos){
   if(!el.isConnected){alvos.delete(el);continue}
   const r=el.getBoundingClientRect(),oculto=el.classList.contains('fora');
   if(oculto&&(r.top<alt*.88||fim)){
    if(r.bottom<0)el.classList.remove('fora');else lote.push({el,o,r});
   }else if(!oculto&&r.top>alt+60)el.classList.add('fora'); // volta a entrar ao descer de novo
  }
  // De cada lado, entra primeiro quem vai mais longe, para os itens não se cruzarem.
  for(const lado of [-1,1])
   lote.filter(x=>x.o.lado===lado)
    .sort((a,b)=>Math.abs(a.r.top-b.r.top)>8?a.r.top-b.r.top:lado*(a.r.left-b.r.left))
    .forEach((x,i)=>entra(x.el,lado,Math.min(i,5)*PASSO,x.o.gira));
 }

 // Abertura: as linhas chegam pelas laterais e se separam conforme a rolagem.
 const l1=document.querySelector('h1 .parte'),l2=document.querySelector('h1 i'),
  apoio=q('.headline small,.destino'),hero=document.querySelector('#inicio'),
  fundos=q('#hotel .cover,#guia .cover');
 entra(l1,-1,150);entra(l2,1,300);
 function profundidade(){
  const p=Math.min(1,scrollY/hero.offsetHeight),x=p*innerWidth*.55;
  l1.style.translate=-x+'px 0';l2.style.translate=x+'px 0';
  [l1,l2,...apoio].forEach(e=>e.style.opacity=Math.max(0,1-p*1.35));
  for(const c of fundos){
   const r=c.parentElement.getBoundingClientRect();if(r.bottom<=0||r.top>=innerHeight)continue;
   const d=(r.top+r.height/2-innerHeight/2)/(innerHeight+r.height);
   const g=c.closest('#guia');c.style.scale=g?'1.1':'1.22';c.style.translate='0 '+(-d*r.height*(g?.09:.2))+'px';
  }
 }

 let pedido=0;
 const quadro=()=>{pedido=0;profundidade();confere()};
 const pede=()=>{pedido||=requestAnimationFrame(quadro)};
 addEventListener('scroll',pede,{passive:true});addEventListener('resize',pede);addEventListener('load',pede);pede();

 // Trocar a experiência faz a nova foto deslizar.
 const img=document.querySelector('#expImage');
 if(img)new MutationObserver(()=>img.animate([{translate:'-100% 0'},{translate:'0 0'}],{duration:800,easing:CURVA}))
  .observe(img,{attributes:true,attributeFilter:['src']});
})();

/* Vídeo do banner: toca quando aparece na tela e pausa quando sai */
(()=>{
 const v=document.querySelector('#guiaVideo');let visivel=false;v.muted=v.defaultMuted=true;
 const toca=()=>{if(visivel&&v.paused&&!document.hidden)v.play().catch(()=>{})};
 new IntersectionObserver(e=>{visivel=e[e.length-1].isIntersecting;visivel?toca():v.pause()},{rootMargin:'120px'}).observe(v.closest('#guia'));
 ['pointerdown','touchend','click','keydown','scroll'].forEach(t=>addEventListener(t,toca,{passive:true}));
 ['loadeddata','canplay'].forEach(t=>v.addEventListener(t,toca));document.addEventListener('visibilitychange',toca);
})();

/* Carrossel: VELOCIDADE em pixels por segundo. Pausa com o mouse em cima; dá para arrastar. */
(()=>{
 const VELOCIDADE=46,caixa=document.querySelector('#carrossel'),trilho=caixa.querySelector('.trilho');
 const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const originais=[...trilho.children];
 for(let i=0;i<2;i++)originais.forEach(f=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');c.firstChild.alt='';trilho.append(c)});
 let x=0,antes=0,sobre=false,visivel=false,puxa=null,impulso=0;
 const volta=()=>trilho.children[originais.length].getBoundingClientRect().left-trilho.children[0].getBoundingClientRect().left;
 const desenha=()=>{const l=volta();if(l){x=((x%l)+l)%l;trilho.style.transform='translate3d('+-x+'px,0,0)'}};
 function quadro(t){
  if(!visivel)return;
  const dt=Math.min(.05,(t-antes)/1000);antes=t;
  if(!puxa){impulso*=Math.pow(.04,dt);x+=impulso*dt+(sobre||parado?0:VELOCIDADE*dt)}
  desenha();requestAnimationFrame(quadro)
 }
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!visivel){visivel=true;antes=performance.now();requestAnimationFrame(quadro)}else visivel=v}).observe(caixa);
 caixa.onpointerenter=e=>{if(e.pointerType==='mouse')sobre=true};
 caixa.onpointerleave=()=>{sobre=false};
 caixa.onpointerdown=e=>{if(e.button)return;puxa={x:e.clientX,t:e.timeStamp};impulso=0;caixa.setPointerCapture(e.pointerId);caixa.classList.add('puxando')};
 caixa.onpointermove=e=>{if(!puxa)return;const d=puxa.x-e.clientX,dt=Math.max(1,e.timeStamp-puxa.t);x+=d;impulso=Math.max(-1600,Math.min(1600,d/dt*1000));puxa={x:e.clientX,t:e.timeStamp}};
 caixa.onpointerup=caixa.onpointercancel=()=>{puxa=null;caixa.classList.remove('puxando')};
 addEventListener('resize',desenha);
})();
