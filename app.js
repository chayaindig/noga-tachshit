const V='?v=e68f1ff1';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const P=60,SC=8,N=P*SC+1,calm=matchMedia('(prefers-reduced-motion:reduce)').matches; // SC scenes, P frames each, all moving down
$$('h1,h2,p').forEach(e=>{const n=[...e.childNodes].reverse().find(n=>n.nodeType==3&&n.data.trim());if(n&&n.data.trim().split(/\s+/).length>3)n.data=n.data.replace(/\s+(\S+)\s*$/,' $1')});
const film=$('.film'),cv=$('canvas'),cx=cv.getContext('2d');
const stage=$('.stage');
// phone: calm floor colours under the picture, written by forge/floor.py
const FLOOR='dad3c5dbd4c7d2cbbcd8d1c3c7beaed5cec0bcb1a0d5cdbfb7a895d7cec0b8a892dacfc0c0af99dacebcc7b7a2d8cab6c7b7a1d6c6b1c2b19ad6c6b0bfae98d9cab5c1b19cddcfbac3b5a0ded1bec4b6a3ded2c0c5b7a4ded2c0c5b7a4ded2c0c5b7a4ded2c0c4b7a3ded2c0c4b7a3ded2c0c4b7a3ded2bfc4b7a3ded2bfc4b7a3ded2bfc4b7a3ded2bfc5b7a4ded2bfc7b9a5ded2bfc6b9a4dacebab8ab96c6baa6908571988d7c5751435b54482f2c232f2d252e2a2027251d4c3f2e393023614d3651412e523f2a5d4d392f2518584c3d17130d4b453b0f0e0a44413910100c44403917171344403a20201c413e39272622403c36302a24484037433429584a3c573f2d604f3d5d422d5c4c3c573e2a54473b4d37264f453a4332244d443a3d2f234a4339382d22474038322a21413c342e29203d3931312c24423d363b372e4e494149453d5b564f55524a6b675f5b57507c776f5c58508a857c5d584f948e84615b50999287655d529b94896860559c958b6a63599d978d6b665d9a958d6a665f918d8667625a88847e60594e878179574e408c84784a413391887b3d3629938b7e383127968d813a3328988e813c342a988e803d352b988d7f40382d938879474034857a6c554d40766c5d6e65557d74638d83719c9381a79c89bdb4a1b6aa95d2c7b3beb09adacfb9c2b49fded2bdc4b7a2ded3bfc4b7a3ded2bec5b8a4dcd0bcc4b6a2d9ccb7beb09bd3c4adb5a590cbb9a1af9e89c5b297b3a38ec5b194bdad98cab598c4b39cceb99cc3b197cdb89bbba78cc9b497b39f83c4af93ae9a80c0ab8f';
const tint=(i,k)=>{const f=Math.min(95.999,i/5),n=f|0,u=f-n;return 'rgb('+[0,2,4].map(c=>{const g=q=>parseInt(FLOOR.substr((q*2+k)*6+c,2),16);return Math.round(g(n)*(1-u)+g(n+1)*u)})+')'};
const caps=$$('.cap').map(e=>({e,a:+e.dataset.a,b:+e.dataset.b}));
let tall,fr=[],gen=0,cur=0,last=-1,raf=0;
const near=i=>{for(let d=0;d<N;d++){if(fr[i-d]?.ok)return i-d;if(fr[i+d]?.ok)return i+d}return -1};
// a coarse film first so it scrubs right away, then always the frames just ahead of the viewer. the opening clip gets the line to itself
let quick,miss=false;const qc=document.createElement('canvas'),qx=qc.getContext('2d');let open1=false;const step=navigator.connection?.saveData?2:1;
function load(){const g=++gen;fr=[];last=-1;const dir=tall?'film-m/':'film/',left=new Set(),q=[0];for(let i=0;i<N;i+=step)left.add(i);for(const st of[20,10])for(let i=0;i<N;i+=st)q.push(i);
 const pick=()=>{while(q.length){const i=q.shift();if(left.has(i))return i}const c=Math.round(goal());for(let d=0;d<N;d++){if(left.has(c+d))return c+d;if(d<N/4&&left.has(c-d*4))return c-d*4}return -1};
 const next=()=>{if(g!=gen)return;const i=pick();if(i<0)return;left.delete(i);const m=new Image();m.decoding='async';m.onload=()=>{if(g!=gen)return;m.ok=1;if(Math.abs(i-cur)<24){last=-1;kick()}next()};m.onerror=next;m.src=dir+String(i).padStart(3,'0')+'.webp'+V;fr[i]=m};
 next();quick=new Image();quick.onload=()=>{last=-1;kick()};quick.src=(tall?'img/quick-m.webp':'img/quick.webp')+V;const rest=()=>{if(g==gen)for(let k=0;k<11;k++)next()};open1?rest():addEventListener('noga-open',rest,{once:true})}
