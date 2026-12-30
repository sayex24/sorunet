/* Kötüye kullanım: istek yağmuru, eşleşme sırasını kilitleme, masa iletisi yağmuru. node saldiri-test.js <port> */
const WS=require('ws'),U='http://127.0.0.1:'+(process.argv[2]||8799),K='http://127.0.0.1:1',R=Date.now().toString(36);let n=0;const ok=(a,v,x='')=>{console.log(v?'ok':'SORUN',a,x);if(!v)n++},bk=t=>new Promise(r=>setTimeout(r,t));
const api=(u,y,q={})=>fetch(U+'/api/'+y,{method:'POST',headers:{Origin:K,Authorization:'Bearer '+u},body:JSON.stringify(q)}).then(r=>r.json()),kisi=a=>`dene.${a}${R}.m`;
const tel=(k,kod)=>new Promise(r=>{const w=new WS(U.replace('http','ws')+'/masa/'+kod+'?s=2',['pisti',k],{origin:K}),t={w,g:[],y:o=>w.send(typeof o=='string'?o:JSON.stringify(o))};w.on('message',m=>{m=''+m;if(m!='o')t.g.push(JSON.parse(m))});w.on('close',c=>t.kap=c);w.on('open',()=>r(t));w.on('error',()=>r(t))});
(async()=>{
const h=kisi('hain');await api(h,'profil');
for(const[y,q,s]of[['oda',{bahis:0},10],['lig',{},30],['profil',{},90]]){let k=0;for(let i=0;i<130;i++){const r=await api(h,y,q);if(!r.hata)k++}ok(`tek hesap 130 ${y} isteği`,k<=s,k+' kabul')}
/* sırayı kilitle: hain arar ama hiç bağlanmaz; iki gerçek oyuncu eşleşebiliyor mu */
const h2=kisi('hain2'),a=kisi('a'),b=kisi('b');for(const x of[h2,a,b])await api(x,'profil');let dur=0;const sal=(async()=>{while(!dur){await api(h2,'ara',{bahis:100});await bk(120)}})();
const oyuncu=async k=>{const s=Date.now();let d=0;while(Date.now()-s<30000){const q=await api(k,'ara',{bahis:100});if(q.hata){await bk(300);continue}d++;const t=await tel(k,q.kod);const s2=Date.now();while(Date.now()-s2<12000){if(t.g.some(m=>m.t=='kur'))return[d,Date.now()-s,t];if(t.g.some(m=>m.t=='hata')||t.kap)break;await bk(20)}t.w.close();await bk(100)}return[d,-1]};
const[x,y]=await Promise.all([oyuncu(a),oyuncu(b)]);dur=1;await sal;ok('sıra kilitlenmeye çalışılırken iki kişi eşleşti',x[1]>0&&x[1]<9000&&y[1]>0,`deneme ${x[0]}/${y[0]}, süre ${x[1]}/${y[1]} ms`);
/* masa iletisi yağmuru */
if(x[2]){const t=x[2],g=t.g.length;for(let i=0;i<1500&&!t.kap;i++){t.y({t:'h',k:99});if(i%100==99)await bk(10)}await bk(700);ok('1500 geçersiz ileti',t.g.length-g<200,`${t.g.length-g} yanıt, kapanış ${t.kap||'yok'}`)}
console.log(n?'SORUN '+n:'TEMİZ');process.exit()})()
