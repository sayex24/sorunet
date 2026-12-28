/* Pocket Fairground: harita, ziyaretçiler, oyuncaklar, para. Ekran bilmez, node'da da çalışır (arac/denge.js). */
const Mantik=(()=>{
const N=14,KAPI={x:7,y:13};
/* en/boy: kaç kare. kap: kişi, sure: sn, fiyat: kişi başı, mal: yapım, cek: çekicilik, lv: açıldığı seviye */
const TIP={
 atli:{tur:'oyun',en:2,boy:2,kap:6,sure:8,fiyat:2,mal:120,cek:10,lv:1,kapali:1},
 misir:{tur:'yemek',en:1,boy:1,kap:1,sure:2.6,fiyat:2,mal:60,cek:3,lv:1},
 wc:{tur:'wc',en:1,boy:1,kap:2,sure:3.5,fiyat:0,mal:80,cek:1,lv:2},
 zipzip:{tur:'oyun',en:2,boy:2,kap:8,sure:7,fiyat:3,mal:160,cek:12,lv:2,kapali:1},
 gemi:{tur:'oyun',en:2,boy:2,kap:8,sure:8,fiyat:4,mal:380,cek:16,lv:2},
 dondurma:{tur:'yemek',en:1,boy:1,kap:1,sure:2.4,fiyat:4,mal:300,cek:4,lv:3},
 fincan:{tur:'oyun',en:2,boy:2,kap:8,sure:7,fiyat:5,mal:850,cek:19,lv:3},
 donme:{tur:'oyun',en:2,boy:2,kap:12,sure:13,fiyat:6,mal:1600,cek:24,lv:3},
 carpisan:{tur:'oyun',en:3,boy:2,kap:10,sure:10,fiyat:8,mal:4200,cek:28,lv:4,kapali:1},
 uzay:{tur:'oyun',en:2,boy:2,kap:10,sure:9,fiyat:10,mal:6800,cek:31,lv:5},
 korku:{tur:'oyun',en:2,boy:2,kap:8,sure:9,fiyat:13,mal:9500,cek:34,lv:5,kapali:1},
 burger:{tur:'yemek',en:2,boy:1,kap:3,sure:3,fiyat:9,mal:3800,cek:6,lv:5},
 salincak:{tur:'oyun',en:2,boy:2,kap:14,sure:10,fiyat:15,mal:19000,cek:42,lv:6},
 su:{tur:'oyun',en:4,boy:2,kap:16,sure:12,fiyat:20,mal:30000,cek:48,lv:7},
 kule:{tur:'oyun',en:2,boy:2,kap:12,sure:9,fiyat:24,mal:52000,cek:56,lv:8},
 hizli:{tur:'oyun',en:4,boy:2,kap:20,sure:12,fiyat:32,mal:110000,cek:85,lv:9},
 agac:{tur:'sus',en:1,boy:1,mal:20,guz:2,lv:1},cicek:{tur:'sus',en:1,boy:1,mal:45,guz:4,lv:1},lamba:{tur:'sus',en:1,boy:1,mal:90,guz:6,lv:2},havuz:{tur:'sus',en:2,boy:2,mal:900,guz:26,lv:4}};
/* parklar: her biri sıfırdan başlar. mal: her şeyin fiyat çarpanı, gel: bilet çarpanı, ac: önceki parkta gereken seviye */
const PARK=[{ad:'cayir',mal:1,gel:1},{ad:'sahil',mal:1.7,gel:1.4,ac:9},{ad:'kar',mal:2.7,gel:1.9,ac:9}];
/* çalışanlar: tamirci bozulanı kendi onarır (sn), maskot sırada beklemeyi kolaylaştırır */
const EKIP={tamirci:{mal:[1400,16000],sn:[13,5],lv:4},maskot:{mal:[900,12000],sab:[8,18],lv:3}};
const ALAN=[{x:3,y:7,X:10,Y:13},{x:2,y:5,X:11,Y:13,mal:900,lv:3},{x:1,y:3,X:12,Y:13,mal:7500,lv:5},{x:0,y:0,X:13,Y:13,mal:36000,lv:7}];
const YOLMAL=5,ENLV=5;
/* Seviye yalnız görevle atlanır: o seviyenin bütün görevleri bitip ödülleri alınınca. o: para ödülü (parkın çarpanıyla)
   kur: k'den n tane olsun. binen, yemek, kazan, tamir, yuk, gosteri: bu seviyede yapılan. alan, ekip, yildiz, kisi, usta(bir oyuncağı n. seviyeye çıkar), sus: toplam */
const GOREV=[null,
 [{t:'kur',k:'atli',n:1,o:40},{t:'kur',k:'misir',n:1,o:40},{t:'binen',n:12,o:60}],
 [{t:'kur',k:'zipzip',n:1,o:80},{t:'kur',k:'wc',n:1,o:50},{t:'sus',n:2,o:60}],
 [{t:'kur',k:'gemi',n:1,o:150},{t:'yuk',n:3,o:120},{t:'yemek',n:25,o:100}],
 [{t:'kur',k:'fincan',n:1,o:250},{t:'alan',n:1,o:300},{t:'binen',n:120,o:200}],
 [{t:'kur',k:'donme',n:1,o:500},{t:'ekip',n:1,o:300},{t:'tamir',n:2,o:250}],
 [{t:'kur',k:'carpisan',n:1,o:1000},{t:'yildiz',n:4,o:600},{t:'gosteri',n:1,o:800}],
 [{t:'alan',n:2,o:1800},{t:'kur',k:'uzay',n:1,o:1800},{t:'usta',n:4,o:1500}],
 [{t:'kur',k:'korku',n:1,o:2500},{t:'ekip',n:3,o:2500},{t:'binen',n:700,o:2500}],
 [{t:'kur',k:'salincak',n:1,o:5000},{t:'yemek',n:300,o:3000},{t:'kisi',n:50,o:3500}],
 [{t:'alan',n:3,o:8000},{t:'kur',k:'su',n:1,o:8000},{t:'usta',n:5,o:6000}],
 [{t:'kur',k:'kule',n:1,o:14000},{t:'gosteri',n:3,o:7000},{t:'kazan',n:90000,o:7000}],
 [{t:'kur',k:'hizli',n:1,o:30000},{t:'binen',n:4000,o:12000},{t:'yildiz',n:5,o:12000}]];
/* 12. seviyeden sonra görevler kendiliğinden üretilir, giderek büyür */
const gorevler=lv=>{if(GOREV[lv])return GOREV[lv];const u=lv-12,b=[{t:'binen',n:4000+u*1500},{t:'kazan',n:60000+u*30000},{t:'yemek',n:400+u*100},{t:'gosteri',n:2+u%3},{t:'kisi',n:55+Math.min(10,u)},{t:'tamir',n:6+u}];return[0,1,2].map(i=>({...b[(u*2+i*(u%2?1:2)+i)%6],o:9000+u*2500})).filter((g,i,L)=>L.findIndex(h=>h.t==g.t)==i)};
const yeni=(park=0)=>{const S={park,ekip:{tamirci:0,maskot:0},gosteri:0,para:Math.round(260*PARK[park].mal),lv:1,say:{},bas:{},al:[],alan:0,mem:65,bina:[],yol:{},no:0,t:0,m:[],sira:0,top:0};for(let y=9;y<=13;y++)S.yol[7+','+y]=1;for(let x=4;x<=10;x++)S.yol[x+',9']=1;return kur(S)};
/* kayıttan sonra: ızgara ve uzaklıklar yeniden hesaplanır, ziyaretçiler baştan gelir */
function kur(S){S.m=S.m||[];S.say=S.say||{binen:S.binen||0,yuk:S.yuk||0,gosteri:S.gosteri||0};S.bas=S.bas||{...S.say};S.al=S.al||[];S.sira=0;S.park=S.park||0;S.ekip=S.ekip||{tamirci:0,maskot:0};S.yagmur=0;S.bulut=S.bulut||150;S.sov=0;S.akin=0;hesap(S);return S}
const art=(S,k,n=1)=>{S.say[k]=(S.say[k]||0)+n};
const yolMu=(S,x,y)=>!!S.yol[x+','+y];
const YON=[[1,0],[-1,0],[0,1],[0,-1]];
function uzaklik(S,bas){const d={},q=[];for(const[x,y]of bas){d[x+','+y]=0;q.push([x,y])}for(let i=0;i<q.length;i++){const[x,y]=q[i],u=d[x+','+y];for(const[a,b]of YON){const k=(x+a)+','+(y+b);if(S.yol[k]&&d[k]==null){d[k]=u+1;q.push([x+a,y+b])}}}return d}
const cevre=(b,t=TIP[b.k])=>{const L=[];for(let i=0;i<t.en;i++)L.push([b.x+i,b.y-1],[b.x+i,b.y+t.boy]);for(let j=0;j<t.boy;j++)L.push([b.x-1,b.y+j],[b.x+t.en,b.y+j]);return L};
function hesap(S){const g=S.g={};for(const b of S.bina){const t=TIP[b.k];for(let i=0;i<t.en;i++)for(let j=0;j<t.boy;j++)g[(b.x+i)+','+(b.y+j)]=b}
 S.kd=uzaklik(S,[[KAPI.x,KAPI.y]]);S.guz=0;S.cek=0;for(const b of S.bina){const t=TIP[b.k];if(t.guz){S.guz+=t.guz;continue}
  const y=cevre(b).filter(([x,y])=>S.kd[x+','+y]!=null).sort((p,q)=>q[0]+q[1]-p[0]-p[1])[0];b.gir=y||null;b.d=y?uzaklik(S,[y]):null;b.q=b.q||[];b.ic=b.ic||[];b.sr=b.sr||0;b.can=b.can==null?1:b.can;if(b.gir)S.cek+=t.cek*(1+.18*(b.lv-1))}}
const icinde=(S,x,y)=>{const a=ALAN[S.alan];return x>=a.x&&x<=a.X&&y>=a.y&&y<=a.Y};
/* koyulabilir mi: '' ya da neden */
function engel(S,k,x,y,haric){const t=TIP[k];for(let i=0;i<t.en;i++)for(let j=0;j<t.boy;j++){const X=x+i,Y=y+j,b=S.g[X+','+Y];if(!icinde(S,X,Y))return'disari';if(yolMu(S,X,Y)||b&&b!==haric)return'dolu'}if(t.tur!='sus'&&!cevre({x,y},t).some(([X,Y])=>S.kd[X+','+Y]!=null))return'yolsuz';return''}
const adet=(S,k)=>S.bina.filter(b=>b.k==k).length;
const bedel=(S,k)=>{const t=TIP[k];return Math.round(t.mal*PARK[S.park].mal*Math.pow(t.tur=='oyun'?1.7:t.tur=='sus'?1.06:1.45,adet(S,k))/(t.mal>400?10:1))*(t.mal>400?10:1)};
const yukBedel=(b,S)=>{const t=TIP[b.k];return t.tur=='sus'||b.lv>=ENLV?0:Math.round(t.mal*PARK[S.park].mal*.55*Math.pow(1.85,b.lv-1)/5)*5};
/* S.carp: çift kazanç ve Park Kartı çarpanı, kayda girmez */
const ucret=(S,b)=>TIP[b.k].fiyat*(S.carp||1)*PARK[S.park].gel*(1+.32*(b.lv-1))*(.75+S.mem/200)*(1+Math.min(.25,S.guz/600));
const kapa=b=>Math.round(TIP[b.k].kap*(1+.15*(b.lv-1)));
function koy(S,k,x,y){const m=bedel(S,k);if(S.lv<TIP[k].lv||S.para<m||engel(S,k,x,y))return null;S.para-=m;const b={id:++S.no,k,x,y,lv:1,can:1,od:m};S.bina.push(b);hesap(S);return b}
function sil(S,b){for(const m of S.m)if(m.h==b){m.h=null;m.hal='dusun';m.gor=0}S.bina=S.bina.filter(c=>c!==b);S.para+=Math.round((b.od||0)*.5);hesap(S)}
function tasi(S,b,x,y){if(engel(S,b.k,x,y,b))return false;for(const m of S.m)if(m.h==b){m.h=null;m.hal='dusun';m.gor=0}b.q=[];b.ic=[];b.sr=0;b.x=x;b.y=y;hesap(S);return true}
function yukselt(S,b){const m=yukBedel(b,S);if(!m||S.para<m)return false;S.para-=m;b.od=(b.od||0)+m;b.lv++;art(S,'yuk');hesap(S);return true}
function yolKoy(S,x,y){const k=x+','+y;if(!icinde(S,x,y)||S.g[k]||S.yol[k]||S.para<YOLMAL)return false;S.para-=YOLMAL;S.yol[k]=1;hesap(S);return true}
function yolSil(S,x,y){const k=x+','+y;if(!S.yol[k]||x==KAPI.x&&y==KAPI.y)return false;delete S.yol[k];hesap(S);for(const m of S.m)if(S.kd[Math.round(m.x)+','+Math.round(m.y)]==null&&m.hal!='bin'){m.x=KAPI.x;m.y=KAPI.y;m.hal='dusun';if(m.h){m.h.q=m.h.q.filter(q=>q!==m);m.h=null}}return true}
const alanBedel=S=>{const a=ALAN[S.alan+1];return a?Math.round(a.mal*PARK[S.park].mal/50)*50:0};
function buyut(S){const a=ALAN[S.alan+1],m=alanBedel(S);if(!a||S.lv<a.lv||S.para<m)return false;S.para-=m;S.alan++;hesap(S);return true}
const ekipBedel=(S,e)=>{const m=EKIP[e].mal[S.ekip[e]];return m?Math.round(m*PARK[S.park].mal/10)*10:0};
function ekipAl(S,e){const m=ekipBedel(S,e);if(!m||S.lv<EKIP[e].lv||S.para<m)return false;S.para-=m;S.ekip[e]++;return true}
/* gün 200 sn. Havai fişek yalnız akşam, gecede bir kez */
const gun=S=>(S.t/200)%1,aksam=S=>gun(S)>.64&&gun(S)<.95;
const gosteriBedel=S=>Math.max(60,Math.round(hiz(S)*22/10)*10);
function gosteriYap(S){const m=gosteriBedel(S),g=S.t/200|0;if(!aksam(S)||S.sonG===g||S.para<m)return false;S.para-=m;S.sonG=g;art(S,'gosteri');S.sov=13;S.akin=45;for(const k of S.m)k.mut=Math.min(100,k.mut+14);return true}
const tamir=(b,S)=>{b.boz=0;b.bz=0;b.can=1;if(S)art(S,'tamir')};
/* görev */
const yildiz=S=>Math.max(1,Math.min(5,Math.round(S.mem/20*2)/2));
const sayac=(S,g)=>g.t=='kur'?adet(S,g.k):g.t=='alan'?S.alan:g.t=='ekip'?S.ekip.tamirci+S.ekip.maskot:g.t=='yildiz'?yildiz(S):g.t=='kisi'?S.m.length:g.t=='usta'?Math.max(0,...S.bina.filter(b=>TIP[b.k].tur=='oyun').map(b=>b.lv)):g.t=='sus'?S.bina.filter(b=>TIP[b.k].tur=='sus').length:(S.say[g.t]||0)-(S.bas[g.t]||0);
const hedefN=(S,g)=>g.t=='kazan'?g.n*PARK[S.park].gel:g.n;
const bitti=(S,i)=>{const g=gorevler(S.lv)[i];return!!g&&(!!S.al[i]||!!(S.tm||{})[i]||sayac(S,g)>=hedefN(S,g))};
const odulu=(S,g)=>Math.round(g.o*PARK[S.park].mal/10)*10;
/* ödülü al; hepsi alınınca seviye atlar. döner: {o, seviye} */
function gorevAl(S,i){if(S.al[i]||!bitti(S,i))return null;const L=gorevler(S.lv),o=odulu(S,L[i]);S.para+=o;S.al[i]=1;if(L.every((g,j)=>S.al[j])){S.lv++;S.al=[];S.tm={};S.bas={...S.say};return{o,seviye:S.lv}}return{o}}
const enCok=S=>Math.min(70,Math.round(6+S.cek*.42));
function sec(S,m){ /* bir sonraki hedef */
 let en=null,to=0;const L=[];for(const b of S.bina){const t=TIP[b.k];if(!b.gir||b.boz||t.tur=='sus')continue;const u=b.d[Math.round(m.x)+','+Math.round(m.y)];if(u==null)continue;let w=0;
  if(t.tur=='wc')w=m.cis>70?400:0;else if(t.tur=='yemek')w=m.ac>60&&m.para>=1?120+t.cek*8:0;else w=m.gez>0?t.cek*(S.yagmur>0?t.kapali?2:.45:1)*(m.bin[b.id]?.3:1)*(1+.12*(b.lv-1)):0;
  w/=1+Math.max(0,b.q.length-kapa(b)*.6)/kapa(b)*2.2;w/=1+u*.05;if(b.q.length>kapa(b)*2+3)w=0;if(w>0){L.push([b,w]);to+=w}}
 let r=S.rnd()*to;for(const[b,w]of L){r-=w;if(r<=0)return b}return L.length?L[0][0]:null}
function yuru(S,m,h,d){ /* uzaklık haritasında bir adım; vardıysa true */
 let k=h*m.hiz;while(k>0){if(m.hx==null){const x=Math.round(m.x),y=Math.round(m.y),u=d[x+','+y];if(u==null||u==0)return true;const L=YON.filter(([a,b])=>d[(x+a)+','+(y+b)]==u-1);const[a,b]=L[S.rnd()*L.length|0];m.hx=x+a;m.hy=y+b;m.yx=a;m.yy=b}
  const dx=m.hx-m.x,dy=m.hy-m.y,u=Math.hypot(dx,dy);if(u<=k){m.x=m.hx;m.y=m.hy;m.hx=null;k-=u}else{m.x+=dx/u*k;m.y+=dy/u*k;k=0}}return false}
function git(m){m.hal='git';m.h=null;m.hx=null}
function adim(S,h,ol=()=>{}){S.rnd=S.rnd||Math.random;
 /* bir kez ulaşılan görev, sayı sonra düşse de bitmiş sayılır */S.tk=(S.tk||0)-h;if(S.tk<0){S.tk=.5;S.tm=S.tm||{};gorevler(S.lv).forEach((g,i)=>{if(!S.tm[i]&&!S.al[i]&&sayac(S,g)>=hedefN(S,g)){S.tm[i]=1;ol('gorev',i)}})}
 S.t+=h;S.sira-=h*(S.akin>0?2.3:1)*(S.yagmur>0?.6:1);S.akin-=h;S.sov-=h;
 if(S.yagmur>0){S.yagmur-=h;if(S.yagmur<=0){S.bulut=230+S.rnd()*170;ol('gunes')}}else if(S.lv>2&&(S.bulut-=h)<0&&!(S.sov>0)){S.yagmur=38+S.rnd()*14;ol('yagmur')}
 if(S.ekip.tamirci)for(const b of S.bina)if(b.boz&&(b.bz=(b.bz||0)+h)>EKIP.tamirci.sn[S.ekip.tamirci-1]){tamir(b,S);ol('onarildi',b)}
 if(S.sira<=0&&S.m.length<enCok(S)&&S.cek>0){S.sira=(1.1+2.6*S.rnd())*Math.max(.32,1.5-S.mem/70)*(S.cek>60?.7:1);S.m.push({id:++S.no,x:KAPI.x,y:KAPI.y+1.2,hal:'gir',hiz:1.05+S.rnd()*.5,ac:S.rnd()*45,cis:S.rnd()*35,gez:3+(S.rnd()*4|0),para:1,mut:58+Math.min(14,S.guz*.12),bin:{},r:S.rnd()*24|0,dx:(S.rnd()-.5)*.5,dy:(S.rnd()-.5)*.5,bek:0,yok:0})}
 for(const m of S.m){m.ac+=h*.85;m.cis+=h*.62;
  if(m.hal=='gir'){m.y-=h*m.hiz;m.yx=0;m.yy=-1;if(m.y<=KAPI.y){m.y=KAPI.y;m.hal='dusun'}}
  else if(m.hal=='dusun'){const b=sec(S,m);if(m.gez<=0&&m.cis<70&&m.ac<75||m.mut<18){git(m)}else if(b){m.h=b;m.hal='yol';m.hx=null}else{m.yok++;m.mut-=7;ol('dert',m,m.cis>70?'cis':m.ac>60?'ac':'sik');if(m.yok>1)git(m);else{m.hal='bak';m.bek=2.2;if(m.gez>0&&!S.bina.some(b=>TIP[b.k].tur=='oyun'&&b.gir))m.gez=0}}}
  else if(m.hal=='bak'){m.bek-=h;if(m.bek<=0)m.hal='dusun'}
  else if(m.hal=='yol'){const b=m.h;if(!b||!b.d||b.boz){m.hal='dusun';continue}if(yuru(S,m,h,b.d)){m.hal='kuyruk';m.bek=0;b.q.push(m)}}
  else if(m.hal=='kuyruk'){m.bek+=h;if(m.bek>13+(S.ekip.maskot?EKIP.maskot.sab[S.ekip.maskot-1]:0))m.mut-=h*1.5;if(!m.h||m.h.boz||m.bek>40){if(m.h)m.h.q=m.h.q.filter(q=>q!==m);if(m.bek>40){m.mut-=8;ol('dert',m,'kuyruk')}m.h=null;m.hal='dusun'}}
  else if(m.hal=='git'){if(yuru(S,m,h,S.kd)){m.hal='cik'}}
  else if(m.hal=='cik'){m.y+=h*m.hiz;m.yx=0;m.yy=1;if(m.y>KAPI.y+1.6){m.son=1;S.mem+=(Math.max(0,Math.min(100,m.mut))-S.mem)*.05}}}
 if(S.m.some(m=>m.son))S.m=S.m.filter(m=>!m.son);
 for(const b of S.bina){const t=TIP[b.k];if(t.tur=='sus'||b.boz||!b.gir)continue;
  if(b.ic.length){b.sr-=h;if(b.sr<=0){const u=ucret(S,b),kz=u*b.ic.length;S.para+=kz;S.top+=kz;b.kz=(b.kz||0)+kz;for(const m of b.ic){m.hal='dusun';m.yok=0;m.x=b.gir[0];m.y=b.gir[1];m.hx=null;m.h=null;if(t.tur=='wc'){m.cis=0;m.mut+=3}else if(t.tur=='yemek'){m.ac=0;m.mut+=5;m.cis+=14}else{m.gez--;m.mut+=m.bin[b.id]?3:5+t.cek*.12;m.bin[b.id]=1;art(S,'binen')}m.mut=Math.min(100,m.mut)}art(S,'kazan',kz);if(t.tur=='yemek')art(S,'yemek',b.ic.length);if(kz>0)ol('para',b,kz);b.ic=[];b.bk=0;
    if(t.tur=='oyun'){b.can-=(.016+.010*S.rnd())*(S.lv<2?0:1);if(b.can<=0){b.boz=1;for(const m of b.q){m.h=null;m.hal='dusun';m.mut-=5}b.q=[];ol('bozul',b)}}}}
  else if(b.q.length){b.bk=(b.bk||0)+h;const k=kapa(b);if(b.q.length>=k||b.bk>(t.tur=='oyun'?3.2:.1)){b.ic=b.q.splice(0,k);for(const m of b.ic){m.hal='bin'}b.sr=t.sure*(1-.05*(b.lv-1));ol('basla',b)}}}}
/* kapalıyken kazanç: son ortalama gelirin bir kısmı, en çok 2 saat */
const hiz=S=>{let u=0;for(const b of S.bina){const t=TIP[b.k];if(t.fiyat&&b.gir&&!b.boz)u+=ucret(S,b)*kapa(b)/(t.sure+5)}return Math.min(u,enCok(S)*.09*Math.max(1,u/Math.max(1,S.bina.length)*.35))};
const uzakta=(S,sn,saat=2)=>sn<120?0:Math.round(hiz(S)*Math.min(saat*3600,sn)*.12);
/* reklamla kazanılan para: birkaç dakikalık gelir, başta küçük kalsın diye seviyeyle sınırlı */
const bedava=S=>{const c=S.carp;S.carp=1;const h=hiz(S);S.carp=c;return Math.max(40,Math.round(Math.min(h*300,55*(1+S.lv*S.lv)*PARK[S.park].mal)/10)*10)};
/* kayda yazılacak sade hâl */
const paket=S=>({park:S.park,ekip:S.ekip,say:S.say,bas:S.bas,al:S.al,tm:S.tm,sonG:S.sonG,bulut:S.bulut,para:Math.round(S.para),lv:S.lv,alan:S.alan,mem:S.mem,yol:S.yol,no:S.no,t:S.t,top:S.top,bina:S.bina.map(({id,k,x,y,lv,can,od,boz})=>({id,k,x,y,lv,can,od,boz}))});
return{yuru,PARK,EKIP,alanBedel,ekipBedel,ekipAl,gun,aksam,gosteriBedel,gosteriYap,N,KAPI,TIP,ALAN,YOLMAL,ENLV,GOREV,gorevler,hedefN,odulu,bitti,art,yeni,kur,hesap,engel,icinde,yolMu,cevre,adet,bedel,yukBedel,ucret,kapa,koy,sil,tasi,yukselt,yolKoy,yolSil,buyut,tamir,sayac,yildiz,gorevAl,enCok,adim,hiz,bedava,uzakta,paket}})();
if(typeof module!='undefined')module.exports=Mantik;
