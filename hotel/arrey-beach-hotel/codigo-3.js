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
 new MutationObserver(()=>img.animate([{translate:'-100% 0'},{translate:'0 0'}],{duration:800,easing:CURVA}))
  .observe(img,{attributes:true,attributeFilter:['src']});
})();
