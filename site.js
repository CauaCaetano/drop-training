const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],M=$('#maq'),Z='5516993688060',zap=t=>`https://wa.me/${Z}?text=${encodeURIComponent(t)}`;
for(const a of $$('[data-zap]')){a.href=zap(a.dataset.zap);a.target='_blank';a.rel='noopener'}
// cada foto ganha dois mosquetões presos no cabo
for(const f of $$('.pend'))for(const x of [.1,.9]){const g=document.createElement('span');g.className='gan';g.dataset.x=x;g.innerHTML='<i></i><img src="arte/mosquetao.webp?v=a4a332b1" alt="">';f.append(g)}
const nos=['n0','r1','r2','r3','r4','r5','r6','r7','r8','r9'].map(i=>$('#'+i)),cabos=nos.map(()=>{const c=document.createElement('i');c.className='cabo';M.append(c);return c});
const pos=e=>{const r=e.getBoundingClientRect(),m=M.getBoundingClientRect();return{x:r.left-m.left+r.width/2,y:r.top-m.top+r.height/2,r:e.classList.contains('rol')?e.offsetWidth/2-4:0}};
const estica=(c,a,b)=>{const L=Math.hypot(b.x-a.x,b.y-a.y);c.style.width=L+'px';c.style.left=a.x+'px';c.style.top=a.y-4.5+'px';c.style.transform=`rotate(${Math.atan2(b.y-a.y,b.x-a.x)}rad)`};
function arma(){pino();const P=nos.map(pos),T=[];
 for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],vert=Math.abs(b.x-a.x)<innerWidth*.25,d=Math.sign(b.x-a.x)||1;let p,q;
  if(vert){const lado=a.x>innerWidth/2?1:-1;p={x:a.x+lado*a.r,y:a.y};q={x:b.x+lado*b.r,y:b.y}}else{p={x:a.x,y:a.y-a.r};q={x:b.x,y:b.y-b.r}}
  T[i]=[p,q];estica(cabos[i],p,q)}
 const f=P[9],n=pos($('#n9'));estica(cabos[9],{x:n.x,y:f.y},{x:n.x,y:n.y});
 for(const g of $$('.gan')){const F=g.parentNode,t=T[+F.dataset.c],r=F.getBoundingClientRect(),m=M.getBoundingClientRect(),fl=r.left-m.left,fo=innerWidth>760?$('#r1').offsetWidth/2+18:34,e0=Math.min(t[0].x,t[1].x)+fo,e1=Math.max(t[0].x,t[1].x)-fo,x=Math.min(e1,Math.max(e0,fl+r.width*g.dataset.x));g.style.left=x-fl-13+'px';const y=t[0].y+(t[1].y-t[0].y)*(x-t[0].x)/(t[1].x-t[0].x),h=r.top-m.top-y-46;const i=g.firstChild;if(h>4){i.style.display='block';i.style.width=h+'px'}else i.style.display='none'}}
// a página é a máquina: rolou, o cabo corre e a roldana gira
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;let e=0;
addEventListener('scroll',()=>{if(calmo||e)return;e=requestAnimationFrame(()=>{e=0;M.style.setProperty('--g',scrollY*.45+'deg');M.style.setProperty('--x',scrollY*.35+'px')})},{passive:true});
// toca em qualquer ponto da placa, o pino vai para ela e os horários aparecem ao lado
const PL=$$('.pl'),pin=$('.pino'),cx=$('.hs');let sel=6,min=18*60;
const diz=m=>`${m/60|0}h${m%60||''}`;
function pino(){const w=PL[0].offsetHeight*.55,t=$('.topo');t.style.setProperty('--s',-w+'px');PL.forEach((p,i)=>{p.style.setProperty('--s',i<=sel?-w+'px':'0px');p.setAttribute('aria-checked',i==sel);p.tabIndex=i==sel?0:-1});
 const p=PL[sel];pin.style.setProperty('--p',p.offsetTop+p.offsetHeight*.5-w-pin.offsetHeight*.265+'px');$('#n9').style.top=t.offsetTop+t.offsetHeight*.3-w+'px'}
function horas(){cx.replaceChildren(...[0,30,60,90].map(k=>{const m=(5+sel*2)*60+k,b=document.createElement('button');b.type='button';b.textContent=diz(m);b.setAttribute('aria-pressed',m==min);b.onclick=()=>{min=m;horas();cx.children[k/30].focus()};return b}));
 const a=$('#marca');a.textContent='Marcar aula das '+diz(min);a.href=zap(`Oi! Quero marcar uma aula na Drop às ${diz(min)}.`);a.target='_blank';a.rel='noopener'}
const vai=i=>{sel=i;min=(5+i*2)*60;pino();horas()};
PL.forEach((p,i)=>{p.onclick=()=>vai(i);p.onkeydown=k=>{const d={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[k.key];if(d){k.preventDefault();vai((sel+d+PL.length)%PL.length);PL[sel].focus()}}});horas();
new ResizeObserver(arma).observe(M);addEventListener('load',arma);document.fonts.ready.then(arma);arma();
const D=$('.amplia'),I=D.querySelector('img');for(const f of $$('[data-abre]')){f.tabIndex=0;f.role='button';const v=()=>{I.src=f.currentSrc||f.src;I.alt=f.alt;D.showModal()};f.onclick=v;f.onkeydown=k=>{if(k.key=='Enter'||k.key==' '){k.preventDefault();v()}}}D.onclick=()=>D.close();
const PV=new IntersectionObserver(L=>{for(const{target:v,isIntersecting:i}of L){if(i&&!calmo){if(!v.src)v.src=v.dataset.v;v.play().catch(()=>{})}else v.pause()}},{rootMargin:'120px'});for(const v of $$('[data-v]')){v.muted=true;PV.observe(v)}
// o som só entra quando a pessoa pede: o vídeo volta ao começo e o outro fica mudo
const SO=$$('.som'),som=(b,liga)=>{const v=b.parentNode.querySelector('video');v.muted=!liga;b.setAttribute('aria-pressed',liga);b.setAttribute('aria-label',liga?'Desligar o som':'Ligar o som');return v};
for(const b of SO)b.onclick=()=>{const liga=b.getAttribute('aria-pressed')!='true';for(const o of SO)if(o!=b)som(o,false);const v=som(b,liga);if(liga){if(!v.src)v.src=v.dataset.v;v.currentTime=0}v.play().catch(()=>{})};
