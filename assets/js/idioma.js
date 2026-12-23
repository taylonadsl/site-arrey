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
css.textContent='.idiomas{position:fixed;top:6px;right:10px;z-index:2147483001;display:flex;gap:2px;padding:2px;border-radius:99px;background:rgba(0,0,0,.6)}.idiomas button{border:0;background:none;color:#fff;font:600 11px/1 system-ui,sans-serif;padding:5px 8px;border-radius:99px;cursor:pointer}.idiomas button[aria-pressed=true]{background:#fff;color:#000}.skiptranslate iframe,#gt{display:none!important}body{top:0!important}';
document.head.append(css);
const box=document.createElement('div');
box.className='idiomas notranslate';box.translate=false;
[['pt','PT-BR','Português'],['es','ES','Español'],['en','EN','English']].forEach(([l,t,n])=>{
 const b=document.createElement('button');b.type='button';b.textContent=t;b.title=n;b.setAttribute('aria-pressed',l===atual);b.onclick=()=>escolhe(l);box.append(b)});
document.body.append(box);
// logos e nome do hotel no topo não são traduzidos
document.querySelectorAll('.marca,.logo,.headline>small').forEach(e=>e.classList.add('notranslate'));
if(atual==='pt')return;
// motor de reservas no mesmo idioma
document.querySelectorAll('input[name=lang]').forEach(i=>i.value=atual==='es'?'es-ES':'en-US');
const d=document.createElement('div');d.id='gt';document.body.append(d);
window.iniciaTraducao=()=>new google.translate.TranslateElement({pageLanguage:'pt',includedLanguages:'es,en',autoDisplay:false},'gt');
const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=iniciaTraducao';document.body.append(s);
})();
