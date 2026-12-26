{
const $=i=>document.getElementById(i),M=Mantik,sakin=matchMedia('(prefers-reduced-motion:reduce)').matches;
const el=(t,c,y)=>{const e=document.createElement(t);if(c)e.className=c;if(y!=null)e.textContent=y;return e};
const OZEL={bol:['Bölünen misket','Çarpınca üçe ayrılır. Yuvarlanırken dokunursan erken bölünür.'],pat:['Patlayan misket','Değdiği yerde patlar, hepsini savurur. Dokunursan hemen patlar.'],mik:['Mıknatıslı misket','Yanından geçtiği misketleri peşine takar. Çemberi boydan boya geçir.']};
const GUC={...OZEL,agir:['Ağır misket','Bütün atışların daha ağır vurur.'],atis:['Bir atış daha','Her sokakta bir atış hakkın artar.'],goz:['Keskin göz','Nişan çizgisi, vurulan misketin gideceği yolu da gösterir.'],cila:['Cilalı misket','Misketin yavaşlamadan daha uzağa gider.'],altin:['Altın misket','Çembere bir altın misket daha konur. Kapınca atış kazanırsın.']};
const KISA={duz:'Düz',bol:'Bölünen',pat:'Patlayan',mik:'Mıknatıs'},LAF=['Göster bakalım hünerini.','Dirseğin titriyor evlat.','Bu çember benim çocukluğum.','Fena değil, ama yetmez.','Bak da öğren.'];
/* ---------- kayıt: yalnız bu telefonda ---------- */
const KEY='misket-1';let P={rekor:0,sokak:0,ses:1,ogren:0,el:null};
try{P={...P,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(e){}
const yaz=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};
/* E: süren oyun (sokak no, puan, güçler); S: sokağın misketleri */
let E=null,S=null,atis=0,al=0,hak=0,cal=0,torba={},tip='duz',hal='bos',sira=0,skor=[0,0],aci=-Math.PI/2,kuvvet=0,nisan=null,parca=[],yazi=[],ucan=[],sars=0,don=0,zaman=0,uDus=null,uHal=0,laf='',kapan=null,kirli=true;
const z=$('zemin'),c=$('oyun'),x=c.getContext('2d');let en=0,boy=0,olcek=1,ox=0,oy=0,dpr=1,H=640;
function olc(){const r=$('sahne').getBoundingClientRect();dpr=Math.min(2,devicePixelRatio||1);en=r.width;boy=r.height;c.width=Math.round(en*dpr);c.height=Math.round(boy*dpr);
 const h=S?S.H:Math.max(500,Math.min(740,400*boy/en));olcek=Math.min(en/400,boy/h)*dpr;H=h;ox=(c.width-400*olcek)/2;oy=(c.height-h*olcek)/2;if(S)Cizim.zemin(z,c.width,c.height,olcek,ox,oy,S,S.no);kirli=true}
const bas=()=>({x:200,y:S.H-64}),ubas=()=>({x:200,y:62});
/* ---------- sokak kurulumu ---------- */
function sokakAc(){S=null;olc();S=M.kur(E.no,E.guc,Math.round(H),Math.random()*1e9|0);S.no=E.no;const s=S.s;atis=E.serbest?99:s.usta?99:s.atis+E.guc.atis;al=0;hak=0;cal=0;skor=[0,0];sira=0;
 torba={};for(const k in OZEL)torba[k]=E.serbest?99:s.usta?Math.min(1,E.guc[k]):E.guc[k];tip='duz';hal='nisan';parca=[];yazi=[];ucan=[];uDus=null;uHal=0;nisan=null;laf=s.usta?LAF[0]:'';olc();$('ev').hidden=true;$('perde').hidden=true;ust();
 $('ipucu').textContent=P.ogren?'':'Parmağını geri çek, nişan al, bırak'}
function ust(){const s=S.s;$('ad').textContent=E.serbest?'Serbest atış':s.ad+(s.tur?' '+(s.tur+1):'');
 if(E.serbest){$('alt').textContent='Hepsini dene';$('hedef').textContent=al}
 else if(s.usta){$('alt').textContent=sira?'Sıra Usta Nuri’de':'Sıra sende';$('hedef').innerHTML=`${skor[0]}<small> : </small>${skor[1]}`}
 else{$('alt').textContent=atis>0?atis+' atış kaldı':hal=='nisan'?'':'Son atıştı';$('hedef').innerHTML=`${al}<small> / ${s.al} misket</small>`}
 const t=$('torba');t.replaceChildren(...['duz',...Object.keys(OZEL)].map(k=>{const b=el('button',k==tip?'sec':''),n=torba[k];b.id='t-'+k;b.append(Cizim.simge(k,76),el('span','',KISA[k]));if(k!='duz'&&n<90)b.append(el('i','',n));b.disabled=k!='duz'&&!n||hal!='nisan';b.setAttribute('aria-pressed',k==tip);b.onclick=()=>{Ses.uyan();Ses.cal('tik');tip=k;kirli=true;ust()};return b}))}
/* ---------- atış ---------- */
function at(kim,p,a,h,t){const o=M.atici(S,t,p.x,p.y);if(kim){o.usta=1;o.w=1.25}o.vx=Math.cos(a)*h;o.vy=Math.sin(a)*h;S.m.push(o);hal='yuvar';cal=0;uHal=0;Ses.cal('at',h/900);if(t=='mik')Ses.cal('mik');
 toz(p.x,p.y,7,a+Math.PI,90);if(!kim){if(t!='duz'){torba[t]--;}atis--;if(!P.ogren){P.ogren=1;$('ipucu').textContent='';yaz()}}ust()}
function olay(ad,o,v,b){
 if(ad=='carp'){Ses.cal('carp',v,o.t=='bil'||b.t=='bil');if(v>90)kiv((o.x+b.x)/2,(o.y+b.y)/2,Math.min(9,v/70));if(v>430&&!sakin){don=Math.max(don,.035);sars=Math.max(sars,v/170)}if(v>200)Ses.titre(Math.min(18,v/36))}
 else if(ad=='duvar'){if(v>60){Ses.cal('duvar',v);toz(o.x,o.y,4,0,60)}}
 else if(ad=='kedi'){Ses.cal('kedi');yazi.push({x:S.kedi.x,y:S.kedi.y-34,m:'Miyav!',t:1,k:20})}
 else if(ad=='bol'){Ses.cal('bol');kiv(o.x,o.y,10)}
 else if(ad=='pat'){Ses.cal('pat');Ses.titre([30,20,40]);if(!sakin){sars=13;don=.07}parca.push({x:o.x,y:o.y,vx:0,vy:0,t:.4,T:.4,r:118,halka:1});for(let i=0;i<26;i++){const a=Math.random()*6.3,s=80+Math.random()*330;parca.push({x:o.x,y:o.y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:.5,T:.5,r:3+Math.random()*5,f:['#ffc21a','#ff6a1f','#e8364f','#5b3826'][i%4]})}}
 else if(ad=='cikti'){cal++;const u=S.s.usta&&!E.serbest;if(u)skor[sira]++;else al++;Ses.cal('cikti',cal-1);Ses.titre(12);
  if(!E.serbest&&!(u&&sira))E.puan+=10*cal*(o.t=='bil'?2:1);if(o.t=='alt'&&!u&&!E.serbest){atis++;yazi.push({x:o.x,y:o.y-16,m:'+1 atış',t:1.3,k:24,f:'#ffd95c'})}
  else yazi.push({x:o.x,y:o.y-12,m:cal>1?cal+'’li!':'Kaptın!',t:1,k:18+Math.min(22,cal*4),f:u&&sira?'#ffb9a8':'#fff'});
  if(u&&sira)yazi[yazi.length-1].m=cal>1?cal+'’li':'Usta kaptı';
  ucan.push({...o,sn:0,bx:o.x,by:o.y,hx:sira?200:366,hy:sira?20:-20});toz(o.x,o.y,5,Math.atan2(o.vy,o.vx),70);ust()}}
const kiv=(X,Y,n)=>{for(let i=0;i<n;i++){const a=Math.random()*6.3,s=40+Math.random()*150;parca.push({x:X,y:Y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:.24,T:.24,r:1.4+Math.random()*1.5,f:'#fff6d8'})}};
const toz=(X,Y,n,a,s)=>{for(let i=0;i<n;i++){const b=a+(Math.random()-.5)*1.6,v=s*(.3+Math.random());parca.push({x:X,y:Y,vx:Math.cos(b)*v,vy:Math.sin(b)*v,t:.5,T:.5,r:3+Math.random()*4,f:'#d9b48a',s:1})}};
function durdu(){S.m=S.m.filter(o=>{if(o.at)toz(o.x,o.y,4,0,40);return!o.at});cal=0;
 if(E.serbest){hal='nisan';if(S.m.length<3){const n=E.no;E.no=[0,1,3,4][Math.floor(Math.random()*4)];const a=al;sokakAc();al=a;ust()}else ust();return}
 if(S.s.usta){if(skor[0]>=7)return bitir(1);if(skor[1]>=7)return bitir(0);if(!S.m.length)return bitir(skor[0]>skor[1]);sira=1-sira;uHal=0;if(!torba[tip])tip='duz';
  if(sira){hal='dusun';laf=LAF[1+Math.floor(Math.random()*4)];uDus={i:0,e:null,t:0,...M.USTA(S.s.tur)};uDus.tip=uDus.sira[E.uSira++]||'duz'}else hal='nisan';return ust()}
 if(al>=S.s.al)return bitir(1);if(atis<=0)return bitir(0);if(!torba[tip])tip='duz';hal='nisan';ust()}
/* usta her karede birkaç atışı kafasında dener, telefon takılmaz */
function dusun(dt){const u=uDus,p=ubas();u.t+=dt;if(u.i<u.fikir){const h=S.m[Math.floor(Math.random()*S.m.length)],a=Math.atan2(h.y-p.y,h.x-p.x)+(Math.random()-.5)*.16,k=.45+Math.random()*.55,n=M.dene(S,p.x,p.y,a,M.hizi(k),u.tip).c.length+Math.random()*.4;if(!u.e||n>u.e.n)u.e={n,a,k};u.i++}
 else if(u.t>1.3){const a=u.e.a+(Math.random()+Math.random()-1)*u.titre;at(1,p,a,M.hizi(u.e.k),u.tip)}}
function bitir(ok){hal='bitti';ust();kapan=setTimeout(()=>ok?kazandi():kaybetti(),650)}
/* ---------- pencereler ---------- */
const pencere=(...p)=>{$('kutu').replaceChildren(...p.filter(Boolean));$('perde').hidden=false};
const dug=(y,f,s='ana')=>{const b=el('button',s,y);b.onclick=()=>{Ses.uyan();Ses.cal('tik');f()};return b};
const surat=h=>{const k=Cizim.yap(300);Cizim.usta(k.getContext('2d'),150,150,1.75,h);return k};
function kazandi(){Ses.cal('kazan');const s=S.s,art=s.usta?0:atis;E.puan+=s.usta?200:art*25;E.no++;rekor();
 let l=['bol','pat','mik'];if(E.no>1){const h=Object.keys(GUC).filter(k=>k!='cila'||E.guc.cila<3).filter(k=>k!='goz'||!E.guc.goz).filter(k=>k!='altin'||E.guc.altin<2);l=[];while(l.length<3){const k=h.splice(Math.floor(Math.random()*h.length),1)[0];l.push(k)}
  const yok=Object.keys(OZEL).filter(k=>!E.guc[k]);if(yok.length&&!l.some(k=>yok.includes(k)))l[0]=yok[Math.floor(Math.random()*yok.length)]}
 E.sec=l;P.el=E;yaz();kartlar(s.usta,art)}
function kartlar(u,art){pencere(u?surat(2):null,el('h2','',u?'Ustayı yendin!':'Sokak senin!'),el('p','',(u?'Usta Nuri şapkasını çıkardı. ':art?`Artan ${art} atış puana döndü. `:'')+'Torbana birini kat:'),...E.sec.map(k=>{const b=el('button','kart'),d=el('div'),n=E.guc[k];d.append(el('b','',GUC[k][0]+(n?` (sende ${n})`:'')),el('span','',GUC[k][1]));b.append(Cizim.simge(k),d);b.onclick=()=>{Ses.cal('tik');E.guc[k]++;E.sec=null;P.el=E;yaz();giris()};return b}))}
function giris(){const s=M.sokak(E.no);if(s.usta){E.uSira=0;pencere(surat(0),el('h2','',`Usta Nuri${s.tur?' '+(s.tur+1):''}`),el('p','','Sırayla atarsınız. Çemberden ilk 7 misketi çıkaran kazanır. Her özel misketten bir tane atabilirsin, onda da var.'),dug('Kapışalım',sokakAc))}else sokakAc()}
function rekor(){P.rekor=Math.max(P.rekor,E.puan);P.sokak=Math.max(P.sokak,E.no)}
function kaybetti(){Ses.cal('kaybet');rekor();const u=S.s.usta,ek=!E.ek&&!u;P.el=null;yaz();
 pencere(u?surat(1):null,el('h2','',u?'Usta kaptı bu eli':'Misketler kaldı'),el('p','',u?`Usta Nuri ${skor[1]}, sen ${skor[0]}. Puanın ${E.puan}, rekorun ${P.rekor}.`:`${S.s.al-al} misket daha lazımdı. Puanın ${E.puan}, rekorun ${P.rekor}.`),
  ek&&dug('2 atış daha',()=>{E.ek=1;atis=2;hal='nisan';tip='duz';$('perde').hidden=true;ust()}),dug('Baştan başla',yeni,ek?'iki':'ana'),dug('Ana ekran',eve,'iki'))}
function yeni(){E={no:0,puan:0,guc:M.GUC0(),ek:0,uSira:0};P.el=null;yaz();giris()}
function eve(){clearTimeout(kapan);S=E=null;hal='bos';$('perde').hidden=true;$('ev').hidden=false;evYaz()}
function evYaz(){$('basla').textContent=P.el?'Devam et':'Oyna';$('rekor').textContent=P.rekor?`Rekorun ${P.rekor} puan`:'';$('ses').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(P.ses?'<path d="M17 9a4 4 0 0 1 0 6"/>':'<path d="M17 9.5l5 5M22 9.5l-5 5"/>')+'</svg>';Ses.ac(!!P.ses);const a=$('afis'),r=$('ev').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(r.width)Cizim.afis(a,Math.round(r.width*d),Math.round(r.height*d))}
$('basla').onclick=()=>{Ses.uyan();if(P.el){E=P.el;$('ev').hidden=true;if(E.sec){S=null;$('ad').textContent='';kartlar(0,0)}else giris()}else yeni()};
$('serbest').onclick=()=>{Ses.uyan();E={no:1,puan:0,guc:M.GUC0(),serbest:1};sokakAc()};
$('ses').onclick=()=>{P.ses=P.ses?0:1;yaz();evYaz();Ses.uyan();Ses.cal('tik')};
$('cik').onclick=()=>{if(E&&!E.serbest&&hal!='bitti'){P.el=E;yaz()}eve()};
/* ---------- parmak ---------- */
const sh=$('sahne');let bs=null;
sh.onpointerdown=e=>{Ses.uyan();if(hal=='yuvar'&&!(S.s.usta&&sira)){if(M.tetik(S,olay))kirli=true;return}if(hal!='nisan'||bs)return;bs={id:e.pointerId,x:e.clientX,y:e.clientY};try{sh.setPointerCapture(e.pointerId)}catch(_){}};
sh.onpointermove=e=>{if(!bs||e.pointerId!=bs.id)return;const k=olcek/dpr,dx=(e.clientX-bs.x)/k,dy=(e.clientY-bs.y)/k,d=Math.hypot(dx,dy);kirli=true;$('ipucu').textContent='';if(d<16||dy<4){nisan=null;return}nisan={a:Math.atan2(-dy,-dx),k:Math.min(1,(d-16)/125),dx:dx/d,dy:dy/d}};
const birak=e=>{if(!bs||e.pointerId!=bs.id)return;bs=null;kirli=true;const n=nisan;nisan=null;if(n&&e.type=='pointerup'&&hal=='nisan')at(0,bas(),n.a,M.hizi(n.k),tip)};
sh.onpointerup=birak;sh.onpointercancel=birak;
/* ---------- çizim ---------- */
function isin(p,a){ /* ilk değeceği yer; duvardan bir kez seker */
 let X=p.x,Y=p.y,dx=Math.cos(a),dy=Math.sin(a),yol=[[X,Y]];for(let s=0;s<2;s++){let e=1e9,h=null;for(const o of[...S.m,...S.tas]){const fx=o.x-X,fy=o.y-Y,t=fx*dx+fy*dy,q=fx*fx+fy*fy-t*t,r=o.r+17;if(t>0&&q<r*r){const u=t-Math.sqrt(r*r-q);if(u<e&&u>0){e=u;h=o}}}
  const dv=dx>0?(367-X)/dx:dx<0?(33-X)/dx:1e9,du=dy<0?(33-Y)/dy:1e9;const w=Math.min(dv,du);if(h&&e<w){X+=dx*e;Y+=dy*e;yol.push([X,Y]);return{yol,h}}X+=dx*w;Y+=dy*w;yol.push([X,Y]);if(du<dv)break;dx=-dx}return{yol}}
function nisanCiz(){const p=bas(),n=nisan,g=isin(p,n.a),keskin=E.guc.goz;let kal=keskin?900:150+n.k*170;
 const l=n.k*46+10,ex=p.x+n.dx*l,ey=p.y+n.dy*l;x.strokeStyle='#f6f2e4';x.lineWidth=5-n.k*2;x.lineCap='round';x.beginPath();x.moveTo(p.x-n.dy*15,p.y+n.dx*15);x.lineTo(ex,ey);x.lineTo(p.x+n.dy*15,p.y-n.dx*15);x.stroke();
 x.fillStyle='#fff';for(let i=1;i<g.yol.length;i++){const[A,B]=g.yol[i-1],[C,D]=g.yol[i],d=Math.hypot(C-A,D-B);for(let t=i==1?28:4;t<d&&kal>0;t+=14){kal-=14;x.globalAlpha=Math.min(1,kal/120+.15);x.beginPath();x.arc(A+(C-A)*t/d,B+(D-B)*t/d,3,0,7);x.fill()}}x.globalAlpha=1;
 if(g.h&&kal>0){const[X,Y]=g.yol[g.yol.length-1];x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();x.arc(X,Y,17,0,7);x.stroke();if(g.h.id){const d=Math.hypot(g.h.x-X,g.h.y-Y),u=(g.h.x-X)/d,w=(g.h.y-Y)/d,L=keskin?90:34;x.strokeStyle='#ffd95c';x.lineWidth=4;x.beginPath();x.moveTo(g.h.x+u*18,g.h.y+w*18);x.lineTo(g.h.x+u*(18+L),g.h.y+w*(18+L));x.stroke()}}
 x.fillStyle='#1c0d0699';x.beginPath();x.roundRect(120,S.H-22,160,12,6);x.fill();x.fillStyle=n.k>.85?'#ff5a3a':'#ff8a2b';x.beginPath();x.roundRect(120,S.H-22,Math.max(12,160*n.k),12,6);x.fill()}
function ciz(){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);if(!S)return;const sx=sars>.3?(Math.random()-.5)*sars:0,sy=sars>.3?(Math.random()-.5)*sars:0;x.setTransform(olcek,0,0,olcek,ox+sx*olcek,oy+sy*olcek);
 if(S.s.usta&&!E.serbest){Cizim.usta(x,58,68,.62,uHal);if(laf&&(hal=='dusun'||hal=='nisan'&&!skor[0]&&!skor[1])){x.font='800 16px Grandstander,sans-serif';const w=x.measureText(laf).width+24;x.fillStyle='#f6f2e4';x.beginPath();x.roundRect(104,26,w,36,14);x.moveTo(108,40);x.lineTo(94,52);x.lineTo(110,54);x.fill();x.fillStyle='#0d3b38';x.textAlign='left';x.fillText(laf,116,49.5)}}
 for(const o of S.m)if(o.at&&o.tip=='mik'&&o.yas<2.6){x.strokeStyle='#ffffff55';x.lineWidth=2.5;for(let i=0;i<3;i++){x.beginPath();x.arc(o.x,o.y,105-((zaman*110+i*35)%105),0,7);x.stroke()}}
 for(const p of parca)if(p.s){x.globalAlpha=p.t/p.T*.5;x.fillStyle=p.f;x.beginPath();x.arc(p.x,p.y,p.r*(1.8-p.t/p.T),0,7);x.fill()}x.globalAlpha=1;
 for(const o of S.m)Cizim.misket(x,o);if(S.kedi)Cizim.kedi(x,S.kedi,zaman);
 if(hal=='nisan'&&!(S.s.usta&&sira)){const p=bas();if(nisan)nisanCiz();const g=nisan?nisan.k*9:0;Cizim.misket(x,{x:p.x+(nisan?nisan.dx*g:0),y:p.y+(nisan?nisan.dy*g:0),at:1,tip,don:.5,yon:.8},17)}
 if(hal=='dusun'){const p=ubas();Cizim.misket(x,{x:p.x+Math.sin(zaman*24)*1.2,y:p.y+22,at:1,usta:1,tip:uDus.tip,don:.5,yon:.8},17)}
 for(const p of parca)if(!p.s){const k=p.t/p.T;x.globalAlpha=k;if(p.halka){x.strokeStyle='#fff3c4';x.lineWidth=14*k;x.beginPath();x.arc(p.x,p.y,p.r*(1-k*k),0,7);x.stroke()}else{x.fillStyle=p.f;x.beginPath();x.arc(p.x,p.y,p.r*k,0,7);x.fill()}}x.globalAlpha=1;
 for(const u of ucan)Cizim.misket(x,u,u.r*(1+.5*Math.sin(u.sn*3.1)));
 x.textAlign='center';x.lineJoin='round';for(const t of yazi){x.globalAlpha=Math.min(1,t.t*2.5);x.font=`800 ${t.k}px Grandstander,sans-serif`;x.lineWidth=6;x.strokeStyle='#3a2415';const X=Math.max(60,Math.min(340,t.x));x.strokeText(t.m,X,t.y);x.fillStyle=t.f||'#fff';x.fillText(t.m,X,t.y)}x.globalAlpha=1}
/* ---------- döngü: sabit adımlı fizik ---------- */
let onc=0,bir=0;const FA=1/240;
function kare(t){requestAnimationFrame(kare);const dt=Math.min(.04,(t-onc)/1000||0);onc=t;if(!S||!E)return;if(document.hidden)return;
 zaman+=dt;if(don>0){don-=dt;kirli=true}
 else if(hal=='yuvar'){bir+=dt;let h=true;const y=S.m.map(o=>[o,o.x,o.y]);while(bir>=FA&&h){bir-=FA;h=M.adim(S,FA,olay);if(don>0)break}for(const[o,X,Y]of y){const d=Math.hypot(o.x-X,o.y-Y);if(d>.02){o.don=(o.don||0)+d/o.r;o.yon=Math.atan2(o.y-Y,o.x-X)}}kirli=true;if(!h){bir=0;durdu()}}
 else if(S.kedi){const k=S.kedi;k.x+=k.v*dt;if(k.x<58&&k.v<0||k.x>342&&k.v>0)k.v=-k.v;kirli=true}
 if(!S)return;if(hal=='dusun'){dusun(dt);kirli=true}
 if(sars>0){sars*=.86;if(sars<.3)sars=0;kirli=true}
 if(parca.length||yazi.length||ucan.length){kirli=true;for(const p of parca){p.t-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.95;p.vy*=.95}parca=parca.filter(p=>p.t>0);for(const p of yazi){p.t-=dt;p.y-=26*dt}yazi=yazi.filter(p=>p.t>0);
  for(const u of ucan){u.sn+=dt*2.2;const k=Math.max(0,u.sn-.25)/.75,q=k*k;u.x=u.bx+(u.hx-u.bx)*q+(u.sn<.25?u.vx*.02:0);u.y=u.by+(u.hy-u.by)*q;u.don=(u.don||0)+dt*9}ucan=ucan.filter(u=>u.sn<1)}
 if(kirli){kirli=false;ciz()}}
new ResizeObserver(()=>{if(S)olc();if(!$('ev').hidden)evYaz()}).observe($('sahne'));
document.fonts&&document.fonts.ready.then(()=>{kirli=true});
evYaz();requestAnimationFrame(kare);
window.__misket={get d(){return{E,S,hal,atis,al,skor,sira,tip,torba,P}},git(n,g){E={no:n,puan:0,guc:{...M.GUC0(),...g},ek:0,uSira:0};giris()}};
}
