/* Vídeo do banner: toca quando aparece na tela e pausa quando sai */
(()=>{
 const v=document.querySelector('#guiaVideo');let visivel=false,copia=false;v.muted=v.defaultMuted=true;
 const toca=()=>{if(visivel&&v.paused&&!document.hidden)v.play().catch(()=>{})};
 new IntersectionObserver(e=>{visivel=e[e.length-1].isIntersecting;visivel?toca():v.pause()},{rootMargin:'120px'}).observe(v.closest('#guia'));
 ['pointerdown','touchend','click','keydown','scroll'].forEach(t=>addEventListener(t,toca,{passive:true}));
 ['loadeddata','canplay'].forEach(t=>v.addEventListener(t,toca));document.addEventListener('visibilitychange',toca);
})();