function size(){const t=innerWidth<=innerHeight;const d=Math.min(devicePixelRatio||1,2);const w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);
 // the address bar of a phone fires resize all the time. touch the canvas only when its own size really changed
 if(w===cv.width&&h===cv.height&&t===tall)return;cv.width=w;cv.height=h;if(t!==tall){tall=t;load()}last=-1;draw();kick()}
const goal=()=>{const r=film.getBoundingClientRect();return Math.max(0,Math.min(1,-r.top/(r.height-stage.offsetHeight)))*(N-1)};
function draw(){const want=Math.round(cur),n=near(want),far=n<0?999:Math.abs(n-want),s=Math.round(want/10);let m,i,nw,nh,at;
 if(far>5&&far>Math.abs(s*10-want)&&quick?.complete&&quick.naturalWidth){i='q'+s;at=s*10;miss=false;if(i===last)return;nw=quick.naturalWidth/7;nh=quick.naturalHeight/7;qc.width=nw;qc.height=nh;qx.drawImage(quick,s%7*nw,(s/7|0)*nh,nw,nh,0,0,nw,nh);m=qc}
 else{miss=far>12;if(n<0)return;i=at=n;if(i===last)return;m=fr[n];nw=m.naturalWidth;nh=m.naturalHeight}
 last=i;const W=cv.width,H=cv.height;cx.imageSmoothingQuality='high';
 if(!tall){const s=Math.max(W/nw,H/nh),w=nw*s,h=nh*s;cx.drawImage(m,(W-w)*.4,(H-h)/2,w,h);return}
 // phone: the picture keeps its full width, its floor continues softly below it
 const h=Math.round(W/nw*nh),y=Math.round(h*.78),n2=48,g=cx.createLinearGradient(0,0,W,0);g.addColorStop(.1,tint(at,0));g.addColorStop(.9,tint(at,1));
 cx.drawImage(m,0,0,W,h);cx.fillStyle=g;for(let k=0;k<n2;k++){const u=(k+1)/n2,a=y+Math.round((h-y)*k/n2),b=y+Math.round((h-y)*(k+1)/n2);cx.globalAlpha=u*u*(3-2*u);cx.fillRect(0,a,W,b-a)}cx.globalAlpha=1;cx.fillRect(0,h,W,H-h)}
function tick(){raf=0;const g=goal();cur+=(g-cur)*(calm?1:.12);if(Math.abs(g-cur)<.05)cur=g;draw();const t=cur/P;
 for(const c of caps){const o=miss?0:Math.max(0,Math.min(1,(t-c.a)/.1,(c.b-t)/.1));c.e.style.opacity=o;c.e.style.visibility=o>.01?'visible':'hidden';
  // words ride up with the picture while the camera goes down
  if(!calm)c.e.style.setProperty('--dy',(t-c.a<.1?(1-o)*9:c.b-t<.1?(o-1)*9:0)+'svh')}
 if(cur!=g)kick()}
