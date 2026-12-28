/* Tabloları ve soruları denetler: node arac/kontrol.js */
const V=require('../veri.js'),S=require('../soru.js');let n=0;const s=(...a)=>{n++;console.log('SORUN',...a)};
for(const o of V.OYUNCU){if(!V.ULKE[o.ul])s('ülke',o.ad);let y=0;for(const q of o.k){if(!V.KULUP[q.k])s('kulüp yok',o.ad,q.k);if(q.y<y)s('yıl sırası',o.ad,q.k);y=q.y}}
for(const k of Object.values(V.KULUP)){if(!V.ULKE[k.ul])s('kulüp ülke',k.ad);if(!/^#/.test(k.r3))s('renk',k.ad)}
const g={};for(const h of S.H){if(g[h.id])s('aynı id',h.id);g[h.id]=1;const q=S.hazir(h);if(q.o.length!=4||new Set(q.o.map(o=>o.tr)).size!=4||new Set(q.o.map(o=>o.en)).size!=4)s('şık',h.id,q.o.map(o=>o.tr));if(q.a<0)s('cevap',h.id)}
const C={};S.H.forEach(h=>{C[h.m+'-'+h.z]=(C[h.m+'-'+h.z]||0)+1});console.log('soru',S.H.length,C,'doğru/yanlış',S.DY.length,'doğru',S.DY.filter(q=>q.d).length);
const L=[0,0,0,0];for(let i=0;i<4e3;i++)L[S.hazir(S.H[i%S.H.length]).a]++;console.log('doğru şık dağılımı',L.join());
const K=new Set(V.OYUNCU.flatMap(o=>o.k.map(q=>q.k)));console.log('kulüp',Object.keys(V.KULUP).length,'oyuncu',V.OYUNCU.length);for(let i=0;i<8;i++){const q=S.hazir(S.H[Math.random()*S.H.length|0]);console.log(q.m+'/'+q.z,q.q.tr,q.v&&(q.v.a?q.v.a+'>'+q.v.b:q.v.l?q.v.l.length+' kulüp':''),'=>',q.o.map((o,j)=>(j==q.a?'*':'')+o.tr).join(' | '))}for(let d=1;d<400;d++)if(S.gunluk(d).some(q=>!q))s('günlük',d);console.log(n?'SORUN '+n:'TEMİZ')
