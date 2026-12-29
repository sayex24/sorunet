/* Tavla kuralları ve bot. Tahta b[24]: + oyuncu 0 (23'ten 0'a gider, evi 0-5), - oyuncu 1 (0'dan 23'e gider, evi 18-23).
kir: kırık pullar, top: toplanan pullar. Hamle [nereden, nereye, zar]; kırık yeri 'K', toplama 'T'. */
const Tavla=(()=>{
/* Türk tavlası: kendi evinde pul kıran pul o elde bir daha oynamaz (vur-kaç yasak). s.don: bu elde donan yerler (oyuncu*100+hane) */
const ayar={vk:true};
const yeni=()=>{const b=Array(24).fill(0);b[23]=2;b[12]=5;b[7]=3;b[5]=5;b[0]=-2;b[11]=-5;b[16]=-3;b[18]=-5;return{b,kir:[0,0],top:[0,0],don:[]}},
kopya=s=>({b:s.b.slice(),kir:s.kir.slice(),top:s.top.slice(),don:s.don?s.don.slice():[]}),sg=o=>o?-1:1,
/* oyuncuya göre uzaklık: 1 en yakın, 24 en uzak */uz=(o,i)=>o?24-i:i+1,yer=(o,u)=>o?24-u:u-1,
hepsiEvde=(s,o)=>{if(s.kir[o])return false;const g=sg(o);for(let u=7;u<=24;u++)if(s.b[yer(o,u)]*g>0)return false;return true};
/* tek zarla nereden nereye */
function tek(s,o,z,i){const g=sg(o);if(i==='K'){if(!s.kir[o])return null;const h=yer(o,25-z);return s.b[h]*g>=-1?h:null}
 if(s.kir[o]||s.b[i]*g<=0)return null;if(ayar.vk&&s.don&&s.don.length){let n=0;for(const d of s.don)if(d==o*100+i)n++;if(n>=s.b[i]*g)return null}const u=uz(o,i)-z;if(u>0){const h=yer(o,u);return s.b[h]*g>=-1?h:null}
 if(!hepsiEvde(s,o))return null;if(u==0)return'T';/* büyük zar: ancak daha geride pul yoksa */for(let k=uz(o,i)+1;k<=6;k++)if(s.b[yer(o,k)]*g>0)return null;return'T'}
function uygula(s,o,i,h){const g=sg(o);let kr=false;if(i==='K')s.kir[o]--;else s.b[i]-=g;if(h==='T')s.top[o]++;else{if(s.b[h]*g<0){s.b[h]=0;s.kir[1-o]++;kr=true;if(uz(o,h)<=6){s.don=s.don||[];s.don.push(o*100+h)}}s.b[h]+=g}return kr}
const kaynak=(s,o)=>{if(s.kir[o])return['K'];const L=[],g=sg(o);for(let i=0;i<24;i++)if(s.b[i]*g>0)L.push(i);return L},
ahtar=s=>s.b.join()+'|'+s.kir+'|'+s.top+'|'+(s.don&&ayar.vk?s.don.slice().sort():'');
/* en çok kaç zar oynanabilir */
function derin(s,o,zar,hafiza=new Map()){if(!zar.length)return 0;const a=ahtar(s)+'#'+zar;if(hafiza.has(a))return hafiza.get(a);let en=0;const g=new Set();for(let j=0;j<zar.length&&en<zar.length;j++){const z=zar[j];if(g.has(z))continue;g.add(z);const kal=zar.slice();kal.splice(j,1);for(const i of kaynak(s,o)){const h=tek(s,o,z,i);if(h===null)continue;const y=kopya(s);uygula(y,o,i,h);en=Math.max(en,1+derin(y,o,kal,hafiza));if(en==zar.length)break}}hafiza.set(a,en);return en}
/* şu an oynanabilecek tek hamleler. İki zar da oynanabiliyorsa ikisi de, biri oynanabiliyorsa büyüğü zorunlu */
function hamleler(s,o,zar){const hf=new Map(),en=derin(s,o,zar,hf);if(!en)return[];let L=[];const g=new Set();zar.forEach((z,j)=>{if(g.has(z))return;g.add(z);const kal=zar.slice();kal.splice(j,1);for(const i of kaynak(s,o)){const h=tek(s,o,z,i);if(h===null)continue;const y=kopya(s);uygula(y,o,i,h);if(1+derin(y,o,kal,hf)==en)L.push([i,h,z])}});if(en==1&&zar.length==2&&zar[0]!=zar[1]){const b=Math.max(...zar);if(L.some(x=>x[2]==b))L=L.filter(x=>x[2]==b)}return L}
/* bütün tam oynayışlar: her farklı sonuç için bir hamle dizisi */
function oynayis(s,o,zar){s=kopya(s);s.don=[];const S=new Map(),gor=new Set();(function git(s,zar,yol){const L=hamleler(s,o,zar);if(!L.length){const a=ahtar(s);if(!S.has(a))S.set(a,{s,yol});return}const a=ahtar(s)+'#'+zar;if(gor.has(a))return;gor.add(a);for(const h of L){const y=kopya(s),kal=zar.slice();kal.splice(kal.indexOf(h[2]),1);uygula(y,o,h[0],h[1]);git(y,kal,[...yol,h])}})(s,zar,[]);return[...S.values()]}
const yol=(s,o)=>{let t=s.kir[o]*25;const g=sg(o);for(let i=0;i<24;i++)if(s.b[i]*g>0)t+=uz(o,i)*Math.abs(s.b[i]);return t},
bitti=s=>s.top[0]==15?0:s.top[1]==15?1:-1,
/* mars: kaybeden hiç pul toplayamadı */mars=(s,k)=>s.top[1-k]==0,
temas=s=>{let a=-1,c=24;for(let i=23;i>=0;i--)if(s.b[i]>0){a=i;break}for(let i=0;i<24;i++)if(s.b[i]<0){c=i;break}return s.kir[0]||s.kir[1]||a>c};
/* o oyuncusu için konum değeri (sıra rakipte) */
function deger(s,o){const r=1-o,g=sg(o),b=bitti(s);if(b==o)return 1000+(mars(s,o)?500:0);if(b==r)return-1000-(mars(s,r)?500:0);let v=(yol(s,r)-yol(s,o))*1;
 const A=Array(26).fill(0),B=Array(26).fill(0);/* kendi uzaklığıma göre: A benim, B rakip */for(let i=0;i<24;i++){const n=s.b[i]*g;if(n>0)A[uz(o,i)]=n;else if(n<0)B[uz(o,i)]=-n}B[0]=s.kir[r];
 v+=s.top[o]*9-s.top[r]*9;
 if(!temas(s)){/* yarış: boşluk bırakmadan topla */for(let u=1;u<=6;u++)if(!A[u])v-=1.5;return v-Math.max(0,A[1]-3)*1.2}
 let ev=0,dizi=0,enD=0;for(let u=1;u<=12;u++){if(A[u]>=2){dizi++;enD=Math.max(enD,dizi);v+=[0,2,4,7,9,10,8,7,5,3,2,2,1][u];if(u<=6)ev++}else dizi=0}v+=[0,0,2,6,14,26,40,40,40,40,40,40,40][enD];
 let rev=0;for(let u=19;u<=24;u++)if(B[u]>=2)rev++;
 v+=s.kir[r]*(7+ev*ev*1.6)-s.kir[o]*(7+rev*rev*1.6);
 /* rakip evinde kapı */for(let u=19;u<=24;u++)if(A[u]>=2)v+=u<=21?8:5;
 /* açık pul: rakip kaç zarla vurur */let vur=0;for(let u=1;u<=24;u++)if(A[u]==1){let n=0;for(let q=0;q<u;q++)if(B[q]){const d=u-q;n+=d<=6?11+d-1:d<=12?[0,3,3,1,1,1,1][d-6]*1+1:.4}n=Math.min(n,30)/36;const kay=(25-u)*.55+6+rev*2.2;vur+=n*kay*1.3;}
 v-=vur;for(let u=1;u<=24;u++){if(A[u]>4)v-=(A[u]-4)*1.6}if(A[1]>=2)v-=3;v-=(A[24]+A[23])*1.2;return v}
const ATIS=[];for(let a=1;a<=6;a++)for(let b=1;b<=a;b++)ATIS.push([a==b?[a,a,a,a]:[a,b],a==b?1:2]);
/* sv 1 kolay, 2 orta, 3 zor. Zor seviye rakibin 21 olası zarını da hesaplar */
function bot(s,o,zar,sv,r=Math.random){const L=oynayis(s,o,zar);if(L.length<2)return L.length?L[0].yol:[];
 if(sv==1){for(const x of L)x.v=deger(x.s,o)+(r()-.5)*60}else if(sv==2)for(const x of L)x.v=deger(x.s,o)+(r()-.5)*18;
 else{for(const x of L)x.v=deger(x.s,o);L.sort((a,b)=>b.v-a.v);if(temas(s)){const en=L.slice(0,5).filter(x=>x.v>L[0].v-26),t0=Date.now();for(const x of en){if(bitti(x.s)==o)return x.yol;let t=0;for(const[z,w]of ATIS){if(z.length>2&&Date.now()-t0>350){t+=w*-x.v;continue}let m=-1e9;for(const y of oynayis(x.s,1-o,z))m=Math.max(m,deger(y.s,1-o));t+=w*m}x.v=-t/36}en.sort((a,b)=>b.v-a.v);return en[0].yol}}
 return L.reduce((a,b)=>b.v>a.v?b:a).yol}
return{ayar,yeni,kopya,hamleler,oynayis,uygula,yol,bitti,mars,temas,deger,bot,uz,yer,tek,derin}})();
if(typeof module!='undefined')module.exports=Tavla;
