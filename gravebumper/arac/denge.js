/* Denge ölçer: gaza basan, havada aracı düz tutmaya çalışan bir oyuncu her gün sürer ve en ucuz gücü alır. */
const M=require('../mantik.js');
function sur(b,sev,gun,can){const S=M.basla(b,sev,gun,can);let n=0,en=0,nan=0;while(!S.bitti&&S.t<200){const hed=Math.atan(M.egim(S.Y,S.x+S.vx*.35)),f=Math.atan2(Math.sin(S.a-hed),Math.cos(S.a-hed));
  if(!S.yerde){S.gaz=f+S.w*.25>.12;S.fren=f+S.w*.25<-.12}else{S.fren=0;S.gaz=!(S.a<-.95)}S.nitro=S.roket>0&&S.yerde&&(S.vx<300);M.adim(S,1/240);en=Math.max(en,S.vx);if(!isFinite(S.x)){nan=1;break}}
 return{m:S.x/38|0,para:Math.round(S.para+S.x/38*M.YOLPARA),t:S.t,s:S.bitti,o:S.olen,en,nan,S,can:S.patron?Math.max(0,S.patron.hp):0}}
module.exports={sur};
if(require.main===module)for(const sec of['ucuz','rast'])for(let b=0;b<M.BOLUM.length;b++){let c=0,g=1;const sev=M.SEV0(),A=M.ARAC[M.BOLUM[b].arac],y=[];let can=0;for(;g<60;g++){const r=sur(b,sev,g,can);can=r.can;y.push(`${r.m}m/$${r.para}/${r.t.toFixed(0)}s${(r.s||'?')[0]}`);if(r.s=='vardi')break;c+=r.para;for(;;){const L=M.PARCA.filter(p=>sev[p]<3&&A.fiyat[p][sev[p]]<=c);if(!L.length)break;const p=sec=='ucuz'?L.sort((a,b)=>A.fiyat[a][sev[a]]-A.fiyat[b][sev[b]])[0]:L[Math.random()*L.length|0];c-=A.fiyat[p][sev[p]];sev[p]++}}
 console.log(sec,M.BOLUM[b].ad,'gün',g,JSON.stringify(sev));console.log('  '+y.join(' '))}
