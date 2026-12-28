/* Kurallar. Ekran bilmez. S = kayıtlı durum. Kare numarası: y*W+x */
const Mantik=(()=>{
const W=64,H=44,MG=7,SAB=360,GECE=1440;
const EKIN={havuc:{m:0,g:3,al:12,sat:26},patates:{m:0,g:4,al:22,sat:48},cilek:{m:0,g:5,tek:2,al:55,sat:34},domates:{m:1,g:5,tek:2,al:45,sat:30},misir:{m:1,m2:2,g:6,al:50,sat:92},aycicek:{m:1,m2:2,g:4,al:32,sat:64},kabak:{m:2,g:6,al:65,sat:140},lahana:{m:2,g:4,al:28,sat:60},pancar:{m:3,g:4,al:26,sat:55}};
const ESYA={odun:{sat:3},tas:{sat:3},bakir:{sat:22},kristal:{sat:75},yumurta:{sat:28,ye:12},sazan:{sat:22,ye:10,b:1,z:1},levrek:{sat:48,ye:15,b:1,z:1.5},altinbalik:{sat:130,ye:25,b:1,z:2.2},mantar:{sat:18,ye:14},cicek:{sat:14}};
for(const k in EKIN){ESYA[k]={sat:EKIN[k].sat,ye:8+Math.round(EKIN[k].sat/6)};ESYA['t_'+k]={sat:Math.round(EKIN[k].al*.4)}}
const ALET=['capa','su','balta','kazma','olta'];
const YAPI=[{k:'benim',x:9,y:10,w:5,h:2,kx:11},{k:'dukkan',x:47,y:10,w:6,h:2,kx:49.5},{k:'mila',x:40,y:10,w:4,h:2,kx:41.5},{k:'amara',x:57,y:10,w:4,h:2,kx:58.5},{k:'teo',x:57,y:23,w:4,h:2,kx:58.5}],KUMES={x:20,y:10,w:4,h:2},KUTU={x:15,y:11},TABELA={x:46,y:13};
const LAMBA=[[44,15],[55,15],[44,24],[55,24],[36,12],[17,12]];
const G=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const zemin=(()=>{const Z=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t='c';const kiyi=37+(G(x>>2,5)*2|0);if(y>=kiyi)t='s';else if(x>=36&&y>=kiyi-2)t='k';if((x-9)**2/14+(y-28)**2/6<1)t='s';
 if((y==13||y==14)&&x>=11&&x<=60)t='y';if((x==11||x==12)&&y==12)t='y';if(y==12&&((x>=41&&x<=42)||(x>=49&&x<=50)||(x>=58&&x<=59)||x==21||x==22))t='y';if(x>=44&&x<=55&&y>=15&&y<=24)t='m';if((x==49||x==50)&&y>24&&y<kiyi-1)t='y';if(y>=25&&y<=26&&x>49&&x<=59)t='y';if(x>=49&&x<=50&&y>=kiyi-1&&y<=41)t='i';Z.push(t)}return Z})();
const zem=(x,y)=>zemin[Math.max(0,Math.min(H-1,y))*W+Math.max(0,Math.min(W-1,x))];
const ciftlik=(x,y)=>x>=3&&x<=34&&y>=12&&y<=35;
const icinde=(b,x,y)=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h;
const cit=(x,y)=>x==35&&y>=6&&y<=35&&y!=13&&y!=14;
const sabit=(x,y)=>x<1||y<4||x>=W-1||y>=H-1||(zem(x,y)=='s')||YAPI.some(b=>icinde(b,x,y))||icinde(KUMES,x,y)||(y==KUTU.y&&(x==KUTU.x||x==KUTU.x+1))||cit(x,y)||(x==TABELA.x&&y==TABELA.y-1)||LAMBA.some(l=>l[0]==x&&l[1]==y)||(x>=48&&x<=51&&y>=18&&y<=20);
const dolu=(S,x,y)=>{if(sabit(x,y))return true;const n=S.nes[y*W+x];return!!n&&!['ot','mantar','cicek'].includes(n.k)};
const rs=S=>{S.r=S.r+0x6D2B79F5|0;let t=Math.imul(S.r^S.r>>>15,1|S.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=(S,a,b)=>a+Math.floor(rs(S)*(b-a+1));
const mev=S=>Math.floor((S.gun-1)/MG)%4,gunu=S=>(S.gun-1)%MG+1,yil=S=>Math.floor((S.gun-1)/(MG*4))+1;
/* çanta */
const say=(S,k)=>(S.canta.find(c=>c.k==k)||{n:0}).n;
const koy=(S,k,n)=>{const c=S.canta.find(c=>c.k==k);if(c)c.n+=n;else S.canta.push({k,n})};
const al=(S,k,n)=>{const i=S.canta.findIndex(c=>c.k==k);if(i<0||S.canta[i].n<n)return false;S.canta[i].n-=n;if(!S.canta[i].n)S.canta.splice(i,1);return true};
const KISI=['mila','kenji','amara','teo'],SEVER={mila:['cicek','cilek','aycicek'],kenji:['levrek','domates','altinbalik'],amara:['kristal','misir','lahana'],teo:['mantar','kabak','patates']};
const KALP=60,kalp=a=>Math.min(5,Math.floor(a.p/KALP));
const GOREV=[['ek',5,60],['sula',5,40],['sat',5,80],['tanis',4,100],['balik',3,120],['odun',30,100],['kumes',1,200],['kazan',1500,300],['kalp',2,250],['kabak',5,500]];
function yeni(r=1+Math.floor(Math.random()*2e9)){const S={v:1,r,gun:1,dk:SAB,yag:0,para:120,en:100,x:11.5*16,y:12.9*16,yon:0,kova:20,genis:0,canta:[{k:'t_havuc',n:10}],sec:0,kare:{},nes:{},kutu:[],ark:{},tav:[],kumes:0,gi:0,gs:{},kazanc:0,mek:[]};KISI.forEach(k=>S.ark[k]={p:0,k:0,h:0,t:0,o:0});
 for(let y=4;y<H-1;y++)for(let x=1;x<W-1;x++){if(sabit(x,y)||zem(x,y)!='c')continue;const z=G(x*7+1,y*13+5),orman=y<8||x<3||(x>61);let k=null,yol=[[0,1],[1,0],[-1,0],[0,-1]].some(d=>'ymi'.includes(zem(x+d[0],y+d[1])));if(yol)continue;
  if(orman)k=z<.3?'agac1':z<.42?'agac0':0;else if(ciftlik(x,y)){if(y<19&&x>8&&x<24)k=z<.06?'ot':0;else k=z<.045?'agac0':z<.06?'agac2':z<.13?'tas0':z<.26?'ot':z<.28?'kutuk':0}else if(y>=27||x>36&&y<9)k=z<.09?'agac'+(z*300|0)%3:z<.13?'ot':z<.15?'tas0':0;
  if(k&&k.startsWith('agac')&&[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1]].some(d=>(S.nes[(y+d[1])*W+x+d[0]]||{k:''}).k.startsWith('agac')))k=0;
  if(k&&(YAPI.some(b=>x>=b.x-1&&x<=b.x+b.w&&y>=b.y-1&&y<=b.y+b.h+1)||(x>=KUMES.x-1&&x<=KUMES.x+4&&y>=9&&y<=13)))k=0;if(k)S.nes[y*W+x]={k,c:CAN(k)}}
 topla(S,5);S.yarin=0;return S}
const CAN=k=>k.startsWith('agac')?5:k=='kutuk'?3:k.startsWith('tas')?3:1;
function bos(S,f){for(let d=0;d<60;d++){const x=ri(S,2,W-3),y=ri(S,5,35);if(!dolu(S,x,y)&&!S.nes[y*W+x]&&!S.kare[y*W+x]&&zem(x,y)=='c'&&f(x,y))return y*W+x}return-1}
function topla(S,n){for(let i=0;i<n;i++){const m=mev(S),q=bos(S,(x,y)=>x>35||y<11);if(q>=0)S.nes[q]={k:m==2||rs(S)<.35?'mantar':m==3?'mantar':'cicek',c:1}}}
const sayac=(S,k,n)=>{S.gs[k]=(S.gs[k]||0)+n};
const ilerle=S=>{const g=GOREV[S.gi];if(!g)return 0;const k=g[0];return Math.min(g[1],k=='kumes'?S.kumes:k=='kazan'?S.kazanc:k=='tanis'?KISI.filter(q=>S.ark[q].t).length:k=='kalp'?Math.max(...KISI.map(q=>kalp(S.ark[q]))):S.gs[k]||0)};
const odul=S=>{const g=GOREV[S.gi];if(!g||ilerle(S)<g[1])return 0;S.para+=g[2];S.gi++;return g[2]};
const enerji=(S,n)=>{if(S.en<n)return false;S.en-=n;return true};
/* öndeki kareye uygulanacak iş. secili: alet ya da eşya adı. Sonuç {t:ne oldu,...} ya da null */
function is(S,x,y,sec){const q=y*W+x,n=S.nes[q],k=S.kare[q],Y={t:'yorgun'};
 if(n){if(n.k=='mantar'||n.k=='cicek'){delete S.nes[q];koy(S,n.k,1);return{t:'topla',al:[[n.k,1]]}}
  if(n.k=='ot'){delete S.nes[q];const al_=[];if(rs(S)<.12){const T=Object.keys(EKIN).filter(e=>uyar(e,mev(S)));const e='t_'+T[ri(S,0,T.length-1)];koy(S,e,1);al_.push([e,1])}return{t:'bic',al:al_}}
  const ag=n.k.startsWith('agac'),ku=n.k=='kutuk',al=ag||ku?'balta':'kazma';if(!enerji(S,2))return Y;n.c--;if(n.c>0)return{t:al,al:[],alet:al};
  const A=[];if(ag){A.push(['odun',ri(S,6,9)]);if(n.k=='agac2'&&mev(S)==2)A.push(['mantar',2]);S.nes[q]={k:'kutuk',c:3}}else if(ku){A.push(['odun',ri(S,2,4)]);delete S.nes[q]}else{A.push(['tas',ri(S,2,4)]);if(n.k=='tas1')A.push(['bakir',ri(S,1,2)]);if(n.k=='tas2')A.push(['kristal',1]);delete S.nes[q]}
  for(const[a,b]of A){koy(S,a,b);if(a=='odun')sayac(S,'odun',b)}return{t:al,al:A,alet:al,bitti:n.k}}
 if(k&&k.e&&k.b>=EKIN[k.e].g){const e=k.e,c=1+(rs(S)<.15);koy(S,e,c);if(e=='kabak')sayac(S,'kabak',c);if(EKIN[e].tek)k.b=EKIN[e].g-EKIN[e].tek;else delete k.e,delete k.b;return{t:'hasat',al:[[e,c]]}}
 if(k&&!k.e&&sec&&sec.startsWith('t_')){const e=sec.slice(2);if(!uyar(e,mev(S)))return{t:'mevsim'};if(!al(S,sec,1))return null;k.e=e;k.b=0;sayac(S,'ek',1);return{t:'ek'}}
 if(zem(x,y)=='s'){if(sec=='olta'){if(!enerji(S,5))return Y;return{t:'olta',alet:'olta'}}if(S.kova<20){S.kova=20;return{t:'doldur',alet:'su'}}return sec=='su'?{t:'kovadolu'}:null}
 if(k&&!k.s&&(k.e||sec=='su')){if(!S.kova)return{t:'kovabos'};if(!enerji(S,1))return Y;let c=0;const yer=S.genis?[[0,0],[-1,0],[1,0]]:[[0,0]];for(const[a,b]of yer){const z=S.kare[(y+b)*W+x+a];if(z&&!z.s&&S.kova>0){z.s=1;S.kova--;c++}}sayac(S,'sula',c);return{t:'sula',alet:'su'}}
 if(sec=='capa'&&!k){if(!ciftlik(x,y)||zem(x,y)!='c'||dolu(S,x,y))return{t:'olmaz'};if(!enerji(S,2))return Y;S.kare[q]={s:S.yag&&mev(S)!=3?1:0};return{t:'capa',alet:'capa'}}
 if(sec=='kazma'&&k&&!k.e){delete S.kare[q];return{t:'capa',alet:'kazma'}}
 return null}
const uyar=(e,m)=>EKIN[e].m==m||EKIN[e].m2==m;
const ye=(S,k)=>{const e=ESYA[k];if(!e||!e.ye||S.en>=100||!al(S,k,1))return 0;const o=S.en;S.en=Math.min(100,S.en+e.ye);return S.en-o};
const kutuyaKoy=(S,k,n)=>{if(!ESYA[k]||!al(S,k,n))return false;const c=S.kutu.find(c=>c.k==k);c?c.n+=n:S.kutu.push({k,n});return true};
const kutudanAl=(S,i)=>{const c=S.kutu[i];if(c){koy(S,c.k,c.n);S.kutu.splice(i,1)}};
const dukkan=S=>Object.keys(EKIN).filter(e=>uyar(e,mev(S))).map(e=>({k:'t_'+e,f:EKIN[e].al}));
const satinal=(S,k,n)=>{const f=EKIN[k.slice(2)].al*n;if(S.para<f)return false;S.para-=f;koy(S,k,n);return true};
const KUM={para:600,odun:50,tas:20},GEN=800,TAVF=250;
const kumesYap=S=>{if(S.kumes||S.para<KUM.para||say(S,'odun')<KUM.odun||say(S,'tas')<KUM.tas)return false;S.para-=KUM.para;al(S,'odun',KUM.odun);al(S,'tas',KUM.tas);S.kumes=1;S.tav=[{r:0,y:1,s:0},{r:1,y:1,s:0}];return true};
const genisle=S=>{if(S.genis||S.para<GEN)return false;S.para-=GEN;S.genis=1;return true};
const tavukAl=S=>{if(!S.kumes||S.tav.length>=6||S.para<TAVF)return false;S.para-=TAVF;S.tav.push({r:S.tav.length%2,y:0,s:0});return true};
const sev=(S,i)=>{const t=S.tav[i];if(t.y){t.y=0;koy(S,'yumurta',1);return'yumurta'}if(!t.s){t.s=1;return'sev'}return null};
/* komşu */
const konus=(S,k)=>{const a=S.ark[k],ilk=!a.t;a.t=1;if(!a.k){a.k=1;a.p+=10}return ilk};
const hediye=(S,k,e)=>{const a=S.ark[k];if(a.h||!ESYA[e]||!al(S,e,1))return null;a.h=1;const p=SEVER[k].includes(e)?40:e.startsWith('t_')||e=='tas'||e=='odun'?4:15;a.p+=p;return p};
/* balık */
const balikSec=S=>{const z=rs(S);return z<.55?'sazan':z<.9?'levrek':'altinbalik'};
const balikTut=(S,b)=>{koy(S,b,1);sayac(S,'balik',1)};
/* gece: satış, büyüme, yeni gün */
function uyu(S,bay){const R={sat:[],top:0,bay:0,mek:[]};let adet=0;for(const c of S.kutu){const f=ESYA[c.k].sat*c.n;R.sat.push([c.k,c.n,f]);R.top+=f;adet+=c.n}S.kutu=[];S.para+=R.top;S.kazanc+=R.top;sayac(S,'sat',adet);if(bay){R.bay=Math.min(200,Math.round(S.para*.1));S.para-=R.bay}
 const em=mev(S);S.gun++;S.dk=SAB;S.en=bay?60:100;const m=mev(S),ymev=m!=em;R.mevsim=ymev?m:-1;R.solan=0;
 for(const q in S.kare){const k=S.kare[q];if(k.e&&k.s&&k.b<EKIN[k.e].g)k.b++;k.s=0;if(k.e&&!uyar(k.e,m)){delete k.e;delete k.b;R.solan++}else if(!k.e&&rs(S)<.12)delete S.kare[q]}
 S.yag=m==3?(rs(S)<.4?1:0):rs(S)<.22?1:0;if(gunu(S)==1&&S.gun>1)S.yag=0;if(S.yag&&m!=3)for(const q in S.kare)S.kare[q].s=1;
 for(const t of S.tav){t.y=t.s||rs(S)<.6?1:0;t.s=0}
 for(let i=0;i<3;i++){const q=bos(S,ciftlik);if(q>=0){const z=rs(S);S.nes[q]={k:z<.5?'ot':z<.8?'tas0':z<.94?'tas1':'tas2',c:3};if(z<.5)S.nes[q].c=1}}
 for(const q in S.nes)if(S.nes[q].k=='kutuk'&&!ciftlik(q%W,q/W|0)&&rs(S)<.12)S.nes[q]={k:'agac'+ri(S,0,2),c:5};
 if(Object.values(S.nes).filter(n=>n.k=='mantar'||n.k=='cicek').length<8)topla(S,3);
 for(const k of KISI){const a=S.ark[k];a.k=0;a.h=0;const h=kalp(a);if(h>=2&&a.o<1){a.o=1;const T=dukkan(S);const e=T[T.length-1].k;koy(S,e,5);R.mek.push([k,e,5])}else if(h>=4&&a.o<2){a.o=2;S.para+=250;R.mek.push([k,'para',250])}}
 S.x=11.5*16;S.y=12.9*16;S.yon=0;return R}
/* yol bulma: ara kareler (x,y) listesi; yanına=1 ise hedefin yanında durur */
function yolBul(S,x0,y0,x1,y1,yan=0,duv=dolu){const o=new Int32Array(W*H).fill(-1),K=[y0*W+x0];o[K[0]]=K[0];const b=y1*W+x1;for(let i=0;i<K.length;i++){const q=K[i],x=q%W,y=q/W|0;if(q==b||(yan&&Math.abs(x-x1)+Math.abs(y-y1)==1)){const Y=[];let z=q;while(z!=K[0]){Y.push([z%W,z/W|0]);z=o[z]}return Y.reverse()}for(const[a,c]of[[0,1],[1,0],[0,-1],[-1,0]]){const X=x+a,Z=y+c,n=Z*W+X;if(X<0||Z<0||X>=W||Z>=H||o[n]>=0||duv(S,X,Z))continue;o[n]=q;K.push(n)}}return null}
return{W,H,MG,SAB,GECE,EKIN,ESYA,ALET,YAPI,KUMES,KUTU,TABELA,LAMBA,KISI,SEVER,KALP,GOREV,KUM,GEN,TAVF,zem,ciftlik,cit,sabit,dolu,mev,gunu,yil,say,koy,al,kalp,yeni,ilerle,odul,is,uyar,ye,kutuyaKoy,kutudanAl,dukkan,satinal,kumesYap,genisle,tavukAl,sev,konus,hediye,balikSec,balikTut,uyu,yolBul}})();
if(typeof module!='undefined')module.exports=Mantik;
