import{DurableObject}from'cloudflare:workers';import P from'../../mantik.js';import gorunurAd from'./ad.js';
/* Bir masa. Desteyi karıştırır, hamleyi denetler, süreyi tutar, ödülü dağıtır. Oyuncuya yalnız görebileceği kart gider.
Durum kısa bir nesnedir (D): soketlere iliştirilir (uyuyunca kaybolmaz), arada ve kopunca kayda yazılır. */
const SURE=15000,KOPMA=45000,REKLAM=100000,/* rövanş istenmezse oda bu sürede kapanır, seri sıfırlanır */ODA=6e5,rast=n=>{const u=new Uint32Array(1),s=4294967296-4294967296%n;do crypto.getRandomValues(u);while(u[0]>=s);return u[0]%n},deste=()=>{const d=Array.from({length:52},(_,i)=>i);for(let i=51;i>0;i--){const j=rast(i+1);[d[i],d[j]]=[d[j],d[i]]}return d};
export class Masa extends DurableObject{
 constructor(c,e){super(c,e);this.D=null;this.S=null;this.al=0;c.setWebSocketAutoResponse(new WebSocketRequestResponsePair('p','o'));c.blockConcurrencyWhile(async()=>{let D=await c.storage.get('d')||null;for(const w of c.getWebSockets()){const a=w.deserializeAttachment();if(a&&a.D&&(!D||a.D.sn>D.sn))D=a.D}this.D=D;this.al=await c.storage.getAlarm()||0;if(D&&D.faz=='oyun')this.kurS()})}
 kurS(){const D=this.D;this.S=P.yeni(0,D.el&1,D.d);for(const[o,k]of D.hs)P.oyna(this.S,o,k)}
 soket(o){return this.ctx.getWebSockets(String(o))}
 yolla(o,m){const s=JSON.stringify(m);for(const w of this.soket(o))try{w.send(s)}catch(e){}}
 async sakla(kesin){const D=this.D;D.sn++;for(const w of this.ctx.getWebSockets()){const a=w.deserializeAttachment()||{};try{w.serializeAttachment({o:a.o,D})}catch(e){kesin=1}}if(kesin||D.sn%8==0)await this.ctx.storage.put('d',D)}
 async saat(t){if(!this.al||this.al>t+50||this.al<Date.now()-1000){this.al=t;await this.ctx.storage.setAlarm(t)}}
 oy(u){return this.env.OYUNCU.get(this.env.OYUNCU.idFromName(u))}
 /* masayı aç; aynı kod doluysa false */
 async ac(kod,uid,bahis,hedef,ars=0){if(this.D)return false;this.D={sn:1,kod,bahis,hedef,ars,seri:[0,0],kb:0,sv:[1,1],faz:'bekle',p:[uid],k:[],kop:[0,0],t:Date.now(),el:0,sk:[0,0],hs:[],d:null,son:0,rov:[0,0],dv:[0,0],bot:0,em:[0,0]};await this.ctx.storage.put('d',this.D);await this.saat(Date.now()+(bahis&&!ars?60000:36e5));return true}
 async fetch(r){const uid=r.headers.get('x-uid'),D=this.D;const[a,b]=Object.values(new WebSocketPair()),don=h=>{b.accept();b.send(JSON.stringify({t:'hata',h}));b.close(4000,h);return new Response(null,{status:101,webSocket:a,headers:{'Sec-WebSocket-Protocol':'pisti'}})};
  if(!D)return don('odayok');let o=D.p.indexOf(uid);
  if(o<0){if(D.faz!='bekle'||D.p.length>1)return don('dolu');/* aynı anda arayanlar: masayı açan henüz bağlanmamış olabilir, kısa süre beklenir */if(D.bahis&&!D.ars){for(let i=0;i<50&&!this.soket(0).length&&this.D===D&&D.faz=='bekle'&&D.p.length<2&&Date.now()-D.t<15000;i++)await new Promise(r=>setTimeout(r,100));if(this.D!==D||!this.soket(0).length)return don('bos');if(D.faz!='bekle'||D.bas||D.p.length>1)return don('dolu')}if(D.ars&&D.bahis&&r.headers.get('x-sv')!=='2')return don('surum');const k=await this.oy(uid).kim();if(!k)return don('profil');if(k.masa)return don('mesgul');if(k.g<D.bahis)return don('az');if(D.p.length>1)return don('dolu');D.p.push(uid);o=1;if(D.bahis&&!D.ars)this.ctx.waitUntil(this.env.SIRA.get(this.env.SIRA.idFromName('g'+D.bahis)).cik(D.kod))}
  for(const w of this.soket(o))try{w.close(4001,'yeni')}catch(e){}
  this.ctx.acceptWebSocket(b,[String(o)]);D.sv[o]=r.headers.get('x-sv')==='2'?2:1;b.serializeAttachment({o,D});D.kop[o]=0;
  /* canlı masa: bağlandı, şimdi sıraya girebilir. Bekleyen başka biri varsa telefon yeniden arar ve ona oturur */
  if(o==0&&D.faz=='bekle'&&!D.bas&&D.bahis&&!D.ars&&D.p.length<2&&!await this.env.SIRA.get(this.env.SIRA.idFromName('g'+D.bahis)).hazir(D.kod,uid)&&this.D===D&&!D.bas&&D.p.length<2){b.send('{"t":"hata","h":"bos"}');b.close(4000,'bos');await this.kapat();return new Response(null,{status:101,webSocket:a,headers:{'Sec-WebSocket-Protocol':'pisti'}})}
  if(D.faz=='bekle'){if(D.uz)D.uz[o]=0;if(!this.hazirsa())b.send(JSON.stringify(o==1&&D.ars&&D.bahis&&!D.kb?{t:'teklif',bahis:D.bahis,hedef:D.hedef}:{t:'bekle'}))}else{b.send(JSON.stringify(this.kur(o,0)));if(D.faz=='bitti'&&D.sonuc){b.send(JSON.stringify(D.sonuc[o]));if(D.kacti)b.send('{"t":"gitti"}');else if(D.rov[1-o])b.send('{"t":"rov"}')}this.yolla(1-o,{t:'kop',v:0})}
  await this.sakla();return new Response(null,{status:101,webSocket:a,headers:{'Sec-WebSocket-Protocol':'pisti'}})}
 /* iki oyuncu da masada olunca başlar. Bedava odada kodu yollayan WhatsApp'tayken (uz) dönmesi beklenir */
 hazirsa(){const D=this.D;if(D.faz!='bekle'||D.bas||D.p.length<2||(D.ars&&D.uz&&(D.uz[0]||D.uz[1]))||(D.ars&&D.bahis&&!D.kb)||[0,1].some(o=>!this.soket(o).some(w=>w.readyState===1)))return false;D.bas=1;this.ctx.waitUntil(this.basla());return true}
 async basla(){const D=this.D;for(const o of[0,1])D.k[o]=D.bot&&o?{ad:'Usta Rıza',av:'a_riza',no:0,lp:0}:await this.oy(D.p[o]).kim();
  const h=await this.topla();if(h){for(const o of[0,1])this.yolla(o,{t:'hata',h:h[o]||'karsi'});return this.kapat()}
  D.faz='oyun';await this.elAc(1)}
 /* iki tarafın goldunu masaya al; biri veremezse öbürüne geri ver ve nedenleri döndür */
 async topla(){const D=this.D;if(!D.bahis)return null;const h=[];for(const o of[0,1])if(!(D.bot&&o))h[o]=await this.oy(D.p[o]).yatir(D.kod,D.bahis,D.ars,D.p[1-o]);if(!h.some(x=>x))return null;for(const o of[0,1])if(!(D.bot&&o)&&!h[o])await this.oy(D.p[o]).ode(D.kod,D.bahis,null,D.ars);return h}
 /* rövanş: aynı iki kişi, aynı bedel; seri skoru sürer */
 async yeniden(){const D=this.D;if(D.yk)return;D.yk=1;const h=await this.topla();D.yk=0;D.rov=[0,0];if(h){D.kacti=1;for(const o of[0,1])this.yolla(o,{t:'rovyok',h:h[o]||'karsi'});return this.sakla(1)}D.faz='oyun';D.sk=[0,0];D.sonuc=null;D.bt=0;D.el++;await this.elAc(1)}
 async elAc(ilk){const D=this.D;D.d=deste();D.hs=[];D.dv=[0,0];D.son=Date.now()+SURE+(ilk?2600:1900);this.kurS();await this.sakla(1);for(const o of[0,1])this.yolla(o,this.kur(o,1));await this.saat(D.son);this.botla()}
 puan(){const s=this.S;return P.hesap(s).map((h,o)=>this.D.sk[o]+(s.bit?0:h.t-h.kart))}
 /* o oyuncusunun göreceği masa */
 kur(o,yeni){const D=this.D,g=P.gorus(this.S||P.yeni(0,0,Array.from({length:52},(_,i)=>i)),o),r=D.k[1-o]||{};return{t:'kur',yeni,ben:o,el:D.el,elim:g.el,karsi:g.karsi,m:g.m,kap:g.kap,deste:g.deste,al:g.al,sira:g.sira,bit:g.bit,son:g.son,puan:this.S?this.puan():D.sk,hedef:D.hedef,bahis:D.bahis,ars:D.ars,seri:D.seri,kod:D.kod,n:D.hs.length,bot:D.bot,rakip:{av:r.av,lp:r.lp,no:r.no,ad:D.ars?r.ad:gorunurAd(r.ad)},kop:D.kop[1-o]?1:0,kalan:Math.max(0,D.son-Date.now())}}
 /* açan kişi bağlı ve rakip bekliyor mu */
 bosMu(){const D=this.D;return!!(D&&D.faz=='bekle'&&!D.bas&&D.p.length<2&&this.soket(0).some(w=>w.readyState===1))}
 /* ileti yağmuru: 5 saniyede 40 ileti; aşan kapatılır */
 cokIleti(w){this.il=this.il||new WeakMap();const n=Date.now(),x=this.il.get(w)||{t:n,n:0};if(n-x.t>5000){x.t=n;x.n=0}x.n++;this.il.set(w,x);return x.n>40}
 async webSocketMessage(w,m){if(this.cokIleti(w)){try{w.close(4000,'cok')}catch(e){}return}const a=w.deserializeAttachment(),D=this.D;if(!a||!D||typeof m!='string'||m.length>200)return;let q;try{q=JSON.parse(m)}catch(e){return}const o=a.o;
  if(q.t=='h'){if(D.faz=='oyun'&&Number.isInteger(q.k))await this.hamle(o,q.k,w)}
  else if(q.t=='e'){const n=Date.now();if(Number.isInteger(q.e)&&q.e>=0&&q.e<60&&n-D.em[o]>1000){D.em[o]=n;this.yolla(1-o,{t:'e',e:q.e})}}
  else if(q.t=='uz'){if(D.faz=='bekle'&&!D.bas){D.uz=D.uz||[0,0];D.uz[o]=q.v?1:0;if(!this.hazirsa())await this.sakla()}}
  else if(q.t=='dv'){if(D.faz=='oyun'&&this.S.bit){D.dv[o]=1;if(D.dv[1-o]||D.bot)await this.sonraki();else await this.sakla()}}
  else if(q.t=='bot'){if(D.faz=='bekle'&&!D.bas&&o==0&&D.p.length==1&&D.bahis&&!D.ars&&D.bahis<=500&&Date.now()-D.t>(this.env.DENEME==='1'?1500:15000)){D.bas=1;D.bot=1;D.p[1]='';await this.env.SIRA.get(this.env.SIRA.idFromName('g'+D.bahis)).cik(D.kod);/* bilgisayar gold yatırmaz: bu maçta gold ve lig puanı hareket etmez */D.bahis=0;await this.basla()}}
  else if(q.t=='kabul'){if(D.faz=='bekle'&&!D.bas&&o==1&&!D.kb){D.kb=1;if(!this.hazirsa()){w.send('{"t":"bekle"}');await this.sakla(1)}}}
  else if(q.t=='rov'){if(D.faz=='bitti'&&!D.kacti&&!D.borc&&!D.yk){if(D.bahis&&!D.bot&&D.sv[1-o]<2)return w.send('{"t":"gitti"}');D.rov[o]=1;if(D.bot||D.rov[1-o])await this.yeniden();else{this.yolla(1-o,{t:'rov'});await this.sakla()}}else if(D.faz=='bitti'&&D.kacti)w.send('{"t":"gitti"}')}
  else if(q.t=='ayril'){if(D.faz=='oyun')await this.bitir(1-o,'ayrildi');else if(D.faz=='bitti'){D.kacti=1;this.yolla(1-o,{t:'gitti'})}else if(!D.bas){if(o==0)await this.vazgec();else{D.p.length=1;D.kb=0;await this.sakla(1)}}try{w.close(1000,'')}catch(e){}}}
 async hamle(o,k,w){const D=this.D,s=this.S;const e=s.bit?null:P.oyna(s,o,k);if(!e){if(w)w.send(JSON.stringify(this.kur(o,0)));return}D.hs.push([o,k]);const n=Date.now(),h=e.bit?P.hesap(s):null;if(e.bit){D.sk=D.sk.map((v,i)=>v+h[i].t);this.topl(h)}
  D.son=n+(e.bit?9000:SURE)+1000+(e.al?1700:0)+(e.p?1300:0)+(e.dag?800:0)+(e.bit?2500:0);const pu=e.bit?D.sk:this.puan();await this.sakla(e.bit);
  for(const i of[0,1])this.yolla(i,{t:'h',o,k,n:D.hs.length,al:e.al?1:0,p:e.p,dag:e.dag?s.el[i]:null,kalan:e.kalan?1:0,sira:s.sira,puan:pu,bit:e.bit,h,sk:e.bit?D.sk:null});
  if(e.bit&&(!D.hedef||(Math.max(...D.sk)>=D.hedef&&D.sk[0]!=D.sk[1]))){const f=D.sk[0]-D.sk[1];return this.bitir(f>0?0:f<0?1:2,'')}
  await this.saat(D.son);this.botla()}
 /* maç boyunca toplanan kart ve pişti: görevler ve lig için */
 topl(h){const D=this.D;D.is=(D.is||[[0,0],[0,0]]).map((v,i)=>[v[0]+h[i].c,v[1]+h[i].ps.length]);D.hm=(D.hm||0)+D.hs.length}
 botla(){const D=this.D;if(!D.bot||D.faz!='oyun'||this.S.bit||this.S.sira!=1)return;const n=D.hs.length,son=D.hs[n-1],b=1000+rast(900)+(n&&son?600:1500);setTimeout(()=>{if(this.D===D&&D.faz=='oyun'&&D.hs.length==n&&!this.S.bit&&this.S.sira==1)this.ctx.waitUntil(this.hamle(1,P.bot(P.gorus(this.S,1),3,()=>rast(1e6)/1e6)))},b)}
 async sonraki(){const D=this.D;if(D.faz!='oyun'||!this.S.bit)return;D.el++;await this.elAc(0)}
 async bitir(kz,neden){const D=this.D;if(D.faz!='oyun')return;D.faz='bitti';/* gold dağıtılırken bedel hâlâ masada sayılır */D.od=1;D.son=0;D.bt=Date.now();if(kz<2)D.seri[kz]++;const h=this.S.bit?P.hesap(this.S):null;if(!h)this.topl(P.hesap(this.S));D.sonuc=[];for(const o of[0,1]){const f=kz==2?0:kz==o?1:-1;let g=null;if(D.bahis&&!(D.bot&&o))try{g=await this.oy(D.p[o]).ode(D.kod,f>0?2*D.bahis:f?0:D.bahis,f,D.ars)}catch(e){D.borc=(D.borc||[]).concat([[o,f>0?2*D.bahis:f?0:D.bahis,f]])}D.sonuc[o]={t:'son',f,seri:D.seri,sk:D.sk,h,neden,odul:D.bahis?(f>0?2*D.bahis:f?-D.bahis:D.bahis):0,g:g?g.g:null,lp:g?g.lp:null}}
  D.od=0;for(const o of[0,1])if(!(D.bot&&o))try{const r=await this.oy(D.p[o]).mac({kart:D.is[o][0],pisti:D.is[o][1],f:D.sonuc[o].f,ars:D.ars,bot:D.bot,/* hemen kalkılan maç sayılmaz */tam:D.hm>=10&&!(neden&&kz==1-o)});if(r){D.sonuc[o].gv=r.tam;if(r.lig){D.sonuc[o].hp=r.lig.p;await this.env.LIG.get(this.env.LIG.idFromName('lig')).ekle(D.p[o],r.lig)}}}catch(e){console.error('gorev',e.message)}
  D.is=null;D.hm=0;await this.sakla(1);for(const o of[0,1])this.yolla(o,D.sonuc[o]);await this.saat(Date.now()+(D.borc?15000:ODA))}
 /* oyuncunun bedeli hâlâ bu masada mı */
 async icinde(uid){const D=this.D;return!!(D&&D.p.includes(uid)&&(D.faz=='oyun'||D.bas&&D.faz=='bekle'||D.yk||D.od||D.borc))}
 async vazgec(){const D=this.D;if(D.bahis&&!D.ars)await this.env.SIRA.get(this.env.SIRA.idFromName('g'+D.bahis)).cik(D.kod);await this.kapat()}
 async kapat(){this.D=null;this.S=null;for(const w of this.ctx.getWebSockets())try{w.close(1000,'')}catch(e){}await this.ctx.storage.deleteAlarm();this.al=0;await this.ctx.storage.deleteAll()}
 async webSocketClose(w){const a=w.deserializeAttachment(),D=this.D;if(!a||!D||this.soket(a.o).some(x=>x!==w&&x.readyState===1))return;
  if(D.faz=='bekle'){if(a.o==0&&!D.bas&&D.bahis&&!D.ars)await this.vazgec();return}
  if(D.faz=='bitti'){/* maç sonu reklamında bağlantı kopabilir: hemen gitti sayma, rövanş için bekle */if(!D.kop[a.o]){D.kop[a.o]=Date.now();await this.sakla(1);await this.saat(Date.now()+REKLAM)}return}
  D.kop[a.o]=Date.now();await this.sakla(1);await this.ctx.storage.put('d',D);this.yolla(1-a.o,{t:'kop',v:1});await this.saat(Date.now()+KOPMA)}
 async webSocketError(w){return this.webSocketClose(w)}
 async alarm(){this.al=0;const D=this.D,n=Date.now();if(!D)return;
  if(D.faz=='bekle'){if(this.soket(0).length&&!D.bas&&n-D.t<36e5)return this.saat(n+60000);return this.vazgec()}
  if(D.faz=='bitti'){/* ödenememiş ödül varsa yeniden dener */if(D.borc){const b=D.borc;D.borc=null;D.od=1;for(const[o,g,f]of b)try{await this.oy(D.p[o]).ode(D.kod,g,f,D.ars)}catch(e){D.borc=(D.borc||[]).concat([[o,g,f]])}D.od=0;await this.sakla(1);if(D.borc)return this.saat(n+30000)}const y=[0,1].map(o=>!this.soket(o).some(w=>w.readyState===1));if(!D.kacti)for(const o of[0,1])if(y[o]&&!(D.bot&&o)&&D.kop[o]&&n-D.kop[o]>=REKLAM-500){D.kacti=1;this.yolla(1-o,{t:'gitti'})}if(y[0]&&(y[1]||D.bot)&&[0,1].every(o=>!D.kop[o]||n-D.kop[o]>=REKLAM-500))return this.kapat();if(!D.yk&&n-(D.bt||0)>=ODA-500)return this.kapat();await this.sakla(1);return this.saat(Math.min(D.bt+ODA,n+(D.kop.some(x=>x)&&!D.kacti?REKLAM:ODA)))}
  const g=[0,1].filter(o=>D.kop[o]&&n-D.kop[o]>=KOPMA-200).sort((a,b)=>D.kop[a]-D.kop[b]);if(g.length)return this.bitir(1-g[0],'koptu');
  if(n>=D.son-100){if(this.S.bit)return this.sonraki();await this.hamle(this.S.sira,P.bot(P.gorus(this.S,this.S.sira),this.S.sira==1&&D.bot?3:2,()=>rast(1e6)/1e6))}
  if(this.D&&this.D.faz=='oyun')await this.saat(Math.min(D.son,...D.kop.filter(x=>x).map(x=>x+KOPMA)))}}
