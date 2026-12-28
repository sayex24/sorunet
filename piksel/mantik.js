/* Kurallar. Ekran bilmez. S = kayıtlı durum. Kare numarası: y*128+x */
const Mantik=(()=>{
const W=112,H=44,K=128,MG=7,SAB=360,GECE=1440;
const EKIN={havuc:{m:0,g:3,al:12,sat:26},patates:{m:0,g:4,al:22,sat:48},cilek:{m:0,g:5,tek:2,al:55,sat:34},domates:{m:1,g:5,tek:2,al:45,sat:30},misir:{m:1,m2:2,g:6,al:50,sat:92},aycicek:{m:1,m2:2,g:4,al:32,sat:64},kabak:{m:2,g:6,al:65,sat:140},lahana:{m:2,g:4,al:28,sat:60},pancar:{m:3,g:4,al:26,sat:55}};
const ESYA={odun:{sat:3},tas:{sat:3},bakir:{sat:22},kristal:{sat:75},yumurta:{sat:28,ye:12},sazan:{sat:22,ye:10,b:1,z:1},levrek:{sat:48,ye:15,b:1,z:1.5},altinbalik:{sat:130,ye:25,b:1,z:2.2},mantar:{sat:18,ye:14},cicek:{sat:14},demir:{sat:38},altin:{sat:70},ametist:{sat:95},eriktasi:{sat:0},jel:{sat:9},kanat:{sat:16},toz:{sat:32},gecemantar:{sat:34,ye:18},canik:{sat:40,can:50},enik:{sat:40,ye:60},buyume:{sat:60}};
for(const k in EKIN){ESYA[k]={sat:EKIN[k].sat,ye:8+Math.round(EKIN[k].sat/6),ek:1};ESYA['t_'+k]={sat:Math.round(EKIN[k].al*.4)}}
const ALET=['capa','su','balta','kazma','olta','kilic'];
const YAPI=[{k:'benim',x:9,y:10,w:5,h:2,kx:10.5},{k:'dukkan',x:47,y:10,w:6,h:2,kx:49.5},{k:'mila',x:40,y:10,w:4,h:2,kx:40.5},{k:'amara',x:57,y:10,w:4,h:2,kx:59.5},{k:'teo',x:57,y:23,w:4,h:2,kx:58.5},{k:'atolye',x:67,y:10,w:5,h:2,kx:70},{k:'cadi',x:102,y:9,w:4,h:2,kx:103.5}],KUMES={x:20,y:10,w:4,h:2},KUTU={x:15,y:11},TABELA={x:46,y:13},AGIZ={x:76,y:8},KTAB={x:87,y:12};
/* karanlık orman patikası */const patika=x=>13+Math.round(2.6*Math.sin((x-87)*.42));
const LAMBA=[[44,15],[55,15],[44,24],[55,24],[36,12],[17,12],[66,15],[73,12],[79,12]],KLAMBA=[[92,12],[98,17],[101,12],[107,12]];
const G=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const zemin=(()=>{const Z=[];for(let y=0;y<H;y++)for(let x=0;x<W;x++){let t='c';const kiyi=37+(G(x>>2,5)*2|0);if(y>=kiyi)t='s';else if(x>=36&&y>=kiyi-2)t='k';if((x-9)**2/14+(y-28)**2/6<1||(x-80)**2/13+(y-27)**2/6<1||(x-94)**2/9+(y-29)**2/5<1)t='s';
 if(x>=87+(G(1,y>>1)*2|0)&&t=='c')t='d';if(x>=65&&x<=85){const u=4+(G(x>>1,9)*2|0);if(y<u)t='t';else if(y<=8)t='u'}if(t=='c'&&(x==76||x==77)&&y>=9&&y<=12)t='y';if(y==12&&(x==70||x==71))t='y';if(t=='d'||(x>86&&t=='c')){const p=patika(x);if(x<=104&&(y==p||y==p+1))t='z';if((x==103||x==104)&&y>=11&&y<=patika(103))t='z'}
 if((y==13||y==14)&&x>=10&&x<=87)t='y';if((x==10||x==11)&&y==12)t='y';if(y==12&&((x>=40&&x<=41)||(x>=49&&x<=50)||(x>=59&&x<=60)||x==21||x==22))t='y';if(x>=44&&x<=55&&y>=15&&y<=24)t='m';if((x==49||x==50)&&y>24&&y<kiyi-1)t='y';if(y>=25&&y<=26&&x>49&&x<=59)t='y';if(x>=49&&x<=50&&y>=kiyi-1&&y<=41)t='i';Z.push(t)}return Z})();
const dzem=(x,y)=>zemin[Math.max(0,Math.min(H-1,y))*W+Math.max(0,Math.min(W-1,x))];
const ciftlik=(x,y)=>x>=3&&x<=34&&y>=12&&y<=35;
const icinde=(b,x,y)=>x>=b.x&&x<b.x+b.w&&y>=b.y&&y<b.y+b.h;
const cit=(x,y)=>x==35&&y>=6&&y<=35&&y!=13&&y!=14;
const dsabit=(x,y)=>x<1||y<4||x>=W-1||y>=H-1||'stu'.includes(dzem(x,y))||YAPI.some(b=>icinde(b,x,y))||icinde(KUMES,x,y)||(y==KUTU.y&&(x==KUTU.x||x==KUTU.x+1))||cit(x,y)||(x==TABELA.x&&y==TABELA.y-1)||LAMBA.some(l=>l[0]==x&&l[1]==y)||KLAMBA.some(l=>l[0]==x&&l[1]==y)||(x==KTAB.x&&y==KTAB.y-1)||(y==13&&(x==106||x==107))||(x>=48&&x<=51&&y>=18&&y<=20);
/* ev içleri: üst iki sıra duvar, kapı alt kenarda. e: eşya, x, y (taban karesi), i: iş */
const IC={ev:{W:11,H:9,kapi:[5,8],kisi:null,e:[['yatak',2,4,'uyu'],['somine',5,3],['ayna',4,3,'ayna'],['dolap',1,3],['kitaplik',8,3],['pencere',7,2],['tablo',2,1],['hali',4,5],['masa',8,6],['sandalye',8,5],['saksi',9,4],['saksi',1,7]]},
dukkan:{W:12,H:9,kapi:[5,8],kisi:[6,4],e:[['raf',1,3],['raf',3,3],['raf',9,3],['tezgah',5,5,'dukkan'],['tablo',5,2],['tablo',7,2],['hali',4,6],['fici',10,5],['fici',10,6],['kutuk',1,5],['kutuk',1,6],['saksi',1,7]]},
mila:{W:10,H:8,kapi:[4,7],kisi:[4,4],e:[['yatak',8,4],['dolap',7,3],['pencere',5,2],['pencere',3,2],['saksi',1,3],['saksi',2,3],['saksi',1,5],['saksi',8,6],['hali',3,5],['masa',1,6],['tablo',6,1]]},
amara:{W:10,H:8,kapi:[6,7],kisi:[5,4],e:[['yatak',1,4],['kristal',3,3],['kitaplik',4,3],['kristal',6,3],['pencere',8,2],['masa',7,4],['kristal',8,6],['hali',3,5],['kutuk',1,6]]},
teo:{W:10,H:8,kapi:[4,7],kisi:[6,4],e:[['somine',4,3],['yatak',1,4],['balik',3,2],['balik',7,2],['dolap',8,3],['sandalye',7,4],['hali',4,5],['masa',7,6],['kutuk',1,6],['tablo',2,1]]},
atolye:{W:11,H:8,kapi:[7,7],kisi:[6,4],e:[['firin',2,3],['orsu',5,5,'orsu'],['kutuk',4,3],['fici',5,3],['raf',7,3],['fici',9,3],['kutuk',9,4],['fici',1,6],['kutuk',1,5]]},
cadi:{W:11,H:9,kapi:[5,8],kisi:[5,4],e:[['sise',1,3],['kitaplik',3,3],['kazan',5,6,'kazan'],['kure',8,5],['sise',7,3],['kristal',9,3],['tablo',5,2],['kristal',1,5],['saksi',9,7],['fici',1,7],['kutuk',9,6]]}};
const EN={yatak:[1,2],masa:[2,1],somine:[2,1],kitaplik:[2,1],hali:[3,2],tezgah:[4,1],raf:[2,1],firin:[2,1],kazan:[2,1],sise:[2,1]},YOK=['hali','tablo','pencere','balik'];
for(const k in IC){const o=IC[k];o.dolu={};o.is={};for(const[a,x,y,i]of o.e){const[w,h]=EN[a]||[1,1];for(let b=0;b<h;b++)for(let c=0;c<w;c++){if(!YOK.includes(a))o.dolu[(y-b)*K+x+c]=1;if(i)o.is[(y-b)*K+x+c]=i}}}
const hr=S=>S.yer=='dis'?{W,H}:S.yer=='mag'?S.m:IC[S.yer],nesne=S=>S.yer=='dis'?S.nes:S.yer=='mag'?S.m.nes:{};
const zem=(S,x,y)=>{if(S.yer=='dis')return dzem(x,y);const h=hr(S);if(x<0||y<0||x>=h.W||y>=h.H)return'v';if(S.yer=='mag')return h.z[y*h.W+x];return(x>0&&y>2&&x<h.W-1&&y<h.H-1)||(x==h.kapi[0]&&y==h.kapi[1])?'f':'v'};
const sabit=(S,x,y)=>S.yer=='dis'?dsabit(x,y):S.yer=='mag'?zem(S,x,y)!='m':zem(S,x,y)!='f'||!!IC[S.yer].dolu[y*K+x];
const dolu=(S,x,y)=>{if(sabit(S,x,y))return true;const n=nesne(S)[y*K+x];return!!n&&!['ot','mantar','cicek','gecemantar'].includes(n.k)};
const kara=x=>x>=88;
const rs=S=>{S.r=S.r+0x6D2B79F5|0;let t=Math.imul(S.r^S.r>>>15,1|S.r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},ri=(S,a,b)=>a+Math.floor(rs(S)*(b-a+1));
const mev=S=>Math.floor((S.gun-1)/MG)%4,gunu=S=>(S.gun-1)%MG+1,yil=S=>Math.floor((S.gun-1)/(MG*4))+1;
/* çanta */
const say=(S,k)=>(S.canta.find(c=>c.k==k)||{n:0}).n;
const koy=(S,k,n)=>{const c=S.canta.find(c=>c.k==k);if(c)c.n+=n;else S.canta.push({k,n})};
const al=(S,k,n)=>{const i=S.canta.findIndex(c=>c.k==k);if(i<0||S.canta[i].n<n)return false;S.canta[i].n-=n;if(!S.canta[i].n)S.canta.splice(i,1);return true};
const KISI=['mila','kenji','amara','teo','bruno','selvi'],SEVER={mila:['cicek','cilek','aycicek'],kenji:['levrek','domates','altinbalik'],amara:['kristal','misir','lahana'],teo:['mantar','kabak','patates'],bruno:['demir','altin','kabak'],selvi:['gecemantar','ametist','toz']};
const KALP=60,kalp=a=>Math.min(5,Math.floor(a.p/KALP));
const GOREV=[['ek',5,60],['sula',5,40],['sat',5,80],['tanis',4,100],['balik',3,120],['kat',3,150],['odun',30,100],['canavar',10,200],['selvi',1,200],['kumes',1,200],['kazan',1500,300],['kalp',2,250],['kat',10,500],['kabak',5,500],['tasi',1,1500]];
function yeni(r=1+Math.floor(Math.random()*2e9)){const S={v:2,yer:'dis',can:100,kl:0,kz:0,enkat:0,ben:{sac:0,ten:0,ust:0,stil:'kisa',sap:1},r,gun:1,dk:SAB,yag:0,para:120,en:100,x:10.5*16+8,y:12.9*16,yon:0,kova:20,genis:0,canta:[{k:'t_havuc',n:10}],sec:0,kare:{},nes:{},kutu:[],ark:{},tav:[],kumes:0,gi:0,gs:{},kazanc:0,mek:[]};KISI.forEach(k=>S.ark[k]={p:0,k:0,h:0,t:0,o:0});
 for(let y=4;y<H-1;y++)for(let x=1;x<W-1;x++){if(dsabit(x,y)||!'cd'.includes(dzem(x,y)))continue;const z=G(x*7+1,y*13+5),orman=(y<8&&x<65)||x<3;let k=null,yol=[[0,1],[1,0],[-1,0],[0,-1]].some(d=>'ymiz'.includes(dzem(x+d[0],y+d[1])));if(yol)continue;
  if(dzem(x,y)=='d')k=(x-103.5)**2+(y-13)**2<26?0:z<.27?'agac3':z<.33?'ot':z<.35?'tas0':z<.37?'kutuk':0;else if(x>=64)k=y<10?0:z<.2?'agac1':z<.32?'agac0':z<.36?'agac2':z<.42?'ot':z<.45?'tas0':z<.47?'kutuk':0;else if(orman)k=z<.3?'agac1':z<.42?'agac0':0;else if(ciftlik(x,y)){if(y<19&&x>8&&x<24)k=z<.06?'ot':0;else k=z<.045?'agac0':z<.06?'agac2':z<.13?'tas0':z<.26?'ot':z<.28?'kutuk':0}else if(y>=27||x>36&&y<9)k=z<.09?'agac'+(z*300|0)%3:z<.13?'ot':z<.15?'tas0':0;
  if(k&&k.startsWith('agac')&&[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1]].some(d=>(S.nes[(y+d[1])*K+x+d[0]]||{k:''}).k.startsWith('agac')))k=0;
  if(k&&(YAPI.some(b=>x>=b.x-1&&x<=b.x+b.w&&y>=b.y-1&&y<=b.y+b.h+1)||(x>=KUMES.x-1&&x<=KUMES.x+4&&y>=9&&y<=13)))k=0;if(k)S.nes[y*K+x]={k,c:CAN(k)}}
 topla(S,5);S.yarin=0;return S}
const CAN=k=>k.startsWith('agac')?5:k=='kutuk'?3:k.startsWith('tas')?3:1;
function bos(S,f){for(let d=0;d<60;d++){const x=ri(S,2,W-3),y=ri(S,5,35);if(!dsabit(x,y)&&!S.nes[y*K+x]&&!S.kare[y*K+x]&&'cd'.includes(dzem(x,y))&&f(x,y))return y*K+x}return-1}
function topla(S,n){for(let i=0;i<n;i++){const q=bos(S,x=>kara(x));if(q>=0)S.nes[q]={k:'gecemantar',c:1}}for(let i=0;i<n;i++){const m=mev(S),q=bos(S,(x,y)=>(x>35||y<11)&&!kara(x));if(q>=0)S.nes[q]={k:m==2||rs(S)<.35?'mantar':m==3?'mantar':'cicek',c:1}}}
const sayac=(S,k,n)=>{S.gs[k]=(S.gs[k]||0)+n};
const ilerle=S=>{const g=GOREV[S.gi];if(!g)return 0;const k=g[0];return Math.min(g[1],k=='kumes'?S.kumes:k=='kazan'?S.kazanc:k=='tanis'?KISI.filter(q=>S.ark[q].t).length:k=='kat'?S.enkat:k=='selvi'?(S.ark.selvi.t?1:0):k=='kalp'?Math.max(...KISI.map(q=>kalp(S.ark[q]))):S.gs[k]||0)};
const odul=S=>{const g=GOREV[S.gi];if(!g||ilerle(S)<g[1])return 0;S.para+=g[2];S.gi++;return g[2]};
const enerji=(S,n)=>{if(S.en<n)return false;S.en-=n;return true};
/* öndeki kareye uygulanacak iş. secili: alet ya da eşya adı. Sonuç {t:ne oldu,...} ya da null */
const KILIC=[9,15,23,34],KZG=[1,1.6,3.1,5];
function kir(S,x,y,n){/* mağara taşı */const h=S.m,A=[],k=n.k.slice(5);if(k=='bos')A.push(['tas',ri(S,1,2)]);else{A.push([k,k=='kristal'||k=='ametist'?1:ri(S,1,3)]);A.push(['tas',1])}delete h.nes[y*K+x];h.kalan--;if(!h.indi&&(rs(S)<.09||h.kalan<=h.bas*.45))indir(S,x,y);return A}
function indir(S,x,y){S.m.indi=1;S.m.nes[y*K+x]={k:'merdiven',c:9}}
function is(S,x,y,sec){const N=nesne(S),q=y*K+x,n=N[q],k=S.yer=='dis'?S.kare[q]:null,Y={t:'yorgun'};
 if(n&&S.yer=='mag'){if(n.k=='merdiven')return{t:'in'};if(n.k=='cikis')return{t:'cik'};if(n.k=='sandik'){if(n.a)return null;n.a=1;const z=rs(S),L=z<.3?['canik',2]:z<.5?['enik',2]:z<.75?['altin',ri(S,3,5)]:['ametist',2];koy(S,L[0],L[1]);const p=60+S.m.kat*20;S.para+=p;return{t:'sandik',al:[L],para:p}}
  if(!enerji(S,1))return Y;n.c-=KZG[S.kz];if(n.c>0)return{t:'kazma',al:[],alet:'kazma'};const A=kir(S,x,y,n);A.forEach(a=>koy(S,...a));return{t:'kazma',al:A,alet:'kazma',bitti:'tas',merdiven:S.m.nes[q]&&S.m.nes[q].k=='merdiven'}}
 if(S.yer!='dis')return null;
 if(n){if(n.k=='mantar'||n.k=='cicek'||n.k=='gecemantar'){delete S.nes[q];koy(S,n.k,1);return{t:'topla',al:[[n.k,1]]}}
  if(n.k=='ot'){delete S.nes[q];const al_=[];if(rs(S)<.12){const T=Object.keys(EKIN).filter(e=>uyar(e,mev(S)));const e='t_'+T[ri(S,0,T.length-1)];koy(S,e,1);al_.push([e,1])}return{t:'bic',al:al_}}
  const ag=n.k.startsWith('agac'),ku=n.k=='kutuk',al=ag||ku?'balta':'kazma';if(!enerji(S,2))return Y;n.c-=al=='kazma'?KZG[S.kz]:1;if(n.c>0)return{t:al,al:[],alet:al};
  const A=[];if(ag){A.push(['odun',ri(S,6,9)]);if(n.k=='agac2'&&mev(S)==2)A.push(['mantar',2]);S.nes[q]={k:'kutuk',c:3}}else if(ku){A.push(['odun',ri(S,2,4)]);delete S.nes[q]}else{A.push(['tas',ri(S,2,4)]);if(n.k=='tas1')A.push(['bakir',ri(S,1,2)]);if(n.k=='tas2')A.push(['kristal',1]);delete S.nes[q]}
  for(const[a,b]of A){koy(S,a,b);if(a=='odun')sayac(S,'odun',b)}return{t:al,al:A,alet:al,bitti:n.k}}
 if(k&&k.e&&k.b>=EKIN[k.e].g){const e=k.e,c=1+(rs(S)<.15);koy(S,e,c);if(e=='kabak')sayac(S,'kabak',c);if(EKIN[e].tek)k.b=EKIN[e].g-EKIN[e].tek;else delete k.e,delete k.b;return{t:'hasat',al:[[e,c]]}}
 if(k&&!k.e&&sec&&sec.startsWith('t_')){const e=sec.slice(2);if(!uyar(e,mev(S)))return{t:'mevsim'};if(!al(S,sec,1))return null;k.e=e;k.b=0;sayac(S,'ek',1);return{t:'ek'}}
 if(sec=='buyume'&&k&&k.e&&k.b<EKIN[k.e].g){al(S,'buyume',1);k.b=Math.min(EKIN[k.e].g,k.b+2);return{t:'buyu'}}
 if(dzem(x,y)=='s'){if(sec=='olta'){if(!enerji(S,5))return Y;return{t:'olta',alet:'olta'}}if(S.kova<20){S.kova=20;return{t:'doldur',alet:'su'}}return sec=='su'?{t:'kovadolu'}:null}
 if(k&&!k.s&&(k.e||sec=='su')){if(!S.kova)return{t:'kovabos'};if(!enerji(S,1))return Y;let c=0;const yer=S.genis?[[0,0],[-1,0],[1,0]]:[[0,0]];for(const[a,b]of yer){const z=S.kare[(y+b)*K+x+a];if(z&&!z.s&&S.kova>0){z.s=1;S.kova--;c++}}sayac(S,'sula',c);return{t:'sula',alet:'su'}}
 if(sec=='capa'&&!k){if(!ciftlik(x,y)||dzem(x,y)!='c'||dolu(S,x,y))return{t:'olmaz'};if(!enerji(S,2))return Y;S.kare[q]={s:S.yag&&mev(S)!=3?1:0};return{t:'capa',alet:'capa'}}
 if(sec=='kazma'&&k&&!k.e){delete S.kare[q];return{t:'capa',alet:'kazma'}}
 return null}
const uyar=(e,m)=>EKIN[e].m==m||EKIN[e].m2==m;
const ye=(S,k)=>{const e=ESYA[k];if(e&&e.can){if(S.can>=100||!al(S,k,1))return 0;S.can=Math.min(100,S.can+e.can);return e.can}if(!e||!e.ye||(S.en>=100&&S.can>=100)||!al(S,k,1))return 0;S.can=Math.min(100,S.can+e.ye*.4);const o=S.en;S.en=Math.min(100,S.en+e.ye);return S.en-o||1};
const kutuyaKoy=(S,k,n)=>{if(!ESYA[k]||k=='eriktasi'||!al(S,k,n))return false;const c=S.kutu.find(c=>c.k==k);c?c.n+=n:S.kutu.push({k,n});return true};
const kutudanAl=(S,i)=>{const c=S.kutu[i];if(c){koy(S,c.k,c.n);S.kutu.splice(i,1)}};
const dukkan=S=>Object.keys(EKIN).filter(e=>uyar(e,mev(S))).map(e=>({k:'t_'+e,f:EKIN[e].al}));
const satinal=(S,k,n)=>{const f=EKIN[k.slice(2)].al*n;if(S.para<f)return false;S.para-=f;koy(S,k,n);return true};
const KUM={para:600,odun:50,tas:20},GEN=800,TAVF=250;
const kumesYap=S=>{if(S.kumes||S.para<KUM.para||say(S,'odun')<KUM.odun||say(S,'tas')<KUM.tas)return false;S.para-=KUM.para;al(S,'odun',KUM.odun);al(S,'tas',KUM.tas);S.kumes=1;S.tav=[{r:0,y:1,s:0},{r:1,y:1,s:0}];return true};
const genisle=S=>{if(S.genis||S.para<GEN)return false;S.para-=GEN;S.genis=1;return true};
const tavukAl=S=>{if(!S.kumes||S.tav.length>=6||S.para<TAVF)return false;S.para-=TAVF;S.tav.push({r:S.tav.length%2,y:0,s:0});return true};
const sev=(S,i)=>{const t=S.tav[i];if(t.y){t.y=0;koy(S,'yumurta',1);return'yumurta'}if(!t.s){t.s=1;return'sev'}return null};
/* demirci: kılıç ve kazma; cadı: iksirler */
const DOV=[null,[['bakir',8],250],[['demir',10],800],[['altin',10],2200]];
const dov=(S,t)=>{const s=S[t]+1,d=DOV[s];if(!d||S.para<d[1]||say(S,d[0][0])<d[0][1])return false;S.para-=d[1];al(S,...d[0]);S[t]=s;return true};
const IKSIR={canik:[['jel',3],40],enik:[['gecemantar',2],40],buyume:[['toz',2],80]};
const iksir=(S,k)=>{const d=IKSIR[k];if(S.para<d[1]||say(S,d[0][0])<d[0][1])return false;S.para-=d[1];al(S,...d[0]);koy(S,k,1);return true};
const tasVer=S=>{if(!al(S,'eriktasi',1))return false;S.tasi=1;S.gs.tasi=1;S.ark.selvi.p+=120;koy(S,'buyume',10);koy(S,'canik',5);return true};
/* ---- mağara ---- */
const CANAVAR={balcik:{can:20,vur:7,hz:30,d:[['jel',.75,2]]},yarasa:{can:14,vur:7,hz:58,uc:1,d:[['kanat',.6,1]]},bocek:{can:32,vur:10,hz:36,d:[['tas',.8,3],['bakir',.4,2]]},hayalet:{can:38,vur:12,hz:34,uc:1,d:[['toz',.7,1]]},golem:{can:520,vur:20,hz:24,d:[['altin',1,8],['ametist',1,4]]}};
const cv=(t,x,y,kat,v=0)=>{const b=CANAVAR[t],k=t=='golem'?1:1+kat*.07;return{t,v,x:x*16+8,y:y*16+11,can:Math.round(b.can*k),top:Math.round(b.can*k),vur:Math.round(b.vur*(1+kat*.04)),a:0,kx:0,ky:0,bk:0,yon:1}};
const SONKAT=15;
function magYap(S,kat){const boss=kat==SONKAT,mw=boss?22:30+kat%3*2,mh=boss?18:22+kat%2*3,z=new Array(mw*mh).fill('v'),tema=kat<=5?0:kat<=10?1:2,hd=mw*mh*(boss?.55:.42);let n=0,x=mw>>1,y=mh>>1;const ac=(a,b)=>{if(a>1&&b>3&&a<mw-2&&b<mh-2&&z[b*mw+a]=='v'){z[b*mw+a]='m';n++}};
 if(boss){for(let j=5;j<mh-2;j++)for(let i=3;i<mw-3;i++)if((i-mw/2+.5)**2/62+(j-mh/2-1)**2/34<1)ac(i,j)}else for(let t=0;n<hd&&t<9e3;t++){ac(x,y);ac(x+1,y);ac(x,y+1);ac(x+1,y+1);const d=ri(S,0,3);x+=[1,-1,0,0][d];y+=[0,0,1,-1][d];if(x<2||x>mw-4||y<4||y>mh-4){x=mw>>1;y=mh>>1;for(let q=0;q<30;q++){const a=ri(S,2,mw-3),b=ri(S,4,mh-3);if(z[b*mw+a]=='m'){x=a;y=b;break}}}}
 const B=(a,b)=>z[b*mw+a]=='m',T=[];for(let j=4;j<mh-1;j++)for(let i=1;i<mw-1;i++)if(B(i,j))T.push([i,j]);const ust=T.filter(([a,b])=>!B(a,b-1)&&B(a,b+1)&&B(a+1,b));const g=ust.length?ust[ri(S,0,ust.length-1)]:T[0],m={kat,W:mw,H:mh,z,tema,nes:{},cv:[],giris:[g[0],g[1]+1],kalan:0,bas:0,indi:0};m.nes[g[1]*K+g[0]]={k:'cikis',c:9};
 const uz=(a,b)=>Math.abs(a-g[0])+Math.abs(b-g[1]);const cevher=()=>{const r=rs(S);if(r<.62)return'bos';const L=tema==0?['bakir','bakir','bakir','kristal',kat>3?'demir':'bakir']:tema==1?['demir','demir','bakir','kristal',kat>8?'altin':'demir']:['altin','altin','demir','ametist','ametist'];return L[ri(S,0,4)]};
 if(!boss)for(const[a,b]of T)if(uz(a,b)>2&&rs(S)<.21){m.nes[b*K+a]={k:'kaya_'+cevher(),c:tema+3};m.kalan++}m.bas=m.kalan;
 const bosT=T.filter(([a,b])=>!m.nes[b*K+a]&&uz(a,b)>6),AL=tema==0?['balcik','balcik','yarasa',kat>2?'bocek':'balcik']:tema==1?['balcik','yarasa','bocek',kat>7?'hayalet':'bocek']:['hayalet','yarasa','bocek','balcik'];
 if(boss){m.cv.push(cv('golem',mw>>1,(mh>>1)-1,kat))}else for(let i=0;i<Math.min(9,3+(kat>>1))&&bosT.length;i++){const[a,b]=bosT.splice(ri(S,0,bosT.length-1),1)[0],t=AL[ri(S,0,3)];m.cv.push(cv(t,a,b,kat,t=='balcik'?tema:tema==2?1:0))}
 if(kat%4==3&&bosT.length){const[a,b]=bosT[ri(S,0,bosT.length-1)];m.nes[b*K+a]={k:'sandik',c:9}}
 S.m=m;S.yer='mag';S.x=m.giris[0]*16+8;S.y=m.giris[1]*16+12;S.yon=0;S.enkat=Math.max(S.enkat,kat);return m}
/* canavara vuruş: ölürse ganimet */
const vur=(S,c)=>{const h=KILIC[S.kl]*(.85+rs(S)*.3),kr=rs(S)<.1;c.can-=Math.round(kr?h*2:h);const R={h:Math.round(kr?h*2:h),kr,oldu:c.can<=0,al:[]};if(R.oldu){sayac(S,'canavar',1);for(const[k,o,n]of CANAVAR[c.t].d)if(rs(S)<o)R.al.push([k,ri(S,1,n)]);if(c.t=='golem'&&!S.tasi&&!say(S,'eriktasi'))R.al.push(['eriktasi',1]);R.al.forEach(a=>koy(S,...a));if(S.yer=='mag'&&!S.m.indi&&S.m.kat<SONKAT&&S.m.cv.filter(q=>q.can>0).length==0){R.merdiven=1}}return R};
const yaran=(S,h)=>{S.can=Math.max(0,S.can-h);return S.can<=0};
const git=(S,yer,x,y,yon=0)=>{S.yer=yer;S.x=x*16+8;S.y=y*16+12;S.yon=yon;if(yer!='mag')S.m=null};
const kapiDis=k=>{const b=YAPI.find(b=>b.k==(k=='ev'?'benim':k));return[Math.floor(b.kx+.4),b.y+b.h]};
const gir=(S,k)=>{const o=IC[k];git(S,k,o.kapi[0],o.kapi[1]-1,2)},cik=S=>{const[x,y]=kapiDis(S.yer);git(S,'dis',x,y,0)};
/* komşu */
const konus=(S,k)=>{const a=S.ark[k],ilk=!a.t;a.t=1;if(!a.k){a.k=1;a.p+=10}return ilk};
const hediye=(S,k,e)=>{const a=S.ark[k];if(a.h||!ESYA[e]||e=='eriktasi'||!al(S,e,1))return null;a.h=1;const p=SEVER[k].includes(e)?40:e.startsWith('t_')||e=='tas'||e=='odun'?4:15;a.p+=p;return p};
/* balık */
const balikSec=S=>{const z=rs(S);return z<.55?'sazan':z<.9?'levrek':'altinbalik'};
const balikTut=(S,b)=>{koy(S,b,1);sayac(S,'balik',1)};
/* gece: satış, büyüme, yeni gün */
function uyu(S,bay){const R={sat:[],top:0,bay:0,mek:[]};let adet=0;for(const c of S.kutu){const f=ESYA[c.k].sat*c.n;R.sat.push([c.k,c.n,f]);R.top+=f;adet+=c.n}S.kutu=[];S.para+=R.top;S.kazanc+=R.top;sayac(S,'sat',adet);if(bay){R.bay=Math.min(200,Math.round(S.para*.1));S.para-=R.bay}
 const em=mev(S);S.gun++;S.dk=SAB;S.en=bay?60:100;S.can=100;const m=mev(S),ymev=m!=em;R.mevsim=ymev?m:-1;R.solan=0;
 for(const q in S.kare){const k=S.kare[q];if(k.e&&k.s&&k.b<EKIN[k.e].g)k.b++;k.s=0;if(k.e&&!uyar(k.e,m)){delete k.e;delete k.b;R.solan++}else if(!k.e&&rs(S)<.12)delete S.kare[q]}
 S.yag=m==3?(rs(S)<.4?1:0):rs(S)<.22?1:0;if(gunu(S)==1&&S.gun>1)S.yag=0;if(S.yag&&m!=3)for(const q in S.kare)S.kare[q].s=1;
 for(const t of S.tav){t.y=t.s||rs(S)<.6?1:0;t.s=0}
 for(let i=0;i<3;i++){const q=bos(S,ciftlik);if(q>=0){const z=rs(S);S.nes[q]={k:z<.5?'ot':z<.8?'tas0':z<.94?'tas1':'tas2',c:3};if(z<.5)S.nes[q].c=1}}
 for(const q in S.nes)if(S.nes[q].k=='kutuk'&&!ciftlik(q%K,q/K|0)&&rs(S)<.12)S.nes[q]={k:kara(q%K)?'agac3':'agac'+ri(S,0,2),c:5};
 if(Object.values(S.nes).filter(n=>n.k=='mantar'||n.k=='cicek'||n.k=='gecemantar').length<14)topla(S,3);
 for(const k of KISI){const a=S.ark[k];a.k=0;a.h=0;const h=kalp(a);if(h>=2&&a.o<1){a.o=1;const T=dukkan(S);const e=T[T.length-1].k;koy(S,e,5);R.mek.push([k,e,5])}else if(h>=4&&a.o<2){a.o=2;S.para+=250;R.mek.push([k,'para',250])}}
 git(S,'ev',3,4,1);return R}
/* yol bulma: yan=1 ise hedefin yanında durur */
function yolBul(S,x0,y0,x1,y1,yan=0,yer){const T=yer&&yer!=S.yer?{...S,yer}:S,h=hr(T),w=h.W,o=new Int32Array(w*h.H).fill(-1),Q=[y0*w+x0];o[Q[0]]=Q[0];const b=y1*w+x1;for(let i=0;i<Q.length;i++){const q=Q[i],x=q%w,y=q/w|0;if(q==b||(yan&&Math.abs(x-x1)+Math.abs(y-y1)==1)){const Y=[];let z=q;while(z!=Q[0]){Y.push([z%w,z/w|0]);z=o[z]}return Y.reverse()}for(const[a,c]of[[0,1],[1,0],[0,-1],[-1,0]]){const X=x+a,Z=y+c,n=Z*w+X;if(X<0||Z<0||X>=w||Z>=h.H||o[n]>=0||dolu(T,X,Z))continue;o[n]=q;Q.push(n)}}return null}
return{K,AGIZ,KTAB,KLAMBA,IC,EN,hr,nesne,dzem,kara,KILIC,DOV,dov,IKSIR,iksir,tasVer,CANAVAR,cv,SONKAT,magYap,indir,vur,yaran,git,kapiDis,gir,cik,W,H,MG,SAB,GECE,EKIN,ESYA,ALET,YAPI,KUMES,KUTU,TABELA,LAMBA,KISI,SEVER,KALP,GOREV,KUM,GEN,TAVF,zem,ciftlik,cit,sabit,dolu,mev,gunu,yil,say,koy,al,kalp,yeni,ilerle,odul,is,uyar,ye,kutuyaKoy,kutudanAl,dukkan,satinal,kumesYap,genisle,tavukAl,sev,konus,hediye,balikSec,balikTut,uyu,yolBul}})();
if(typeof module!='undefined')module.exports=Mantik;
