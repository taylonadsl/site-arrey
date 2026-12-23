/* Seletor PT / ES / EN. ES e EN usam a tradução automática do Google,
   carregada só quando o visitante escolhe um desses idiomas. */
(()=>{
const m=document.cookie.match(/googtrans=\/pt\/(es|en)/),atual=m?m[1]:'pt';
function escolhe(l){
 const h=location.hostname,doms=['',h,'.'+h.replace(/^www\./,'')];
 doms.forEach(d=>document.cookie='googtrans='+(l==='pt'?';expires=Thu, 01 Jan 1970 00:00:00 GMT':'/pt/'+l)+';path=/'+(d?';domain='+d:''));
 location.reload();
}
const css=document.createElement('style');
css.textContent=`.idiomas{position:relative;display:inline-flex!important;align-items:center;flex:none;color:#fff;font:600 13px/1 inherit;font-family:inherit;z-index:5}
.idiomas button{display:flex;align-items:center;gap:7px;border:0;background:none;color:inherit;font:inherit;cursor:pointer;text-transform:none;letter-spacing:0}
.idiomas>button{padding:10px 8px;border-radius:8px}.idiomas>button:hover,.idiomas>button[aria-expanded=true]{background:rgba(255,255,255,.14)}
.idiomas svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.5}
.idiomas ul{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% 0;margin:0;padding:6px;list-style:none;min-width:150px;background:#fff;color:#14213d;border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.22)}
.idiomas ul[hidden]{display:none}.idiomas li button{width:100%;justify-content:space-between;padding:11px 12px;border-radius:8px;white-space:nowrap}
.idiomas li button:hover{background:#eef1f7}.idiomas li button[aria-pressed=true]::after{content:"✓"}
.idiomas.solto{position:absolute;left:54px;top:50%;translate:0 -50%}.idiomas.solto ul{left:0;translate:none}
.skiptranslate iframe,#gt{display:none!important}body{top:0!important}`;
document.head.append(css);
const L=[['pt','PT','Português'],['es','ES','Español'],['en','EN','English']];
const box=document.createElement('div');box.className='idiomas notranslate';box.translate=false;
box.innerHTML='<button type="button" aria-expanded="false" aria-label="Idioma / Language"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7.5"/><path d="M1.5 9h15M9 1.5c4.500 4.5 4.500 10.500 0 15M9 1.5c-4.500 4.500-4.500 10.500 0 15"/></svg>'+L.find(x=>x[0]===atual)[1]+'</button><ul hidden></ul>';
const bt=box.firstChild,ul=box.lastChild,fecha=()=>{ul.hidden=true;const h=box.closest('header');if(h)h.style.zIndex='';bt.setAttribute('aria-expanded',false)};
L.forEach(([l,,n])=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',l===atual);b.onclick=()=>escolhe(l);li.append(b);ul.append(li)});
bt.onclick=()=>{ul.hidden=!ul.hidden;const h=box.closest('header');if(h)h.style.zIndex=ul.hidden?'':'2147483002';bt.setAttribute('aria-expanded',!ul.hidden)};
document.addEventListener('click',e=>{if(!box.contains(e.target))fecha()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')fecha()});
// no computador fica ao lado de "Reservar"; no celular, ao lado do menu
const topo=document.querySelector('body>header'),nav=topo&&[...topo.querySelectorAll(':scope>nav')].pop();
function posiciona(){
 if(!topo)return;
 box.classList.remove('solto');
 if(nav){nav.insertBefore(box,nav.querySelector('.bt'))}
 if(!nav||innerWidth<700||!nav.getClientRects().length){box.classList.add('solto');topo.append(box)}
}
if(topo){posiciona();addEventListener('resize',posiciona)}else document.body.append(box);
// logos e nome do hotel no topo não são traduzidos
document.querySelectorAll('.marca,.logo,.headline>small').forEach(e=>e.classList.add('notranslate'));
if(atual==='pt')return;
// motor de reservas no mesmo idioma
document.querySelectorAll('input[name=lang]').forEach(i=>i.value=atual==='es'?'es-ES':'en-US');
const d=document.createElement('div');d.id='gt';document.body.append(d);
window.iniciaTraducao=()=>new google.translate.TranslateElement({pageLanguage:'pt',includedLanguages:'es,en',autoDisplay:false},'gt');
const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=iniciaTraducao';document.body.append(s);
})();
