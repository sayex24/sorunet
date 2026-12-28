/* Pişti kuralları. Ekran bilmez; aynı dosya sonra sunucuda da çalışır (hamleyi orası denetler, oyuncuya yalnız gorus() gider).
kart: 0..51, takım=k/13|0 (0 maça 1 kupa 2 karo 3 sinek), sayı=k%13 (0 as, 10 vale) */
const Pisti=(()=>{
const T=k=>k/13|0,N=k=>k%13,VALE=10,deger=k=>k==40?2:k==35?3:N(k)==0||N(k)==VALE?1:0,top=L=>L.reduce((a,k)=>a+deger(k),0);
const rasgele=t=>()=>{t=t+0x6D2B79F5|0;let r=Math.imul(t^t>>>15,1|t);r=r+Math.imul(r^r>>>7,61|r)^r;return((r^r>>>14)>>>0)/4294967296};
function dagit(S){for(const o of[1-S.dag,S.dag]){const L=S.d.splice(0,4);S.el[o]=L;S.gor[o].push(...L)}S.sira=1-S.dag}
/* dag: dağıtan oyuncu; öbürü başlar */
function yeni(tohum,dag=0,deste=null){/* deste: sunucunun güvenli karıştırdığı 52 kart; 32 bitlik tohum canlı oyunda tahmin edilebilirdi */const d=deste?deste.slice():Array.from({length:52},(_,i)=>i);if(!deste){const r=rasgele(tohum);for(let i=51;i>0;i--){const j=r()*(i+1)|0;[d[i],d[j]]=[d[j],d[i]]}}
 /* açık kart vale olmasın: desteden vale olmayan ilk kartla yer değiştirir */
 if(N(d[3])==VALE){const j=d.findIndex((k,i)=>i>3&&N(k)!=VALE);[d[3],d[j]]=[d[j],d[3]]}
 const S={d,m:d.splice(0,4),kap:3,el:[[],[]],al:[[],[]],ps:[[],[]],gor:[[],[]],son:-1,dag,sira:1-dag,bit:0};for(const g of S.gor)g.push(S.m[3]);dagit(S);return S}
function oyna(S,o,k){if(S.bit||S.sira!=o||!S.el[o].includes(k))return null;const u=S.m[S.m.length-1],n=S.m.length,al=n>0&&(N(k)==N(u)||N(k)==VALE),e={o,k,al,p:0,L:null,dag:0,bit:0,kalan:null};
 S.el[o]=S.el[o].filter(q=>q!=k);S.gor[1-o].push(k);S.m.push(k);
 if(al){if(n==1&&N(k)==N(u)){e.p=N(k)==VALE?20:10;S.ps[o].push(e.p)}e.L=S.m;S.gor[o].push(...S.m.slice(0,S.kap));S.al[o].push(...S.m);S.m=[];S.kap=0;S.son=o}
 S.sira=1-o;if(!S.el[0].length&&!S.el[1].length){if(S.d.length){dagit(S);e.dag=1}else{if(S.m.length&&S.son>=0){e.kalan=S.m;S.al[S.son].push(...S.m);S.m=[];S.kap=0}S.bit=e.bit=1}}return e}
function hesap(S){return[0,1].map(o=>{const c=S.al[o].length,p=S.ps[o].reduce((a,b)=>a+b,0),kart=c>26?3:0,d=top(S.al[o]);return{c,pisti:p,ps:S.ps[o].slice(),kart,deger:d,t:p+kart+d}})}
/* bir oyuncunun görebildiği her şey; rakibin eli ve kapalı kartlar yok */
const gorus=(S,o)=>({o,el:S.el[o].slice(),karsi:S.el[1-o].length,m:S.m.slice(S.kap),kap:S.kap,deste:S.d.length,al:S.al.map(a=>a.length),ps:S.ps.map(p=>p.slice()),gor:S.gor[o].slice(),sira:S.sira,son:S.son,bit:S.bit});
/* rakip: yalnız gorus() bilgisiyle oynar. sv 1 kolay, 2 orta, 3 usta (kart sayar) */
function bot(G,sv,r=Math.random){if(sv==1&&r()<.4)return G.el[r()*G.el.length|0];const u=G.m[G.m.length-1],n=G.m.length+G.kap,masa=top(G.m)+G.kap*.31,g=new Set(G.gor),gk=52-g.size,say=x=>{let c=0;for(let t=0;t<4;t++)if(!g.has(t*13+x))c++;return c};
 const olas=c=>1-Math.pow(1-Math.min(1,c/Math.max(1,gk)),Math.max(1,G.karsi)),vl=sv==3?olas(say(VALE)):.16;let en=null,ep=-1e9;
 for(const k of G.el){const x=N(k);let p;const al=n&&(x==N(u)||x==VALE);
  if(al){p=masa+deger(k)+(n+1)*(sv==3?.16:.12);if(n==1&&x==N(u))p+=x==VALE?20:10;else if(x==VALE)p-=n<4&&masa<2?2.600:.5}
  else{const c=sv==3?olas(say(x)):.2,kay=masa+deger(k)+(n+1)*.13;p=-c*(kay+(n?0:x==VALE?20:10))-(x==VALE?1.500:0)-(n?vl*kay:0)}
  p+=(r()-.5)*(sv==3?.02:sv==2?1.400:5);if(p>ep){ep=p;en=k}}return en}
return{T,N,VALE,deger,yeni,oyna,hesap,gorus,bot,rasgele}})();
if(typeof module!='undefined')module.exports=Pisti;
