// Setas nas faixas que passam para o lado. Aparecem só quando há algo fora da tela.
(()=>{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seta=(lado,txt)=>{const b=document.createElement('button');b.type='button';b.className='seta '+lado;b.setAttribute('aria-label',txt);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+(lado==='vem'?'M15 5l-7 7 7 7':'M9 5l7 7-7 7')+'"/></svg>';return b};
const cola=(l,classe,a,b)=>{const c=document.createElement('div'),e=seta('vem',a),d=seta('vai',b);c.className=classe;l.before(c);c.append(e,l,d);return[c,e,d]};

// Cartões: as setas andam um cartão por vez
document.querySelectorAll('.lista.desliza,.sal,.uni-l.fo,.tempo,#rooms').forEach(l=>{
 const[c,e,d]=cola(l,'comsetas','Ver anterior','Ver próximo');
 const passo=()=>{const v=[...l.children].filter(x=>x.offsetWidth);return v.length>1?v[1].offsetLeft-v[0].offsetLeft:l.clientWidth*.8};
 const anda=s=>l.scrollBy({left:s*passo(),behavior:calmo?'auto':'smooth'});
 e.onclick=()=>anda(-1);d.onclick=()=>anda(1);
 const ve=()=>{const max=l.scrollWidth-l.clientWidth,ha=max>8&&getComputedStyle(l).overflowX==='auto';
  e.classList.toggle('fim',!ha||l.scrollLeft<8);d.classList.toggle('fim',!ha||l.scrollLeft>max-8);
  // na altura do meio da foto (ou do cartão, quando a foto ocupa tudo)
  const p=l.firstElementChild,i=p&&p.querySelector('img'),r=(i&&i.offsetHeight>80?i:p||l).getBoundingClientRect();c.style.setProperty('--y',r.top-c.getBoundingClientRect().top+r.height/2+'px')};
 l.addEventListener('scroll',ve,{passive:true});const o=new ResizeObserver(ve);o.observe(l);l.firstElementChild&&o.observe(l.firstElementChild);new MutationObserver(ve).observe(l,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});addEventListener('load',ve);ve()});

// Faixa da abertura: as setas trocam de hotel
const f=document.querySelector('.abre .indice');if(f){
 const[c,e,d]=cola(f,'comindice','Hotel anterior','Próximo hotel'),b=[...f.querySelectorAll('button')];
 const troca=s=>{const i=b.findIndex(x=>x.getAttribute('aria-current')==='true');b[(i+s+b.length)%b.length].click()};
 e.onclick=()=>troca(-1);d.onclick=()=>troca(1);
 const ve=()=>c.classList.toggle('corre',b.reduce((t,x)=>t+Math.max(104,x.scrollWidth),0)>c.clientWidth-40||f.scrollWidth>f.clientWidth+2);new ResizeObserver(ve).observe(c);ve()}
})();
