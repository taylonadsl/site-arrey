/* Pop-up "15% OFF na primeira reserva".
   Abre sozinho só na página inicial (body com data-popup) e em qualquer botão com data-desconto. */
(()=>{
 const ENVIO='/envio/';        // programa no servidor que manda o cadastro para marketing@arreyhotels.com.br. Vazio = envia pelo WhatsApp da central.
 const WHATS='5586999961090';
 const ESPERA=1200;            // milésimos de segundo até abrir na página inicial
 const INCLINA=9, DESLOCA=12;  // graus de inclinação e pixels que acompanha o mouse

 // Também usado pela newsletter e pelo formulário de contato.
 window.arreyEnvia=async(titulo,campos)=>{
  if(ENVIO){const r=await fetch(ENVIO,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...campos,'Página':location.pathname,assunto:titulo})});if(!r.ok)throw Error(r.status);return'enviado'}
  open('https://wa.me/'+WHATS+'?text='+encodeURIComponent(titulo+'\n'+Object.entries(campos).filter(c=>c[1]).map(([k,v])=>k+': '+v).join('\n')),'_blank','noopener');return'whatsapp'};

 const d=document.createElement('dialog');d.className='dsc';d.setAttribute('aria-labelledby','dsc-t');
 d.innerHTML=`<div class="dsc-caixa" tabindex="-1"><button class="dsc-x" type="button" aria-label="Fechar"><svg viewBox="0 0 18 18" fill="none" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16"/></svg></button>
<h2 id="dsc-t">15% OFF<span>na sua primeira reserva</span></h2>
<form><input name="nome" autocomplete="name" placeholder="Seu nome" aria-label="Seu nome" required>
<div class="tel"><b>+55</b><input name="tel" type="tel" inputmode="numeric" autocomplete="tel-national" placeholder="(86) 99999-9999" aria-label="Seu telefone com DDD" pattern="\\(\\d{2}\\) \\d{4,5}-\\d{4}" title="Informe o DDD e o número" required></div>
<input name="email" type="email" autocomplete="email" placeholder="Seu e-mail" aria-label="Seu e-mail" required>
<button class="ir">Quero meu desconto</button>
<label><input type="checkbox" name="news"><span>Eu concordo em receber comunicações da Arrey Hotels.</span></label>
<label><input type="checkbox" name="priv" required><span>Declaro que li e concordo com a <a href="https://arreyhotels.com.br/politica-de-privacidade/" target="_blank" rel="noopener">política de privacidade</a>.</span></label></form></div>`;
 document.body.append(d);
 const cx=d.firstElementChild,f=d.querySelector('form');

 // Inclinação: a caixa não sai do lugar, só se volta para o mouse, com suavidade.
 const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let ax=0,ay=0,x=0,y=0,roda=0;
 function quadro(){x+=(ax-x)*.09;y+=(ay-y)*.09;
  cx.style.setProperty('--ry',x*INCLINA+'deg');cx.style.setProperty('--rx',-y*INCLINA+'deg');
  cx.style.setProperty('--tx',x*DESLOCA+'px');cx.style.setProperty('--ty',y*DESLOCA+'px');
  roda=d.open&&(Math.abs(ax-x)+Math.abs(ay-y)>.0015)?requestAnimationFrame(quadro):0}
 function mira(e){if(!d.open||e.pointerType==='touch')return;
  d.style.setProperty('--px',e.clientX+'px');d.style.setProperty('--py',e.clientY+'px');
  const w=cx.offsetWidth,h=cx.offsetHeight;
  cx.style.setProperty('--lx',e.clientX-(innerWidth-w)/2+'px');cx.style.setProperty('--ly',e.clientY-(innerHeight-h)/2+'px');
  if(parado)return;ax=e.clientX/innerWidth*2-1;ay=e.clientY/innerHeight*2-1;roda||=requestAnimationFrame(quadro)}
 addEventListener('pointermove',mira,{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{ax=ay=0;roda||=requestAnimationFrame(quadro)});

 const abre=()=>{if(!d.open&&!document.querySelector('dialog[open]')){d.showModal();cx.focus({preventScroll:true})}};
 const fecha=()=>{d.close()};
 d.addEventListener('close',()=>{try{sessionStorage.setItem('arrey-desconto','visto')}catch{}if(location.hash==='#desconto')history.replaceState(null,'',location.pathname+location.search)});
 d.querySelector('.dsc-x').onclick=fecha;d.onclick=e=>{if(e.target===d)fecha()};
 document.addEventListener('click',e=>{const b=e.target.closest('[data-desconto]');if(b){e.preventDefault();abre()}});

 window.arreyTelefone=i=>i.addEventListener('input',()=>{let n=i.value.replace(/\D/g,'');if(n.length>11&&n.startsWith('55'))n=n.slice(2);n=n.slice(0,11);
  const c=n.length>10?7:6;i.value=n.length>6?`(${n.slice(0,2)}) ${n.slice(2,c)}-${n.slice(c)}`:n.length>2?`(${n.slice(0,2)}) ${n.slice(2)}`:n});
 window.arreyTelefone(f.elements.tel);
 f.onsubmit=async e=>{e.preventDefault();const c=f.elements,b=f.querySelector('.ir');b.disabled=true;
  try{const r=await window.arreyEnvia('Olá! Quero meu desconto de 15% na primeira reserva.',{Nome:c.nome.value.trim(),Telefone:'+55 '+c.tel.value,'E-mail':c.email.value.trim(),'Aceita comunicações':c.news.checked?'sim':'não'});
   const p=document.createElement('p');p.className='fim';p.setAttribute('role','status');p.textContent=r==='whatsapp'?'Seu pedido está pronto no WhatsApp. Envie a mensagem para a central confirmar o desconto.':'Recebemos seu cadastro. A central vai enviar seu desconto.';f.replaceWith(p)
  }catch{b.disabled=false;b.textContent='Não foi enviado. Tentar de novo'}};

 let visto=false;try{visto=sessionStorage.getItem('arrey-desconto')==='visto'}catch{}
 const recarregou=performance.getEntriesByType('navigation')[0]?.type==='reload';
 if(location.hash==='#desconto')abre();
 else if('popup' in document.body.dataset&&(!visto||recarregou))setTimeout(abre,ESPERA);
})();
