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

/* ---- hareket ---- G: yerleşim, b: ben. Bütün noktalar masa koordinatı; elin tutma noktası parmak uçları */
const GEL=140,KY='cubic-bezier(.25,.9,.35,1)',NOK={at:[90,92],duz:[98,120],tut:[98,150],avuc:[104,150]};
let D=null;
const koy=(e,x,y,r,ms=0,ky=KY)=>{e.style.transition=ms?`transform ${ms}ms ${ky}`:'none';e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${r}deg)`;if(!ms)void e.offsetWidth};
const sonra=(f,ms)=>{const d=D;setTimeout(()=>{if(D===d)f()},ms)};
function boy(e,poz,w){const n=NOK[poz],o=w/200;e.style.width=w+'px';for(const v of e.children)v.style.cssText=`width:${w}px;left:${-n[0]*o}px;top:${-n[1]*o}px`}
/* masa (yeniden) kurulunca elleri kartların arasına ekle */
function kur(kt,av,b,W,H,G){D={b,W,H,G,h:[],t:null};const yap=(poz,o,z)=>{const e=el(poz,av[o]);e.style.zIndex=z;kt.append(e);return e};
 for(const o of[0,1]){const e=yap(['at','duz'],o,320);D.h[o]=e;boy(e,'at',G.k*(o==b?1.95:1.7));park(o)}
 D.t=yap(['tut'],1-b,48);D.a=yap(['avuc'],b,96);D.p=yap(['bas'],b,130);boyla();for(const e of[D.t,D.a,D.p])e.yer=0}
const boyla=()=>{boy(D.t,'tut',D.G.k*1.4);boy(D.a,'avuc',D.G.k*1.8);boy(D.p,'avuc',D.G.k*1.8)};
const yon=o=>o==D.b?1:-1,don=o=>o==D.b?0:180,park=(o,ms=0)=>koy(D.h[o],D.W*.66,o==D.b?D.H+D.G.k*1.6:-D.G.k*1.6,don(o)-yon(o)*14,ms,'cubic-bezier(.5,0,.8,.6)');
/* yelpazeyi tutan eller: kart bitince çekilir */
function yer(n,W,H,G){if(!D)return;const yeni=D.G!==G;D.W=W;D.H=H;D.G=G;if(yeni)boyla();const b=D.b,ms=yeni?0:380,Y=n[b]?0:G.h*1.9,R=n[1-b]?0:-G.h*1.7;for(const e of[D.a,D.p])koy(e,W/2+G.k*.3,G.el+G.h*.9+Y,-17,ms);koy(D.t,W/2+G.k*.1,G.rak+G.h*.36+R,180-12,ms)}
const poz=(o,p)=>{D.h[o].className='elr '+(p=='duz'?'duz':'');boy(D.h[o],p,D.G.k*(o==D.b?1.95:1.7))};
/* kartın ortasından, oyuncuya doğru kayık tutma noktası */
const tutN=(o,q)=>[q[0]+D.G.k/2,q[1]+D.G.h/2+yon(o)*D.G.h*.12*q[3]];
/* q: kartın yeri [x,y,açı,ölçek]; git(): kartı yerine yollar ve yeni yerini döndürür */
function at(o,q,git){const e=D.h[o];poz(o,'at');const[x,y]=tutN(o,q);koy(e,x+D.G.k*.5,y+yon(o)*D.G.h*1.9,don(o)+yon(o)*8);koy(e,x,y,don(o)+q[2]*.7,GEL,'cubic-bezier(.2,.7,.4,1)');
 sonra(()=>{const y2=git();if(!y2)return;const[a,c]=tutN(o,y2);koy(e,a,c,don(o)+y2[2]*.6,360);sonra(()=>park(o,300),400)},GEL)}
/* yerdeki kartları avuçla çek */
function topla(o,q){const e=D.h[o],G=D.G,W=D.W;poz(o,'duz');koy(e,W*.6,o==D.b?D.H+G.k:-G.k,don(o));koy(e,W/2,G.or+G.h/2-yon(o)*G.h*.1,don(o),170,'cubic-bezier(.2,.7,.4,1)');return new Promise(r=>setTimeout(()=>{r();if(D&&D.h[o]===e){koy(e,W*.875-G.k*.05,(o==D.b?G.or+G.h*.92:G.or+G.h*.08),don(o)+yon(o)*16,520);sonra(()=>park(o,300),560)}},180))}
/* desteden dağıt: her durak için el desteden o yana gider gelir. Kart gecikmeleri: 160 + durak*ADIM */
const ADIM=300;function dagit(o,yer_){const e=D.h[o],G=D.G,x=D.W*.155+G.k*.12,y=G.or+G.h*.5+yon(o)*G.h*.1;poz(o,'at');koy(e,D.W*.3,o==D.b?D.H+G.k:-G.k,don(o));koy(e,x,y,don(o),150,'cubic-bezier(.2,.7,.4,1)');
 yer_.forEach((n,i)=>{const p=n=='orta'?[D.W*.42,G.or+G.h*.5]:n==D.b?[D.W*.42,G.el+G.h*.1]:[D.W*.4,G.rak+G.h*.3];sonra(()=>koy(e,x+(p[0]-x)*.7,y+(p[1]-y)*.7,don(o)+(n==D.b?14:n=='orta'?20:-10)*1,170),160+i*ADIM);sonra(()=>koy(e,x,y,don(o),120),160+i*ADIM+175)});sonra(()=>park(o,300),160+yer_.length*ADIM)}
const gec=(L,i)=>L.reduce((g,k,j)=>(g[k]=160+i*ADIM+j*40,g),{});
return{el,kur,yer,at,topla,dagit,gec,GEL}})();
