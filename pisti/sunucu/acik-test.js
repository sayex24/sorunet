/* Gold açıkları: bilgisayar maçı, ikinci hesaptan aktarma. node acik-test.js <port> */
const WS=require('ws'),U='http://127.0.0.1:'+(process.argv[2]||8799),K='http://127.0.0.1:1',R=Date.now().toString(36);let n=0;const ok=(a,v,x)=>{console.log(v?'ok':'SORUN',a,v?'':x);if(!v)n++},bk=t=>new Promise(r=>setTimeout(r,t));
const api=(u,y,q={})=>fetch(U+'/api/'+y,{method:'POST',headers:{Origin:K,Authorization:'Bearer '+u},body:JSON.stringify(q)}).then(r=>r.json()),kisi=a=>`dene.${a}${R}.m`;
const tel=(k,kod)=>new Promise(r=>{const w=new WS(U.replace('http','ws')+'/masa/'+kod+'?s=2',['pisti',k],{origin:K}),t={w,g:[],y:o=>w.send(JSON.stringify(o))};w.on('message',m=>{m=''+m;if(m!='o')t.g.push(JSON.parse(m))});w.on('open',()=>r(t));w.on('error',()=>r(t))});
const bekle=async(t,y,ms=5000)=>{const s=Date.now();while(Date.now()-s<ms){const i=t.g.findIndex(x=>y.includes(x.t));if(i>=0)return t.g.splice(i,1)[0];await bk(15)}return null};
(async()=>{
/* kaybeden masadan kalkar: aktarmanın en hızlı yolu */
const ark=async(a,b,bahis)=>{const o=await api(a,'oda',{bahis});if(!o.kod)return o.hata;const A=await tel(a,o.kod);await bekle(A,['bekle']);const B=await tel(b,o.kod);const t=await bekle(B,['teklif','hata']);if(!t||t.t=='hata')return t&&t.h;B.y({t:'kabul'});const k=await bekle(A,['kur','hata']);if(!k||k.t=='hata')return k?k.h:'yok';await bekle(B,['kur']);B.y({t:'ayril'});await bekle(A,['son']);A.w.close();return'mac'};
const a=kisi('ana');await api(a,'profil');let son='',say=0;for(let i=0;i<14&&say<14;i++){const y=kisi('yan'+(i>>0));await api(y,'profil');son=await ark(a,y,500);if(son!='mac')break;say++}
const ga=(await api(a,'profil')).g;ok(`arkadaş odası: ${say} maçta durdu, +${ga-500} gold`,say==2&&ga==1500,[son,ga]);
const o=await ark(a,kisi('yan0'),0);ok('bedava oda açık',o=='yok'||o=='mac'||o!=='sinir',o);
/* aynı iki kişi canlı masada */
const c=kisi('c'),d=kisi('d');await api(c,'profil');await api(d,'profil');let m=0,h='';for(let i=0;i<13;i++){const q=await api(c,'ara',{bahis:100});if(!q.kod){h=q.hata;break}const C=await tel(c,q.kod);await bekle(C,['bekle']);const q2=await api(d,'ara',{bahis:100}),D=await tel(d,q2.kod);const k=await bekle(C,['kur','hata']);if(!k||k.t=='hata'){h=k&&k.h;break}await bekle(D,['kur']);(i%2?C:D).y({t:'ayril'});await bekle(C,['son']);await bekle(D,['son']);C.w.close();D.w.close();m++;await bk(30)}
ok(`aynı rakiple canlı masa ${m} maçta durdu`,m==10&&/sinir|karsi/.test(h),h);const pc=await api(c,'profil'),pd=await api(d,'profil');ok('sınırda bedel geri verildi',pc.g+pd.g==1000&&!pc.masa&&!pd.masa,[pc.g,pd.g]);
console.log(n?'SORUN '+n:'TEMİZ');process.exit()})()
