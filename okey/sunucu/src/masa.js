import{DurableObject}from'cloudflare:workers';import O from'../../mantik.js';import gorunurAd from'./ad.js';
/* Dört kişilik masa. Taşları karıştırır, her hamleyi mantik.js ile denetler, süreyi tutar, goldu dağıtır. Oyuncuya yalnız kendi eli ve
masada açık duran taşlar gider; başkalarının eli ve destenin sırası hiç gönderilmez, yalnız sayıları.
D: {faz 'bekle'|'oyun'|'bitti', p[4] uid ya da '' (bilgisayar), k[4] görünen bilgiler, git[4] kalkan, kop[4] kopma zamanı, s okey durumu} */
const SURE=32000,UZAT=14000,KOPMA=90000,TOPLAN=15000,ODA=6e5,YARIM=1000,R=[0,1,2,3],rast=n=>{const u=new Uint32Array(1),s=4294967296-4294967296%n;do crypto.getRandomValues(u);while(u[0]>=s);return u[0]%n},rs=()=>{const u=new Uint32Array(1);crypto.getRandomValues(u);return u[0]/4294967296};
const BOT=[['Cemal Abi','c_cemal'],['Usta Rıza','c_riza'],['Nermin Abla','c_nermin'],['Can Reis','c_can']],WS={'Sec-WebSocket-Protocol':'okey'};
export class Masa extends DurableObject{
 constructor(c,e){super(c,e);this.D=null;this.al=0;c.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p','o'));c.blockConcurrencyWhile(async()=>{this.D=await c.storage.get('d')||null;this.al=await c.storage.getAlarm()||0;if(this.D&&this.D.faz=='oyun')this.botla()})}
 soket(o){return this.ctx.getWebSockets(String(o)).filter(w=>w.readyState===1)}
 var_(o){return this.soket(o).length>0}
 yolla(o,m){const s=JSON.stringify(m);for(const w of this.soket(o))try{w.send(s)}catch(e){}}
 herkese(f){for(const o of R)if(this.D.p[o]&&!this.D.git[o]){const m=typeof f=='function'?f(o):f;if(m)this.yolla(o,m)}}
 /* kayıt: hamlelerde birkaç saniyede bir, önemli anlarda hemen */
 async sakla(kesin){if(kesin){clearTimeout(this.st);this.st=0;return this.D&&this.ctx.storage.put('d',this.D)}if(!this.st)this.st=setTimeout(()=>{this.st=0;if(this.D)this.ctx.waitUntil(this.ctx.storage.put('d',this.D))},2500)}
 async saat(t){if(!this.al||this.al>t+50||this.al<Date.now()-1000){this.al=t;await this.ctx.storage.setAlarm(t)}}
 oy(u){return this.env.OYUNCU.get(this.env.OYUNCU.idFromName(u))}
 sira(){return this.env.SIRA.get(this.env.SIRA.idFromName('g'+this.D.masa))}
 insan(){const D=this.D;return R.filter(o=>D.p[o])}
 kalan(){const D=this.D;return R.filter(o=>D.p[o]&&!D.git[o])}
 async ac(kod,uid,bahis,el,kat,ars=0){if(this.D)return false;this.D={kod,masa:bahis,bahis,el,kat,ars,sahip:uid,faz:'bekle',t:Date.now(),bas:0,basla:0,p:['','','',''],k:[null,null,null,null],kop:[0,0,0,0],git:[0,0,0,0],em:[0,0,0,0],seri:[0,0,0,0],rov:[0,0,0,0],top:[0,0,0,0],dv:[0,0,0,0],is:null,s:null,no:0,hn:0,son:0,ust:0};await this.sakla(1);await this.saat(Date.now()+(ars?36e5:60000));return true}
 /* bu masada boş yer var mı (canlı masa sırası sorar) */
 yerVar(uid){const D=this.D;return!!(D&&D.faz=='bekle'&&!D.bas&&!D.p.includes(uid)&&D.p.some(x=>!x)&&(!D.basla||D.basla-Date.now()>800))}
 async fetch(r){const uid=r.headers.get('x-uid'),[a,b]=Object.values(new WebSocketPair()),son=()=>new Response(null,{status:101,webSocket:a,headers:WS}),don=(h,ek)=>{b.accept();b.send(JSON.stringify({t:'hata',h,...ek}));b.close(4000,h);return son()};
  const D=this.D;if(!D)return don('odayok');let o=uid?D.p.indexOf(uid):-1;if(o>=0&&D.git[o])return don('kalktin');
  if(o<0){if(D.faz!='bekle'||D.bas)return don('dolu');const k=await this.oy(uid).otur();if(!k)return don('profil');if(k.yavas)return don('yavas');if(D.bahis){if(k.masa)return don('mesgul');if(k.g<D.bahis)return don('az')}
   /* goldlu arkadaş odasında bedel önce sorulur */if(D.ars&&D.bahis&&uid!==D.sahip&&r.headers.get('x-kabul')!=='1')return don('teklif',{bahis:D.bahis,el:D.el,kat:D.kat});
   if(this.D!==D||D.faz!='bekle'||D.bas)return don('dolu');o=D.p.indexOf(uid);if(o<0){/* karşıdan başlayarak otur */o=[0,2,1,3].find(x=>!D.p[x]);if(o==null)return don('dolu');D.p[o]=uid;D.k[o]={ad:D.ars?k.ad:gorunurAd(k.ad),av:k.av,lp:k.lp,no:k.no}}}
  for(const w of this.soket(o))try{w.close(4001,'yeni')}catch(e){}
  this.ctx.acceptWebSocket(b,[String(o)]);b.serializeAttachment({o,uid});const kop=D.kop[o];D.kop[o]=0;
  if(D.faz=='bekle'){if(!D.ars&&!D.basla&&!D.bas){D.basla=Date.now()+(this.env.DENEME==='1'?this.env.HIZ==='1'?900:3000:TOPLAN);await this.saat(D.basla)}this.bekle();if(D.p.every(x=>x)&&!D.ars)this.ctx.waitUntil(this.basla())}
  else{b.send(JSON.stringify(this.gor(o,null)));if(D.faz=='bitti'&&D.sonuc){b.send(JSON.stringify(D.sonuc[o]));this.rovYaz()}if(kop)this.herkese(x=>({t:'kop',o:(o-x+4)%4,v:0}))}
  await this.sakla(1);return son()}
 /* bekleyenlere kimlerin oturduğunu yolla */
 bekle(){const D=this.D,l=D.k.map((k,o)=>D.p[o]?{ad:k.ad,av:k.av}:null);this.herkese(o=>({t:'bekle',kod:D.kod,ars:D.ars,bahis:D.bahis,el:D.el,kat:D.kat,k:R.map(i=>l[(o+i)%4]),sahip:D.p[o]===D.sahip?1:0,kalan:D.basla?Math.max(0,D.basla-Date.now()):0}))}
 koltuk(o){const D=this.D;D.p[o]='';D.k[o]=null;D.kop[o]=0;D.git[o]=0}
 async basla(){const D=this.D;if(!D||D.bas||D.faz!='bekle')return;D.bas=1;for(const o of R)if(D.p[o]&&!this.var_(o))this.koltuk(o);if(!this.insan().length)return this.kapat();if(!D.ars)await this.sira().cik(D.kod).catch(()=>{});
  const g=await this.topla();if(this.D!==D)return;if(!g)return;this.botYer();D.faz='oyun';await this.macAc()}
 /* goldları masaya al. Veremeyen masadan kalkar; en az iki insan kalmazsa maç bedava olur. false: masa kapandı */
 async topla(){const D=this.D;D.bahis=D.masa;if(!D.bahis)return true;let I=this.kalan();const iade=async l=>{for(const o of l)await this.oy(D.p[o]).ode(D.kod,D.bahis,null,D.ars)};
  if(I.length<2){D.bahis=0;return true}const H={};for(const o of I)try{H[o]=await this.oy(D.p[o]).yatir(D.kod,D.bahis,D.ars,I.filter(x=>x!=o).map(x=>D.p[x]))}catch(e){H[o]='ag'}
  const al=I.filter(o=>!H[o]);if(I.some(o=>H[o]=='sinir')){/* aynı kişilerle günlük sınır: kimseden gold alınmaz */await iade(al);D.bahis=0;this.herkese({t:'bedava',h:'sinir'})}
  for(const o of I)if(H[o]&&H[o]!='sinir'){this.yolla(o,{t:'hata',h:H[o]});for(const w of this.soket(o))try{w.close(4000,H[o])}catch(e){}this.koltuk(o)}
  I=this.kalan();if(!I.length){await this.kapat();return false}if(D.bahis&&I.length<2){await iade(I);D.bahis=0;this.herkese({t:'bedava',h:'yok'})}return true}
 async macAc(){const D=this.D;D.no=0;D.top=[0,0,0,0];D.rov=[0,0,0,0];D.sonuc=null;D.is=R.map(()=>[0,0]);D.ilk=rast(4);D.n0=this.insan().length;await this.elAc()}
 async elAc(){const D=this.D;D.no++;D.dv=[0,0,0,0];D.s=O.yeni((D.ilk+D.no-1)%4,rs);D.s.kat=D.kat;D.hn++;this.sure(2500);await this.sakla(1);this.dagit({a:'el'})}
 sure(ek=0){const D=this.D,n=Date.now();D.son=n+SURE+ek;D.ust=D.son+45000}
 /* o oyuncusunun göreceği masa; koltuklar ona göre döner (kendisi 0) */
 gor(o,y){const D=this.D,s=D.s,d=x=>x<0?x:(x-o+4)%4,c=A=>R.map(i=>A[(o+i)%4]),b=s.bit;
  return{t:'kur',y:y?{...y,...(y.o!=null?{o:d(y.o)}:{})}:null,hn:D.hn,no:D.no,el:D.el,kod:D.kod,ars:D.ars,bahis:D.bahis,top:c(D.top),seri:c(D.seri),k:c(D.k).map(k=>({ad:k.ad,av:k.av,bot:k.bot||0})),kop:R.map(i=>{const x=(o+i)%4;return D.p[x]?D.git[x]?2:D.kop[x]?1:0:0}),kalan:Math.max(0,D.son-Date.now()),bitti:D.faz=='bitti'?1:0,
   s:{gos:s.gos,ok:s.ok,el:R.map(i=>i?s.el[(o+i)%4].length:s.el[o]),deste:s.deste.length,at:c(s.at).map(l=>l.slice(-1)),mas:s.mas.map(p=>({...p,o:d(p.o)})),ac:c(s.ac),acV:s.acV,sira:d(s.sira),faz:s.faz,yan:s.yan,yeniAc:d(s.yeniAc),ceza:c(s.ceza),kat:s.kat,bit:b?{k:d(b.k),kat:b.kat,ned:b.ned,p:c(b.p),ceza:c(b.ceza)}:null}}}
 dagit(y){this.herkese(o=>this.gor(o,y));this.ctx.waitUntil(this.saat(this.D.son));this.botla()}
 cokIleti(w){this.il=this.il||new WeakMap();const n=Date.now(),x=this.il.get(w)||{t:n,n:0};if(n-x.t>5000){x.t=n;x.n=0}x.n++;this.il.set(w,x);return x.n>40}
 async webSocketMessage(w,m){if(this.cokIleti(w)){try{w.close(4000,'cok')}catch(e){}return}const a=w.deserializeAttachment(),D=this.D;if(!a||!D||typeof m!='string'||m.length>600)return;let q;try{q=JSON.parse(m)}catch(e){return}if(!q||typeof q!='object')return;const o=a.o;if(D.p[o]!==a.uid||D.git[o])return;
  if(q.t=='h'){if(D.faz=='oyun'){const s=D.s;if(q.n!==D.hn||s.bit||s.sira!=o||!await this.hamle(o,q))this.yolla(o,this.gor(o,null))}}
  else if(q.t=='e'){const n=Date.now();if(D.faz!='bekle'&&Number.isInteger(q.e)&&q.e>=0&&q.e<60&&n-D.em[o]>1000){D.em[o]=n;this.herkese(x=>x==o?null:{t:'e',o:(o-x+4)%4,e:q.e})}}
  else if(q.t=='basla'){if(D.faz=='bekle'&&D.ars&&a.uid===D.sahip)await this.basla()}
  else if(q.t=='dv'){if(D.faz=='oyun'&&D.s.bit){D.dv[o]=1;await this.devam()}}
  else if(q.t=='rov'){if(D.faz=='bitti'&&!D.yk&&!D.borc){D.rov[o]=1;this.rovYaz();await this.rovBak()}}
  else if(q.t=='ayril'){await this.ayril(o);try{w.close(1000,'')}catch(e){}}}
 devam(){const D=this.D;if(D.faz=='oyun'&&D.s.bit&&this.kalan().every(o=>D.dv[o]||!this.var_(o)))return this.elAc()}
 async ayril(o){const D=this.D;if(D.faz=='bekle'){if(D.bas)return;this.koltuk(o);return this.bosal()}D.git[o]=1;D.kop[o]=0;this.herkese(x=>({t:'kop',o:(o-x+4)%4,v:2}));
  if(D.faz=='bitti'){this.rovYaz();await this.rovBak();if(!this.kalan().length)return this.kapat();return this.sakla(1)}
  const K=this.kalan();if(!K.length||(D.bahis&&K.length==1))return this.bitir('ayrildi');await this.sakla(1);if(D.s.bit)return this.devam();this.botla()}
 /* beklerken boşalan koltuk */
 async bosal(){const D=this.D,I=this.insan();if(!I.length){if(D.ars)return this.sakla(1);await this.sira().cik(D.kod).catch(()=>{});return this.kapat()}if(D.ars&&!D.p.includes(D.sahip))D.sahip=D.p[I[0]];this.bekle();return this.sakla(1)}
 /* ---- hamleler ---- geçerliyse uygular, herkese yollar ve true döner */
 async hamle(o,q){const D=this.D,s=D.s,e=s.ceza[o];let y=null;const tam=x=>Number.isInteger(x);
  if(q.a=='cek'){if(s.faz!='cek')return false;const h=O.cek(s,o);if(h&&h!='bitti')return false;y={a:'cek',o}}
  else if(q.a=='yan'){if(s.faz!='cek')return false;const l=s.at[O.onceki(o)],t=l[l.length-1];if(O.yanAl(s,o))return false;y={a:'yan',o,x:t}}
  else if(q.a=='geri'){const t=s.yan;if(O.geriVer(s,o))return false;y={a:'geri',o,x:t}}
  else if(q.a=='ac'){const P=q.p;if(!Array.isArray(P)||!P.length||P.length>11||!P.every(k=>Array.isArray(k)&&k.length>1&&k.length<14&&k.every(tam))||(q.r!='s'&&q.r!='c'))return false;const ilk=!s.ac[o],v=q.r=='c'?P.length:P.reduce((t,k)=>t+((O.per(s,k)||{}).v||0),0);if(O.ac(s,o,P,q.r))return false;if(ilk)D.is[o][0]++;this.uzat();y={a:'ac',o,x:P.length,v,r:q.r,ilk:ilk?1:0}}
  else if(q.a=='isle'){if(!tam(q.i)||!tam(q.x)||!s.mas[q.i]||O.isleT(s,o,q.i,q.x,q.y=='bas'||q.y=='son'?q.y:null))return false;this.uzat();y={a:'isle',o,i:q.i,x:q.x}}
  else if(q.a=='at'){if(!tam(q.x))return false;const r=O.at(s,o,q.x);if(r.h)return false;y={a:'at',o,x:q.x,c:r.ceza||''};if(!s.bit)this.sure()}
  else return false;
  D.hn++;if(s.bit)return await this.elBit(y),true;await this.sakla(s.ceza[o]!=e);this.dagit(y);return true}
 /* taş açıp işleyene biraz süre eklenir, tavanı var */
 uzat(){const D=this.D;D.son=Math.min(D.ust,Math.max(D.son,Date.now()+UZAT))}
 async elBit(y){const D=this.D,b=D.s.bit;if(b.k>=0)D.is[b.k][1]++;b.p.forEach((v,i)=>D.top[i]+=v+b.ceza[i]);const son=D.no>=D.el;D.son=Date.now()+(son?0:16000);this.dagit(y);if(son)return this.bitir('');await this.sakla(1)}
 /* sıradaki koltuğu bilgisayar mı oynuyor: bilgisayarın kendisi ya da kalkan oyuncu */
 botMu(o){const D=this.D;return!D.p[o]||!!D.git[o]}
 botla(){const D=this.D;if(!D||D.faz!='oyun'||D.s.bit||this.bt==D.hn)return;const o=D.s.sira,kopuk=!this.botMu(o)&&!this.var_(o);if(!kopuk&&!this.botMu(o))return;/* kopanın dönmesi için biraz beklenir */const n=this.bt=D.hn,hz=this.env.HIZ==='1';setTimeout(()=>{if(this.D!==D||D.faz!='oyun'||D.hn!=n)return;if(this.botMu(o)||!this.var_(o))this.ctx.waitUntil(this.botAdim(o,0));else this.bt=-1},hz?15:kopuk&&D.s.faz=='cek'?7000:(D.s.faz=='cek'?1000:850)+rast(700)+(D.s.faz!='cek'&&!D.s.ac[D.s.sira]?500:0))}
 /* tek adım. yal: süresi dolan gerçek oyuncu, yalnız taş çekilir ve atılır */
 async botAdim(o,yal){const D=this.D,s=D.s;let q;if(s.faz=='cek'){q={a:!yal&&!this.gv&&O.botCek(s,o,3,rs)=='yan'?'yan':'cek'};this.gv=0}else if(yal)q=s.yan!=null?{a:'geri'}:{a:'at',x:O.atSec(s,o,3,rs)};else{const h=O.botHamle(s,o,3,rs);q=h[0]=='ac'?{a:'ac',p:h[1],r:h[2]}:h[0]=='isle'?{a:'isle',i:h[1],x:h[2]}:h[0]=='geri'?{a:'geri'}:{a:'at',x:h[1]};if(q.a=='geri')this.gv=1}
  if(!await this.hamle(o,q)){/* olmaması gerekir: masa kilitlenmesin */if(s.yan!=null)await this.hamle(o,{a:'geri'});else if(s.faz=='cek')await this.hamle(o,{a:'cek'});else await this.hamle(o,{a:'at',x:O.atSec(s,o,1,rs)})}}
 /* ---- maç sonu ---- */
 /* goldlar yalnız insanlar arasında: en az puan kazanır. Dört kişide ikinci bedelini geri alır. Kalkan pay alamaz, eşitlikte bölünür */
 paylar(){const D=this.D,I=this.insan(),b=D.bahis,g=[0,0,0,0];if(!b)return g;const K=I.filter(o=>!D.git[o]).sort((x,y)=>D.top[x]-D.top[y]),H=I.length;if(!K.length){for(const o of I)g[o]=b;return g}const od=K.map((_,i)=>i==0?(H==4&&K.length>1?3*b:H*b):i==1&&H==4?b:0);for(let i=0;i<K.length;){let j=i;while(j<K.length&&D.top[K[j]]==D.top[K[i]])j++;const t=od.slice(i,j).reduce((a,x)=>a+x,0);for(let k=i;k<j;k++)g[K[k]]=Math.floor(t/(j-i));i=j}return g}
 async bitir(neden){const D=this.D;if(D.faz!='oyun')return;D.faz='bitti';/* gold dağıtılırken bedel hâlâ masada sayılır */D.od=1;D.son=0;D.bt=Date.now();const I=this.insan(),b=D.bahis,g=this.paylar(),en=Math.min(...R.filter(o=>!D.git[o]).map(o=>D.top[o])),tam=!neden||D.no>1||D.s.at.reduce((t,l)=>t+l.length,0)>=24;D.sonuc=[];
  for(const o of I){const f=D.git[o]?-1:b?(g[o]>b?1:g[o]==b?0:-1):D.top[o]==en?1:-1;let r=null;if(b)try{r=await this.oy(D.p[o]).ode(D.kod,g[o],f,D.ars)}catch(e){D.borc=(D.borc||[]).concat([[o,g[o],f]])}if(f>0)D.seri[o]++;D.sonuc[o]={t:'son',f,neden,bahis:b,odul:g[o]-b,g:r?r.g:null,lp:r?r.lp:null}}
  D.od=0;for(const o of I){const c=D.sonuc[o];c.seri=R.map(i=>D.seri[(o+i)%4]);if(D.git[o])continue;try{const r=await this.oy(D.p[o]).mac({ac:D.is[o][0],bit:D.is[o][1],f:c.f,ars:D.ars,bot:D.n0<2?1:0,tam});if(r){c.gv=r.tam;if(r.lig){c.hp=r.lig.p;await this.env.LIG.get(this.env.LIG.idFromName('lig')).ekle(D.p[o],r.lig)}}}catch(e){console.error('gorev',e.message)}}
  await this.sakla(1);for(const o of I)if(!D.git[o])this.yolla(o,D.sonuc[o]);this.rovYaz();if(!this.kalan().length&&!D.borc)return this.kapat();await this.saat(Date.now()+(D.borc?15000:ODA))}
 /* rövanş: masada kalan herkes isterse. Kalkanların yerine bilgisayar oturur */
 rovYaz(){const D=this.D,K=this.kalan();if(D.faz=='bitti')this.herkese(o=>({t:'rov',ben:D.rov[o],n:K.filter(x=>D.rov[x]).length,top:K.length,ars:D.ars}))}
 async rovBak(){const D=this.D,K=this.kalan();if(D.faz!='bitti'||D.yk||!K.length||!K.every(o=>D.rov[o]&&this.var_(o))||(K.length<2&&!D.ars))return;D.yk=1;for(const o of R)if(D.p[o]&&D.git[o]){this.koltuk(o);D.seri[o]=0}const g=await this.topla();if(!g||this.D!==D)return;D.yk=0;for(const o of R)if(!D.p[o]&&!(D.k[o]&&D.k[o].bot))D.k[o]=null;this.botYer();D.faz='oyun';await this.macAc()}
 /* boşalan koltuklara, masada olmayan bilgisayar oyuncular */
 botYer(){const D=this.D,V=new Set(D.k.filter(k=>k&&k.bot).map(k=>k.ad)),b=BOT.filter(x=>!V.has(x[0]));for(const o of R)if(!D.p[o]&&!D.k[o]){const[i]=b.splice(rast(b.length),1);D.k[o]={ad:i[0],av:i[1],bot:1};D.seri[o]=0}}
 /* oyuncunun bedeli hâlâ bu masada mı */
 async icinde(uid){const D=this.D,o=D?D.p.indexOf(uid):-1;return o>=0&&(D.faz=='oyun'||(D.bas&&D.faz=='bekle')||!!D.yk||!!D.od||!!D.borc)}
 async kapat(){clearTimeout(this.st);this.st=0;this.D=null;for(const w of this.ctx.getWebSockets())try{w.close(1000,'')}catch(e){}await this.ctx.storage.deleteAlarm();this.al=0;await this.ctx.storage.deleteAll()}
 async webSocketClose(w){const a=w.deserializeAttachment(),D=this.D;if(!a||!D||D.p[a.o]!==a.uid||D.git[a.o]||this.soket(a.o).some(x=>x!==w))return;const o=a.o;
  if(D.faz=='bekle'){if(D.bas)return;if(D.ars){/* arkadaşına kod yollarken uygulama arkada kalabilir: yeri bir süre durur */D.kop[o]=Date.now();await this.sakla(1);return this.saat(Date.now()+KOPMA*2)}this.koltuk(o);return this.bosal()}
  D.kop[o]=Date.now();this.herkese(x=>({t:'kop',o:(o-x+4)%4,v:1}));await this.sakla(1);await this.saat(Date.now()+KOPMA);if(D.faz=='oyun')this.botla()}
 async webSocketError(w){return this.webSocketClose(w)}
 async alarm(){this.al=0;const D=this.D,n=Date.now();if(!D)return;
  if(D.faz=='bekle'){if(D.bas){/* başlarken kesilmiş: bedeller geri verilir */if(n-D.t<120000)return this.saat(n+30000);if(D.masa)for(const o of this.insan())await this.oy(D.p[o]).ode(D.kod,D.masa,null,D.ars).catch(()=>{});return this.kapat()}if(!D.ars){if(D.basla&&n>=D.basla-60)return this.basla();if(!this.insan().length){await this.sira().cik(D.kod).catch(()=>{});return this.kapat()}return this.saat(D.basla||n+60000)}
   for(const o of this.insan())if(D.kop[o]&&n-D.kop[o]>=KOPMA*2-500)this.koltuk(o);if(n-D.t>36e5-1000||(!this.insan().length&&n-D.t>KOPMA*2))return this.kapat();if(this.insan().length)await this.bosal();return this.saat(Math.min(D.t+36e5,n+KOPMA*2))}
  if(D.faz=='bitti'){if(D.borc){/* ödenememiş ödül yeniden denenir */const b=D.borc;D.borc=null;D.od=1;for(const[o,g,f]of b)try{await this.oy(D.p[o]).ode(D.kod,g,f,D.ars)}catch(e){D.borc=(D.borc||[]).concat([[o,g,f]])}D.od=0;await this.sakla(1);if(D.borc)return this.saat(n+30000)}
   if(D.yk){if(n-(D.bt||0)>ODA)return this.kapat();return this.saat(n+30000)}let d=0;for(const o of this.kalan())if(!this.var_(o)&&D.kop[o]&&n-D.kop[o]>=KOPMA-500){D.git[o]=1;d=1;this.herkese(x=>({t:'kop',o:(o-x+4)%4,v:2}))}if(!this.kalan().length||n-(D.bt||0)>=ODA-500)return this.kapat();if(d){this.rovYaz();await this.rovBak();if(!this.D||this.D.faz!='bitti')return}await this.sakla(1);return this.saat(Math.min(D.bt+ODA,n+(this.kalan().some(o=>D.kop[o])?KOPMA:ODA)))}
  /* oyunda kimse bağlı değilse uzun sürmesin */if(this.kalan().length&&this.kalan().every(o=>!this.var_(o)&&n-D.kop[o]>=KOPMA-500))return this.bitir('koptu');
  if(n>=D.son-100){if(D.s.bit)return D.no>=D.el?this.bitir(''):this.elAc();const o=D.s.sira;/* bağlantısı kopanın yerine bilgisayar oynar; bağlı ama oynamayanın taşı çekilip atılır */const b=this.botMu(o)||!this.var_(o);for(let i=0;i<24&&this.D===D&&D.faz=='oyun'&&!D.s.bit&&D.s.sira==o;i++)await this.botAdim(o,b?0:1)}
  if(this.D&&this.D.faz=='oyun')await this.saat(Math.max(n+YARIM,D.son))}}
