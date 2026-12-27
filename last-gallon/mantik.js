/* Last Gallon: yol, araç fiziği, zombiler. Ekran bilmez, node'da da çalışır (arac/denge.js).
   Birim: 38 = 1 metre. y aşağı doğru büyür. Yol x'e bağlı bir yükseklik dizisidir. */
const Mantik=(()=>{
const G=720,ADIM=20,METRE=38,T=Math.PI*2;
const CARP=1.6; /* zombiye çarpınca yavaşlama: büyüdükçe daha çok */
const VARIL=.7; /* varilden gelen benzin, saniye */
const YOLPARA=.38; /* metre başına */
const rastgele=s=>()=>{s=(s+0x6D2B79F5)|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* w: ağırlık, h: boy, hp, hiz, para */
const TUR={yuru:{w:.10,h:66,hp:1,hiz:22,para:4},kos:{w:.09,h:64,hp:1,hiz:95,para:6},surun:{w:.07,h:24,hp:1,hiz:16,para:3},dev:{w:.42,h:92,hp:4,hiz:15,para:18},
 /* özel zombiler: zipla araca atlar ve asılır, sisko ezilince yolu kayganlaştırır, kalkan mermiyi keser ve hız ister, ciglik çevresini kızdırır, bidon benzin çalıp kaçar */
 zipla:{w:.08,h:58,hp:1,hiz:60,para:7},sisko:{w:.13,h:74,hp:1.4,hiz:14,para:8},kalkan:{w:.17,h:74,hp:3,hiz:18,para:11},ciglik:{w:.08,h:70,hp:1,hiz:10,para:8},bidon:{w:.08,h:66,hp:1,hiz:170,para:4},
 /* buz: donmuş durur, kırılınca yol kısa süre kayar. bomba: üstüne koşar, değince patlar. patron: son bölümün sonu */
 buz:{w:.14,h:70,hp:1,hiz:0,para:7},bomba:{w:.06,h:66,hp:1,hiz:120,para:9},patron:{w:1,h:185,hp:26,hiz:26,para:400},
 kasa:{w:.13,h:44,hp:3,esya:1,para:1},varil:{w:.10,h:46,hp:1,esya:1,para:3}};
const BOLUM=[{ad:'desert',uz:520,tohum:11,zor:1,arac:0},{ad:'city',uz:540,tohum:29,zor:1.5,arac:1},{ad:'snow',uz:560,tohum:47,zor:1.6,arac:2,tut:.8},{ad:'base',uz:600,tohum:83,zor:1.75,arac:3,patron:1}];
/* araçlar: gövde köşeleri, tekerlek yerleri, güçlendirme değerleri (0-3) ve fiyatları */
const ARAC=[
 {ad:'sedan',I:3300,r:[21,22,23,25],tek:[[-54,14],[56,14]],kose:[[-88,-6],[-82,18],[86,18],[90,-4],[44,-14],[20,-42],[-38,-42],[-66,-14]],on:90,arka:-88,ust:-42,
  motor:[400,520,660,830],hiz:[430,520,620,740],tut:[.75,1,1.3,1.6],depo:[7,11,16.5,24],bicak:[1,.84,.68,.55],mermi:[0,14,28,50],roket:[0,1.1,2,3.2],
  fiyat:{motor:[90,320,800],tek:[70,240,600],depo:[80,280,750],bicak:[110,350,850],silah:[160,420,900],roket:[200,480,1000]}},
 {ad:'van',I:4600,r:[25,26,28,30],tek:[[-62,20],[62,20]],kose:[[-98,-8],[-96,24],[94,24],[98,2],[80,-16],[58,-56],[-92,-58]],on:98,arka:-98,ust:-58,
  motor:[460,600,750,920],hiz:[450,550,660,790],tut:[.85,1.1,1.4,1.7],depo:[10.5,17.5,26.5,38],bicak:[.92,.78,.64,.5],mermi:[0,20,40,75],roket:[0,1.4,2.5,4],
  fiyat:{motor:[180,540,1260],tek:[140,410,940],depo:[150,510,1190],bicak:[200,600,1340],silah:[260,680,1430],roket:[310,750,1580]}},
 {ad:'pickup',I:4700,r:[25,26,28,31],tek:[[-62,16],[66,16]],kose:[[-98,-18],[-96,20],[96,20],[101,-2],[92,-20],[46,-24],[26,-48],[-10,-48],[-16,-20]],on:101,arka:-98,ust:-48,
  motor:[500,650,810,990],hiz:[470,570,680,810],tut:[.95,1.25,1.6,2],depo:[11,18.5,28,40],bicak:[.9,.76,.62,.48],mermi:[0,24,48,85],roket:[0,1.5,2.7,4.2],
  fiyat:{motor:[260,720,1620],tek:[220,600,1300],depo:[220,680,1520],bicak:[280,780,1700],silah:[340,880,1800],roket:[400,960,1950]}},
 {ad:'truck',I:8200,r:[26,27,29,32],tek:[[-78,22],[-22,22],[76,22]],kose:[[-112,-30],[-110,28],[108,28],[114,0],[104,-24],[78,-34],[58,-62],[-104,-66]],on:114,arka:-112,ust:-66,
  motor:[370,480,600,730],hiz:[460,560,680,810],tut:[.95,1.2,1.5,1.8],depo:[13,21.5,32.5,46],bicak:[.8,.66,.54,.42],mermi:[0,30,60,110],roket:[0,1.7,3,4.8],
  fiyat:{motor:[340,900,2000],tek:[280,740,1600],depo:[290,860,1900],bicak:[360,960,2100],silah:[420,1080,2200],roket:[500,1180,2400]}}];
const PARCA=['motor','tek','depo','bicak','silah','roket'];
const SEV0=()=>({motor:0,tek:0,depo:0,bicak:0,silah:0,roket:0});
/* ---- yol: düzlük, tepe, rampa, kasis parçaları art arda dizilir ---- */
function yol(b){const B=BOLUM[b],rnd=rastgele(B.tohum),N=Math.ceil((B.uz*METRE+3200)/ADIM),y=new Float32Array(N),yer=[];let i=0,Y=0;
 const koy=v=>{if(i<N)y[i++]=v};for(;i<45;)koy(0);
 const son=B.uz*METRE/ADIM;let n=0;
 while(i<son-20){const p=i/son,z=B.zor*(.35+p*.9),t=n++%5,bas=i;
  if(t==0||t==3){const L=34+rnd()*22|0,f1=rnd()*T,f2=rnd()*T;for(let k=0;k<L;k++)koy(Y+(Math.sin(k*.52+f1)*4+Math.sin(k*.23+f2)*8)*Math.min(1,.65+z*.3)*Math.min(1,k/8,(L-k)/8));yer.push({t:'duz',a:bas,b:i,p})}
  else if(t==1){const L=30+rnd()*16|0,h=(70+rnd()*70)*Math.min(1.2,z);for(let k=0;k<L;k++)koy(Y-h*(1-Math.cos(k/L*T))/2-Math.sin(k*.6)*4.5*Math.min(1,k/6,(L-k)/6));yer.push({t:'tepe',a:bas,b:i,p})}
  else if(t==2){const u=13+rnd()*4|0,h=(46+rnd()*28)*Math.min(1.35,.8+z*.4),d=5;for(let k=0;k<u;k++)koy(Y-h*Math.pow(k/u,1.7));for(let k=0;k<d;k++){const q=k/d;koy(Y-h*(1-q)*(1-q))}const L=22;for(let k=0;k<L;k++)koy(Y);yer.push({t:'rampa',a:bas,b:i,p})}
  else{const L=40,h=(13+rnd()*9)*Math.min(1.5,z+.3);for(let k=0;k<L;k++)koy(Y-Math.max(0,Math.sin(k/L*T*4))*h*1.5);const yeni=Y+(rnd()-.5)*150*Math.min(1.25,z),M=24;for(let k=0;k<M;k++)koy(Y+(yeni-Y)*(1-Math.cos(k/M*Math.PI))/2);Y=yeni;yer.push({t:'kasis',a:bas,b:i,p})}}
 while(i<N)koy(Y);
 for(let k=2;k<N-2;k++)y[k]=(y[k-1]+2*y[k]+y[k+1])/4;
 return{y,N,yer,uz:B.uz*METRE}}
const yuk=(Y,x)=>{const f=x/ADIM+10,i=f|0;if(f<0)return Y.y[0];if(i>=Y.N-1)return Y.y[Y.N-1];const q=f-i;return Y.y[i]*(1-q)+Y.y[i+1]*q};
const egim=(Y,x)=>(yuk(Y,x+9)-yuk(Y,x-9))/18;
/* özel zombilerin yolun neresinden sonra çıkacağı (0-1), bölüm bölüm */
const OZEL=[{bidon:.13,sisko:.24,zipla:.42,kalkan:.6},{bidon:.04,ciglik:.08,sisko:.12,zipla:.2,kalkan:.3},{buz:.03,bidon:.06,ciglik:.1,zipla:.15,sisko:.2,kalkan:.25},{bomba:.04,bidon:.07,kalkan:.1,zipla:.15,ciglik:.2,sisko:.22}];
const OZELMI={bidon:1,sisko:1,zipla:1,kalkan:1,ciglik:1,buz:1,bomba:1,patron:1};
const ESIK={dev:330,kasa:190,kalkan:215,sisko:135};
/* ---- zombiler ve eşyalar ---- */
function doldur(b,Y,gun){const B=BOLUM[b],rnd=rastgele(B.tohum*31+gun),L=[];let id=0;const X=i=>(i-10)*ADIM;
 const ek=(t,x)=>{const k=TUR[t];L.push({id:++id,t,x,y:0,vx:0,hp:k.hp,h:k.h,w:k.w,s:rnd(),yon:-1,sik:0,uyan:0,ren:rnd()*4|0,kat:0})};
 for(const s of Y.yer){const p=s.p*B.zor,a=X(s.a),u=X(s.b)-a;
  if(s.t=='duz'){const n=3+p*9+rnd()*3|0;for(let i=0;i<n;i++){const r=rnd();ek(r<.1+p*.16?'kos':r<.24+p*.1?'surun':'yuru',a+80+rnd()*(u-120))}
   if(p>.28&&rnd()<.35+p*.4)ek('dev',a+u*.8);if(p>.1&&rnd()<.6)ek('varil',a+u*(.35+rnd()*.3));if(p>.9&&rnd()<.5)ek('dev',a+u*.55)}
  else if(s.t=='rampa'){const n=2+p*4|0;for(let i=0;i<n;i++)ek('yuru',a+u*.62+rnd()*u*.36);if(rnd()<.5)ek('varil',a+u*.85)}
  else if(s.t=='tepe'){const n=1+p*3+rnd()*2|0;for(let i=0;i<n;i++)ek(rnd()<.3?'surun':'yuru',a+u*(.35+rnd()*.6))}
  else{const x=a+u*.72,k=1+Math.min(2,p*2.4)|0;for(let i=0;i<k;i++){ek('kasa',x+i*47);if(i<k-1){ek('kasa',x+23+i*47);L[L.length-1].kat=1}}if(p>.4)ek('kos',a+u*.3)}}
 /* yürüyenlerin bir kısmı özel zombi olur; sayı artmaz */
 const r2=rastgele(B.tohum*77+gun*3);let sonX={};for(const z of L)if(z.t=='yuru'){const p=z.x/Y.uz,a=Object.keys(OZEL[b]).filter(t=>p>OZEL[b][t]&&z.x-(sonX[t]||-1e4)>(t=='bidon'?4200:t=='ciglik'?1900:600));if(a.length&&r2()<.5){const t=a[r2()*a.length|0],k=TUR[t];sonX[t]=z.x;z.t=t;z.h=k.h;z.w=k.w;z.hp=k.hp;z.ren%=2}}
 if(B.patron){for(let i=L.length;i--;)if(L[i].x>Y.uz-1150)L.splice(i,1);ek('patron',Y.uz-430);L[L.length-1].ren=0}
 L.sort((a,b)=>a.x-b.x);return L}
/* ---- sürüş ---- */
function basla(b,sev,gun,patronCan){const A=ARAC[BOLUM[b].arac],Y=yol(b),r=A.r[sev.tek];
 const S={b,A,sev,Y,r,x:0,vx:0,vy:0,a:0,w:0,t:0,yakit:A.depo[sev.depo],depo:A.depo[sev.depo],roket:A.roket[sev.roket],roketMax:A.roket[sev.roket],mermi:A.mermi[sev.silah],ates:0,
  tek:A.tek.map(([lx,ly])=>({lx,ly,om:0,rot:0,k:8,yer:0,x:0,y:0})),z:doldur(b,Y,gun),ilk:0,gaz:0,fren:0,nitro:0,para:0,olen:0,hava:0,don:0,takla:0,dur:0,bitti:null,kaygan:0,vur:0,asili:0};
 S.patron=S.z.find(z=>z.t=='patron')||null;if(S.patron&&patronCan>0)S.patron.hp=Math.min(S.patron.hp,patronCan);S.zemin=BOLUM[b].tut||1;
 S.y=yuk(Y,0)-r-14-A.tek[0][1]+4;return S}
const E=26,K=36,IW=15;
function adim(S,h,ol=()=>{}){const A=S.A,Y=S.Y,sv=S.sev;S.t+=h;S.vur=0;S.kaygan=Math.max(0,S.kaygan-h);const tut=A.tut[sv.tek]*(S.kaygan?.42:1)*S.zemin;
 /* yola göre yatıklık: eksi değer burun havada demek */
 const ey=Math.atan(egim(Y,S.x)),yat=Math.atan2(Math.sin(S.a-ey),Math.cos(S.a-ey)),sah=yat<-.3?Math.max(.25,1+(yat+.3)*1.5):1;
 const gaz=S.gaz&&S.yakit>0,c=Math.cos(S.a),s=Math.sin(S.a),r=S.r;let yerde=0;
 if(gaz)S.yakit=Math.max(0,S.yakit-h);S.vy+=G*h;S.vx*=1-.05*h;
 for(const q of S.tek){const ax=c*q.lx-s*q.ly,ay=s*q.lx+c*q.ly,wx=S.x+ax-s*E,wy=S.y+ay+c*E,e=egim(Y,wx),n=Math.hypot(1,e),nx=e/n,ny=-1/n,pen=r-(yuk(Y,wx)-wy)/n;
  q.yer=0;let k=0;
  /* motor ve fren tekerleği döndürür */
  const mx=A.hiz[sv.motor]/r;if(gaz&&q.om<mx){const t=A.motor[sv.motor]*.5*r*(1-.55*Math.max(0,q.om/mx))*sah;q.om+=t/IW*h;if(pen>0)S.w-=t*.22/A.I*h}
  if(S.fren){if(q.om>2)q.om=Math.max(0,q.om-190*h);else if(q.om>-9)q.om-=30*h}else if(!gaz)q.om*=1-.5*h;
  if(pen>0){const d=Math.max(.4,s*nx-c*ny);k=Math.min(E+10,pen/d);const px=wx-S.x-nx*(r-pen),py=wy-S.y-ny*(r-pen),vx=S.vx-S.w*py,vy=S.vy+S.w*px,vn=-(vx*nx+vy*ny);
   let N=Math.max(0,K*k+5.4*vn+(k>E?K*9*(k-E):0));N=Math.min(N,9000);S.vx+=N*nx*h;S.vy+=N*ny*h;S.w+=(px*ny-py*nx)*N/A.I*h;
   const tx=1/n,ty=e/n,vt=(S.vx-S.w*py)*tx+(S.vy+S.w*px)*ty,kol=px*ty-py*tx,J=Math.max(-tut*N*h,Math.min(tut*N*h,-(vt-q.om*r)/(1+kol*kol/A.I+r*r/IW)));
   S.vx+=J*tx;S.vy+=J*ty;S.w+=kol*J/A.I;q.om-=J*r/IW;q.yer=1;yerde++;q.kay=Math.abs(vt-q.om*r);if(vn>330&&S.t>.6){S.vur=vn;ol('in',vn)}}
  q.k+=(Math.min(E,k)-q.k)*Math.min(1,h*60);q.rot+=q.om*h;q.x=S.x+ax-s*(E-q.k);q.y=S.y+ay+c*(E-q.k)}
 /* gövde yere değerse */
 let surt=0;for(const[lx,ly]of A.kose){const px=c*lx-s*ly,py=s*lx+c*ly,X=S.x+px,g=yuk(Y,X)-(S.y+py);if(g>=0)continue;const e=egim(Y,X),n=Math.hypot(1,e),nx=e/n,ny=-1/n,vx=S.vx-S.w*py,vy=S.vy+S.w*px,vn=vx*nx+vy*ny;surt++;
  if(vn<0){const kn=px*ny-py*nx,J=-1.12*vn/(1+kn*kn/A.I);S.vx+=J*nx;S.vy+=J*ny;S.w+=kn*J/A.I;const tx=1/n,ty=e/n,vt=vx*tx+vy*ty,kt=px*ty-py*tx,F=Math.max(-.3*J,Math.min(.3*J,-vt/(1+kt*kt/A.I)));S.vx+=F*tx;S.vy+=F*ty;S.w+=kt*F/A.I;if(vn<-160)ol('govde',-vn,X,yuk(Y,X))}
  S.x-=nx*g*.25;S.y-=ny*g*.25}
 S.yerde=yerde;S.surt=surt;
 /* şahlanınca ya da kuyruğunun üstünde kalınca kendini toparlar */
 if((yerde||surt)&&Math.abs(yat)>.3&&Math.abs(yat)<1.75)S.w-=Math.sign(yat)*Math.min(1,(Math.abs(yat)-.3)*2)*(surt?9:5)*h;
 if(!yerde&&!surt){S.hava+=h;S.don+=S.w*h;if(gaz)S.w-=6.5*h;if(S.fren)S.w+=6.5*h;S.w=Math.max(-4.6,Math.min(4.6,S.w*(1-(gaz||S.fren?.5:1.6)*h)))}
 else{if(yerde&&S.hava>.25){const t=Math.round(Math.abs(S.don)/T);if(t){S.takla+=t;const p=25*t;S.para+=p;ol('takla',t,p)}else if(S.hava>.9){const p=Math.round(S.hava*8);S.para+=p;ol('hava',S.hava,p)}}if(yerde||S.hava>.1){S.hava=0;S.don=0}}
 S.nit=0;if(S.nitro&&S.roket>0){S.roket=Math.max(0,S.roket-h);S.vx+=c*640*h;S.vy+=s*640*h;S.nit=1}
 S.x+=S.vx*h;S.y+=S.vy*h;S.a+=S.w*h;
 varliklar(S,h,ol,c,s);
 /* bitiş */
 if(!S.bitti){if(S.patron&&!S.patron.oldu&&S.x>Y.uz-60){S.x=Y.uz-60;S.vx=-120}if(S.x>=Y.uz)S.bitti='vardi';else{const v=Math.hypot(S.vx,S.vy),ters=Math.abs(yat)>1&&(surt||yerde);if(v<26&&S.t>1.5&&(S.yakit<=0||ters||S.gaz))S.dur+=h;else S.dur=Math.max(0,S.dur-h*3);if(S.dur>(S.yakit<=0?.8:2.4))S.bitti=S.yakit<=0?'yakit':ters?'ters':'sikis'}}}
function oldur(S,z,ol,vx,vy,nasil){if(z.oldu)return;z.oldu=1;const p=TUR[z.t].para;S.para+=p;if(!TUR[z.t].esya)S.olen++;ol('oldu',z,vx,vy,nasil,p);
 if(z.t=='sisko'&&nasil=='ez'){S.kaygan=1.7;ol('kaygan',z)}
 if(z.t=='bidon'){const e=Math.min(.9,S.depo-S.yakit);if(!S.bitti){S.yakit+=e;ol('benzin',z)}}
 if(z.t=='buz'){if(nasil=='ez')S.kaygan=Math.max(S.kaygan,.7);ol('buz',z)}
 if(z.t=='bomba'&&nasil=='ez'){S.vx*=.72;S.vy-=60}
 /* yoldaki varile çarpınca içindeki benzinin birazı depoya girer */
 if(z.t=='varil'&&nasil=='ez'&&!z.atik&&!S.bitti&&S.yakit<S.depo){S.yakit=Math.min(S.depo,S.yakit+VARIL);ol('benzin',z)}
 if(z.t=='varil'||z.t=='bomba'){ol('patla',z.x,z.y-22);for(const q of S.z)if(!q.oldu&&Math.hypot(q.x-z.x,q.y-z.y)<185){const d=(q.x-z.x)||1;q.hp-=q.t=='patron'?1.5:4;if(q.hp<=0)oldur(S,q,ol,Math.sign(d)*420,-420,'patla')}
  const dx=S.x-z.x,dy=S.y-z.y,d=Math.hypot(dx,dy)||1;if(z.atik){if(d<190){S.vx=S.vx*.6-50;S.vy-=110}}else if(d<210){S.vy-=150;S.vx+=70;S.w-=.2}}}
/* patron: önünü keser, varil fırlatır; her hızlı çarpış canını götürür ve seni geri iter */
function patron(S,z,h,ol,c,s,b){const A=S.A,dx=S.x-z.x,uz=Math.abs(dx);z.yon=Math.sign(dx)||-1;z.vk=(z.vk||0)-h;z.bek=(z.bek==null?1.2:z.bek)-h;if(uz<820&&uz>210&&z.x>S.Y.uz-900)z.x+=z.yon*TUR.patron.hiz*h;
 if(z.bek<=0&&uz>250&&uz<820&&S.yakit>0){z.bek=3.6;const u=1.15,x=z.x+z.yon*50,k=TUR.varil;S.z.push({id:9e3+S.t,t:'varil',x,y:z.y-150,yy:150,vy:G*u/2-150/u,vx:Math.max(-760,Math.min(760,(S.x+S.vx*u*.8-x)/u)),hp:1,h:k.h,w:k.w,s:0,ren:0,kat:0,atik:1});ol('firlat',z)}
 if(uz<A.on+44&&S.y>z.y-200){const yon=-z.yon,cv=S.vx*yon;if(z.vk<=0&&cv>150){const d=cv/165*(1.5-b*.7);z.hp-=d;z.vk=.5;S.vx=-yon*(110+cv*.32);S.vy-=70;ol('patronvur',z,d);if(z.hp<=0)oldur(S,z,ol,yon*160,-260,'ez')}
  else if(cv>-40){S.vx-=yon*900*h;z.hp-=.35*h}}}
function varliklar(S,h,ol,c,s){const A=S.A,Y=S.Y,b=A.bicak[S.sev.bicak],L=S.z;
 while(S.ilk<L.length&&L[S.ilk].x<S.x-900)S.ilk++;
 let hedef=null;S.asili=0;
 for(let i=S.ilk;i<L.length;i++){const z=L[i];if(z.x>S.x+1150)break;if(z.oldu)continue;const k=TUR[z.t],dx=S.x-z.x;z.y=yuk(Y,z.x)-(z.kat?44:0);
  if(z.kat&&!z.dus){const alt=L.find(q=>q.kat==0&&q.t=='kasa'&&!q.oldu&&Math.abs(q.x-z.x)<40);if(!alt)z.dus=1}if(z.dus){z.d2=(z.d2||0)+h;z.y+=Math.min(44,360*z.d2*z.d2)}
  z.ad=(z.ad||0)+h;
  if(z.t=='patron'){patron(S,z,h,ol,c,s,b);if(!hedef&&!z.oldu&&dx<-70&&dx>-560)hedef=z;continue}
  if(z.atik){z.x+=z.vx*h;z.yy+=z.vy*h;z.vy-=G*h;z.y-=Math.max(0,z.yy);if(z.yy<=0||Math.abs(z.x-S.x)<A.on&&Math.abs(z.y-20-S.y)<62)oldur(S,z,ol,0,0,'patla');continue}
  if(z.tut){ /* araca asılı: ağırlık yapar; sert iniş, roket ya da zaman düşürür */
   z.tut+=h;S.asili++;z.x=S.x+c*z.lx-s*A.ust;z.y=S.y+s*z.lx+c*A.ust;if(S.asili<4)S.vx*=1-.3*h;if(S.vur>430||S.nit||z.tut>4.2)oldur(S,z,ol,S.vx*.5-130,-300,'dustu');continue}
  if(!k.esya){z.yon=z.t=='bidon'?-(Math.sign(dx)||1):Math.sign(dx)||1;
   if(z.hav){z.x+=z.vx*h;z.yy+=z.vy*h;z.vy-=G*h;if(z.yy<=0){z.yy=0;z.hav=0;z.bek=1.2}z.y-=z.yy}
   else if(!z.sik&&!(z.t=='bidon'&&Math.abs(dx)>620)&&!(z.t=='ciglik'&&z.cig))z.x+=z.yon*k.hiz*(z.kiz?2.6:1)*(.7+z.s*.6)*(Math.abs(dx)<760?1:.25)*h;
   if(z.bek>0)z.bek-=h;
   if(z.t=='zipla'&&!z.hav&&!(z.bek>0)&&dx<0&&dx>-150-S.vx*.45&&S.vx>60){z.hav=1;z.yy=1;z.vy=400;const u=.62;z.vx=Math.max(-330,Math.min(420,(S.x+S.vx*u-z.x)/u));ol('zipladi',z)}
   if(z.t=='ciglik'&&!z.cig&&dx<0&&dx>-560){z.cig=1;z.cz=0;for(const q of L)if(!q.oldu&&!TUR[q.t].esya&&Math.abs(q.x-z.x)<520)q.kiz=1;ol('ciglik',z)}}
  /* araçla temas: boyun üç noktası araç kutusunun içinde mi */
  let deg=0;for(const f of[.12,.55,.95]){const X=z.x-S.x,Z=z.y-z.h*f-S.y,lx=c*X+s*Z,ly=-s*X+c*Z,gen=k.esya?18:z.t=='dev'?16:9;if(lx>A.arka-gen&&lx<A.on+(S.sev.bicak?14:0)+gen&&ly>A.ust+(lx>A.on*.55?26:0)&&ly<A.tek[0][1]+34){deg=lx>0?1:-1;break}}
  if(deg&&z.hav&&z.t=='zipla'&&S.asili<3){z.hav=0;z.tut=.01;z.lx=Math.max(A.arka+34,Math.min(A.on-60,c*(z.x-S.x)+s*(z.y-S.y)));ol('asildi',z);continue}
  if(deg){const v=Math.hypot(S.vx,S.vy),yon=Math.sign(z.x-S.x)||1,cv=S.vx*yon,esik=(ESIK[z.t]||105)*(.45+.55*b);
   if(cv>esik||S.vy>230||S.nit&&cv>40){const kay=z.w*CARP*(.25+.75*b)*(z.t=='dev'?.9:1)*(z.kiz?1.2:1);S.vx*=1-Math.min(.6,kay);if(S.yerde&&z.h>30)S.vy-=16+z.w*60;S.w-=.12*deg*z.w;oldur(S,z,ol,S.vx*1.15+90*yon,-160-v*.45,'ez')}
   else{z.sik+=h;const g=z.w*b*2300*h;S.vx-=Math.sign(S.vx)*Math.min(Math.abs(S.vx),g);if(yon*S.vx>0)z.x+=S.vx*h;z.hp-=h*(z.t=='dev'?1.5:2.4)*(S.gaz&&S.yakit>0?1:.25)*(1.3-b*.6);if(z.hp<=0)oldur(S,z,ol,60*yon,-190,'ez')}}
  else z.sik=0;
  if(!hedef&&!k.esya&&z.x>S.x+70&&z.x<S.x+560)hedef=z}
 S.hedef=hedef;S.ates-=h;
 if(S.mermi>0&&hedef&&S.ates<=0&&S.yakit>0){S.ates=[1,.34,.22,.13][S.sev.silah];S.mermi--;hedef.hp-=(.5+S.sev.silah*.25)*(hedef.t=='kalkan'?.35:hedef.t=='patron'?.13:1);const o=hedef.hp<=0;ol('ates',hedef,o);if(o)oldur(S,hedef,ol,150+S.vx*.3,-180,'mermi');else hedef.x+=5}}
return{OZEL,OZELMI,YOLPARA,G,METRE,ADIM,TUR,BOLUM,ARAC,PARCA,SEV0,yol,yuk,egim,basla,adim,rastgele}})();
if(typeof module!='undefined')module.exports=Mantik;
