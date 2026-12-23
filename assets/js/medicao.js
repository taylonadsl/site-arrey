/* Google Analytics com aviso de cookies.
   O Analytics só é carregado depois que a pessoa clica em "Aceitar".
   A escolha fica guardada no navegador e pode ser mudada em "Preferências de cookies", no rodapé. */
(()=>{
 const ID='G-CRGLNL7EYH';      // código do Google Analytics
 const CHAVE='arrey-cookies';  // onde a escolha fica guardada
 const VALE=180;               // dias até perguntar de novo
 const POLITICA='/politica-de-privacidade/';

 const le=()=>{try{const v=JSON.parse(localStorage.getItem(CHAVE));return v&&Date.now()-v.em<VALE*864e5?v.escolha:null}catch{return null}};
 const grava=escolha=>{try{localStorage.setItem(CHAVE,JSON.stringify({escolha,em:Date.now()}))}catch{}};

 let ligado=false;
 function liga(){
  window['ga-disable-'+ID]=false;
  if(ligado)return;ligado=true;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
  gtag('js',new Date());gtag('config',ID);
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s)}
 function desliga(){
  window['ga-disable-'+ID]=true;
  const dom=location.hostname.replace(/^www\./,'');
  for(const c of document.cookie.split(';')){const n=c.split('=')[0].trim();
   if(/^_ga(_|$)/.test(n))for(const d of ['','; domain='+dom,'; domain=.'+dom])document.cookie=n+'=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/'+d}}

 const css=document.createElement('style');
 css.textContent=`.ck-aviso{position:fixed;z-index:40;left:22px;bottom:22px;width:min(430px,calc(100vw - 44px));padding:22px;border-radius:20px;background:#071f55;color:#fff;font:400 16px/1.45 Blinker,system-ui,sans-serif;letter-spacing:0;text-align:left;text-transform:none;box-shadow:0 24px 60px -18px #020b24cc,inset 0 0 0 1px #ffffff2e}
.ck-aviso p{margin:0;color:#fff;font:inherit}.ck-aviso a{color:#fff;text-decoration:underline;text-underline-offset:3px}
.ck-aviso div{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}
.ck-aviso button{height:46px;margin:0;padding:0 12px;border:1px solid #fff;border-radius:12px;background:#fff;color:#071f55;font:700 16px Blinker,system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer}
.ck-aviso button:hover{background:#00aeef;border-color:#00aeef;color:#04174a}
.ck-aviso button:focus-visible,.ck-aviso a:focus-visible{outline:3px solid #00aeef;outline-offset:3px}
.ck-pref{margin:0 0 0 18px;padding:0;border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;text-transform:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}
@media(max-width:780px){.ck-aviso{left:14px;bottom:92px;width:calc(100vw - 28px);padding:18px}}
@media print{.ck-aviso{display:none}}`;
 document.head.append(css);

 let aviso=null;
 // No celular o aviso fica sempre acima do botão do WhatsApp.
 const zap=[...document.querySelectorAll('a[href*="wa.me"]')].find(a=>getComputedStyle(a).position==='fixed');
 function ajusta(){if(!aviso)return;
  if(innerWidth>780||!zap){aviso.style.bottom='';return}
  const r=zap.getBoundingClientRect();if(r.height)aviso.style.bottom=Math.max(92,Math.round(innerHeight-r.top+12))+'px'}
 addEventListener('resize',ajusta);addEventListener('scroll',ajusta,{passive:true});
 function abre(foco){
  if(aviso)return;
  aviso=document.createElement('section');aviso.className='ck-aviso';aviso.setAttribute('aria-label','Aviso de cookies');
  aviso.innerHTML=`<p>Podemos usar cookies do Google Analytics para saber como o site é visitado e melhorá-lo? Veja a <a href="${POLITICA}">política de privacidade</a>.</p><div><button type="button" data-ck="nao">Recusar</button><button type="button" data-ck="sim">Aceitar</button></div>`;
  aviso.addEventListener('click',e=>{const b=e.target.closest('[data-ck]');if(!b)return;
   grava(b.dataset.ck);b.dataset.ck==='sim'?liga():desliga();aviso.remove();aviso=null});
  document.body.append(aviso);ajusta();setTimeout(ajusta,800);if(foco)aviso.querySelector('button').focus()}

 // Link no rodapé para mudar a escolha a qualquer momento.
 const pol=[...document.querySelectorAll('footer a[href*="politica-de-privacidade"]')].pop(),pe=document.querySelector('footer');
 if(pol||pe){const b=document.createElement('button');b.type='button';b.className='ck-pref';b.textContent='Preferências de cookies';b.onclick=()=>abre(true);pol?pol.after(b):pe.append(b)}

 const escolha=le();
 if(escolha==='sim')liga();else if(!escolha)abre(false);
})();
