// Vídeo da abertura: versão leve (AV1) onde o aparelho aceita; nos outros, a original.
(()=>{const v=document.querySelector('#hero'),b=matchMedia('(max-width:780px) and (orientation:portrait)').matches?'midia/abertura-celular':'midia/abertura';
 if(v.canPlayType('video/mp4; codecs="av01.0.08M.10"')==='probably'){v.onerror=()=>{v.onerror=null;v.src=b+'.mp4'};v.src=b+'-leve.mp4'}else v.src=b+'.mp4'})();