const kick=()=>{raf||(raf=requestAnimationFrame(tick))};
addEventListener('scroll',kick,{passive:true});addEventListener('resize',size);size();
$('.spin button').onclick=()=>scrollTo({top:film.offsetTop+(film.offsetHeight-stage.offsetHeight)*1.5/SC,behavior:calm?'instant':'smooth'});
// the drawer: press a piece and it turns into its next life, film first, then the sharp still
const ans=$('.answer'),pan=$('.pan'),picks=$$('.pan button'),tv=$('.pan video'),now=$('.now'),back=$('.back'),next=$('.next'),ask=ans.textContent;let run=0,from;
const url=(k,e)=>`img/turn-${k}${tall?'-m':''}.${e}${V}`,say=$('.say'),show=n=>{if(n==run){now.classList.add('on');say.classList.remove('wait')}};
picks.forEach(b=>{const hit=document.createElement('i');hit.className='hit';hit.style.cssText=b.style.cssText;b.before(hit);hit.onclick=()=>b.click();
 b.onclick=()=>{const n=++run,k=b.dataset.k;from=b;now.classList.remove('on');now.src=url(k,'webp');now.alt=b.dataset.alt;pan.classList.add('turned');ans.textContent=b.dataset.to;next.hidden=false;back.focus({preventScroll:true});
  if(calm)return show(n);say.classList.add('wait');tv.ontimeupdate=()=>n==run&&tv.currentTime>3.5&&say.classList.remove('wait');tv.classList.remove("on");tv.src=url(k,'mp4');tv.playbackRate=1.25;tv.onplaying=()=>n==run&&tv.classList.add('on');tv.onended=tv.onerror=()=>show(n);tv.play().catch(()=>show(n));setTimeout(()=>tv.classList.contains('on')||show(n),4000)}});
back.onclick=()=>{run++;say.classList.remove('wait');tv.pause();tv.classList.remove('on');now.classList.remove('on');now.alt='';pan.classList.remove('turned');ans.textContent=ask;next.hidden=true;from?.focus({preventScroll:true})};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();for(const b of picks){new Image().src=url(b.dataset.k,'webp');if(!calm)fetch(url(b.dataset.k,'mp4')).catch(()=>{})}}},{rootMargin:'100%'}).observe(pan);
// opening: the ring rolls over the letters into its place, then the scroll film takes over from the same picture
const go=()=>{if(!open1){open1=true;dispatchEvent(new Event('noga-open'))}};setTimeout(go,2500);addEventListener('scroll',go,{once:true,passive:true});if(calm||scrollY>=20)go();
const roll=$('.roll');if(!calm&&scrollY<20){roll.src=(tall?'img/roll-m.mp4':'img/roll.mp4')+V;roll.poster=(tall?'img/roll-m.webp':'img/roll.webp')+V;roll.oncanplaythrough=go;roll.addEventListener('error',go);roll.classList.add('on');roll.onended=roll.onerror=()=>roll.classList.remove('on');roll.play().catch(()=>roll.classList.remove('on'));addEventListener('scroll',()=>roll.classList.remove('on'),{once:true,passive:true})}

// contact links: write the real addresses here. an empty one explains itself instead of going nowhere
const LINKS={wa:'https://wa.me/972544521171?text=%D7%94%D7%99%D7%99%20%D7%97%D7%99%D7%94%2C%20%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%20%D7%A0%D7%92%D7%94%2C%20%D7%AA%D7%9B%D7%A9%D7%99%D7%98%20%D7%A2%D7%9D%20%D7%A2%D7%91%D7%A8',mail:'mailto:chayaindig@gmail.com?subject=%D7%94%D7%92%D7%A2%D7%AA%D7%99%20%D7%9E%D7%94%D7%90%D7%AA%D7%A8%20%D7%A9%D7%9C%20%D7%A0%D7%92%D7%94',ig:'https://www.instagram.com/chayaindig/',fb:'https://www.facebook.com/profile.php?id=61571689045193'},NAMES={wa:'הוואטסאפ',mail:'המייל',ig:'האינסטגרם',fb:'הפייסבוק'};
$$('[data-l]').forEach(a=>{const k=a.dataset.l;if(LINKS[k]){a.href=LINKS[k];if(k!='mail'){a.target='_blank';a.rel='noopener'}return}
 a.onclick=e=>{e.preventDefault();$$('.note').forEach(n=>n.textContent='');a.closest('section,nav').querySelector('.note').textContent=`כאן ייפתח ${NAMES[k]} של נגה, ברגע שהמותג יצא מהסיפור.`}});
