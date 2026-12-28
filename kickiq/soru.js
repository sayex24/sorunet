/* Soru üretici: bilgi tablolarından iki dilli soru havuzu kurar. Yanlış şıkların gerçekten yanlış olduğu tablodan denetlenir. */
const Soru=(()=>{const V=typeof Veri!='undefined'?Veri:require('./veri.js');
const U=k=>({en:V.ULKE[k].en,tr:V.ULKE[k].tr,b:V.ULKE[k].b||undefined}),K=k=>({en:V.KULUP[k].en,tr:V.KULUP[k].tr,k}),A=a=>({en:a,tr:a});
const kar=(a,r)=>{a=[...a];for(let i=a.length;i>1;){const j=r()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const sez=y=>`${y-1}-${String(y).slice(2)}`,tek=a=>[...new Set(a)];
/* havuz öğesi: {id,m:mod,z:zorluk,q:{en,tr},d:doğru seçenek,y:yanlış aday listesi,v:görsel} */
const H=[],ekle=(id,m,z,en,tr,d,y,v)=>{y=y.filter(o=>o.en!=d.en);if(y.length>=3)H.push({id,m,z,q:{en,tr},d,y,v})};
const son=(y,a,b)=>y>=a?1:y>=b?2:3;
/* tarihî ülke adları karışmasın: Batı Almanya sorularında Almanya şık olmaz */
const ayni={FRG:'GER',GER:'FRG',CZE:'TCH',TCH:'CZE',RUS:'URS',URS:'RUS'};
const ulY=(d,L)=>tek(L).filter(k=>k!=d&&ayni[k]!=d).map(U);
const BUYUK=['BRA','GER','ITA','ARG','FRA','ESP','ENG','NED','URU','POR','CRO','SWE'];
for(const t of V.DK){const fr=t.y<1990,L=BUYUK.map(k=>k=='GER'&&fr?'FRG':k).concat(t.y<1990?['HUN','TCH']:[]);ekle('dk1'+t.y,1,son(t.y,1998,1974),`Which country won the ${t.y} World Cup?`,`${t.y} Dünya Kupası'nı hangi ülke kazandı?`,U(t.s1),ulY(t.s1,L.filter(k=>k!=t.s1)),{t:'kupa',y:t.y});
 ekle('dk2'+t.y,1,son(t.y,2014,1994),t.y==1950?'Which country finished second at the 1950 World Cup?':`Which country lost the ${t.y} World Cup final?`,t.y==1950?"1950 Dünya Kupası'nı hangi ülke ikinci bitirdi?":`${t.y} Dünya Kupası finalini hangi ülke kaybetti?`,U(t.s2),ulY(t.s2,L),{t:'kupa',y:t.y});
 ekle('dk3'+t.y,1,son(t.y,2006,1982),`Who hosted the ${t.y} World Cup?`,`${t.y} Dünya Kupası'nın ev sahibi kimdi?`,U(t.ev),ulY(t.ev,V.DK.map(q=>q.ev).filter(k=>Math.abs(V.DK.find(q=>q.ev==k).y-t.y)<40)),{t:'kupa',y:t.y});
 if(t.g)ekle('dk4'+t.y,1,son(t.y,2014,1986),`Who was the top scorer of the ${t.y} World Cup?`,`${t.y} Dünya Kupası'nın gol kralı kimdi?`,A(t.g),tek(V.DK.filter(q=>q.g&&q.g!=t.g&&Math.abs(q.y-t.y)<30).map(q=>q.g)).map(A),{t:'kupa',y:t.y})}
for(const t of V.EU){const L=t.y<1992?['ESP','ITA','FRG','FRA','NED','URS','TCH','YUG','ENG','DEN','BEL']:['ESP','ITA','GER','FRA','NED','POR','GRE','DEN','ENG','CRO','CZE'];ekle('eu1'+t.y,1,son(t.y,2008,1992),`Which country won Euro ${t.y}?`,`Euro ${t.y}'${ek(t.y)} hangi ülke kazandı?`,U(t.s1),ulY(t.s1,L),{t:'kupa',y:t.y});ekle('eu2'+t.y,1,son(t.y,2016,2000),`Which country lost the Euro ${t.y} final?`,`Euro ${t.y} finalini hangi ülke kaybetti?`,U(t.s2),ulY(t.s2,L),{t:'kupa',y:t.y});if(t.ev)ekle('eu3'+t.y,1,son(t.y,2012,1996),`Who hosted Euro ${t.y}?`,`Euro ${t.y}'${ek(t.y,'nin')} ev sahibi kimdi?`,U(t.ev),ulY(t.ev,V.EU.map(q=>q.ev).filter(Boolean)),{t:'kupa',y:t.y})}
function ek(y,tip){const s=y%100,b=y%10;/* 2000 iki bin, 1960 altmış... */const i=tip=='nin'?{0:'ın',4:'ün',6:'nın',8:'in',2:'nin'}:{0:'ı',4:'ü',6:'yı',8:'i',2:'yi'};if(b==0){if(s==0)return tip?'in':'i';const o={20:['yi','nin'],60:['ı','ın'],80:['i','in']}[s];return o?o[tip?1:0]:i[0]}return i[b]}
for(const t of V.COPA)ekle('ca'+t.y,1,t.y>=2016?2:3,`Which country won the ${t.y} Copa América?`,`${t.y} Copa América'yı hangi ülke kazandı?`,U(t.s1),ulY(t.s1,['BRA','ARG','URU','CHI','COL','MEX']),{t:'kupa',y:t.y});
const CLK=tek(V.CL.flatMap(t=>[t.s1,t.s2]));
for(const t of V.CL){const y=V.CL.filter(q=>Math.abs(q.y-t.y)<12).flatMap(q=>[q.s1,q.s2]);ekle('cl1'+t.y,1,son(t.y,2012,2000),`Which club won the ${sez(t.y)} Champions League?`,`${sez(t.y)} Şampiyonlar Ligi'ni hangi kulüp kazandı?`,K(t.s1),tek(y).map(K),{t:'kupa',y:t.y});ekle('cl2'+t.y,1,son(t.y,2018,2005),`Which club lost the ${t.y} Champions League final to ${V.KULUP[t.s1].en}?`,`${t.y} Şampiyonlar Ligi finalinde ${V.KULUP[t.s1].tr} hangi kulübü yendi?`,K(t.s2),tek(y).filter(k=>k!=t.s1).map(K),{t:'arma',k:t.s1})}
for(const t of V.UEFA)ekle('ue'+t.y,1,t.y==2000?1:t.y>=2016?2:3,`Which club won the ${sez(t.y)} ${t.y<2010?'UEFA Cup':'Europa League'}?`,`${sez(t.y)} ${t.y<2010?"UEFA Kupası'nı":"Avrupa Ligi'ni"} hangi kulüp kazandı?`,K(t.s1),tek(V.UEFA.filter(q=>Math.abs(q.y-t.y)<9).flatMap(q=>[q.s1,q.s2]).filter(Boolean)).map(K),{t:'kupa',y:t.y});
for(const t of V.TOP)ekle('bo'+t.y,1,son(t.y,2006,1994),`Who won the Ballon d'Or in ${t.y}?`,`${t.y} yılında Ballon d'Or'u kim kazandı?`,A(t.s1),tek(V.TOP.filter(q=>q.s1!=t.s1&&Math.abs(q.y-t.y)<14).map(q=>q.s1)).map(A),{t:'top',y:t.y});
for(const l in V.LIG){const L=V.LIG[l];for(const t of L.l){const y=tek(L.l.filter(q=>Math.abs(q.y-t.y)<16).map(q=>q.s1).concat({pl:['Tottenham','Newcastle United'],ll:['Sevilla','Villarreal'],sa:['Fiorentina','Lazio'],bl:['Schalke 04','Borussia Mönchengladbach'],tr:['Trabzonspor','Beşiktaş']}[l]));ekle('lg'+l+t.y,1,son(t.y,l=='tr'?2015:2018,2006),`Which club won the ${sez(t.y)} ${L.en}?`,`${sez(t.y)} sezonunda ${L.tr} şampiyonu kim oldu?`,K(t.s1),y.map(K),{t:'lig',l,y:t.y})}}
const STATLI=Object.values(V.KULUP).filter(k=>k.stat),UNLU=['Real Madrid','Barcelona','Atlético Madrid','Manchester United','Manchester City','Liverpool','Chelsea','Arsenal','Tottenham','Juventus','AC Milan','Inter','Roma','Napoli','Bayern Munich','Borussia Dortmund','PSG','Marseille','Ajax','Benfica','Porto','Galatasaray','Fenerbahçe','Beşiktaş','Trabzonspor'];
for(const k of STATLI){const u=UNLU.includes(k.ad),ortak=STATLI.filter(q=>q.stat==k.stat).length>1,ben=STATLI.filter(q=>q.ul==k.ul&&q.stat!=k.stat),dg=ben.length>=3?ben:STATLI.filter(q=>q.stat!=k.stat);
 if(!ortak)ekle('st1'+k.kod+k.ul,1,u?1:2,`Which club plays its home matches at ${k.stat}?`,`${k.stat} hangi kulübün stadıdır?`,K(k.ad),dg.map(q=>K(q.ad)),{t:'stat'});ekle('st2'+k.kod+k.ul,1,u?2:3,`What is the home stadium of ${k.en}?`,`${k.tr} iç saha maçlarını hangi statta oynar?`,A(k.stat),tek(dg.map(q=>q.stat)).map(A),{t:'arma',k:k.ad})}
for(const q of V.KLAKAP)ekle('lk'+q.k,1,q.z,`Which club is nicknamed "${q.l}"?`,`"${q.l}" lakabıyla bilinen kulüp hangisidir?`,K(q.k),V.KLAKAP.filter(p=>p.k!=q.k&&V.KULUP[p.k].ul==V.KULUP[q.k].ul).concat(V.KLAKAP.filter(p=>V.KULUP[p.k].ul!=V.KULUP[q.k].ul&&p.z<=q.z)).slice(0,9).map(p=>K(p.k)),{t:'soz',s:q.l});
for(const q of V.MLAKAP)ekle('ml'+q.u,1,q.z,`Which national team is nicknamed "${q.l}"?`,`"${q.l}" lakabıyla bilinen milli takım hangisidir?`,U(q.u),V.MLAKAP.filter(p=>p.u!=q.u).map(p=>U(p.u)),{t:'soz',s:q.l});
const BOLGE={EU:['FRA','GER','ITA','ESP','ENG','POR','NED','BEL','CRO','SWE','DEN','POL','CZE','UKR','ROU','BIH','SVN','NOR','WAL','TUR','SCO'],GA:['ARG','BRA','URU','CHI','COL','CRC','MEX','USA'],AF:['EGY','MAR','ALG','SEN','NGA','CMR','CIV','GHA','GAB','LBR'],AS:['KOR','JPN','AUS','KSA','QAT']};
for(const o of V.OYUNCU){const b=Object.values(BOLGE).find(l=>l.includes(o.ul));ekle('ml'+o.ad,1,o.un,`Which national team did ${o.ad} play for?`,`${o.ad} hangi ülkenin milli takımında oynadı?`,U(o.ul),ulY(o.ul,b),{t:'kisi'})}
V.EL.forEach((q,i)=>ekle('el'+i,1,q.z,q.en,q.tr,q.o[0],q.o.slice(1)));
/* ---- 2: transfer ---- */
const oyn=o=>tek(o.k.map(q=>q.k));
for(const o of V.OYUNCU)for(let i=1;i<o.k.length;i++){const b=o.k[i];if(b.L||b.S)continue;let j=i-1;while(j>=0&&o.k[j].L)j--;if(j<0)continue;const a=o.k[j];if(a.k==b.k)continue;/* kiralıktan aynı kulübe geçişte yıl karışmasın */if(o.k[i-1].L&&o.k[i-1].k==b.k)continue;
 const ayn=V.OYUNCU.filter(p=>p!=o&&p.k.some((q,n)=>q.k==b.k&&p.k.slice(0,n).some(r=>r.k==a.k)));const uy=V.OYUNCU.filter(p=>p!=o&&!ayn.includes(p)),ya=uy.filter(p=>oyn(p).includes(b.k)||oyn(p).includes(a.k)),don=uy.filter(p=>!ya.includes(p)&&p.un<=2&&p.k.some(q=>Math.abs(q.y-b.y)<4));
 const un=UNLU.includes(a.k)+UNLU.includes(b.k);ekle('tr'+o.ad+b.y+b.k,2,Math.min(3,Math.max(1,o.un+(un==2?0:un==1?1:2)-(b.y>=2009?0:-(un<2?1:0)))),`Who made this transfer in ${b.y}?`,`${b.y} yılında bu transferi yapan oyuncu kim?`,A(o.ad),kar(ya,Math.random).slice(0,8).concat(don.slice(0,Math.max(0,5-ya.length))).map(p=>A(p.ad)),{t:'transfer',a:a.k,b:b.k,y:b.y})}
/* ---- 3: iki kulüp ---- */
const CIFT={};for(const o of V.OYUNCU){const L=oyn(o);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const k=[L[i],L[j]].sort().join('|');(CIFT[k]=CIFT[k]||[]).push(o)}}
for(const k in CIFT){const[a,b]=k.split('|'),un=UNLU.includes(a)+UNLU.includes(b);if(!un)continue;for(const o of CIFT[k].slice(0,2)){const y=V.OYUNCU.filter(p=>!CIFT[k].includes(p)&&(oyn(p).includes(a)!=oyn(p).includes(b))&&p.un<=2);if(y.length<3)continue;ekle('ik'+k+o.ad,3,Math.min(3,un==2?o.un:o.un+1),'Which player played for both clubs?','İki kulüpte de oynayan futbolcu kim?',A(o.ad),y.map(p=>A(p.ad)),{t:'iki',a,b})}}
/* ---- 4: kariyer yolu ---- */
for(const o of V.OYUNCU){const L=[];for(const q of o.k)if(L[L.length-1]!=q.k)L.push(q.k);if(L.length<2)continue;const s=new Set(L),y=V.OYUNCU.filter(p=>p!=o&&![...s].every(k=>oyn(p).includes(k)));const yk=y.filter(p=>oyn(p).filter(k=>s.has(k)).length>0||p.ul==o.ul);ekle('ky'+o.ad,4,Math.min(3,o.un+(L.filter(k=>UNLU.includes(k)).length>=2?0:1)),'Whose career path is this?','Bu kariyer yolu hangi futbolcunun?',A(o.ad),(yk.length>=6?yk:y).map(p=>A(p.ad)),{t:'yol',l:L})}
/* ---- 5: doğru mu yanlış mı ---- */
const DY=[],dy=(z,en,tr,d)=>DY.push({z,q:{en,tr},d});
const dyEkle=()=>{for(const t of V.DK){dy(2,`${U(t.s1).en} won the ${t.y} World Cup.`,`${t.y} Dünya Kupası'nı ${U(t.s1).tr} kazandı.`,1);const y=V.DK[(V.DK.indexOf(t)+3)%V.DK.length].s1;if(y!=t.s1&&ayni[y]!=t.s1)dy(2,`${U(y).en} won the ${t.y} World Cup.`,`${t.y} Dünya Kupası'nı ${U(y).tr} kazandı.`,0)}
 for(const t of V.CL){dy(2,`${K(t.s1).en} won the ${sez(t.y)} Champions League.`,`${sez(t.y)} Şampiyonlar Ligi'ni ${K(t.s1).tr} kazandı.`,1);dy(2,`${K(t.s2).en} won the ${sez(t.y)} Champions League.`,`${sez(t.y)} Şampiyonlar Ligi'ni ${K(t.s2).tr} kazandı.`,0)}
 V.OYUNCU.forEach((o,i)=>{const L=oyn(o),a=L[(i*7)%L.length],b=UNLU.filter(k=>!L.includes(k))[(i*5)%12];dy(1,`${o.ad} played for ${K(a).en}.`,`${o.ad}, ${K(a).tr} formasını giydi.`,1);dy(1,`${o.ad} played for ${K(b).en}.`,`${o.ad}, ${K(b).tr} formasını giydi.`,0)});
 for(const k of STATLI)if(STATLI.filter(q=>q.stat==k.stat).length<2){dy(2,`${k.stat} is the home of ${k.en}.`,`${k.stat}, ${k.tr} kulübünün stadıdır.`,1);const y=STATLI.filter(q=>q.ul==k.ul&&q.stat!=k.stat)[0];if(y)dy(2,`${k.stat} is the home of ${y.en}.`,`${k.stat}, ${y.tr} kulübünün stadıdır.`,0)}
 for(const t of V.TOP.filter(t=>t.y>1990)){dy(2,`${t.s1} won the Ballon d'Or in ${t.y}.`,`${t.y} Ballon d'Or ödülünü ${t.s1} kazandı.`,1)}};dyEkle();
/* ekrana hazır soru: karışık 4 şık */
function hazir(h,r=Math.random){const g=new Set([h.d.en]),y=[];for(const o of kar(h.y,r)){if(g.has(o.en))continue;g.add(o.en);y.push(o);if(y.length==3)break}const o=kar([h.d,...y],r);return{id:h.id,m:h.m,z:h.z,q:h.q,v:h.v,o,a:o.indexOf(h.d)}}
/* n soru: son görülenler en sona atılır */
function sec(m,z,n,gor=[],r=Math.random){const S=new Set(gor),P=H.filter(h=>h.m==m&&h.z==z),t=kar(P.filter(h=>!S.has(h.id)),r).concat(kar(P.filter(h=>S.has(h.id)),r)),L=[],tur={};
 /* aynı kalıptan üst üste gelmesin */for(const h of t){const k=h.id.slice(0,3);if(m==1&&(tur[k]||0)>=2)continue;tur[k]=(tur[k]||0)+1;L.push(h);if(L.length==n)break}for(const h of t){if(L.length>=n)break;if(!L.includes(h))L.push(h)}return L.map(h=>hazir(h,r))}
const tohum=s=>()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
/* günün maçı: herkese aynı 10 soru */
function gunluk(g){const r=tohum(g*7919+13),P=(m,z)=>kar(H.filter(h=>h.m==m&&h.z==z),r)[0];return[[1,1],[4,1],[1,1],[2,1],[1,2],[3,1],[4,1],[1,2],[2,2],[1,3]].map(([m,z])=>P(m,z)).map(h=>hazir(h,r))}
const blitz=(r=Math.random)=>{const a=kar(DY.filter(q=>q.d),r),b=kar(DY.filter(q=>!q.d),r),L=[];for(let i=0;i<60;i++)L.push(r()<.5?a[i]:b[i]);return L};
return{H,DY,sec,gunluk,blitz,hazir,tohum,sez}})();
if(typeof module!='undefined')module.exports=Soru;
