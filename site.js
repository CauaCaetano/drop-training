const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// vídeos tocam só enquanto aparecem
const PV=new IntersectionObserver(L=>L.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.v;v.play().catch(()=>{})}else v.pause()}),{rootMargin:'120px'});$$('[data-v]').forEach(v=>PV.observe(v));
// entrada: a porta sobe e a câmera passa pelo vão até a parede de dentro
const F=$('.fora');if(F){const A=F.querySelector('.rua'),V=A.querySelector('.vao img'),L=$('.placa'),N=$('section.ini'),E=F.parentNode,calma=matchMedia('(prefers-reduced-motion:reduce)').matches;let k,ox,oy,S,w,h,pd;
 const cl=x=>Math.max(0,Math.min(1,x)),su=x=>x*x*(3-2*x);
 const mede=()=>{w=F.clientWidth;h=F.clientHeight;k=Math.max(w/1600,h/1200);ox=Math.min(0,Math.max(w-1600*k,w/2-795*k));oy=Math.min(0,Math.max(h-1200*k,h*.77-941*k));S=Math.max(w/(416*k),h/(236*k))*1.06;anda()};
 const anda=()=>{const p=calma?0:cl(-E.getBoundingClientRect().top/(h*1.7)),a=su(cl(p/.5)),z=su(cl((p-.28)/.72)),s=k*S**z,cx=ox+796*k,cy=oy+817*k,x=cx+(w/2-cx)*z,y=cy+(h/2-cy)*z;
  A.style.visibility='inherit';A.style.transform=`translate(${x-796*s}px,${y-817*s}px) scale(${s})`;V.style.transform=`translateY(${-102*a}%)`;const y0=E.getBoundingClientRect().top;L.style.transform=y0>0?`translateY(${-y0}px)`:`translateY(${cl(p/.12)*110}%)`;F.style.visibility=p>=1?'hidden':'';if(p>.6||calma)N.classList.remove('espera')};
 if(!calma)N.classList.add('espera');addEventListener('scroll',()=>{if(!pd)pd=requestAnimationFrame(()=>{pd=0;anda()})},{passive:true});addEventListener('resize',mede);mede()}
// fotos abrem grandes
const D=$('.amplia');D.onclick=()=>D.close();D.onclose=()=>document.activeElement.blur();
for(const i of $$('[data-abre]')){i.tabIndex=0;i.setAttribute('role','button');const a=()=>{const g=D.querySelector('img');g.src=i.src;g.alt=i.alt;D.showModal()};i.onclick=a;i.onkeydown=e=>{if(e.key=='Enter'||e.key==' '){e.preventDefault();a()}}}
// o som só entra quando a pessoa pede: o vídeo volta ao começo, o outro fica mudo e aparece o volume
const CT=$$('.ctl').map(c=>({c,b:c.querySelector('.som'),r:c.querySelector('input'),v:c.parentNode.querySelector('video')}));let vol=.8;
const pinta=(o,liga)=>{o.v.muted=!liga;o.v.volume=vol;o.c.classList.toggle('aberto',liga);o.b.setAttribute('aria-pressed',liga);o.b.setAttribute('aria-label',liga?'Desligar o som':'Ligar o som');o.r.value=vol*100;o.r.style.setProperty('--q',vol*100+'%')};
for(const o of CT){o.v.volume=.8;if(Math.abs(o.v.volume-.8)>.01)o.c.classList.add('fixo');
 o.b.onclick=()=>{const liga=o.v.muted;if(liga&&vol<.05)vol=.8;for(const p of CT)if(p!=o)pinta(p,false);if(liga){if(!o.v.src)o.v.src=o.v.dataset.v;o.v.currentTime=0}pinta(o,liga);o.v.play().catch(()=>{})};
 o.r.oninput=()=>{vol=o.r.value/100;pinta(o,vol>0)}}
// unidade e hora vão prontas para o WhatsApp certo
const M=$('#marca');if(M){const Z={1:['5516992258977','no circuito da Unidade 1'],2:['5516993688060','de musculação na Unidade 2']};let u=location.hash=='#hora2'?2:1,h='18h';
 const mostra=()=>{$$('.qual button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.u==u));$$('.hs button').forEach(b=>b.setAttribute('aria-pressed',b.textContent==h));M.textContent=`Marcar aula das ${h}`;M.href=`https://wa.me/${Z[u][0]}?text=`+encodeURIComponent(`Oi! Quero marcar uma aula ${Z[u][1]}, às ${h}.`)};
 $$('.qual button').forEach(b=>b.onclick=()=>{u=+b.dataset.u;mostra()});$$('.hs button').forEach(b=>b.onclick=()=>{h=b.textContent;mostra()});mostra();
 if(/^#hora[12]$/.test(location.hash))addEventListener('load',()=>$('#hora').scrollIntoView())}
