/* Çiftlik kuralları. Ekran bilmez, node'da da çalışır.
   Online'a hazır: durum düz JSON, süreler saat damgası, rastgelelik S.r tohumundan, her hareket yap(S,ad,a,t) kapısından geçer. Aynı dosya sunucuda hareketi yeniden oynatıp denetleyebilir. */
const Mantik=(()=>{
const N=16;
const ALAN=[{x:4,y:9,X:11,Y:15,mal:0,lv:1},{x:3,y:7,X:12,Y:15,mal:500,lv:3},{x:2,y:5,X:13,Y:15,mal:1800,lv:5},{x:1,y:3,X:14,Y:15,mal:5000,lv:7},{x:0,y:0,X:15,Y:15,mal:12000,lv:9}];
/* f: taban değer */
const ESYA={bugday:4,misir:8,havuc:14,cilek:26,domates:40,patates:20,kabak:75,aycicek:52,lavanta:90,elma:22,kiraz:48,bal:95,balik:30,kecisut:85,cips:92,corba:150,pizza:430,balikek:125,dondurma:230,kurabiye:215,buket:330,turta:190,yumurta:18,sut:34,yun:64,un:16,ekmek:50,misirek:58,kek:205,yag:80,peynir:118,recel:112,sos:165,kazak:215};
const EKIN={bugday:{sn:20,mal:0,lv:1,xp:1},misir:{sn:60,mal:8,lv:2,xp:2},havuc:{sn:150,mal:14,lv:3,xp:3},cilek:{sn:360,mal:26,lv:5,xp:5},domates:{sn:720,mal:40,lv:6,xp:8},patates:{sn:240,mal:20,lv:4,xp:4},aycicek:{sn:960,mal:52,lv:7,xp:10},kabak:{sn:1500,mal:75,lv:8,xp:14},lavanta:{sn:1800,mal:90,lv:10,xp:17}},VERIM=3;
const BINA={
ev:{en:3,boy:2,sabit:1},ambar:{en:2,boy:2,sabit:1},pano:{en:2,boy:1,sabit:1},tezgah:{en:2,boy:1,sabit:1},
tarla:{en:1,boy:1,mal:15,art:5,lv:1,cok:60,raf:0},
degirmen:{en:2,boy:2,mal:90,lv:2,cok:1,raf:0},firin:{en:2,boy:2,mal:280,lv:3,cok:1,raf:0},mandira:{en:2,boy:2,mal:900,lv:5,cok:1,raf:0},mutfak:{en:2,boy:2,mal:1700,lv:6,cok:1,raf:0},dokuma:{en:2,boy:2,mal:4200,lv:9,cok:1,raf:0},
kafe:{en:2,boy:2,mal:2600,lv:7,cok:1,raf:0},tatlici:{en:2,boy:2,mal:6500,lv:10,cok:1,raf:0},
kiraz:{en:1,boy:1,mal:420,art:80,lv:8,cok:8,raf:0,mey:{k:'kiraz',n:3,sn:900}},kovan:{en:1,boy:1,mal:900,art:250,lv:7,cok:4,raf:0,mey:{k:'bal',n:1,sn:600}},
kumes:{en:3,boy:2,mal:160,lv:2,cok:2,raf:1,hay:'tavuk'},ahir:{en:3,boy:2,mal:520,lv:4,cok:2,raf:1,hay:'inek'},agil:{en:3,boy:2,mal:2400,lv:7,cok:2,raf:1,hay:'koyun'},keciagil:{en:3,boy:2,mal:7000,lv:11,cok:2,raf:1,hay:'keci'},
cicek:{en:1,boy:1,mal:25,lv:1,cok:99,raf:2},saman:{en:1,boy:1,mal:40,lv:2,cok:99,raf:2},korkuluk:{en:1,boy:1,mal:90,lv:3,cok:99,raf:2},elma:{en:1,boy:1,mal:140,art:40,lv:4,cok:10,raf:0,mey:{k:'elma',n:3,sn:480}},golet:{en:2,boy:2,mal:650,lv:5,cok:9,raf:2}};
const HAYVAN={tavuk:{yem:'bugday',ye:2,ver:'yumurta',sn:120,mal:45,cok:4},inek:{yem:'misir',ye:2,ver:'sut',sn:300,mal:180,cok:3},koyun:{yem:'havuc',ye:2,ver:'yun',sn:600,mal:420,cok:3},keci:{yem:'patates',ye:2,ver:'kecisut',sn:900,mal:900,cok:3}};
const TARIF={un:{yer:'degirmen',ist:{bugday:3},sn:30,lv:2},ekmek:{yer:'firin',ist:{un:2},sn:75,lv:3},misirek:{yer:'firin',ist:{misir:3,yumurta:1},sn:120,lv:4},yag:{yer:'mandira',ist:{sut:2},sn:150,lv:5},peynir:{yer:'mandira',ist:{sut:3},sn:300,lv:5},recel:{yer:'mutfak',ist:{cilek:3},sn:300,lv:6},sos:{yer:'mutfak',ist:{domates:3},sn:420,lv:7},turta:{yer:'firin',ist:{un:2,elma:3,yumurta:1},sn:360,lv:6},kek:{yer:'firin',ist:{un:2,yumurta:2,cilek:2},sn:480,lv:8},kazak:{yer:'dokuma',ist:{yun:2},sn:600,lv:9},cips:{yer:'kafe',ist:{patates:3},sn:180,lv:7},balikek:{yer:'kafe',ist:{ekmek:1,balik:2},sn:240,lv:7},corba:{yer:'kafe',ist:{kabak:1,sut:1},sn:360,lv:8},pizza:{yer:'kafe',ist:{un:2,sos:1,peynir:1},sn:600,lv:9},dondurma:{yer:'tatlici',ist:{sut:2,cilek:2,kiraz:1},sn:480,lv:10},kurabiye:{yer:'tatlici',ist:{un:2,bal:1,yumurta:1},sn:420,lv:10},buket:{yer:'dokuma',ist:{aycicek:2,lavanta:2},sn:540,lv:11}},SIRA=3;
const KOMSU=['Mila','Kenji','Amara','Teo'];
/* ortak köy işleri: her biri kalıcı bir kolaylık getirir. sure: komşuların kendi payını (%65) getirdiği dakika */
const KOY=[{ad:'cesme',ist:{bugday:60,misir:30},sure:14,odul:150},{ad:'degirmenk',ist:{un:24,yumurta:30,havuc:40},sure:40,odul:500},{ad:'saat',ist:{ekmek:30,sut:40,misirek:16},sure:90,odul:1400},{ad:'sahne',ist:{recel:24,peynir:24,ekmek:40},sure:180,odul:3500}],PAY=.65;
const GOREV={1:[['bic','bugday',16],['kur','tarla',9],['siparis',0,1]],2:[['kur','degirmen',1],['yap','un',4],['hayvan','tavuk',2]],3:[['kur','firin',1],['siparis',0,5],['komsu',0,5]],4:[['hayvan','inek',2],['sat',0,250],['koy',0,20]],5:[['kur','mandira',1],['bic','cilek',16],['balik',0,4]],6:[['yap','turta',2],['siparis',0,12],['alan',0,2]],7:[['kur','kafe',1],['yap','cips',4],['hayvan','koyun',2]],8:[['yap','corba',3],['bic','kabak',12],['kur','kovan',2]],9:[['kur','dokuma',1],['gemi',0,5],['yap','pizza',3]],10:[['kur','tatlici',1],['yap','dondurma',4],['sat',0,4000]],11:[['hayvan','keci',2],['yap','kurabiye',6],['komsu',0,20]],12:[['yap','buket',5],['gemi',0,18],['siparis',0,20]]};
const gorevler=lv=>{if(GOREV[lv])return GOREV[lv];const u=lv-12,k=Object.keys(TARIF);return[['yap',k[(lv*5)%k.length],5+u*2],['siparis',0,14+u*3],['gemi',0,18+u*2]]};
const OLCU={kur:(S,k)=>say(S,k),hayvan:(S,k)=>S.b.reduce((a,b)=>a+(BINA[b.k].hay==k?b.n:0),0),alan:S=>S.alan,ambar:S=>S.amb};
const say=(S,k)=>S.b.filter(b=>b.k==k).length;
const ilerle=(S,i)=>{const[g,k]=gorevler(S.gv)[i];return OLCU[g]?OLCU[g](S,k):S.gs[g+(k||'')]||0};
const sayac=(S,g,k,n)=>{const a=g+(k||'');S.gs[a]=(S.gs[a]||0)+n};
const rs=S=>(S.r=S.r*16807%2147483647)/2147483647;
const ri=(S,a,b)=>a+Math.floor(rs(S)*(b-a+1));
/* ---------- ambar ---------- */
const KAP=n=>50+n*25,kapMal=n=>Math.round(120*Math.pow(1.65,n)/10)*10;
const dolu=S=>Object.values(S.am).reduce((a,b)=>a+b,0),yer=S=>KAP(S.amb)-dolu(S);
const var_=(S,ist)=>Object.keys(ist).every(k=>(S.am[k]||0)>=ist[k]);
const al=(S,ist)=>{for(const k in ist)S.am[k]-=ist[k]},koyA=(S,k,n)=>{S.am[k]=(S.am[k]||0)+n};
/* ---------- yer ---------- */
const uyar=(S,k,x,y,ben)=>{const A=ALAN[S.alan],T=BINA[k];if(x<A.x||y<A.y||x+T.en-1>A.X||y+T.boy-1>A.Y)return false;return!S.b.some(b=>{if(b==ben)return false;const U=BINA[b.k];return x<b.x+U.en&&b.x<x+T.en&&y<b.y+U.boy&&b.y<y+T.boy})};
const mal=(S,k)=>BINA[k].mal+(BINA[k].art||0)*Math.max(0,say(S,k)-6)+(BINA[k].cok==2&&say(S,k)?BINA[k].mal*2:0);
const ekle=(S,k,x,y,t=0)=>{const b={id:S.id++,k,x,y};if(BINA[k].hay)b.n=0;if(BINA[k].mey)b.t0=t;if(Object.values(TARIF).some(r=>r.yer==k))b.q=[];S.b.push(b);return b};
/* ---------- süreler ---------- */
/* seviye: her iş yıldız kazandırır */
const XPG=lv=>Math.round((8+22*Math.pow(lv,2.08))/5)*5,xpU=k=>Math.max(2,Math.round(ESYA[k]/9));
const meyHal=(b,t)=>t-b.t0>=BINA[b.k].mey.sn*1000?'hazir':'bekle';
const hiz=(S,i)=>S.koy.as>i?.9:1;
const ekSure=(S,k)=>EKIN[k].sn*1000*hiz(S,0),olgun=(S,b,t)=>b.ek&&t-b.t0>=ekSure(S,b.ek),oran=(S,b,t)=>Math.min(1,(t-b.t0)/ekSure(S,b.ek));
const hayHal=(b,t)=>!b.n?'bos':!b.t0?'ac':t-b.t0>=HAYVAN[BINA[b.k].hay].sn*1000?'hazir':'yer';
/* ---------- balık ve gemi ---------- */
const BALV=5,BALN=6,BALS=9e5,GEMV=9,GEMK=18e5,GEMB=9e5;
const balHak=(S,t)=>t-S.bal.t>=BALS?BALN:BALN-S.bal.n;
/* gemi: 6 kasa ister, 30 dakika bekler, gidince 15 dakikada yenisi gelir. Hepsi dolarsa ek ödül */
function gemiUret(S,t){const L=yapar(S).filter(k=>ESYA[k]>=16).sort(()=>rs(S)-.5),K=[];for(let i=0;i<3;i++){const k=L[i%L.length],h=60+Math.pow(S.lv,1.7)*7,n=Math.max(1,Math.min(EKIN[k]?16:5,Math.round(h*(.8+rs(S)*.5)/ESYA[k])));for(let j=0;j<2;j++)K.push({k,n,d:0})}return{id:S.id++,var:1,t:t+GEMK,k:K}}
const kasaPara=k=>Math.round(ESYA[k.k]*k.n*1.2),gemiOdul=S=>Math.round(S.gemi.k.reduce((a,k)=>a+kasaPara(k),0)*.4/10)*10;
/* ---------- sipariş ---------- */
const yapar=S=>Object.keys(ESYA).filter(k=>EKIN[k]?EKIN[k].lv<=S.lv:TARIF[k]?TARIF[k].lv<=S.lv&&say(S,TARIF[k].yer):k=='balik'?S.lv>=BALV:S.b.some(b=>BINA[b.k].hay&&b.n&&HAYVAN[BINA[b.k].hay].ver==k||(BINA[b.k].mey||{}).k==k));
function sipUret(S){const L=yapar(S),ist={};let h=14+Math.pow(S.lv,1.6)*9+rs(S)*S.lv*8,p=0;const c=S.nsip<2?1:ri(S,1,Math.min(3,1+(S.lv>1)+(S.lv>3)));for(let i=0;i<c;i++){const q=L.filter(k=>!ist[k]&&ESYA[k]<=h/c*1.1+4);if(!q.length)break;const w=q[Math.floor(Math.pow(rs(S),.7)*q.length)],n=Math.max(1,Math.min(EKIN[w]?14:6,Math.round(h/c/ESYA[w])));ist[w]=n;p+=n*ESYA[w]}S.nsip++;return{id:S.id++,kim:ri(S,0,3),ist,para:Math.round(p*1.3+4)}}
const sipPara=(S,s)=>Math.round(s.para*(S.koy.as>2?1.1:1)*(S.kart?1.2:1));
const sipXp=s=>Math.round(s.para*.16+2);
const SIPN=S=>S.lv<2?2:S.lv<5?3:4;
/* ---------- köy ---------- */
const komPay=(S,k,t)=>{const K=KOY[S.koy.as];return Math.floor(K.ist[k]*PAY*Math.min(1,Math.max(0,t-S.koy.t0)/(K.sure*6e4)))};
const koyVar=(S,k,t)=>Math.min(KOY[S.koy.as].ist[k],komPay(S,k,t)+(S.koy.ben[k]||0));
const koyOran=(S,t)=>{const K=KOY[S.koy.as];if(!K)return 1;let a=0,b=0;for(const k in K.ist){a+=koyVar(S,k,t)*ESYA[k];b+=K.ist[k]*ESYA[k]}return a/b};
/* ---------- hareketler: başarılıysa doğru bir değer döner ---------- */
const bul=(S,id)=>S.b.find(b=>b.id==id);
/* ---------- elmas ve reklam ---------- */
const HAK={para:5,elmas:3,hiz:12},gun=t=>Math.floor(t/864e5),hakVar=(S,k,t)=>HAK[k]-(S.rk.g==gun(t)?S.rk[k]||0:0),hakYe=(S,k,t)=>{if(S.rk.g!=gun(t))S.rk={g:gun(t)};S.rk[k]=(S.rk[k]||0)+1};
const bedPara=S=>Math.round((30+Math.pow(S.lv,1.7)*20)/10)*10,elPara=S=>bedPara(S)*4,elBedel=ms=>Math.max(1,Math.ceil(ms/3e5)),REKHIZ=18e5;
/* binanın süren işinin kalan süresi (ms), yoksa 0 */
const kalan=(S,b,t)=>{if(b.ek)return Math.max(0,b.t0+ekSure(S,b.ek)-t);if(BINA[b.k].hay)return b.t0?Math.max(0,b.t0+HAYVAN[BINA[b.k].hay].sn*1000-t):0;if(BINA[b.k].mey)return Math.max(0,b.t0+BINA[b.k].mey.sn*1000-t);const q=b.q&&b.q.find(q=>q.bit>t);return q?q.bit-t:0};
const URUN={baslangic:{el:25,kat:6},elmas1:{el:25},elmas2:{el:130},elmas3:{el:400}};
const E={
hizla(S,a,t){const b=bul(S,a.id),k=b?kalan(S,b,t):0;if(!k)return 0;if(a.rek){if(k>REKHIZ||hakVar(S,'hiz',t)<1)return 0;hakYe(S,'hiz',t)}else{const m=elBedel(k);if(S.el<m)return 0;S.el-=m}if(b.q)for(const q of b.q){if(q.bit>t){q.bas-=k;q.bit-=k}}else b.t0-=k;return 1},
bedava(S,a,t){if(a.tur=='balik'){if(S.lv<BALV||S.bal.r==S.bal.t||balHak(S,t)>0)return 0;S.bal.r=S.bal.t;S.bal.n-=3;return{n:3}}if(a.tur!='para'&&a.tur!='elmas'||hakVar(S,a.tur,t)<1)return 0;hakYe(S,a.tur,t);if(a.tur=='elmas'){S.el+=2;return{el:2}}const p=bedPara(S);S.para+=p;return{para:p}},
altin(S){if(S.el<10)return 0;const p=elPara(S);S.el-=10;S.para+=p;return{para:p}},
gunluk(S,a,t){if(!S.kart||S.kg==gun(t))return 0;S.kg=gun(t);S.el+=3;return{el:3}},
satinal(S,a){const u=URUN[a.id];if(a.id=='kart'){S.kart=1;return 1}if(a.id=='reklamsiz'){S.rsiz=1;return 1}if(!u)return 0;S.el+=u.el;if(u.kat)S.para+=bedPara(S)*u.kat;return 1},
ek(S,a,t){const b=bul(S,a.id),e=EKIN[a.k];if(!b||b.k!='tarla'||b.ek||!e||e.lv>S.lv)return 0;/* tohum: ambardan 1 tane; yoksa parayla */if(S.am[a.k]>0)S.am[a.k]--;else if(S.para>=e.mal)S.para-=e.mal;else return 0;b.ek=a.k;b.t0=t;b.su=0;return 1},
bic(S,a,t){const b=bul(S,a.id);if(!b||!olgun(S,b,t)||yer(S)<VERIM)return 0;const k=b.ek;koyA(S,k,VERIM);sayac(S,'bic',k,VERIM);b.ek=null;S.xp+=EKIN[k].xp;return{k,n:VERIM,xp:EKIN[k].xp}},
meyve(S,a,t){const b=bul(S,a.id),m=b&&BINA[b.k].mey;if(!m||meyHal(b,t)!='hazir'||yer(S)<m.n)return 0;koyA(S,m.k,m.n);sayac(S,'yap',m.k,m.n);b.t0=t;S.xp+=5;return{k:m.k,n:m.n,xp:5}},
kur(S,a,t){const T=BINA[a.k];if(!T||T.sabit||T.lv>S.lv||say(S,a.k)>=T.cok||!uyar(S,a.k,a.x,a.y))return 0;const m=mal(S,a.k);if(S.para<m)return 0;S.para-=m;return ekle(S,a.k,a.x,a.y,t)},
tasi(S,a){const b=bul(S,a.id);if(!b||!uyar(S,b.k,a.x,a.y,b))return 0;b.x=a.x;b.y=a.y;return 1},
sok(S,a){const b=bul(S,a.id);if(!b||BINA[b.k].raf!=2)return 0;S.b=S.b.filter(c=>c!=b);S.para+=Math.floor(BINA[b.k].mal/2);return 1},
hayvan(S,a,t){const b=bul(S,a.id),H=b&&HAYVAN[BINA[b.k].hay];if(!H||b.n>=H.cok||S.para<hayMal(S,b)||hayHal(b,t)=='hazir')return 0;S.para-=hayMal(S,b);b.n++;return 1},
besle(S,a,t){const b=bul(S,a.id),H=b&&HAYVAN[BINA[b.k].hay];if(!H||hayHal(b,t)!='ac'||(S.am[H.yem]||0)<H.ye*b.n)return 0;S.am[H.yem]-=H.ye*b.n;b.t0=t;return 1},
topla(S,a,t){const b=bul(S,a.id),H=b&&HAYVAN[BINA[b.k].hay];if(!H||hayHal(b,t)!='hazir'||yer(S)<b.n)return 0;koyA(S,H.ver,b.n);sayac(S,'yap',H.ver,b.n);b.t0=0;const xp=xpU(H.ver)*b.n;S.xp+=xp;return{k:H.ver,n:b.n,xp}},
uret(S,a,t){const b=bul(S,a.id),r=TARIF[a.k];if(!b||!r||r.yer!=b.k||r.lv>S.lv||b.q.length>=SIRA||!var_(S,r.ist))return 0;al(S,r.ist);const bas=Math.max(t,b.q.length?b.q[b.q.length-1].bit:0);b.q.push({k:a.k,bas,bit:bas+r.sn*1000*hiz(S,1)});return 1},
aluret(S,a,t){const b=bul(S,a.id);if(!b||!b.q||!b.q[0]||b.q[0].bit>t||yer(S)<1)return 0;const k=b.q.shift().k;koyA(S,k,1);sayac(S,'yap',k,1);S.xp+=xpU(k);return{k,n:1,xp:xpU(k)}},
teslim(S,a,t){const i=S.sip.findIndex(s=>s.id==a.id),s=S.sip[i];if(!s||s.bekle||!var_(S,s.ist))return 0;al(S,s.ist);const p=sipPara(S,s);S.para+=p;sayac(S,'siparis',0,1);S.sip[i]={id:S.id++,bekle:t+(30+S.lv*8)*1e3};const xp=sipXp(s);S.xp+=xp;return{para:p,kim:s.kim,xp}},
gec(S,a,t){const i=S.sip.findIndex(s=>s.id==a.id);if(i<0||S.sip[i].bekle)return 0;S.sip[i]={id:S.id++,bekle:t+90e3};return 1},
koytez(S,a,t){const T=S.tez[a.i],top=ESYA[a.k];if(T||a.i>=4||!top||!(a.n>=1&&a.n<=10)||(S.am[a.k]||0)<a.n||![0,1,2].includes(a.f))return 0;S.am[a.k]-=a.n;/* ucuz çabuk, pahalı yavaş satılır */S.tez[a.i]={k:a.k,n:a.n,para:Math.max(1,Math.round(top*a.n*[.75,1,1.2][a.f])),kim:ri(S,0,3),bit:t+Math.round((12+top*a.n*1.8)*[.45,1,2.4][a.f]*(.8+rs(S)*.4)*(S.koy.as>3?.7:1))*1000};return 1},
altez(S,a,t){const T=S.tez[a.i];if(!T||T.bit>t)return 0;S.para+=T.para;sayac(S,'sat',0,T.para);S.tez[a.i]=null;return{para:T.para}},
bagis(S,a,t){const K=KOY[S.koy.as];if(!K||S.lv<2||!K.ist[a.k])return 0;const n=Math.min(a.n,S.am[a.k]||0,K.ist[a.k]-koyVar(S,a.k,t));if(n<1)return 0;S.am[a.k]-=n;S.koy.ben[a.k]=(S.koy.ben[a.k]||0)+n;sayac(S,'koy',0,n);const p=Math.round(ESYA[a.k]*n*.6);S.para+=p;const xp=Math.max(1,Math.round(ESYA[a.k]*n*.08));S.xp+=xp;return{n,para:p,xp}},
sula(S,a,t){if(S.lv<2)return 0;const v=S.kom[a.i];if(t-v.t>=8*6e4){v.t=t;v.su=[]}if(v.su.length>=5||v.su.includes(a.id))return 0;v.su.push(a.id);const p=2+S.lv*2;S.para+=p;sayac(S,'komsu',0,1);let h=null;if(v.su.length==5&&yer(S)>=3){const L=yapar(S).filter(k=>ESYA[k]<20+S.lv*12);h={k:L[ri(S,0,L.length-1)],n:3};koyA(S,h.k,3)}S.xp+=2;return{para:p,hediye:h,xp:2}},
balik(S,a,t){if(S.lv<BALV||balHak(S,t)<1)return 0;if(t-S.bal.t>=BALS)S.bal={t,n:0};const n=Math.max(0,Math.min(2,a.iyi|0));if(n&&yer(S)<n)return 0;S.bal.n++;if(n){koyA(S,'balik',n);sayac(S,'balik',0,n);S.xp+=4*n}return{n,xp:4*n}},
kutu(S,a,t){const G=S.gemi,k=G&&G.var&&t<G.t&&G.k[a.i];if(!k||k.d||(S.am[k.k]||0)<k.n)return 0;S.am[k.k]-=k.n;k.d=1;const p=kasaPara(k),xp=Math.round(p*.14+2);S.para+=p;S.xp+=xp;sayac(S,'gemi',0,1);let bit=0;if(G.k.every(q=>q.d)){bit=gemiOdul(S);S.para+=bit;S.xp+=20+S.lv*3;G.var=0;G.t=t+GEMB}return{para:p,xp,bit}},
alan(S){const A=ALAN[S.alan+1];if(!A||A.lv>S.lv||S.para<A.mal)return 0;S.para-=A.mal;S.alan++;return 1},
ambar(S){const m=kapMal(S.amb);if(S.para<m||S.amb>=12)return 0;S.para-=m;S.amb++;return 1},
gorev(S,a){const g=gorevler(S.gv)[a.i];if(!g||S.gv>S.lv||S.gal[a.i]||ilerle(S,a.i)<g[2])return 0;S.gal[a.i]=1;const p=gorOdul(S.gv),xp=4+S.gv*S.gv*2;S.para+=p;S.xp+=xp;if(S.gal.every(Boolean)){S.gv++;S.gal=[0,0,0];S.gs={}}return{para:p,xp}}};
const hayMal=(S,b)=>{const H=HAYVAN[BINA[b.k].hay];return Math.round(H.mal*(1+b.n*.5)/5)*5},gorOdul=lv=>10+lv*lv*8;
function yap(S,ad,a,t){if(ad=='gorev')a={...a,t};const r=E[ad]?E[ad](S,a||{},t):0;if(r)S.no++;while(S.xp>=XPG(S.lv)){S.xp-=XPG(S.lv);S.lv++;S.para+=S.lv*10;S.el+=2;if(S.lv==2)S.koy.t0=t}return r}
/* eski kayıtlar */
const tasin=(S,t)=>{if(S.xp==null){S.xp=0;S.gv=S.lv}if(!S.bal){S.bal={t:0,n:0};S.gemi=null}if(S.el==null){S.el=10;S.rk={g:0};S.kart=S.rsiz=S.kg=0}for(const b of S.b)if(BINA[b.k].mey&&!b.t0)b.t0=t;return S};
/* ---------- zaman: sipariş yenilenir, komşu yardım eder, köy işi biter ---------- */
function tik(S,t,ol=()=>{}){
 while(S.sip.length<SIPN(S))S.sip.push(sipUret(S));
 S.sip.forEach((s,i)=>{if(s.bekle&&t>=s.bekle){S.sip[i]=sipUret(S);ol('yenisip')}});
 if(S.lv>1&&t>=S.yard){const L=S.b.filter(b=>b.ek&&!b.su&&oran(S,b,t)<.7);if(L.length&&S.yard){const b=L[ri(S,0,L.length-1)];b.su=1;b.t0-=ekSure(S,b.ek)*.3;ol('yardim',b,ri(S,0,3))}S.yard=t+ri(S,70,160)*1000}
 if(S.lv>=GEMV){const G=S.gemi;if(!G||!G.var&&t>=G.t){S.gemi=gemiUret(S,t);ol('gemi')}else if(G.var&&t>=G.t){G.var=0;G.t=t+GEMB;ol('gemigit')}}
 const K=KOY[S.koy.as];if(K&&S.lv>1&&Object.keys(K.ist).every(k=>koyVar(S,k,t)>=K.ist[k])){const az=Object.keys(K.ist).some(k=>S.koy.ben[k]);if(az){S.para+=K.odul;S.koy={as:S.koy.as+1,t0:t,ben:{}};ol('koybitti',K)}}}
function yeni(t,r=1+Math.floor(Math.random()*2e9)){const S={v:1,no:0,r,id:1,lv:1,xp:0,gv:1,para:60,am:{bugday:4},amb:0,alan:0,b:[],sip:[],nsip:0,tez:[null,null,null,null],koy:{as:0,t0:t,ben:{}},kom:KOMSU.map(()=>({t:0,su:[]})),gs:{},gal:[0,0,0],yard:0,bal:{t:0,n:0},gemi:null,el:10,rk:{g:0},kart:0,rsiz:0,kg:0};
 ekle(S,'ev',4,9);ekle(S,'ambar',10,9);ekle(S,'pano',5,15);ekle(S,'tezgah',10,15);for(let i=0;i<6;i++){const b=ekle(S,'tarla',6+i%3,12+(i/3|0));if(i<4){b.ek='bugday';b.t0=t-(i<2?3e4:12e3)}}ekle(S,'cicek',4,11);ekle(S,'cicek',7,10);tik(S,t);return S}
/* komşu çiftliği: aynı biçimde bir durum, online olunca sunucudan gelecek */
function komsu(i,lv,t){let S=yeni(t,7919*(i+3)+(lv*31));S.lv=S.gv=Math.max(3,lv+[1,0,2,-1][i]);S.alan=Math.min(4,1+(S.lv/3|0));S.b=[];const A=ALAN[S.alan],r=()=>rs(S);ekle(S,'ev',A.x+[0,4,A.X-A.x-3,2][i],A.y);ekle(S,'ambar',A.x+[5,0,1,6][i],A.y);ekle(S,'pano',5,15);ekle(S,'tezgah',9,15);
 const dene=(k,n)=>{for(let q=0;q<60&&n;q++){const x=ri(S,A.x,A.X),y=ri(S,A.y,A.Y-1);if(uyar(S,k,x,y)){const b=ekle(S,k,x,y);if(b.n===0){b.n=2+(r()*2|0);b.t0=t}n--}}};
 const ek=Object.keys(EKIN).filter(k=>EKIN[k].lv<=S.lv);const bx=A.x+1+i%2,by=A.y+3;for(let p=0;p<2;p++)for(let q=0;q<9;q++){const x=bx+(q%3)+p*4,y=by+(q/3|0);if(uyar(S,'tarla',x,y)){const b=ekle(S,'tarla',x,y);b.ek=ek[(i+p*2+S.lv)%ek.length];b.t0=t-EKIN[b.ek].sn*1000*(.25+r()*.45)}}
 dene('kumes',1);dene('degirmen',1);if(S.lv>3){dene('ahir',1);dene('firin',1)}if(S.lv>6)dene('agil',1);dene('elma',3);dene('cicek',6);dene('saman',2);dene('korkuluk',1);const L=S.b.filter(b=>b.ek);S.kuru=[];while(S.kuru.length<Math.min(5,L.length)){const b=L[ri(S,0,L.length-1)];if(!S.kuru.includes(b.id))S.kuru.push(b.id)}return S}
return{N,ALAN,ESYA,EKIN,BINA,HAYVAN,TARIF,SIRA,KOMSU,KOY,PAY,VERIM,KAP,kapMal,gorevler,ilerle,say,dolu,yer,uyar,mal,var_,olgun,oran,ekSure,hayHal,hayMal,meyHal,XPG,sipXp,sipPara,tasin,HAK,hakVar,bedPara,elPara,elBedel,REKHIZ,kalan,gun,balHak,BALV,BALN,BALS,GEMV,kasaPara,gemiOdul,gorOdul,komPay,koyVar,koyOran,yapar,yap,tik,yeni,komsu}})();
if(typeof module!='undefined')module.exports=Mantik;
