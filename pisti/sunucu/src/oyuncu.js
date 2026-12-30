import{DurableObject}from'cloudflare:workers';import{yasak}from'./ad.js';import{gunNo,haftaNo,gunSon,ODUL,ENAZ}from'./lig.js';
/* Bir oyuncunun goldu, eşyaları ve lig puanı. Bütün değişiklikler burada, sırayla yapılır. */
export const FIYAT={ark1:300,ark2:500,ark3:800,ark4:1200,ark5:2000,ark6:3000,ark7:5000,ma1:400,ma2:600,ma3:850,ma4:1000,ma5:1500,em0:450,em1:650};
/* günün üç görevi: herkese aynı, her gün 00:00'da (Türkiye) değişir. [ad, hedef, gold] */
const gorevler=d=>[['bot',2,40],[['oyna',2,60],['kart',60,60],['ark',1,60]][d%3],[['kazan',1,80],['pisti',3,100]][d%2]];
/* arkadaş odasında günlük net kazanç sınırı; canlı masada aynı rakiple günlük maç */
const ARSKAR=1000,AYNI=10;
const HEDIYE=[100,150,200,250,300,400,750];
const GUN=864e5,AV=/^a_(mert|ece|can|zeynep|kaan|selin|elif|defne)$/,adT=s=>String(s==null?'':s).normalize('NFC').replace(/[\p{C}<>&"']/gu,'').trim().slice(0,12),adS=s=>{s=adT(s);return yasak(s)?'Oyuncu':s};
export class Oyuncu extends DurableObject{
 constructor(c,e){super(c,e);this.t=[];c.blockConcurrencyWhile(async()=>{this.k=await c.storage.get('k');this.sl=await c.storage.get('silindi')})}
 yaz(){return this.ctx.storage.put('k',this.k)}
 hizli(){const n=Date.now();this.t=this.t.filter(x=>n-x<60000);if(this.t.length>=90)return true;this.t.push(n);return false}
 /* tür başına dakikalık sınır; hesabın toplam sınırına da sayılır */
 cok(y,n){const t=Date.now(),c=this.c||(this.c={});c[y]=(c[y]||[]).filter(x=>t-x<60000);if(c[y].length>=n)return true;c[y].push(t);return this.hizli()}
 gor(){const k=this.k;return{ad:k.ad,av:k.av,g:k.g,lp:k.lp,gal:k.gal,mac:k.mac,e:k.e,ark:k.ark,ma:k.ma,no:k.no,...this.hed(),gv:this.gv(),hp:k.hp&&k.hp.h===haftaNo()?k.hp.p:0,rek:this.rek().n,masa:k.masa?k.masa.kod:null}}
 /* 7 günlük hediye: gün atlanırsa başa döner */
 hed(){const k=this.k,d=gunNo(),s=k.gd==null?(k.gb?gunNo(k.gb):-9):k.gd,al=s<d,i=s==d?((k.gs||1)-1)%7:s==d-1?(k.gs||0)%7:0;return{gun:al?0:gunSon(),hs:i,hl:HEDIYE,ha:al?1:0}}
 gg(){const k=this.k,d=gunNo();if(!k.gv||k.gv.d!==d)k.gv={d,s:{},a:[]};return k.gv}
 gv(){const v=this.gg();return gorevler(v.d).map(([a,h,o],i)=>({a,h,o,n:Math.min(h,v.s[a]||0),al:v.a.includes(i)?1:0}))}
 /* sunucudaki maç bitti: görevleri ve haftalık puanı işle */
 async mac(r){const k=this.k;if(!k)return null;const v=this.gg(),G=gorevler(v.d),once=G.map(([a,h])=>(v.s[a]||0)>=h),ek=(a,n)=>v.s[a]=(v.s[a]||0)+n;ek('kart',r.kart);ek('pisti',r.pisti);if(r.tam){ek('oyna',1);if(r.f>0)ek('kazan',1);if(r.ars)ek('ark',1);if(r.bot)ek('bot',1)}let lig=null;/* bilgisayar maçları haftalık lige günde en çok 5 kez yazılır */if(!r.ars&&r.tam&&!(r.bot&&(v.s.bl||0)>=5)){if(r.bot)ek('bl',1);const p=(r.bot?(r.f>0?10:2):r.f>0?25:r.f?5:10)+Math.min(10,2*r.pisti),h=haftaNo();if(!k.hp||k.hp.h!==h){if(k.hp&&!k.ho)k.ho=k.hp;k.hp={h,p:0}}k.hp.p+=p;lig={p,ad:k.ad,av:k.av,lp:k.lp,no:k.no}}await this.yaz();return{tam:G.filter(([a,h],i)=>!once[i]&&(v.s[a]||0)>=h).map(g=>[g[0],g[1],g[2]]),lig}}
 /* ödülü verilmemiş geçen hafta */
 eskiHafta(){const k=this.k;if(!k)return null;if(k.hp&&k.hp.h<haftaNo()&&!k.ho){k.ho=k.hp;k.hp=null}return k.ho?k.ho.h:null}
 async haftaOde(h,y){const k=this.k;if(!k||!k.ho||k.ho.h!==h)return null;k.ho=null;const n=y&&y.p>=ENAZ?ODUL(y.s):0;k.g+=n;await this.yaz();return y&&y.p>=ENAZ?{s:y.s,p:y.p,n}:null}
 async dene(){for(const a of['hp','ho'])if(this.k[a])this.k[a].h--;if(this.k.gd!=null)this.k.gd--;await this.yaz()}
 rek(){const k=this.k;if(Date.now()-k.rw>GUN)return{n:5,y:1};return{n:Math.max(0,5-k.rc),y:0}}
 async profil(q,eski){if(this.hizli())return{hata:'yavas'};if(!this.k){const g=eski&&Number.isInteger(eski.g)&&eski.g>=0?Math.min(eski.g,10000):500,e={};for(const i in(eski&&eski.e)||{})if(FIYAT[i])e[i]=true;/* silinen hesap aynı kimlikle yeniden hediye alamaz */this.k={v:1,ad:adS(q.ad),av:AV.test(q.av)?q.av:'a_mert',g:this.sl?0:g,lp:0,gal:0,mac:0,e,ark:0,ma:0,no:100+crypto.getRandomValues(new Uint16Array(1))[0]%900,gb:0,rw:0,rc:0,rg:0,masa:null,t:Date.now()};await this.yaz();return{...this.gor(),yeni:1}}if(yasak(this.k.ad)){this.k.ad='Oyuncu';await this.yaz()}return this.gor()}
 async is(ad,q){if(!this.k)return{hata:'profil'};if(this.hizli())return{hata:'yavas'};const k=this.k,n=Date.now();
  let adret;if(ad=='kaydet'){if('ad'in q){const y=adT(q.ad);if(yasak(y))adret=1;else k.ad=y}if(AV.test(q.av))k.av=q.av;for(const a of['ark','ma'])if(Number.isInteger(q[a])&&(q[a]===0||k.e[a+q[a]]))k[a]=q[a]}
  else if(ad=='gunluk'){const d=this.hed();if(!d.ha)return{hata:'erken'};k.gs=d.hs+1;k.gd=gunNo();k.gb=n;k.g+=HEDIYE[d.hs]}
  else if(ad=='gorev'){const v=this.gg(),g=gorevler(v.d)[q.i];if(!Number.isInteger(q.i)||!g||v.a.includes(q.i)||(v.s[g[0]]||0)<g[1])return{hata:'erken'};v.a.push(q.i);k.g+=g[2]}
  else if(ad=='botmac'){/* telefondaki bot maçı: beyan, ödülü küçük ve aralıklı */if(n-(k.bm||0)<30000)return this.gor();k.bm=n;const v=this.gg();v.s.bot=(v.s.bot||0)+1}
  else if(ad=='reklam'){const r=this.rek();if(!r.n||n-k.rg<20000)return{hata:'erken'};if(r.y){k.rw=n;k.rc=0}k.rc++;k.rg=n;k.g+=100}
  else if(ad=='esya'){const f=Object.hasOwn(FIYAT,q.id)?FIYAT[q.id]:0;if(!f)return{hata:'esya'};if(!k.e[q.id]){if(k.g<f)return{hata:'az'};k.g-=f;k.e[q.id]=true}const m=/^(ark|ma)(\d)$/.exec(q.id);if(m)k[m[1]]=+m[2]}
  else return{hata:'is'};await this.yaz();return adret?{...this.gor(),adret}:this.gor()}
 /* masa bedeli: aynı anda tek masa; ödeme yalnız o masadan ve bir kez */
 /* bugün kiminle kaç gold maçı (r) ve arkadaş odalarından net kazanç (a): ikinci hesaptan gold aktarılmasın */
 kr(){const k=this.k,d=gunNo();if(!k.kr||k.kr.d!==d)k.kr={d,a:0,r:{}};return k.kr}
 async yatir(kod,b,ars,rakip=''){const k=this.k,n=Date.now();if(!k)return'profil';if(k.masa)return k.masa.kod===kod?'':'mesgul';if(k.g<b)return'az';const kr=this.kr(),ri=String(rakip).slice(-10);if(ars?kr.a>=ARSKAR:(kr.r[ri]||0)>=AYNI)return'sinir';/* arkadaş odası: günde en çok 20 gold maçı, sahte hesaplardan gold toplanmasın */if(ars){if(n-(k.ow||0)>GUN){k.ow=n;k.oc=0}if(k.oc>=20)return'sinir';k.oc++}else kr.r[ri]=(kr.r[ri]||0)+1;k.g-=b;k.masa={kod,b,t:Date.now()};await this.yaz();return''}
 async ode(kod,n,f,ars){const k=this.k;if(!k||!k.masa||k.masa.kod!==kod)return null;if(ars&&f!=null)this.kr().a+=n-k.masa.b;k.g+=n;k.masa=null;if(f!=null){k.mac++;if(f>0){k.gal++;if(!ars)k.lp+=25}else if(f<0&&!ars)k.lp=Math.max(0,k.lp-10)}await this.yaz();return{g:k.g,lp:k.lp}}
 /* satın alınan gold: h jetonun özeti, aynı jeton iki kez yazılmaz */
 async satinAl(h,n){const k=this.k;if(!k)return 0;k.sa=k.sa||[];if(!k.sa.includes(h)){k.sa=[h,...k.sa].slice(0,200);k.g+=n;await this.yaz()}return 1}
 async geriAl(h,n){const k=this.k;if(!k||!(k.sa||[]).includes(h))return;k.sa=k.sa.filter(x=>x!==h);k.g=Math.max(0,k.g-n);await this.yaz()}
 async izin(){return!!this.k&&!this.hizli()}
 async coz(kod){const k=this.k;if(k&&k.masa&&k.masa.kod===kod&&Date.now()-k.masa.t>20000)await this.ode(kod,k.masa.b,null)}
 async kim(){const k=this.k;return k?{ad:adS(k.ad),av:k.av,no:k.no,lp:k.lp,masa:k.masa?k.masa.kod:null,g:k.g}:null}
 /* hesap silme: masada bedeli olan önce kalkmalı */
 async sil(){this.k=undefined;await this.ctx.storage.deleteAll();this.sl=1;await this.ctx.storage.put('silindi',1);return{tamam:1}}}
