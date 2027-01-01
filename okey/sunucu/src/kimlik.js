/* Firebase kimlik jetonunu Google'ın açık anahtarıyla doğrular */
const JWK='https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';let anahtar={},son=0;
const coz=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),oku=s=>JSON.parse(new TextDecoder().decode(coz(s)));
export async function kimlik(t,env){if(typeof t!='string'||t.length>4000)return null;
 /* yalnız yerel deneme: .dev.vars içinde DENEME=1 */
 if(env.DENEME==='1'&&t.startsWith('dene.')){const[,uid,google]=t.split('.');return{uid,google:google=='g'}}
 try{const p=t.split('.');if(p.length!=3)return null;const h=oku(p[0]),g=oku(p[1]);if(h.alg!='RS256'||!h.kid)return null;
  if(!anahtar[h.kid]&&Date.now()-son>30000||Date.now()-son>216e5){const r=await fetch(JWK);if(!r.ok)return null;const y={};for(const k of(await r.json()).keys)y[k.kid]=await crypto.subtle.importKey('jwk',k,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);anahtar=y;son=Date.now()}
  const k=anahtar[h.kid];if(!k||!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',k,coz(p[2]),new TextEncoder().encode(p[0]+'.'+p[1])))return null;
  const n=Date.now()/1000;if(g.aud!==env.PROJE||g.iss!=='https://securetoken.google.com/'+env.PROJE||!(g.exp>n)||!(g.iat<=n+60)||typeof g.sub!='string'||!g.sub||g.sub.length>128)return null;
  return{uid:g.sub,google:!!(g.firebase&&g.firebase.sign_in_provider==='google.com')}}catch(e){return null}}
