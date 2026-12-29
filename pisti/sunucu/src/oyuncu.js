import{DurableObject}from'cloudflare:workers';
/* Bir oyuncunun goldu, eşyaları ve lig puanı. Bütün değişiklikler burada, sırayla yapılır. */
export const FIYAT={ark1:300,ark2:500,ark3:800,ark4:1200,ark5:2000,ark6:3000,ark7:5000,ma1:400,ma2:600,ma3:850,ma4:1000,ma5:1500,em0:450,em1:650};
const GUN=864e5,AV=/^a_(mert|ece|can|zeynep|kaan|selin|elif|defne)$/,adT=s=>String(s==null?'':s).normalize('NFC').replace(/[\p{C}<>&"']/gu,'').trim().slice(0,12);
export class Oyuncu extends DurableObject{
 constructor(c,e){super(c,e);this.t=[];c.blockConcurrencyWhile(async()=>{this.k=await c.storage.get('k');this.sl=await c.storage.get('silindi')})}
 yaz(){return this.ctx.storage.put('k',this.k)}
 hizli(){const n=Date.now();this.t=this.t.filter(x=>n-x<60000);this.t.push(n);return this.t.length>90}
 gor(){const k=this.k;return{ad:k.ad,av:k.av,g:k.g,lp:k.lp,gal:k.gal,mac:k.mac,e:k.e,ark:k.ark,ma:k.ma,no:k.no,gun:Math.max(0,k.gb+72e6-Date.now()),rek:this.rek().n,masa:k.masa?k.masa.kod:null}}
 rek(){const k=this.k;if(Date.now()-k.rw>GUN)return{n:5,y:1};return{n:Math.max(0,5-k.rc),y:0}}
 async profil(q,eski){if(this.hizli())return{hata:'yavas'};if(!this.k){const g=eski&&Number.isInteger(eski.g)&&eski.g>=0?Math.min(eski.g,10000):500,e={};for(const i in(eski&&eski.e)||{})if(FIYAT[i])e[i]=true;/* silinen hesap aynı kimlikle yeniden hediye alamaz */this.k={v:1,ad:adT(q.ad),av:AV.test(q.av)?q.av:'a_mert',g:this.sl?0:g,lp:0,gal:0,mac:0,e,ark:0,ma:0,no:100+crypto.getRandomValues(new Uint16Array(1))[0]%900,gb:0,rw:0,rc:0,rg:0,masa:null,t:Date.now()};await this.yaz();return{...this.gor(),yeni:1}}return this.gor()}
 async is(ad,q){if(!this.k)return{hata:'profil'};if(this.hizli())return{hata:'yavas'};const k=this.k,n=Date.now();
  if(ad=='kaydet'){if('ad'in q)k.ad=adT(q.ad);if(AV.test(q.av))k.av=q.av;for(const a of['ark','ma'])if(Number.isInteger(q[a])&&(q[a]===0||k.e[a+q[a]]))k[a]=q[a]}
  else if(ad=='gunluk'){if(n-k.gb<72e6)return{hata:'erken'};k.gb=n;k.g+=200}
  else if(ad=='reklam'){const r=this.rek();if(!r.n||n-k.rg<20000)return{hata:'erken'};if(r.y){k.rw=n;k.rc=0}k.rc++;k.rg=n;k.g+=100}
  else if(ad=='esya'){const f=Object.hasOwn(FIYAT,q.id)?FIYAT[q.id]:0;if(!f)return{hata:'esya'};if(!k.e[q.id]){if(k.g<f)return{hata:'az'};k.g-=f;k.e[q.id]=true}const m=/^(ark|ma)(\d)$/.exec(q.id);if(m)k[m[1]]=+m[2]}
  else return{hata:'is'};await this.yaz();return this.gor()}
 /* masa bedeli: aynı anda tek masa; ödeme yalnız o masadan ve bir kez */
 async yatir(kod,b,ars){const k=this.k,n=Date.now();if(!k)return'profil';if(k.masa)return k.masa.kod===kod?'':'mesgul';if(k.g<b)return'az';/* arkadaş odası: günde en çok 20 gold maçı, sahte hesaplardan gold toplanmasın */if(ars){if(n-(k.ow||0)>GUN){k.ow=n;k.oc=0}if(k.oc>=20)return'sinir';k.oc++}k.g-=b;k.masa={kod,b,t:Date.now()};await this.yaz();return''}
 async ode(kod,n,f,ars){const k=this.k;if(!k||!k.masa||k.masa.kod!==kod)return null;k.g+=n;k.masa=null;if(f!=null){k.mac++;if(f>0){k.gal++;if(!ars)k.lp+=25}else if(f<0&&!ars)k.lp=Math.max(0,k.lp-10)}await this.yaz();return{g:k.g,lp:k.lp}}
 /* satın alınan gold: h jetonun özeti, aynı jeton iki kez yazılmaz */
 async satinAl(h,n){const k=this.k;if(!k)return 0;k.sa=k.sa||[];if(!k.sa.includes(h)){k.sa=[h,...k.sa].slice(0,200);k.g+=n;await this.yaz()}return 1}
 async geriAl(h,n){const k=this.k;if(!k||!(k.sa||[]).includes(h))return;k.sa=k.sa.filter(x=>x!==h);k.g=Math.max(0,k.g-n);await this.yaz()}
 async izin(){return!!this.k&&!this.hizli()}
 async coz(kod){const k=this.k;if(k&&k.masa&&k.masa.kod===kod&&Date.now()-k.masa.t>20000)await this.ode(kod,k.masa.b,null)}
 async kim(){const k=this.k;return k?{ad:k.ad,av:k.av,no:k.no,lp:k.lp,masa:k.masa?k.masa.kod:null,g:k.g}:null}
 /* hesap silme: masada bedeli olan önce kalkmalı */
 async sil(){this.k=undefined;await this.ctx.storage.deleteAll();this.sl=1;await this.ctx.storage.put('silindi',1);return{tamam:1}}}
