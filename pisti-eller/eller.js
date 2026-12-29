/* Pişti elleri (deneme): kartı tutan, atan, toplayan ve dağıtan eller. Çizimler SVG; renkler karakterin teninden ve giysisinden. */
window.EL=(()=>{
/* [ten, gölge, açık, kol, kol koyusu, manşet, oje] */
const TEN={a:['#f2b48a','#c87f58','#ffcfae'],b:['#ffd0b3','#dd9a7c','#ffe4d3'],c:['#e2a274','#b06f47','#f3bd95'],d:['#8a5534','#5d351e','#a86d47'],e:['#e9b795','#bb8260','#f8d2b8']},
REN={mert:['a','#2b3147','#1c2133','#f4efe6'],ece:['b','#f0509a','#c22f75','#ff8fc0','#e8307c'],can:['c','#3d6db5','#294f8b','#f4efe6'],zeynep:['b','#f3e6c4','#cfb98a','#fff8e4','#e0563a'],kaan:['d','#1f8a4c','#136335','#e23a3a'],selin:['b','#f4f2f6','#c4bfd0','#ffc6d9','#d6263f'],elif:['a','#6a4fd0','#4a34a0','#f0c040','#8d5fe0'],defne:['c','#2b2a44','#1a192d','#ff4f8f','#7a30c8'],nermin:['b','#7d2560','#591742','#f5ede2','#c81f3d'],cemal:['c','#5c5f66','#42454b','#e4ecf2'],riza:['a','#7c1f26','#591318','#f5ede2']};
/* parmak: önce koyu kenar, üstüne ten; üst üste gelince aralarında çizgi kalır */
const P=(d,w)=>`<path d="${d}" stroke="var(--g)" stroke-width="${w+5}"/><path d="${d}" stroke="var(--t)" stroke-width="${w}"/>`,
isik=(d,w)=>`<path d="${d}" stroke="var(--i)" stroke-width="${w}" opacity=".6"/>`,
tir=(x,y,r,w=13,h=17)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${w/2.1}" fill="var(--o)"/><path d="M${-w/4} ${-h/4}v${h/3}" stroke="#fff" stroke-width="2" opacity=".55"/></g>`,
kivrim=(x,y,r,w=12)=>`<path transform="translate(${x} ${y}) rotate(${r})" d="M${-w/2} 0q${w/2} 4 ${w} 0" stroke="var(--g)" stroke-width="2.2" opacity=".55"/>`,
kol=`<path d="M52 268L28 1000H172L148 268Z" fill="var(--k)"/><path d="M122 268L136 1000H172L148 268Z" fill="var(--kk)" opacity=".75"/><path d="M70 300q14 10 34 8M66 330q20 12 46 8" stroke="var(--kk)" stroke-width="3" opacity=".6"/>`,
mans=`<rect x="46" y="250" width="108" height="27" rx="10" fill="var(--m)"/><path d="M124 250h20a10 10 0 0 1 10 10v7a10 10 0 0 1-10 10h-20z" fill="#000" opacity=".13"/>`,
sirt=`<path d="M64 262C62 232 50 206 54 168C58 144 142 144 150 174C154 206 138 232 136 262Z" fill="var(--t)" stroke="var(--g)" stroke-width="2.5"/>`,
ortu=`<path d="M57 178C62 150 140 150 147 182C148 208 134 232 133 258H67C65 232 55 208 57 178Z" fill="var(--t)"/><path d="M128 172C146 196 130 232 131 258H112C118 226 130 202 128 172Z" fill="var(--g)" opacity=".25"/>`,
bog=(L)=>L.map(([x,y])=>`<path d="M${x-7} ${y}q7-5 14 0" stroke="var(--g)" stroke-width="2.4" opacity=".6"/>`).join('');
const POZ={
/* kartı iki parmak ve başparmakla tutan el, sırttan */
at:kol+P('M70 218C46 200 40 172 58 132',25)+isik('M52 176Q51 160 58 142',5)+sirt+P('M143 184C150 160 149 146 141 134',21)+P('M124 172C130 142 128 124 121 114',25)+P('M100 166C103 128 103 96 101 66',26)+P('M76 172C74 132 78 104 83 76',25)+tir(82,75,8)+tir(101,64,0)+kivrim(76,112,6)+kivrim(102,104,0)+isik('M69 150Q70 120 75 98',5)+isik('M94 146Q96 114 94 90',5)+ortu+bog([[76,172],[101,166],[124,173]]),
/* düz avuç: kartları toplarken */
duz:kol+P('M72 224C44 206 28 178 24 148',25)+tir(23,143,-8,12,15)+isik('M34 190Q24 172 21 160',5)+sirt+P('M142 186C152 158 158 136 161 114',21)+P('M123 172C130 134 133 104 134 78',25)+P('M99 166C99 124 98 92 97 60',26)+P('M75 172C68 134 64 106 62 82',25)+tir(61,80,-5)+tir(97,57,0)+tir(134,75,3)+tir(161,111,10,11,15)+kivrim(68,120,-6)+kivrim(98,104,0)+kivrim(131,116,4)+isik('M65 144Q59 116 57 100',5)+isik('M91 142Q90 112 89 84',5)+ortu+bog([[76,172],[100,166],[123,173],[141,186]]),
/* karşımdaki oyuncunun yelpaze tutan eli: el sırtı ve parmaklar kartların önünde */
tut:kol+sirt+P('M142 188C154 172 160 158 164 142',21)+P('M123 174C131 150 136 134 139 118',25)+P('M99 168C99 142 98 122 98 104',26)+P('M75 174C67 152 61 136 57 122',25)+tir(56,120,-14)+tir(98,101,0)+tir(140,115,12)+tir(165,139,16,11,15)+isik('M66 160Q59 146 54 136',5)+isik('M91 152Q90 134 90 124',5)+ortu+bog([[76,176],[100,170],[123,177],[141,190]]),
/* benim elim: avuç kartların arkasında… */
avuc:kol+`<path d="M62 262C58 226 34 200 40 150C46 110 158 108 164 154C168 200 142 226 138 262Z" fill="var(--t)" stroke="var(--g)" stroke-width="2.5"/><path d="M146 150C162 196 130 226 133 260H112C120 222 146 200 146 150Z" fill="var(--g)" opacity=".28"/><path d="M78 250q22 9 46 0" stroke="var(--g)" stroke-width="2.4" opacity=".6"/>`,
/* …başparmak önde */
bas:`<path d="M52 250C28 218 34 186 60 166C84 176 96 206 88 250Z" fill="var(--t)"/>`+P('M62 214C62 180 78 152 104 128',29)+`<path d="M48 236C40 214 46 192 58 180L82 196C84 216 82 236 74 252Z" fill="var(--t)"/>`+tir(103,128,42,16,21)+isik('M56 190Q66 162 86 142',6)+`<path d="M78 172q8 1 12 8" stroke="var(--g)" stroke-width="2.4" opacity=".55"/><path d="M84 200C88 222 84 240 76 254" stroke="var(--g)" stroke-width="2.6" opacity=".5"/>`};
const el=(poz,av)=>{const r=REN[(av||'a_mert').slice(2)]||REN.mert,t=TEN[r[0]],d=document.createElement('div');d.className='elr';d.style.cssText=`--t:${t[0]};--g:${t[1]};--i:${t[2]};--k:${r[1]};--kk:${r[2]};--m:${r[3]};--o:${r[4]||t[2]}`;
 d.innerHTML=poz.map(p=>`<svg class="p_${p}" viewBox="0 0 200 640" fill="none" stroke-linecap="round" stroke-linejoin="round">${POZ[p]}${p=='bas'?'':mans}</svg>`).join('');return d};


/* ---- oynayan el ---- parmaklar sayıyla tanımlı, bir pozdan öbürüne bükülerek geçer.
Her parmak: kök, iki denetim noktası, uç. Sıra: başparmak, serçe, yüzük, orta, işaret. tir: tırnak görünürlüğü */
const KAL=[25,21,25,26,25],PZ={
tut:{p:[[70,218,46,200,42,172,64,128],[143,184,150,160,149,146,141,134],[124,172,130,142,128,124,121,114],[100,166,103,128,103,96,100,68],[76,172,74,132,78,104,84,78]],t:[0,0,0,1,1]},
birak:{p:[[70,220,42,204,26,178,28,142],[143,184,154,160,158,142,157,124],[124,172,134,140,137,114,136,94],[100,166,102,126,103,92,104,60],[75,172,66,132,63,102,62,74]],t:[1,.6,.8,1,1]},
duz:{p:[[72,224,44,206,26,178,20,148],[142,186,154,158,161,136,166,112],[123,172,131,134,135,104,137,78],[99,166,99,124,98,92,97,60],[75,172,67,134,62,106,59,82]],t:[1,1,1,1,1]},
kavra:{p:[[72,222,48,206,42,182,56,156],[142,186,150,166,152,152,148,140],[123,172,129,146,129,124,126,108],[99,166,99,136,98,112,98,92],[75,172,69,144,69,122,74,106]],t:[1,1,1,1,1]}};
let sy=0;
const NUM=(d,i,s)=>d.slice(0,8).map(v=>v.toFixed(1)),yol=d=>{const a=NUM(d);return`M${a[0]} ${a[1]}C${a.slice(2).join(' ')}`};
const parmak=i=>`<g data-p="${i}"><path stroke="var(--g)" stroke-width="${KAL[i]+5}"/><path stroke="var(--t)" stroke-width="${KAL[i]}"/><path stroke="var(--i)" stroke-width="5" opacity=".5"/><path class="kv" stroke="var(--g)" stroke-width="2.2" opacity=".5" d="M-6 0q6 4 12 0"/><g class="tr"><rect x="-6.5" y="-6" width="13" height="16" rx="6" fill="var(--o)"/><path d="M-3-2v5" stroke="#fff" stroke-width="2" opacity=".55"/></g></g>`;
const OYNA=kol+sirt+[1,2,3,4].map(parmak).join('')+ortu+bog([[76,172],[101,166],[124,173],[142,186]])+mans;
/* pozu çiz. d: 5x8 sayı, t: tırnaklar */
function ciz(h,d,t){for(let i=0;i<5;i++){const q=d[i],g=h.pr[i],y=yol(q);for(const e of g){const c=e.children;c[0].setAttribute('d',y);c[1].setAttribute('d',y);if(c.length<3)continue;const a=Math.atan2(q[6]-q[4],q[5]-q[7])*57.3,L=[-5,-4,-5,-5.5,-5][i];
  c[2].setAttribute('d',`M${(q[0]*.42+q[2]*.58+L).toFixed(1)} ${(q[1]*.42+q[3]*.58).toFixed(1)}Q${(q[4]+L).toFixed(1)} ${(q[5]+4).toFixed(1)} ${(q[4]*.4+q[6]*.6+L).toFixed(1)} ${(q[5]*.4+q[7]*.6+10).toFixed(1)}`);
  const m=[(q[2]*.45+q[4]*.55),(q[3]*.45+q[5]*.55)];c[3].setAttribute('transform',`translate(${m[0].toFixed(1)} ${m[1].toFixed(1)}) rotate(${a.toFixed(0)})`);c[4].setAttribute('transform',`translate(${q[6].toFixed(1)} ${q[7].toFixed(1)}) rotate(${a.toFixed(1)})`);c[4].setAttribute('opacity',t[i].toFixed(2))}}h.d=d;h.t=t}
function buk(h,ad,ms=120){const p=PZ[ad],a=h.d,at_=h.t,n=h.bn=(h.bn||0)+1,t0=performance.now();if(h.ad==ad)return;h.ad=ad;if(!ms||!a)return ciz(h,p.p,p.t);const f=()=>{if(h.bn!=n)return;let u=Math.min(1,(performance.now()-t0)/ms);const e=u*u*(3-2*u);ciz(h,a.map((r,i)=>r.map((v,j)=>v+(p.p[i][j]-v)*e)),at_.map((v,i)=>v+(p.t[i]-v)*e));if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---- hareket ---- G: yerleşim, b: ben. Bütün noktalar masa koordinatı. Kol omuzdan döner: el nereye uzanırsa açı ona göre çıkar */
const KY='cubic-bezier(.25,.9,.35,1)',UZ=170,AT=330,GEL=UZ+AT-300,ADIM=88,VAR=170,UC=390;
let D=null;
const koy=(e,x,y,r,ms=0,ky=KY)=>{e.style.transition=ms?`transform ${ms}ms ${ky}`:'none';e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r}deg)`;if(!ms)void e.offsetWidth};
const sonra=(f,ms)=>{const d=D;setTimeout(()=>{if(D===d)f()},ms)},yon=o=>o==D.b?1:-1,don=o=>o==D.b?0:180,
kar=(a,b,t)=>a+(b-a)*t,yum=t=>t*t*(3-2*t),cik=t=>1-(1-t)**3,gir=t=>t*t;
const NOK={tut:[98,150],avuc:[104,150]};
function boy(e,poz,w){const n=NOK[poz],o=w/200;e.style.width=w+'px';for(const v of e.children)v.style.cssText=`width:${w}px;left:${-n[0]*o}px;top:${-n[1]*o}px`}
const svg=ic=>`<svg viewBox="0 0 200 640" fill="none" stroke-linecap="round" stroke-linejoin="round">${ic}</svg>`;
/* oynayan el üç katman: gölge, kartın altında kalan başparmak, üstte kalan el */
function elYap(kt,av,o){const h={o},bos=el([],av),k=(z,ic,s='')=>{const e=bos.cloneNode();e.style.zIndex=z;e.style.cssText+=s;e.innerHTML=svg(ic);kt.append(e);return e};
 h.g=k(298,OYNA.replace(/class="[^"]*"/g,'')+parmak(0),';--t:#000;--g:#000;--i:#000;--k:#000;--kk:#000;--m:#000;--o:#000;opacity:.2');h.b=k(299,parmak(0));h.e=k(320,OYNA);h.pr=[];for(let i=0;i<5;i++)h.pr[i]=[h.g,i?h.e:h.b].map(e=>e.querySelector(`[data-p="${i}"]`));
 /* gölgede üst üste binen çizgiler koyulaşmasın */for(const p of h.g.querySelectorAll('[opacity]'))p.removeAttribute('opacity');buk(h,'birak',0);return h}
function elBoy(h){const w=D.G.k*(h.o==D.b?1.95:1.75),o=w/200;h.w=w;for(const e of[h.g,h.b,h.e]){e.style.width=w+'px';e.firstChild.style.cssText=`width:${w}px;left:${-92*o}px;top:${-92*o}px`}}
const aci=(o,x,y)=>{const sx=D.W*(o==D.b?.7:.3),sy=o==D.b?D.H+D.G.h*2.4:-D.G.h*2.4;return Math.atan2(x-sx,sy-y)*57.2958},duz360=(a,r)=>{while(a-r>180)a-=360;while(a-r<-180)a+=360;return a};
/* s: {x,y,l yükseklik,r ek açı} */
const T=(h,s,g)=>{const a=duz360(aci(h.o,s.x,s.y),h.o==D.b?0:180)+(s.r||0),l=s.l||0;return`translate(${(s.x+(g?5+13*l:0)).toFixed(1)}px,${(s.y+(g?6+18*l:0)).toFixed(1)}px) rotate(${a.toFixed(2)}deg) scale(${(1+.09*l).toFixed(3)})`};
/* fn(t) boyunca oynat; ms. Ekran kartı çevirir, 60 kareyi JS beklemez */
function yuru(h,fn,ms){const n=Math.max(2,Math.ceil(ms/20));for(const e of[h.g,h.b,h.e]){const K=[];for(let i=0;i<=n;i++)K.push({transform:T(h,fn(i/n),e===h.g)});const y=e.animate(K,{duration:ms,fill:'forwards'}),es=e.an;e.an=y;if(es)es.cancel()}h.s=fn(1)}
const git_=(h,b,ms,ky=yum,yuk=0)=>{const a=h.s;yuru(h,t=>{const e=ky(t);return{x:kar(a.x,b.x,e),y:kar(a.y,b.y,e),l:kar(a.l||0,b.l||0,e)+yuk*Math.sin(Math.PI*t),r:kar(a.r||0,b.r||0,e)}},ms)};
const uzak=o=>({x:D.W*(o==D.b?.74:.26),y:o==D.b?D.H+D.G.k*1.2:-D.G.k*1.2,l:.6,r:0}),cek=(h,ms=330)=>git_(h,uzak(h.o),ms,yum);
/* kartı kendi yolunda oynat. a,b: [x,y,açı,ölçek] */
const kt_=(x,y,r,o)=>`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r.toFixed(2)}deg) scale(${o.toFixed(3)})`;
const kartOyna=(c,fn,ms,delay=0)=>{const n=Math.max(2,Math.ceil(ms/20)),K=[];for(let i=0;i<=n;i++)K.push({transform:kt_(...fn(i/n))});c.animate(K,{duration:ms,delay,fill:'backwards'})};

/* masa (yeniden) kurulunca elleri kartların arasına ekle */
function kur(kt,av,b,W,H,G){D={b,W,H,G,h:[]};const yap=(poz,o,z)=>{const e=el(poz,av[o]);e.style.zIndex=z;kt.append(e);return e};
 for(const o of[0,1]){const h=D.h[o]=elYap(kt,av[o],o);elBoy(h);h.s=uzak(o);yuru(h,()=>uzak(o),20)}
 D.t=yap(['tut'],1-b,48);D.a=yap(['avuc'],b,96);D.p=yap(['bas'],b,130);boyla()}
const boyla=()=>{boy(D.t,'tut',D.G.k*1.4);boy(D.a,'avuc',D.G.k*1.8);boy(D.p,'avuc',D.G.k*1.8)};
/* yelpazeyi tutan eller: kart bitince çekilir; dağıtanınki desteyi tutar */
function yer(n,W,H,G){if(!D)return;const yeni=D.G!==G;D.W=W;D.H=H;D.G=G;if(yeni){boyla();for(const h of D.h){elBoy(h);h.s=uzak(h.o);yuru(h,()=>uzak(h.o),20)}}D.n=n;const b=D.b,ms=yeni?0:400;if(D.ds!==b)benTut(n[b],ms);if(D.ds!==1-b)oTut(n[1-b],ms)}
const benTut=(n,ms)=>{const G=D.G;D.a.style.zIndex=96;for(const e of[D.a,D.p])koy(e,D.W/2+G.k*.3,G.el+G.h*.9+(n?0:G.h*1.9),-17,ms)},oTut=(n,ms)=>{const G=D.G;D.t.style.zIndex=48;koy(D.t,D.W/2+G.k*.1,G.rak+G.h*.36-(n?0:G.h*1.7),168,ms)};
/* dağıtırken destenin altındaki el */
const deste=(o,ms)=>{const G=D.G,x=D.W*.155,y=G.or+G.h/2;if(o==D.b){D.a.style.zIndex=0;for(const e of[D.a,D.p])koy(e,x+G.k*.12,y+G.h*.3,-4,ms)}else{D.t.style.zIndex=0;koy(D.t,x+G.k*.02,y-G.h*.12,176,ms)}};
/* kartın orta noktası ve oyuncuya doğru kayık tutma yeri */
const orta=q=>[q[0]+D.G.k/2,q[1]+D.G.h/2],tutN=(o,c,ol)=>({x:c[0],y:c[1]+yon(o)*D.G.h*.2*ol});
/* q: kartın yeri; git(): masayı yeni duruma geçirir, kartın yeni yerini döndürür */
function at(o,q,git,c){const h=D.h[o],a=orta(q),G=D.G;cancel(h);buk(h,'birak',0);git_(h,{...tutN(o,a,q[3]),l:0,r:0},UZ,cik,.25);sonra(()=>buk(h,'tut',90),UZ-90);
 sonra(()=>{const y=git();if(!y)return cek(h);const b=orta(y),ek=(o==D.b?-1:1)*G.k*.22,dr=duz360(y[2],q[2]);
  /* önce yelpazeden çekilir, kavisle gelir, son anda hızla yere iner */
  const C=t=>{const e=yum(Math.min(1,t/.94)),k=Math.sin(Math.PI*e);return[kar(a[0],b[0],e)+ek*k,kar(a[1],b[1],e)-yon(o)*G.h*.05*k]},L=t=>t<.55?cik(t/.55):Math.max(0,1-gir((t-.55)/.4)),O=t=>kar(q[3],y[3],yum(Math.min(1,t*1.3)));
  yuru(h,t=>({...tutN(o,C(t),O(t)),l:L(t),r:-9*yon(o)*Math.sin(Math.PI*t)}),AT);
  kartOyna(c,t=>{const m=C(t),l=L(t),e=yum(t);return[m[0]-G.k/2,m[1]-G.h/2,kar(q[2],dr,e)-7*yon(o)*Math.sin(Math.PI*t),O(t)*(1+.13*l)]},AT+70);
  sonra(()=>{buk(h,'birak',110);const s=h.s;git_(h,{x:s.x+4,y:s.y+yon(o)*G.h*.06,l:.12,r:3*yon(o)},110,cik);sonra(()=>cek(h,320),110)},AT)},UZ)}
const cancel=h=>{h.no=(h.no||0)+1};
/* yerdekileri topla: avuç üstlerine gelir, toparlar, kaldırıp kendi yığınına bırakır. git(): masayı yeni duruma geçirir */
function topla(o,L_,git){const h=D.h[o],G=D.G,mx=D.W/2,my=G.or+G.h/2,y=yon(o),c0={x:mx-y*G.k*.15,y:my-y*G.h*.02,l:0,r:4*y};buk(h,'duz',0);git_(h,c0,210,cik,.35);
 return new Promise(son=>sonra(()=>{const Q=L_.map(c=>c.q.slice()),n=L_.length;git();
  const TP=170,TS=400,BR=90,ms=TP+TS+BR,hx=orta(L_[n-1].q),v={x:hx[0]-y*G.k*.08,y:hx[1]+y*G.h*.16},S=t=>{const u=t*ms;if(u<TP){const e=yum(u/TP);return{x:c0.x,y:c0.y+y*G.h*.07*e,l:.06*(1-e),r:4*y-3*e*y}}const e=yum(Math.min(1,(u-TP)/TS)),k=Math.sin(Math.PI*e);return{x:kar(c0.x,v.x,e),y:kar(c0.y+y*G.h*.07,v.y,e)-y*G.h*.13*k,l:.55*k,r:kar(y,7*y,e)}};
  buk(h,'kavra',TP);yuru(h,S,ms);const s0=S(TP/ms);
  L_.forEach((c,i)=>{const q=Q[i],b=c.q,j=(i%5-2)*1.2,gx=mx-G.k/2+j,gy=my-G.h/2-Math.min(i,20)*.25,bd=duz360(b[2],0);kartOyna(c,t=>{const u=t*ms;if(u<TP){const e=yum(u/TP);return[kar(q[0],gx,e),kar(q[1],gy,e),kar(q[2],j*.8,e),1]}const s=S(t),e=yum(Math.min(1,(u-TP)/TS)),w=e**3;return[kar(gx+s.x-s0.x,b[0],w),kar(gy+s.y-s0.y,b[1],w),kar(j*.8+(s.r-s0.r),bd,w),kar(1+.1*(s.l||0),b[3],e**1.5)]},ms);
   /* yarı yolda yüzü aşağı döner */c.firstChild.style.transitionDelay=TP+TS*.45+'ms'});
  sonra(()=>{buk(h,'duz',100);cek(h,340)},ms);sonra(()=>{for(const c of L_)c.firstChild.style.transitionDelay='0ms'},ms+400);setTimeout(son,ms)},215))}
/* desteden tek tek dağıt: bir el desteyi tutar, öbürü her kartı bilekten savurur. K: [kart, sıra]. git(): masayı yeni duruma geçirir */
function dagit(o,K,git){const h=D.h[o],G=D.G,y=yon(o),dx=D.W*.155+G.k*.1,dy=G.or+G.h*.5+y*G.h*.06,Q=K.map(c=>c.q.slice());D.ds=o;deste(o,VAR+60);git();buk(h,'tut',0);const N=K.length,H_=K.map(c=>orta(c.q)),bas_={x:dx,y:dy,l:.1,r:0},ms=N*ADIM;git_(h,bas_,VAR,cik,.3);
 sonra(()=>yuru(h,t=>{const u=Math.min(N-1e-6,t*N),i=Math.floor(u),f=u-i,hd=H_[i],m=Math.hypot(hd[0]-dx,hd[1]-dy)||1,g=Math.min(G.k*.62,m*.4),s=f<.5?cik(f/.5):1-yum((f-.5)/.5);return{x:dx+(hd[0]-dx)/m*g*s,y:dy+(hd[1]-dy)/m*g*s,l:.1+.22*s,r:(hd[0]>dx+G.k?15:7)*s*(o==D.b?1:-1)}},ms),VAR);
 /* savrulan kart hızlı çıkar, dönerek yavaşlar */
 K.forEach((c,i)=>{const a=Q[i],b=c.q,r=duz360(b[2],a[2]),dn=(i%2?1:-1)*(26+(i*13)%22);kartOyna(c,t=>{const e=cik(t),k=Math.sin(Math.PI*Math.min(1,t*1.15));return[kar(a[0],b[0],e),kar(a[1],b[1],e)-Math.max(0,k)*5,kar(a[2],r,e)+dn*Math.max(0,k)*(1-e*.4),kar(a[3],b[3],yum(Math.min(1,t*1.4)))*(1+.07*Math.max(0,k))]},UC,VAR+i*ADIM)});
 sonra(()=>{buk(h,'birak',120);cek(h,340);D.ds=null;benTut(D.n[D.b],380);oTut(D.n[1-D.b],380)},VAR+ms+40)}
const gec=K=>K.reduce((g,k,j)=>(g[k]=VAR+j*ADIM,g),{}),sure=n=>VAR+n*ADIM+UC-ADIM;
return{el,kur,yer,at,topla,dagit,gec,sure,GEL,buk,PZ}})();
