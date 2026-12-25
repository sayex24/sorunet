/* Android köprüsü testi: sahte window.Android ile reklam ve satın alma akışları */
const {launch,mk,today}=require('./test-ortak.js');let kotu=0;const ok=(a,x)=>{if(!x)kotu++;console.log(x?'ok':'HATA',a)};
(async()=>{const b=await launch(),p=await mk(b,390,780,{lv:8,coins:0,can:3,day:today},()=>kotu++);
await p.addInitScript(()=>{window.LOG=[];const f=k=>(...a)=>{LOG.push([k,...a])};window.Android={reklam:f('reklam'),al:f('al'),onayla:f('onayla'),geriYukle:f('geri'),gizlilik:f('gizlilik'),izin:f('izin'),cik:f('cik'),izinGerek:()=>false}});await p.reload();await p.waitForTimeout(400);
const e=(f,a)=>p.evaluate(f,a),tik=t=>p.click(`#sheet button:has-text("${t}")`),log=()=>e(()=>LOG.splice(0));
await e(()=>fiyatlar({premium:'₺79,99/ay',altin500:'₺29,99',kurtarma:'₺19,99'}));await p.click('#h1s');ok('Google fiyatı görünüyor',(await p.innerText('#sheet')).includes('₺79,99/ay'));ok('demo yazısı yok',!(await p.innerText('#sheet')).includes('Demo'));
await tik('500 altın');ok('ödeme açıldı',(await log())[0].join()==='al,altin500');await e(()=>alindi('altin500','j1',false));ok('500 altın geldi',await e(()=>__.P.coins)===500);await e(()=>alindi('altin500','j1',false));ok('aynı jeton ikinci kez vermedi',await e(()=>__.P.coins)===500);
await p.waitForTimeout(2700);ok('kayıttan sonra onaylandı',(await log()).some(x=>x.join()==='onayla,altin500,j1'));ok('jeton kayıtlı',await e(()=>localStorage['dolmus-kaptani-1'].includes('"j1"')));
await tik('500 altın');await e(()=>alimOlmadi(''));ok('vazgeçince altın değişmedi',await e(()=>__.P.coins)===500);
await e(()=>alindi('baslangic','j2',true));ok('eski başlangıç paketi yalnız işaretlendi',await e(()=>__.P.starter===1&&__.P.coins===500));
await e(()=>haklar(true,false));ok('premium açıldı',await e(()=>__.P.vip)===1);await e(()=>haklar(false,false));ok('premium bitince kapandı',await e(()=>__.P.vip)===0);
await tik('Bedava 15');ok('ödüllü reklam istendi',(await log()).some(x=>x.join()==='reklam,false'));await e(()=>reklamBitti(2));ok('yarım reklam ödül vermedi',await e(()=>__.P.coins)===500);await tik('Bedava 15');await e(()=>reklamBitti(1));ok('reklam ödülü geldi',await e(()=>__.P.coins)===515);await log();
await e(()=>geri());ok('geri tuşu mağazayı kapattı',await p.isHidden('#veil'));await e(()=>geri());ok('ana ekranda geri çıkış',(await log())[0][0]==='cik');
await p.click('#play');await e(()=>{const M=__.M;for(let n=0;n<40&&!__.S.bitti;n++){const S=__.S,a=M.open(S),dolu=!S.w.includes(-1),i=a.find(i=>(S.col[S.g[i]]!==S.bus[S.bi])!==dolu);if(i==null)break;__.dokun(i)}window.BIT=__.S.bitti;for(let z=0;z<90;z++)__.hareket(.03)});ok('durak gerçek hamlelerle doldu',await e(()=>BIT)===1);await tik('Kurtarma paketi');await e(()=>alindi('kurtarma','j3',false));await e(()=>{for(let z=0;z<60;z++)__.hareket(.03)});ok('kurtarma devam ettirdi',await p.isHidden('#veil')&&await e(()=>__.P.coins===715&&!__.S.bitti));await log();
await e(()=>{__.ad(0);__.kazandi()});await tik('Sıradaki bölüm');ok('geçiş reklamı istendi',(await log()).some(x=>x.join()==='reklam,true'));await e(()=>reklamBitti(0));ok('reklam yoksa oyun takılmadı',await e(()=>__.S.n)===9);
await e(()=>geri());ok('oyunda geri ayarları açtı',(await p.innerText('#sheet')).includes('Gizlilik politikası'));
console.log('SORUN',kotu);await b.close()})().catch(e=>{console.log('HATA',e.message.split('\n')[0]);process.exit(1)});
