/* Bütün çizimler. Işık sol üstten gelir: her biçimde taban, sağ altta gölge, sol üstte ışık. */
const Cizim=(()=>{
/* taban, gölge, ışık, saç */
const RENK=[['#e5322d','#a81d22','#ff8d7a'],['#2577e8','#1650ab','#8dc0ff'],['#ffc61a','#d08a00','#fff0a0'],['#2fa84f','#1a7437','#9be8a4'],['#8a45d6','#5e2a9c','#cfa3ff'],['#ff6fae','#cc3d7e','#ffc6df'],['#14b8b8','#0a7d84','#98f1ea'],['#8a5230','#5c331b','#d5a27a']];
const INK='#2b2140',SKIN=['#f2bd92','#e8ab7c','#f7cba6','#d99868'];
const P=(c,f,fn,w)=>{c.beginPath();fn(c);if(f){c.fillStyle=f;c.fill()}if(w){c.strokeStyle=INK;c.lineWidth=w;c.stroke()}};
const O=(c,x,y,a,b,f,w,t=0)=>P(c,f,c=>c.ellipse(x,y,a,b,t,0,7),w);
const RR=(c,x,y,w,h,r,f,s)=>P(c,f,c=>c.roundRect(x,y,w,h,r),s);
/* yolcu: ayak ucu (0,0), boy yaklaşık 62 birim. Her rengin kendi kişisi var, renk görmeden de ayrılır */
function kisi(c,k,o={}){const [b,d,l]=RENK[k],sk=SKIN[k%4];c.save();c.lineJoin=c.lineCap='round';
 if(!o.bas){RR(c,-11,-13,9,13,3,INK);RR(c,2,-13,9,13,3,INK);
  P(c,b,c=>{c.moveTo(-17,-10);c.quadraticCurveTo(-19,-36,-8,-38);c.lineTo(8,-38);c.quadraticCurveTo(19,-36,17,-10);c.quadraticCurveTo(0,-5,-17,-10)},3.5);
  c.save();P(c,null,c=>{c.moveTo(-15,-11);c.quadraticCurveTo(-17,-35,-8,-36);c.lineTo(8,-36);c.quadraticCurveTo(17,-35,15,-11);c.quadraticCurveTo(0,-7,-15,-11)});c.clip();P(c,d,c=>c.rect(7,-40,14,40));if(k===1){RR(c,-12,-36,5,28,2,l);RR(c,7,-36,5,28,2,l)}if(k===3){P(c,'#fff',c=>c.rect(-18,-27,36,7))}if(k===7){P(c,'#fff',c=>{c.moveTo(-6,-38);c.lineTo(6,-38);c.lineTo(0,-22)});P(c,'#e5322d',c=>{c.moveTo(-2,-34);c.lineTo(2,-34);c.lineTo(0,-20)})}if(k===6){c.strokeStyle='#fff';c.lineWidth=3;for(let y=-31;y<-8;y+=8){c.beginPath();c.moveTo(-18,y);c.lineTo(18,y);c.stroke()}}if(k===2)for(let i=0;i<8;i++)O(c,-12+i%4*8,-28+(i>>2)*10,2,2,'#e5322d');c.restore()}
 if(k===5){O(c,-17,-48,6,8,'#5b2f1d',3);O(c,17,-48,6,8,'#5b2f1d',3)}
 if(k===4){O(c,0,-68,7,7,'#3a2233',3);O(c,0,-51,17,17,'#3a2233',3.5)}
 if(k===2){O(c,0,-49,18,18,b,3.5)}
 O(c,0,-48,k===2?12.5:14.5,k===2?12.5:14.5,sk,k===2?0:3.5);
 const e=o.goz===0;for(const s of[-1,1])if(e){c.strokeStyle=INK;c.lineWidth=2.6;c.beginPath();c.moveTo(s*5.5-2.5,-47);c.lineTo(s*5.5+2.5,-47);c.stroke()}else{O(c,s*5.5,-47,2.3,3,INK);O(c,s*5.5-.8,-48.2,.9,.9,'#fff')}
 if(k===0||k===7)P(c,INK,c=>{c.moveTo(0,-43);c.quadraticCurveTo(7,-45,8,-40);c.quadraticCurveTo(3,-40,0,-41);c.quadraticCurveTo(-3,-40,-8,-40);c.quadraticCurveTo(-7,-45,0,-43)});else{c.strokeStyle=INK;c.lineWidth=2;c.beginPath();c.arc(0,-43,3.4,.3,2.84);c.stroke()}
 if(k===0){P(c,b,c=>{c.moveTo(-15,-53);c.quadraticCurveTo(-14,-67,2,-66);c.quadraticCurveTo(15,-65,15,-53);c.closePath()},3.2);RR(c,-19,-56,25,5,2.5,d,2.5)}
 if(k===1){P(c,b,c=>{c.moveTo(-14,-52);c.arc(0,-53,14.5,Math.PI,0);c.closePath()},3.2);RR(c,2,-55,20,5,2.5,d,2.5)}
 if(k===2){P(c,d,c=>{c.moveTo(-6,-35);c.lineTo(6,-35);c.lineTo(9,-27);c.lineTo(0,-31);c.lineTo(-9,-27);c.closePath()},2);O(c,-8,-62,4,2.4,l,0,-.5)}
 if(k===3){P(c,b,c=>{c.moveTo(-15,-51);c.quadraticCurveTo(-13,-69,0,-69);c.quadraticCurveTo(13,-69,15,-51);c.closePath()},3.2);RR(c,-16,-56,32,7,3,'#fff',2.8);O(c,0,-70,5,5,'#fff',2.8)}
 if(k===4){P(c,'#3a2233',c=>{c.moveTo(-14,-50);c.quadraticCurveTo(-10,-62,1,-61);c.quadraticCurveTo(13,-61,14,-50);c.quadraticCurveTo(4,-57,-14,-50)});for(const s of[-1,1])O(c,s*5.8,-47,5,5,null,2);O(c,0,-62,8,2.6,b)}
 if(k===5){P(c,'#5b2f1d',c=>{c.arc(0,-49,14.5,Math.PI,0);c.quadraticCurveTo(0,-57,-14.5,-49)});for(const s of[-1,1])O(c,s*14,-55,3.6,3.6,b,2)}
 if(k===6){RR(c,-14,-59,28,6,2,b,2.8);P(c,'#fff',c=>{c.moveTo(-14,-59);c.quadraticCurveTo(-19,-70,0,-70);c.quadraticCurveTo(19,-70,14,-59);c.closePath()},3)}
 if(k===7){RR(c,-20,-58,40,5.5,2.7,b,2.8);P(c,b,c=>{c.moveTo(-12,-58);c.quadraticCurveTo(-11,-71,0,-68);c.quadraticCurveTo(11,-71,12,-58);c.closePath()},2.8);RR(c,-12,-61,24,3.5,1,d)}
 c.restore()}
/* gazete okuyan: rengi, önü açılınca görünür */
function gazete(c){c.save();RR(c,-11,-13,9,13,3,INK);RR(c,2,-13,9,13,3,INK);P(c,'#a9a2ba',c=>{c.moveTo(-17,-10);c.quadraticCurveTo(-19,-42,0,-42);c.quadraticCurveTo(19,-42,17,-10);c.quadraticCurveTo(0,-5,-17,-10)},3.5);O(c,0,-50,14,14,'#8d85a3',3.5);P(c,'#fff',c=>{c.moveTo(-20,-56);c.lineTo(0,-52);c.lineTo(20,-56);c.lineTo(20,-23);c.lineTo(0,-19);c.lineTo(-20,-23);c.closePath()},3.2);c.strokeStyle='#b9b2c9';c.lineWidth=2.4;c.beginPath();c.moveTo(0,-51);c.lineTo(0,-20);for(const y of[-36,-31]){c.moveTo(-16,y);c.lineTo(-4,y+2);c.moveTo(4,y+2);c.lineTo(16,y)}c.stroke();c.fillStyle='#e5322d';c.font='900 19px Nunito,sans-serif';c.textAlign='center';c.fillText('?',10.5,-37);RR(c,-16,-49,12,8,1,'#cfc9dc');c.restore()}
/* engeller: simit tezgâhı, çiçek, bank */
function engel(c,t){c.save();if(t%3===0){O(c,-12,-4,6,6,INK);O(c,12,-4,6,6,INK);RR(c,-20,-30,40,24,3,'#e5322d',3);RR(c,-20,-13,40,7,2,'#a81d22');RR(c,-17,-50,34,20,2,'#d6f0fb',3);for(let i=0;i<3;i++){O(c,-10+i*10,-36,4.6,4.6,null);c.strokeStyle='#c97727';c.lineWidth=4;c.stroke()}P(c,'#fff',c=>{c.moveTo(-23,-50);c.lineTo(-18,-61);c.lineTo(18,-61);c.lineTo(23,-50);c.closePath()},3);P(c,'#e5322d',c=>{c.moveTo(-9,-50);c.lineTo(-7,-61);c.lineTo(7,-61);c.lineTo(9,-50)})}
 else if(t%3===1){P(c,'#d8733c',c=>{c.moveTo(-18,-24);c.lineTo(18,-24);c.lineTo(13,0);c.lineTo(-13,0);c.closePath()},3);P(c,'#ad5226',c=>{c.moveTo(6,-22);c.lineTo(16,-22);c.lineTo(12,-2);c.lineTo(5,-2)});RR(c,-21,-30,42,8,3,'#ec9560',3);O(c,0,-41,19,14,'#2f8f47',3);for(const [x,y,f] of[[-10,-44,'#ff6fae'],[2,-50,'#fff'],[11,-42,'#ffc61a'],[-2,-38,'#e5322d']]){O(c,x,y,5,5,f);O(c,x,y,1.8,1.8,'#d08a00')}}
 else{RR(c,-16,-12,5,12,1,INK);RR(c,11,-12,5,12,1,INK);RR(c,-21,-38,42,9,3,'#b9723a',3);RR(c,-21,-18,42,9,3,'#d38b4c',3);RR(c,-17,-30,4,14,0,INK);RR(c,13,-30,4,14,0,INK);/* kedi */P(c,'#ff9a3c',c=>{c.moveTo(-9,-18);c.quadraticCurveTo(-12,-34,0,-34);c.quadraticCurveTo(12,-34,9,-18)},2.6);P(c,'#ff9a3c',c=>{c.moveTo(-9,-36);c.lineTo(-9,-48);c.lineTo(-3,-43);c.lineTo(3,-43);c.lineTo(9,-48);c.lineTo(9,-36);c.quadraticCurveTo(0,-26,-9,-36)},2.6);O(c,-3.6,-38,1.4,2,INK);O(c,3.6,-38,1.4,2,INK)}c.restore()}
/* dolmuş: tekerlek tabanı (0,0), burun solda. seats = koltuklardaki renkler */
function dolmus(c,k,seats=[],o={}){const [b,d,l]=o.ort>=1?['#c9c2b8','#a89f93','#e4dfd6']:RENK[k];c.save();if(o.ek)c.transform(1,0,-o.ek,1,0,0);O(c,4,1,78,7,'#2b214055');
 const body=c=>{c.moveTo(-74,-12);c.lineTo(-76,-36);c.quadraticCurveTo(-74,-46,-64,-50);c.quadraticCurveTo(-56,-80,-42,-80);c.lineTo(62,-80);c.quadraticCurveTo(75,-80,75,-66);c.lineTo(75,-12);c.closePath()};
 P(c,b,body,4);c.save();P(c,null,body);c.clip();P(c,d,c=>c.rect(-80,-24,160,14));P(c,o.sus===3?'#ffe27a':'#fff',c=>c.rect(-80,-35,160,7));P(c,l,c=>c.roundRect(-46,-78,108,4,2));
 if(o.sus===1){for(let x=-80;x<80;x+=16)P(c,x/16%2?INK:'#fff',c=>c.rect(x,-35,8,7))}if(o.sus===2)for(let x=-62;x<74;x+=22){for(let a=0;a<5;a++)O(c,x+Math.cos(a*1.257)*4.4,-31+Math.sin(a*1.257)*4.4,3,3,'#ff6fae');O(c,x,-31,2.4,2.4,'#ffc61a')}c.restore();
 /* camlar ve yolcular */P(c,'#cdeffc',c=>{c.moveTo(-58,-50);c.quadraticCurveTo(-52,-73,-41,-73);c.lineTo(-38,-73);c.lineTo(-38,-44);c.lineTo(-58,-44);c.closePath()},3);
 for(let i=0;i<3;i++){const x=-30+i*34;RR(c,x,-73,30,30,5,'#5d5580');c.save();P(c,null,c=>c.roundRect(x,-73,30,30,5));c.clip();if(seats[i]!=null){c.translate(x+15,-38+(o.zip?o.zip[i]||0:0));c.scale(.82,.82);c.translate(0,34);kisi(c,seats[i],{bas:1});}else{O(c,x+15,-46,10,9,'#7d74a3')}c.restore();RR(c,x,-73,30,30,5,null,3);P(c,'#ffffff66',c=>{c.moveTo(x+4,-60);c.lineTo(x+13,-70);c.lineTo(x+17,-70);c.lineTo(x+4,-55)})}
 for(const x of[-46,48]){O(c,x,-11,14,14,INK);O(c,x,-11,7,7,o.sus===3?'#ffc61a':'#d9d4e6');O(c,x-1.5,-12.5,2.6,2.6,'#fff')}
 O(c,-71,-26,5,6,'#fff6c2',2.6);RR(c,-80,-16,16,6,3,'#d9d4e6',2.4);RR(c,68,-32,7,11,2,'#ff5b4d',2);
 /* tabela */RR(c,-34,-93,86,16,4,'#fff',3);c.fillStyle='#e5322d';c.font='11.5px "Paytone One",Nunito,sans-serif';c.textAlign='center';c.fillText(o.ort>=1?'? ? ?':o.yer||'MEYDAN',9,-81);
 /* örtü: ort 1 kapalı, 0'a inerken yukarı uçar */if(o.ort>0){c.globalAlpha=Math.min(1,o.ort*1.6);c.translate(0,(o.ort-1)*70);P(c,'#ded6c8',c=>{c.moveTo(-80,-22);c.lineTo(-78,-42);c.quadraticCurveTo(-60,-85,-42,-86);c.lineTo(64,-86);c.quadraticCurveTo(80,-84,80,-66);c.lineTo(80,-22);for(let i=0;i<8;i++)c.quadraticCurveTo(70-i*20,-12,60-i*20,-22);c.closePath()},4);c.strokeStyle='#b9ae9c';c.lineWidth=3;c.lineCap='round';for(const [x,y]of[[-52,-60],[-22,-66],[42,-66],[62,-60]]){c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-5,y+18,x-1,-30);c.stroke()}c.fillStyle=INK;c.font='46px "Paytone One",Nunito,sans-serif';c.textAlign='center';c.fillText('?',10,-34)}c.restore()}
/* semtler: gökyüzü üst, alt, uzak silüet, yakın silüet, deniz, dalga, meydan, meydan çizgisi */
const SEMT=[['Kadıköy','#58c4f2','#c9f0fb','#9cd3e8','#5fa9cf','#2a8fc4','#6cc0e4','#f6dcb8','#e9c594'],['Beşiktaş','#ff9d5c','#ffe0a3','#f3a57d','#c96a63','#d0665f','#ffb68a','#f3d6c4','#e2bba5'],['Üsküdar','#3fb8a9','#d6f5d9','#8fd3bf','#46998f','#208a86','#63c2b5','#ece2c0','#d9ca9b'],['Eminönü','#3a3575','#a05a9b','#5d4a8f','#352c66','#2c2a63','#5c55a0','#cfc3e0','#b5a6cc']];
const ALAN=['KADIKÖY','BEŞİKTAŞ','ÜSKÜDAR','EMİNÖNÜ','TAKSİM','BOSTANCI','SARIYER'];
function cami(c,x,y,s,f){c.save();c.translate(x,y);c.scale(s,s);P(c,f,c=>{c.rect(-34,-20,68,20);c.moveTo(-26,-20);c.arc(0,-20,24,Math.PI,0);c.moveTo(-36,-20);c.arc(-26,-20,11,Math.PI,0);c.moveTo(15,-20);c.arc(26,-20,11,Math.PI,0);c.rect(-1,-54,2,12)});for(const m of[-46,46])P(c,f,c=>{c.rect(m-3,-62,6,62);c.rect(m-5,-46,10,3);c.moveTo(m-4,-62);c.lineTo(m,-80);c.lineTo(m+4,-62)});c.restore()}
function kule(c,x,y,s,f){c.save();c.translate(x,y);c.scale(s,s);P(c,f,c=>{c.rect(-13,-58,26,58);c.rect(-16,-62,32,5);c.rect(-12,-72,24,11);c.moveTo(-15,-72);c.lineTo(0,-102);c.lineTo(15,-72)});c.restore()}
/* sabit: vapuru çizmez, zemin katmanı için */
function manzara(c,t,y0,x0,x1,time,sabit){const [,a,b,far,nr,sea,wav]=SEMT[t],g=c.createLinearGradient(0,y0,0,62);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(x0,y0,x1-x0,64-y0);
 O(c,318,Math.max(y0+26,-6),20,20,t===3?'#fff3c4':'#ffe45c');if(t===3)O(c,326,Math.max(y0+20,-12),17,17,a);
 for(let i=-3;i<6;i++){const x=i*150+40;P(c,far,c=>{for(let j=0;j<7;j++){const h=14+((j*37+i*i*13)%22);c.rect(x+j*22,64-h,20,h)}});cami(c,x+70,58,.52,far)}
 cami(c,92,66,.86,nr);kule(c,262,66,.72,nr);cami(c,-250,66,.8,nr);kule(c,-120,66,.7,nr);cami(c,560,66,.8,nr);P(c,nr,c=>{for(let i=-30;i<50;i++){const h=8+(i*i*7%13);c.rect(i*17,66-h,16,h)}});
 c.fillStyle=sea;c.fillRect(x0,62,x1-x0,44);c.fillStyle=wav;for(let i=-24;i<34;i++){const y=70+(i*i*5%4)*8,x=i*31+Math.sin(time/900+i)*6;c.beginPath();c.roundRect(x,y,16,2.4,1.2);c.fill()}
 if(!sabit){c.save();c.translate(vapurX(time),86);vapur(c);c.restore()}}
const vapurX=t=>((t/45)%1100)-300;
function vapur(c){P(c,'#fff',c=>{c.moveTo(-40,-8);c.lineTo(44,-8);c.lineTo(36,5);c.lineTo(-34,5);c.closePath()});P(c,INK,c=>{c.moveTo(-36,1);c.lineTo(39,1);c.lineTo(36,5);c.lineTo(-34,5)});RR(c,-30,-17,58,9,2,'#fff');RR(c,-18,-24,34,7,2,'#ffe9b0');RR(c,-3,-37,10,13,1,'#ffc61a');c.fillStyle=INK;c.fillRect(-3,-37,10,4);for(let i=0;i<7;i++)c.fillRect(-26+i*7.6,-15,4.4,4)}
/* hazır resim: bir çizimi bir kez yapıp saklar, sonra her karede sadece basar. kutu: x,y,en,boy */
let RP=2;const depo=new Map;const bosalt=()=>depo.clear(),hazirMi=k=>depo.has(k);
function bas(c,ad,[x,y,w,h],fn,X,Y){let e=depo.get(ad);if(!e){if(depo.size>150)depo.clear();e=document.createElement('canvas');e.width=Math.ceil(w*RP);e.height=Math.ceil(h*RP);const q=e.getContext('2d');q.scale(RP,RP);q.translate(-x,-y);fn(q);depo.set(ad,e)}c.drawImage(e,X+x,Y+y,w,h)}
/* yolcu resimleri önceden çizilir: [açık, önü kapalı] */
let SP=[];function hazirla(px){RP=px;bosalt();const mk=(fn,dim)=>{const e=document.createElement('canvas');e.width=56*px;e.height=88*px;const c=e.getContext('2d');c.scale(px,px);c.translate(28,82);fn(c);if(dim){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-atop';c.fillStyle='#3a2f5c70';c.fillRect(0,0,e.width,e.height)}return e};SP=RENK.map((_,k)=>[mk(c=>kisi(c,k)),mk(c=>kisi(c,k,{goz:0}),1),mk(c=>kisi(c,k,{goz:0}))]);SP.gaz=mk(gazete);SP.eng=[0,1,2].map(t=>mk(c=>engel(c,t)))}
const koy=(c,im,x,y,sx=1,sy=1,a=0)=>{c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(sx,sy);c.drawImage(im,-28,-82,56,88);c.restore()};
/* yeni zorlukların işaretleri */
function araba(c,x,y){O(c,x,y,12,4,'#2b214033');P(c,null,c=>{c.moveTo(x-9,y-34);c.lineTo(x-7,y-6)},3.4);P(c,null,c=>{c.moveTo(x-13,y-35);c.lineTo(x-8,y-35)},3.4);O(c,x-1,y-30,4.5,5,'#59b33c',2.4);O(c,x+6,y-29,4.5,4.5,'#ff8a2a',2.4);P(c,'#e8573f',c=>c.roundRect(x-8,y-28,19,22,4),3);P(c,'#fff',c=>c.rect(x-6.5,y-20,16,5));O(c,x-4,y-3,4,4,'#d9d4e6',2.6);O(c,x+7,y-3,4,4,'#d9d4e6',2.6)}
function eller(c,x1,x2,y){P(c,null,c=>{c.moveTo(x1+12,y-20);c.quadraticCurveTo((x1+x2)/2,y-8,x2-12,y-20)},8);c.beginPath();c.moveTo(x1+12,y-20);c.quadraticCurveTo((x1+x2)/2,y-8,x2-12,y-20);c.strokeStyle='#ffd9b8';c.lineWidth=3.6;c.stroke();const x=(x1+x2)/2,h=y-24;P(c,'#ff4f7b',c=>{c.moveTo(x,h+8);c.bezierCurveTo(x-15,h-3,x-7,h-13,x,h-5);c.bezierCurveTo(x+7,h-13,x+15,h-3,x,h+8);c.closePath()},2.6)}
function balon(c,x,y,n){const k=n<=3;P(c,k?'#e5322d':'#fff',c=>{c.roundRect(x-13,y-12,26,22,9)},3);c.fillStyle=k?'#fff':INK;c.font='15px "Paytone One",Nunito,sans-serif';c.textAlign='center';c.fillText(n,x,y+4.5)}
return{araba,eller,balon,RENK,SEMT,ALAN,P,O,RR,INK,kisi,dolmus,manzara,vapur,vapurX,bas,bosalt,var:hazirMi,hazirla,koy,get SP(){return SP}}
})();
