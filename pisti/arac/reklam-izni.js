/* Kişiselleştirilmiş reklam izni: node arac/reklam-izni.js <klasör> */
const{chromium}=require('playwright'),O=process.argv[2]+'/';(async()=>{const U=await require('./sunucu.js')();let n=0;const ok=(a,v,x='')=>{console.log(v?'ok':'SORUN',a,v?'':x);if(!v)n++};const b=await chromium.launch(),bk=t=>new Promise(r=>setTimeout(r,t));
for(const[dil,ump,w,h]of[['tr',0,390,844],['en',0,320,600],['tr',1,390,844]]){const c=await b.newContext({viewport:{width:w,height:h},locale:dil}),p=await c.newPage(),er=[];p.on('pageerror',e=>er.push(e.message));await c.route(/^https?:\/\/(?!127)/,r=>r.abort());
await p.addInitScript(u=>{window.KR=[];window.Android={kisisel:v=>KR.push(v),izinGerek:()=>!!u,gizlilik(){},reklam(){setTimeout(()=>reklamBitti(1),10)},surum:()=>18,al(){},onayla(){},geriYukle(){},cik(){},google(){},izin(){}}},ump);
await p.goto(U);await bk(700);await p.evaluate(()=>{});
const t=()=>p.innerText('#pk').catch(()=>''),bas=x=>p.locator('#pk .dg',{hasText:x}).first().click(),ev=()=>p.evaluate(()=>document.getElementById('pe').className);
await p.locator('#pk .dg').last().click();await bk(300);while(await ev()=='a'){await p.locator('#pk .dg').last().click();await bk(300)}
await p.evaluate(()=>__p.krSor());await bk(200);ok(dil+' maçtan önce sorulmaz',await ev()!='a');await p.evaluate(()=>{__p.d.S.mb=1;__p.krSor()});await bk(300);const s=await t();
if(ump){ok('izin formu olan ülkede sorulmaz',await ev()!='a');await c.close();continue}
ok(dil+' sorulur',/18/.test(s),s);await p.screenshot({path:O+'kr-'+dil+'.png'});ok('taşma yok',await p.evaluate(()=>{const k=document.getElementById('pk');return k.scrollWidth<=k.clientWidth+1&&[...k.querySelectorAll('.dg')].every(d=>d.scrollWidth<=d.clientWidth+1)}));
await bas(dil=='tr'?'İzin vermiyorum':'do not allow');await bk(200);ok('red iletildi',JSON.stringify(await p.evaluate(()=>KR))=='[false]');await p.evaluate(()=>__p.krSor());await bk(150);ok('yeniden sormaz',await ev()!='a');
const ad=dil=='tr'?'İlgi alanına göre':'Interest-based';await p.evaluate(()=>__p.ayar());await bk(200);await bas(ad);await bk(200);await bas(dil=='tr'?'izin veriyorum':'I allow it');await bk(200);ok('ayardan açılır',(await t()).includes(ad)&&(await p.evaluate(()=>__p.d.S.kr===1&&KR.at(-1)===true)));await p.screenshot({path:O+'ka-'+dil+'.png'});await bas(ad);await bk(200);ok('ayardan tek dokunuşla kapanır',await p.evaluate(()=>__p.d.S.kr===0&&KR.at(-1)===false));ok('hata yok',!er.length,er);await c.close()}
console.log(n?'SORUN '+n:'TEMİZ');process.exit()})()
