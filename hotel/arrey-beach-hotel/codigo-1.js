// Se uma foto não carregar, entra um fundo suave no lugar do ícone quebrado.
document.addEventListener('error',e=>{const i=e.target;if(i.tagName!=='IMG'||i.dataset.falhou)return;i.dataset.falhou=1;
 if(i.closest('.logo')){i.parentNode.textContent='Arrey Beach';return}
 if(i.closest('#slides')){i.remove();return}
 i.src='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#7fa3a1"/><stop offset=".55" stop-color="#d9c7a8"/><stop offset="1" stop-color="#31a99f"/></linearGradient></defs><rect width="800" height="1000" fill="url(#g)"/></svg>')},true);
