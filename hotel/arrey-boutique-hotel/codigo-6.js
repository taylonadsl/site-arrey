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
