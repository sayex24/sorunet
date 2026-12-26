/* Bütün çizimler. Misketler bir kez hazırlanır, oyunda yalnız hazır resim basılır. Işık sol üstten gelir. */
const Cizim=(()=>{
const T=Math.PI*2,KARE=16,B=76;
const yap=(w,h=w)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const onalti=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
/* cam rengi, içindeki şerit, ikinci şerit */
const RENK={c0:['#1fa6c9','#ffe45c','#ffffff'],c1:['#e8364f','#ffffff','#ffd0c2'],c2:['#36b35a','#fff06a','#0c6b3a'],c3:['#f29a1f','#7a1f10','#ffffff'],c4:['#7c55e0','#ff9ee0','#ffffff'],c5:['#d8ecea','#1d5fd1','#e8364f'],
 bil:['#aab4bd','#7f8b95','#dfe6ea'],alt:['#ffc21a','#fff3b0','#d98200'],
 duz:['#f7f4ea','#ff6a1f','#101820'],bol:['#17c3a2','#ffffff','#ff4f7b'],pat:['#2a1414','#ff3a1f','#ffc21a'],mik:['#d61f3a','#f3f6f8','#2255d6'],usta:['#101820','#ffc21a','#e8364f']};
const hazir={};
/* yuvarlanma: x ekseni etrafında dönen kürenin 16 karesi. Desen yarım turda kendini tekrar eder. */
function serit(ad){if(hazir[ad])return hazir[ad];
 const[A,C,D]=RENK[ad].map(onalti),c=yap(B*KARE,B),x=c.getContext('2d'),I=x.createImageData(B*KARE,B),d=I.data,R=B/2-1,metal=ad=='bil';
 for(let py=0;py<B;py++)for(let px=0;px<B;px++){const X=(px-B/2+.5)/R,Y=(py-B/2+.5)/R,q=X*X+Y*Y;if(q>1.06)continue;const Z=Math.sqrt(Math.max(0,1-q)),kenar=Math.min(1,Math.max(0,(1-Math.sqrt(q))*R));
  for(let k=0;k<KARE;k++){const a=Math.atan2(Z*.8+.12,Y)+k/KARE*Math.PI;
   let s=Math.cos(2*a+X*2.6),t=Math.cos(2*a+X*2.6+1.5),r;
   if(metal){const m=.5+.5*Math.sin(a*2+X*3);r=A.map((v,i)=>v*(.75+.25*Z)+(m>.93?-26:0))}
   else{const u=Math.min(1,Math.max(0,(s-.52)*7)),w=Math.min(1,Math.max(0,(t-.8)*9));r=A.map((v,i)=>{v=v*(.52+.48*Z);v=v+(C[i]-v)*u;return v+(D[i]-v)*w})}
   const alt=Math.max(0,X*.5+Y*.62),par=Math.max(0,.55-Math.hypot(X-.34,Y-.42))*(metal?.4:1.1);
   const j=(py*B*KARE+px+k*B)*4;for(let i=0;i<3;i++)d[j+i]=Math.min(255,r[i]*(1-.42*alt)+ (metal?90:A[i])*par*.8);d[j+3]=255*kenar}}
 x.putImageData(I,0,0);return hazir[ad]=c}
const parlak=(()=>{const c=yap(B),x=c.getContext('2d'),R=B/2;x.translate(R,R);
 let g=x.createRadialGradient(-R*.36,-R*.42,0,-R*.36,-R*.42,R*.5);g.addColorStop(0,'#fffffff2');g.addColorStop(.35,'#ffffff88');g.addColorStop(1,'#ffffff00');x.fillStyle=g;x.beginPath();x.arc(0,0,R-1,0,T);x.fill();
 x.strokeStyle='#ffffff66';x.lineWidth=3;x.lineCap='round';x.beginPath();x.arc(0,0,R*.8,.35,1.25);x.stroke();x.strokeStyle='#00000038';x.lineWidth=2;x.beginPath();x.arc(0,0,R-1.6,0,T);x.stroke();return c})();
const golge=(()=>{const c=yap(96),x=c.getContext('2d'),g=x.createRadialGradient(48,48,8,48,48,46);g.addColorStop(0,'#1c0d06b0');g.addColorStop(.55,'#1c0d0670');g.addColorStop(1,'#1c0d0600');x.fillStyle=g;x.fillRect(0,0,96,96);return c})();
const adi=o=>o.at?(o.usta&&o.tip=='duz'?'usta':o.tip):o.t=='cam'?'c'+o.renk:o.t;
/* o.yon: gidiş yönü, o.don: yuvarlanma açısı */
function misket(x,o,r=o.r,golgeli=1){
 if(golgeli)x.drawImage(golge,o.x-r*1.05,o.y-r*.85,r*2.7,r*2.6);
 const k=((Math.floor((o.don||0)/Math.PI*KARE)%KARE)+KARE)%KARE,f=(o.yon||0)-Math.PI/2,s=serit(adi(o));
 x.save();x.translate(o.x,o.y);x.rotate(f);x.drawImage(s,k*B,0,B,B,-r,-r,r*2,r*2);x.restore();x.drawImage(parlak,o.x-r,o.y-r,r*2,r*2)}
function simge(ad,px=124){const c=yap(px),x=c.getContext('2d'),r=px*.4;
 if(RENK[ad]){misket(x,{x:px*.46,y:px*.46,at:1,tip:ad,don:.5,yon:.7},r,0)}
 else{x.lineCap=x.lineJoin='round';x.translate(px/2,px/2);x.scale(px/100,px/100);
  if(ad=='agir'){x.fillStyle='#f6f2e4';x.beginPath();x.moveTo(-24,-14);x.lineTo(24,-14);x.lineTo(36,36);x.lineTo(-36,36);x.fill();x.strokeStyle='#f6f2e4';x.lineWidth=8;x.beginPath();x.arc(0,-24,11,0,T);x.stroke();x.fillStyle='#0d3b38';x.font='800 26px Grandstander,sans-serif';x.textAlign='center';x.fillText('KG',0,22)}
  if(ad=='goz'){x.fillStyle='#f6f2e4';x.beginPath();x.moveTo(-42,0);x.quadraticCurveTo(0,-46,42,0);x.quadraticCurveTo(0,46,-42,0);x.fill();x.fillStyle='#1fa6c9';x.beginPath();x.arc(0,0,18,0,T);x.fill();x.fillStyle='#082826';x.beginPath();x.arc(0,0,9,0,T);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(-6,-7,5,0,T);x.fill()}
  if(ad=='cila'){x.strokeStyle='#f6f2e4';x.lineWidth=8;[[-20,30],[0,38],[20,30]].forEach(([y,l])=>{x.beginPath();x.moveTo(-40,y);x.lineTo(-40+l,y);x.stroke()});misket(x,{x:20,y:0,at:1,tip:'duz',don:.4,yon:0},22,0)}
  if(ad=='atis'){misket(x,{x:-8,y:6,at:1,tip:'duz',don:.5,yon:.7},32,0);x.strokeStyle='#ff8a2b';x.lineWidth=11;x.beginPath();x.moveTo(30,-42);x.lineTo(30,-12);x.moveTo(15,-27);x.lineTo(45,-27);x.stroke()}
  if(ad=='altin')misket(x,{x:-3,y:-3,at:1,tip:'alt',don:.5,yon:.7},40,0)}
 return c}
/* ---- sokak ---- */
const TOPRAK=[['#94684a','#7a5139'],['#8a6a50','#6d503c'],['#a0704a','#80543a'],['#8f7350','#70573d'],['#99654a','#784a38'],['#7e5a4a','#5d4038']];
function zemin(c,w,h,olcek,ox,oy,S,no,tohum=7){
 c.width=w;c.height=h;const x=c.getContext('2d'),rnd=Mantik.rastgele(no*97+tohum),t=TOPRAK[no%6];
 x.setTransform(olcek,0,0,olcek,ox,oy);const ust=-oy/olcek,alt=(h-oy)/olcek,sol=-ox/olcek,sag=(w-ox)/olcek,boy=alt-ust;
 let g=x.createLinearGradient(0,ust,400,alt);g.addColorStop(0,t[0]);g.addColorStop(1,t[1]);x.fillStyle=g;x.fillRect(sol,ust,sag-sol,boy);
 for(let i=0;i<34;i++){x.fillStyle=i%2?'#ffdca80d':'#2a120610';x.beginPath();x.ellipse(rnd()*400,ust+rnd()*boy,40+rnd()*80,18+rnd()*36,rnd()*3,0,T);x.fill()}
 for(let i=0;i<900;i++){x.fillStyle=['#fff0cc2e','#2a12062e','#5a341f55'][i%3];const r=.5+rnd()*1.5;x.fillRect(rnd()*400,ust+rnd()*boy,r*1.5,r)}
 for(let i=0;i<34;i++){const X=24+rnd()*352,Y=ust+rnd()*boy,r=1.6+rnd()*3;if(S&&Math.hypot(X-S.C.x,Y-S.C.y)<S.R)continue;x.fillStyle='#1c0d0660';x.beginPath();x.ellipse(X+1.6,Y+1.8,r,r*.8,0,0,T);x.fill();x.fillStyle=['#c9b69a','#9d8a77','#b5785a'][i%3];x.beginPath();x.ellipse(X,Y,r,r*.78,rnd(),0,T);x.fill()}
 for(let i=0;i<16;i++){const X=rnd()<.5?20+rnd()*18:380-rnd()*18,Y=ust+rnd()*boy;x.strokeStyle=['#6f8f3d','#89a548'][i%2];x.lineWidth=2;x.lineCap='round';for(let j=-2;j<3;j++){x.beginPath();x.moveTo(X+j*1.5,Y);x.quadraticCurveTo(X+j*2.5,Y-6,X+j*5,Y-9-rnd()*4);x.stroke()}}
 /* çamaşır ipinin gölgesi */
 x.save();x.fillStyle=x.strokeStyle='#2009063a';x.lineWidth=2;const cy=ust+boy*(.6+.12*(no%3)),e=-.13;x.translate(200,cy);x.rotate(e);x.beginPath();x.moveTo(-260,0);x.quadraticCurveTo(0,16,260,0);x.stroke();
 const giysi=[()=>{x.moveTo(-26,0);x.lineTo(26,0);x.lineTo(46,18);x.lineTo(34,32);x.lineTo(25,24);x.lineTo(25,74);x.lineTo(-25,74);x.lineTo(-25,24);x.lineTo(-34,32);x.lineTo(-46,18)},()=>{x.moveTo(-20,0);x.lineTo(20,0);x.lineTo(25,80);x.lineTo(5,80);x.lineTo(0,28);x.lineTo(-5,80);x.lineTo(-25,80)},()=>{x.moveTo(-7,0);x.lineTo(7,0);x.lineTo(7,26);x.quadraticCurveTo(24,30,20,40);x.lineTo(-7,40)},()=>x.rect(-34,0,68,58)];
 [-150,-62,18,92,160].forEach((X,i)=>{x.save();x.translate(X,9-Math.abs(X)/22);x.beginPath();giysi[(i+no)%4]();x.closePath();x.fill();x.restore()});x.restore();
 /* taş bordürler */
 for(const y of[0,1]){x.fillStyle='#2a1a14';x.fillRect(y?384:sol,ust,y?sag-384:16-sol,boy);for(let Y=ust-rnd()*30;Y<alt;){const b=34+rnd()*26;x.fillStyle=['#a7a298','#8f8b84','#b8b0a2'][Math.floor(rnd()*3)];x.beginPath();x.roundRect(y?386:sol-6,Y,y?sag-386+6:14-sol+6-6,b-3,4);x.fill();x.fillStyle='#ffffff30';x.fillRect(y?386:sol,Y,y?sag-386:14-sol,3);Y+=b}
  g=x.createLinearGradient(y?384:16,0,y?372:30,0);g.addColorStop(0,'#1c0d0680');g.addColorStop(1,'#1c0d0600');x.fillStyle=g;x.fillRect(y?372:16,ust,14,boy)}
 if(!S)return;
 /* üst duvar dibi, atış çizgisi */
 x.fillStyle='#2a1a14';x.fillRect(16,ust,368,16-ust);for(let X=16;X<384;X+=46){x.fillStyle=(X/46|0)%2?'#a7a298':'#b8b0a2';x.beginPath();x.roundRect(X+1,Math.min(-2,ust),44,15-Math.min(-2,ust),4);x.fill()}
 const ciz=(f,k)=>{x.lineCap='round';x.strokeStyle='#2c1409a8';x.lineWidth=k;x.beginPath();f(0);x.stroke();x.strokeStyle='#ffe3b84d';x.lineWidth=k*.35;x.beginPath();f(k*.55);x.stroke()};
 const el=[0,1,2,3].map(()=>rnd()*T);
 x.fillStyle='#2c14091f';x.beginPath();x.arc(S.C.x,S.C.y,S.R,0,T);x.fill();
 ciz(o=>{for(let i=0;i<=80;i++){const a=i/80*T,r=S.R+Math.sin(a*3+el[0])*1.4+Math.sin(a*7+el[1]);x[i?'lineTo':'moveTo'](S.C.x+Math.cos(a)*r+o*.6,S.C.y+Math.sin(a)*r+o)}},6);
 ciz(o=>{for(let i=0;i<=20;i++)x[i?'lineTo':'moveTo'](60+i*14,S.H-42+Math.sin(i*.9+el[2])*1.6+o)},4);
 for(const s of S.su){x.save();x.translate(s.x,s.y);x.scale(1,.667);x.fillStyle='#3b2316';x.beginPath();x.arc(0,0,s.r+6,0,T);x.fill();g=x.createLinearGradient(-30,-40,30,40);g.addColorStop(0,'#bfe3ee');g.addColorStop(1,'#3f7f97');x.fillStyle=g;x.beginPath();x.arc(0,0,s.r,0,T);x.fill();x.strokeStyle='#ffffff90';x.lineWidth=3;x.beginPath();x.arc(-4,-4,s.r*.7,3.4,4.6);x.stroke();x.restore()}
 for(const s of S.tas){x.fillStyle='#1c0d0670';x.beginPath();x.ellipse(s.x+5,s.y+6,s.r+2,s.r,0,0,T);x.fill();x.fillStyle='#7d7771';x.beginPath();for(let i=0;i<8;i++){const a=i/8*T+.2,r=s.r*(.95+(i*37%5)/28);x[i?'lineTo':'moveTo'](s.x+Math.cos(a)*r,s.y+Math.sin(a)*r)}x.fill();x.fillStyle='#b9b2a6';x.beginPath();x.ellipse(s.x-3,s.y-4,s.r*.62,s.r*.46,-.5,0,T);x.fill()}}
/* ---- kedi: yandan yürüyen tekir ---- */
function kedi(x,k,t){x.save();x.translate(k.x,k.y);x.fillStyle='#1c0d0660';x.beginPath();x.ellipse(3,17,25,7,0,0,T);x.fill();if(k.v<0)x.scale(-1,1);const s=Math.sin(t*9);
 x.strokeStyle='#d9822b';x.lineWidth=6;x.lineCap='round';x.beginPath();for(const[a,f]of[[-13,s],[-8,-s],[9,-s],[14,s]]){x.moveTo(a,6);x.lineTo(a+f*5,17)}x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(-18,-2);x.quadraticCurveTo(-32,-6,-28+Math.sin(t*3)*3,-23);x.stroke();
 x.fillStyle='#f09a3a';x.beginPath();x.ellipse(-1,0,21,11,0,0,T);x.fill();x.fillStyle='#fff3dc';x.beginPath();x.ellipse(3,6,13,4.5,0,0,T);x.fill();x.strokeStyle='#b8621a';x.lineWidth=3;x.beginPath();for(const a of[-12,-5,2]){x.moveTo(a,-10);x.lineTo(a+1,-3)}x.stroke();
 x.fillStyle='#f09a3a';x.beginPath();x.moveTo(11,-13);x.lineTo(13,-26);x.lineTo(20,-18);x.lineTo(27,-25);x.lineTo(29,-12);x.fill();x.beginPath();x.arc(20,-9,11,0,T);x.fill();x.fillStyle='#fff3dc';x.beginPath();x.ellipse(24,-5,6,4.5,0,0,T);x.fill();x.fillStyle='#231008';x.beginPath();x.arc(18,-11,1.9,0,T);x.arc(26,-11,1.9,0,T);x.fill();x.fillStyle='#e2596b';x.beginPath();x.arc(25.5,-6.5,1.6,0,T);x.fill();x.restore()}
/* ---- usta: kasketli, bıyıklı. hal: 0 sakin, 1 sevinçli, 2 bozuk ---- */
function usta(x,cx,cy,k,hal=0){x.save();x.translate(cx,cy);x.scale(k,k);x.lineCap='round';
 x.fillStyle='#33506e';x.beginPath();x.moveTo(-70,80);x.quadraticCurveTo(-62,40,0,38);x.quadraticCurveTo(62,40,70,80);x.fill();x.fillStyle='#f3efe2';x.beginPath();x.moveTo(-18,38);x.lineTo(18,38);x.lineTo(0,66);x.fill();
 x.fillStyle='#c98a5f';x.fillRect(-14,24,28,22);x.fillStyle='#e0a274';x.beginPath();x.ellipse(-44,-2,9,13,0,0,T);x.ellipse(44,-2,9,13,0,0,T);x.fill();x.beginPath();x.ellipse(0,0,43,47,0,0,T);x.fill();
 x.fillStyle='#b9764b55';x.beginPath();x.ellipse(0,26,33,20,0,0,T);x.fill();
 x.fillStyle='#4d4238';x.beginPath();x.moveTo(-50,-20);x.quadraticCurveTo(-52,-60,0,-62);x.quadraticCurveTo(56,-60,50,-20);x.quadraticCurveTo(0,-34,-50,-20);x.fill();x.fillStyle='#322a23';x.beginPath();x.moveTo(-46,-22);x.quadraticCurveTo(0,-38,46,-22);x.quadraticCurveTo(34,-8,0,-12);x.quadraticCurveTo(-34,-8,-46,-22);x.fill();x.strokeStyle='#6b5d4f';x.lineWidth=3;x.beginPath();x.moveTo(-20,-56);x.quadraticCurveTo(-24,-42,-22,-34);x.moveTo(20,-56);x.quadraticCurveTo(24,-42,22,-34);x.stroke();
 x.strokeStyle='#33241b';x.lineWidth=5;const e=hal==2?5:hal==1?-3:0;x.beginPath();x.moveTo(-28,-3-e);x.lineTo(-10,-3+e);x.moveTo(28,-3-e);x.lineTo(10,-3+e);x.stroke();
 if(hal==1){x.lineWidth=4;x.beginPath();x.arc(-18,11,6,Math.PI,0);x.moveTo(24,11);x.arc(18,11,6,0,Math.PI,true);x.stroke()}else{x.fillStyle='#fff';x.beginPath();x.ellipse(-18,8,7,6,0,0,T);x.ellipse(18,8,7,6,0,0,T);x.fill();x.fillStyle='#2b1a10';x.beginPath();x.arc(-17,9,3.6,0,T);x.arc(17,9,3.6,0,T);x.fill()}
 x.fillStyle='#cf8558';x.beginPath();x.ellipse(0,15,8,10,0,0,T);x.fill();
 x.fillStyle='#33241b';x.beginPath();x.moveTo(0,23);x.quadraticCurveTo(-20,18,-34,32);x.quadraticCurveTo(-18,36,0,30);x.quadraticCurveTo(18,36,34,32);x.quadraticCurveTo(20,18,0,23);x.fill();
 x.strokeStyle='#7a3322';x.lineWidth=4;x.beginPath();if(hal==2){x.arc(0,46,8,Math.PI*1.2,Math.PI*1.8)}else x.arc(0,33,hal?11:8,.5,2.64);x.stroke();x.restore()}
/* ---- giriş resmi: çemberde iri misketler ---- */
function afis(c,w,h){const o=w/400,H=h/o;zemin(c,w,h,o,0,0,null,2,3);const x=c.getContext('2d'),cy=H*.53,R=165;
 x.strokeStyle='#2c1409a8';x.lineWidth=11;x.beginPath();x.arc(200,cy,R,0,T);x.stroke();x.strokeStyle='#ffe3b850';x.lineWidth=4;x.beginPath();x.arc(202,cy+5,R,0,T);x.stroke();
 [[142,-62,40,'c1',.3],[236,-78,36,'c2',1.2],[92,16,34,'c4',2],[290,-6,42,'c0',.9],[232,62,38,'c3',.2],[150,84,34,'c5',2.4],[196,-4,52,'duz',.75]].forEach(([X,Y,r,t,d])=>misket(x,{x:X,y:cy+Y,at:1,tip:t,don:d,yon:d*2.2},r));
 let g=x.createLinearGradient(0,H*.72,0,H);g.addColorStop(0,'#0d3b3800');g.addColorStop(.45,'#0d3b38f0');g.addColorStop(1,'#0d3b38');x.fillStyle=g;x.fillRect(0,H*.7,400,H*.3+2)}
return{misket,simge,zemin,kedi,usta,afis,serit,yap}})();
