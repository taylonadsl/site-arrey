/* FOTOS: cada nome aponta para uma imagem do site oficial. Para trocar uma foto, troque só o endereço. */
const pictures={
 luxo1:"../../assets/fotos/hoteis/arrey-beach-hotel/luxury-triplo-1.jpg",
 luxo4:"../../assets/fotos/hoteis/arrey-beach-hotel/luxury-triplo-4.jpg",
 luxo3:"../../assets/fotos/hoteis/arrey-beach-hotel/luxury-triplo-3.jpg",
 luxo2:"../../assets/fotos/hoteis/arrey-beach-hotel/luxury-triplo-2.jpg",
 suite3:"../../assets/fotos/hoteis/arrey-beach-hotel/suite-3.jpg",
 suite2:"../../assets/fotos/hoteis/arrey-beach-hotel/suite-2.jpg",
 suite4:"../../assets/fotos/hoteis/arrey-beach-hotel/suite-4.jpg",
 suite1:"../../assets/fotos/hoteis/arrey-beach-hotel/suite-1.jpg",
 suite5:"../../assets/fotos/hoteis/arrey-beach-hotel/suite-5.jpg",
 qt1:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-triplo-quenn-twin-1.jpg",
 qt3:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-triplo-quenn-twin-3.jpg",
 qt2:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-triplo-quenn-twin-2.jpg",
 sgl1:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-1.jpg",
 sgl5:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-5.jpg",
 sgl4:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-4.jpg",
 sgl3:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-3.jpg",
 sgl2:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-2.jpg",
 sgl6:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-single-6.jpg",
 tw1:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-twin-1.jpg",
 tw2:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-twin-2.jpg",
 tw3:"../../assets/fotos/hoteis/arrey-beach-hotel/superior-twin-3.jpg",
 lz2:"../../assets/fotos/hoteis/arrey-beach-hotel/area-de-lazer-2.jpg",
 lz3:"../../assets/fotos/hoteis/arrey-beach-hotel/area-de-lazer-3.jpg",
 lz1:"../../assets/fotos/hoteis/arrey-beach-hotel/area-de-lazer-1.jpg",
 cf1:"../../assets/fotos/hoteis/arrey-beach-hotel/cafe-da-manha-1.jpg",
 cf2:"../../assets/fotos/hoteis/arrey-beach-hotel/cafe-da-manha-2.jpg",
 rc1:"../../assets/fotos/hoteis/arrey-beach-hotel/recepcao-1.jpg",
 drink:"https://arreyhotels.com.br/wp-content/uploads/2025/10/arrey-beach-drink.jpg",
 lazer1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach2.jpg",
 lazer2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/beach5.jpg",
 lazer3:"https://arreyhotels.com.br/wp-content/uploads/2025/11/beach2.jpg",
 lazer4:"https://arreyhotels.com.br/wp-content/uploads/2025/11/beach4.jpg",
 lazer5:"https://arreyhotels.com.br/wp-content/uploads/2025/11/beach3.jpg",
 cafe1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-gastronomia1.jpg",
 cafe2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-gastronomia2.jpg",
 cafe3:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-gastronomia3.jpg",
 evento:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-evento.jpg",
 local1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-local1.jpg",
 local2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-local12jpg.jpg",
 tpl1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-TPL1.jpg",
 tpl2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-TPL2.jpg",
 tpl3:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-TPL3.jpg",
 single1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-superior-single.jpg",
 single2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-superior-single2.jpg",
 single3:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-superior-single3.jpg",
 twin:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-superior-DBL.jpg",
 banheiro:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-banheiro.jpg",
 queen1:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-Superior-TPL1.png",
 queen2:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-Superior-TPL2.png",
 queen3:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-Superior-TPL3.png",
 queen4:"https://arreyhotels.com.br/wp-content/uploads/2025/11/arrey-beach-Superior-TPL4.png"
};
;const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const media=n=>pictures[n];document.querySelectorAll('[data-pic]').forEach(img=>img.src=media(img.dataset.pic));
const modal=$('dialog'), content=$('#content');
function show(html,wide=false){
 modal.classList.toggle('wide',wide);modal.classList.remove('passeio');content.innerHTML=html;
 if(!modal.open)modal.showModal();
 modal.scrollTop=content.scrollTop=0;
}
function panel(title,html){show('<div class="panel"><small>Arrey Beach Hotel</small><h2>'+title+'</h2>'+html+'</div>')}
$('#close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
modal.onclose=()=>{if(!modal.open){content.replaceChildren();modal.className=''}};
$('#hamb').onclick=()=>{panel('Menu',all('nav a').map(a=>'<a class="row" href="'+a.hash+'">'+a.textContent+' <span>↗︎</span></a>').join(''));all('.panel a').forEach(a=>a.onclick=()=>modal.close())};
const scrollHeader=()=>$('header').classList.toggle('scrolled',scrollY>60);
addEventListener('scroll',scrollHeader);scrollHeader();
// Abertura: fotos que se alternam. Só entram na sequência depois de carregadas.
const abertura=['drink','lazer1','local1','lazer3'],TROCA=6500;
(()=>{
 const caixa=$('#slides'),prontas=[];let atual=-1;
 const mostra=k=>{prontas.forEach((im,j)=>{im.classList.toggle('sai',j===atual&&j!==k);im.classList.toggle('on',j===k)});atual=k};
 abertura.forEach(n=>{const im=new Image();im.alt='';im.onload=()=>{prontas.push(im);if(atual<0)requestAnimationFrame(()=>mostra(0))};im.src=media(n);caixa.append(im)});
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches)setInterval(()=>{if(prontas.length>1&&!document.hidden&&scrollY<innerHeight)mostra((atual+1)%prontas.length)},TROCA);
})();
const tour='https://kuula.co/share/collection/7M1Jx?logo=1&info=0&logosize=130&fs=1&vr=1&zoom=1&initload=0&thumbs=1&inst=pt';
$('#tour').onclick=()=>show('<iframe title="Tour virtual" allowfullscreen src="'+tour+'"></iframe><div class="row"><a href="'+tour+'" target="_blank" rel="noopener">Abrir visita em outra aba ↗︎</a></div>',true);
const origin='-2.899892,-41.690707';
$('#showMap').onclick=()=>$('.map').innerHTML='<iframe title="Localização do hotel" src="https://www.google.com/maps?q='+origin+'&output=embed"></iframe>';
const msg=t=>'https://wa.me/5586999961090?text='+encodeURIComponent(t);
all('.ask').forEach(a=>a.href=msg('Olá! Gostaria de fazer uma reserva no Arrey Beach Hotel.'));
const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
function dates(form){
 const a=form.querySelector('.chega'),b=form.querySelector('.sai');
 a.min=iso(new Date());if(a.value<a.min)a.value=a.min;
 a.onchange=()=>{if(!a.value)return;const t=new Date(a.value+'T12:00:00');t.setDate(t.getDate()+1);b.min=iso(t);if(b.value<b.min)b.value=b.min};a.onchange();
 const omni=v=>v.split('-').reverse().join(''); // a Omnibees recebe a data como DDMMAAAA
 form.onsubmit=()=>{a.min=iso(new Date());if(!form.reportValidity())return false;form.elements.CheckIn.value=omni(a.value);form.elements.CheckOut.value=omni(b.value);return true};
}
dates($('#booking'));
function book(quarto,pessoas){
 const base=$('#booking'),copy=base.cloneNode(true);copy.removeAttribute('id');copy.classList.remove('fora');
 copy.elements.ad.value=pessoas||base.elements.ad.value;
 panel(quarto||'Sua estadia','<p>'+(quarto?'Escolha as datas e confira a tarifa deste quarto na Omnibees.':'Confira os quartos e as tarifas disponíveis na Omnibees.')+'</p>');$('.panel').append(copy);dates(copy);
}
const hoteis=[['Arrey Gran Hotel','Teresina','arrey-gran-hotel'],['Arrey Fórmula Hotel','Teresina','arrey-formula-hotel'],['Arrey Executive Hotel','Teresina','arrey-executive-hotel'],['Arrey Express Hotel','Teresina','arrey-express-hotel'],['Arrey Rio Poty Hotel','Luís Correia','arrey-rio-poty-hotel'],['Arrey Boutique Hotel','Barra Grande','arrey-boutique-hotel'],['Arrey Express Hotel','Piracuruca','arrey-express-hotel-piracuruca'],['Arrey Fórmula Hotel','Itaueira','arrey-formula-hotel-itaueira'],['Arrey Fórmula Hotel','Uruçuí','arrey-formula-hotel-urucui'],['Arrey Express Hotel','Picos','arrey-express-hotel-picos']];
$('#rede').onclick=()=>panel('Nossos hotéis',hoteis.map(([n,c,u])=>'<a class="row" target="_blank" rel="noopener" href="https://arreyhotels.com.br/hotel/'+u+'/">'+n+'<em>'+c+' ↗︎</em></a>').join(''));
all('.reserve').forEach(b=>b.onclick=()=>book());
function viewer(list,i,label){
 show('<div class="viewer"><img alt=""><div class="row"><button aria-label="Anterior">←</button><span></span><button aria-label="Próxima">→</button></div></div>',true);
 function render(step){i=(i+step+list.length)%list.length;$('.viewer img').src=media(list[i]);$('.viewer img').alt=label+' '+(i+1);$('.viewer span').textContent=label+' · '+(i+1)+' / '+list.length}
 all('.viewer button').forEach((b,j)=>{b.onclick=()=>render(j?1:-1);b.hidden=list.length<2});render(0);
 let x;$('.viewer img').ontouchstart=e=>x=e.touches[0].clientX;$('.viewer img').ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)render(dx<0?1:-1)}
}
document.addEventListener('keydown',e=>{if($('.viewer')&&['ArrowLeft','ArrowRight'].includes(e.key))all('.viewer button')[+(e.key==='ArrowRight')].click()});
// Nome, fotos, hóspedes, texto
const rooms=[
 ['Luxo TPL',['luxo1','luxo4','luxo3','luxo2'],3,'Três camas de solteiro, varanda e vista para a piscina.'],
 ['Suíte',['suite3','suite2','suite4','suite1','suite5'],2,'Cama de casal, sala com sofá e decoração com o artesanato da região.'],
 ['Superior TPL Queen + Twin',['qt1','qt3','qt2'],3,'Uma cama queen e uma de solteiro, com vista para o pátio.'],
 ['Superior Single',['sgl1','sgl5','sgl4','sgl3','sgl2','sgl6'],1,'Cama de casal só para você, varanda e vista para o pátio.'],
 ['Superior Twin',['tw1','tw2','tw3'],2,'Um quarto para dois, com vista para o pátio.']
];
rooms.forEach(([title,pics,cabe,desc])=>{
 const el=document.createElement('article');el.className='room';
 el.innerHTML='<button class="frame"><img loading="lazy" src="'+media(pics[0])+'" alt="Quarto '+title+'"><span>Ver '+pics.length+' fotos ＋</span></button><small>20 m² &nbsp; · &nbsp; '+(cabe>1?'até '+cabe+' hóspedes':'1 hóspede')+'</small><h3>'+title+'</h3><p>'+desc+'</p><button class="link">Consultar disponibilidade ↗︎</button>';
 el.firstChild.onclick=()=>viewer(pics,0,title);el.lastChild.onclick=()=>book(title,cabe);$('#rooms').append(el)
});
// Nome, texto, fotos, botão [texto, link], miniaturas (true). Sem botão: deixe vazio. Para incluir fotos, acrescente o número na lista.
const experiences=[
 ['Lazer','Piscina, arena de areia, sala fitness, sala de jogos e playground, para adultos e crianças.',['lz2','lz3','lz1','lazer1','lazer2','lazer3','lazer4','lazer5'],null,true],
 ['Café da manhã regional','Tapiocas feitas na hora, frutas frescas e iguarias locais.',['cf1','cf2','cafe1','cafe2','cafe3'],null,true],
 ['Auditório','Espaço para até 70 pessoas, para reuniões corporativas, treinamentos e aulas de pós-graduação.',['evento'],['Falar sobre seu evento',msg('Olá! Gostaria de informações sobre eventos no auditório do Arrey Beach Hotel.')]]
];
experiences.forEach(([name,desc,pics,cta,mostra],i)=>{
 const el=document.createElement('details');el.name='experience';el.open=!i;
 el.innerHTML='<summary>'+name+'</summary>'+(desc?'<p>'+desc+'</p>':'')+(mostra?'<div class="minis'+(pics.length>7?' muitas':'')+'">'+pics.map((n,k)=>'<button aria-label="Ver foto '+(k+1)+' de '+name+'"><img src="'+media(n)+'" alt=""></button>').join('')+'</div>':'')+(cta?'<a class="link" target="_blank" rel="noopener" href="'+cta[1]+'">'+cta[0]+' ↗︎</a>':'');
 const minis=[...el.querySelectorAll('.minis button')];
 function select(k=0){ $('#expImage').src=media(pics[k]);$('#expImage').alt=name;$('#expPhoto').onclick=()=>viewer(pics,k,name);minis.forEach((b,n)=>b.setAttribute('aria-pressed',n===k)) }
 minis.forEach((b,k)=>b.onclick=()=>{select(k);if(innerWidth<=780)viewer(pics,k,name)});
 el.ontoggle=()=>{if(el.open)select()};if(!i)select();$('#accordion').append(el)
});
const photos=['lz2','cf1','luxo1','drink','suite3','lz3','sgl1','qt1','cf2','tw1']; // a 1ª e a 4ª aparecem em destaque
const focos={}; // enquadramento na grade, ex.: {lazer1:'50% 80%'}
photos.forEach((n,i)=>{const b=document.createElement('button');b.innerHTML='<img loading="lazy" style="object-position:'+(focos[n]||'50% 50%')+'" src="'+media(n)+'" alt="Ampliar foto '+(i+1)+' do hotel">';b.onclick=()=>viewer(photos,i,'Arrey Beach');$('#photos').append(b)});
// Horário aproximado pelo ângulo horário solar e equação do tempo, UTC−3.
function sunset(){
 const day=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Fortaleza'}),n=(Date.parse(day)-Date.parse(day.slice(0,4)+'-01-01'))/864e5;
 const r=Math.PI/180,g=2*Math.PI*n/365,lat=-2.899892*r;
 const eq=229.18*(.000075+.001868*Math.cos(g)-.032077*Math.sin(g)-.014615*Math.cos(2*g)-.040849*Math.sin(2*g));
 const dec=.006918-.399912*Math.cos(g)+.070257*Math.sin(g)-.006758*Math.cos(2*g)+.000907*Math.sin(2*g)-.002697*Math.cos(3*g)+.00148*Math.sin(3*g);
 const angle=Math.acos(Math.cos(90.833*r)/Math.cos(lat)/Math.cos(dec)-Math.tan(lat)*Math.tan(dec))/r;
 const minutes=Math.round(720+4*(41.690707+angle)-eq-180);
 return Math.floor(minutes/60)+'h'+String(minutes%60).padStart(2,'0')
}
$('#sun').textContent='Pôr do sol hoje por volta das '+sunset()+' (hora local).';
