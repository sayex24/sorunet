import{DurableObject}from'cloudflare:workers';
/* Gold satın alma: ödemeyi Google Play'e sorar, bir jetonu yalnız bir kez ve tek hesaba verir, iade edilen goldu geri alır.
GOOGLE_ANAHTAR: hizmet hesabının JSON anahtarı, Cloudflare'de gizli değişken (depoda yok). */
export const URUN={gold1:2000,gold2:12000,gold3:40000};const PK='com.pistiocagi.game';
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=/g,''),yz=s=>new TextEncoder().encode(s);
export const ozet=async s=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',yz(s)))].map(x=>x.toString(16).padStart(2,'0')).join('');
let on={t:'',s:0,k:''};
async function erisim(env){if(on.t&&on.s>Date.now()&&on.k===env.GOOGLE_ANAHTAR)return on.t;const a=JSON.parse(env.GOOGLE_ANAHTAR),n=Date.now()/1e3|0,g=b64(yz('{"alg":"RS256","typ":"JWT"}'))+'.'+b64(yz(JSON.stringify({iss:a.client_email,scope:'https://www.googleapis.com/auth/androidpublisher',aud:'https://oauth2.googleapis.com/token',iat:n,exp:n+3600}))),k=await crypto.subtle.importKey('pkcs8',Uint8Array.from(atob(a.private_key.replace(/-----[^-]+-----|\s/g,'')),c=>c.charCodeAt(0)),{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['sign']),i=b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',k,yz(g)));
 const r=await fetch(kok(env,'https://oauth2.googleapis.com')+'/token',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=urn%3Aietf%3Aparams%3Aoauth%3Agrant-type%3Ajwt-bearer&assertion='+g+'.'+i});if(!r.ok)throw Error('google jeton '+r.status);const j=await r.json();on={t:j.access_token,s:Date.now()+(j.expires_in-120)*1e3,k:env.GOOGLE_ANAHTAR};return on.t}
/* yalnız yerel denemede taklit Google adresi */
const kok=(env,u)=>env.DENEME==='1'&&env.GP?env.GP:u,iste=async(env,y,m='GET')=>fetch(`${kok(env,'https://androidpublisher.googleapis.com')}/androidpublisher/v3/applications/${PK}/purchases/${y}`,{method:m,headers:{Authorization:'Bearer '+await erisim(env)}});
const yol=(id,j)=>`products/${id}/tokens/${encodeURIComponent(j)}`;
/* bir satın alma jetonu = bir nesne */
export class Satin extends DurableObject{
 constructor(c,e){super(c,e);this.z=Promise.resolve();c.blockConcurrencyWhile(async()=>{this.d=await c.storage.get('d')||null})}
 sirayla(f){const p=this.z.then(f);this.z=p.catch(()=>{});return p}
 oy(){return this.env.OYUNCU.get(this.env.OYUNCU.idFromName(this.d.uid))}
 yaz(){return this.ctx.storage.put('d',this.d)}
 al(uid,id,j){return this.sirayla(async()=>{if(this.d){if(this.d.uid!==uid)return{hata:'baska'};if(this.d.iade)return{hata:'gecersiz'};await this.ilerle();return this.d.verildi?{tamam:1,n:this.d.n}:{hata:'profil'}}
  const r=await iste(this.env,yol(id,j));if([400,404,410].includes(r.status))return{hata:'gecersiz'};if(!r.ok)throw Error('google '+r.status);const v=await r.json();
  if(v.purchaseState===2)return{hata:'bekliyor'};if(v.purchaseState!==0||v.consumptionState!==0||(v.productId&&v.productId!==id))return{hata:'gecersiz'};/* ödeme hangi oyun hesabıyla başlatıldıysa yalnız ona verilir; bilgi yoksa da reddedilir */if(v.obfuscatedExternalAccountId!==await ozet(uid))return{hata:'baska'};
  this.d={uid,id,j,no:v.orderId||'',n:URUN[id]*Math.max(1,Math.min(10,v.quantity||1)),t:Date.now(),verildi:0,bitti:0,iade:0,dn:0};await this.yaz();await this.ctx.storage.setAlarm(Date.now()+20000);await this.ilerle();return this.d.verildi?{tamam:1,n:this.d.n}:{hata:'profil'}})}
 /* önce gold, sonra tüketme; yarıda kalırsa alarm bitirir. Tüketilmeyen alımı Google iade eder */
 async ilerle(){const d=this.d;if(!d.verildi){if(!await this.oy().satinAl(await ozet(d.j),d.n))return;d.verildi=1;await this.yaz()}if(!d.bitti){try{let r=await iste(this.env,yol(d.id,d.j)+':consume','POST');if(!r.ok){const q=await iste(this.env,yol(d.id,d.j));r={ok:q.ok&&(await q.json()).consumptionState===1}}if(r.ok){d.bitti=1;await this.yaz();await this.ctx.storage.deleteAlarm()}}catch(e){console.error('tuket',e.message)}}}
 async alarm(){await this.sirayla(async()=>{const d=this.d;if(!d||d.bitti||d.iade)return;await this.ilerle().catch(e=>console.error(e.message));if(!d.bitti&&Date.now()-d.t<4*864e5){d.dn++;await this.yaz();await this.ctx.storage.setAlarm(Date.now()+Math.min(36e5,2e4*2**d.dn))}})}
 geriAl(){return this.sirayla(async()=>{const d=this.d;if(!d||d.iade)return 0;d.iade=1;d.bitti=1;await this.yaz();if(d.verildi)await this.oy().geriAl(await ozet(d.j),d.n);return 1})}}
/* birkaç saatte bir: iade ve ters ibraz edilenler */
export async function iadeler(env){if(!env.GOOGLE_ANAHTAR)return 0;let s='',n=0;for(let i=0;i<10;i++){const r=await iste(env,`voidedpurchases?startTime=${Date.now()-10*864e5}&maxResults=100${s?'&token='+encodeURIComponent(s):''}`);if(!r.ok)throw Error('iade '+r.status);const j=await r.json();for(const v of j.voidedPurchases||[])n+=await env.SATIN.get(env.SATIN.idFromName(v.purchaseToken)).geriAl();s=j.tokenPagination&&j.tokenPagination.nextPageToken;if(!s)break}return n}
