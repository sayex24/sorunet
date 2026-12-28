/* Plum Hollow logosu (tarayıcıda): logoCiz(x, N) 512 birimlik alana çizer; N = iç ölçek */
window.logoCiz=(x,N)=>{
const HARF=[['Plum',256,371,122,[[-.06,3],[-.02,-2],[.03,0],[.05,5]]],['Hollow',256,472,128,[[-.05,6],[-.03,0],[-.01,-4],[.01,-4],[.03,0],[.05,6]]]];
const yazi=(x,f)=>{for(const[s,cx,y,boy,O]of HARF){x.font='900 '+boy+'px Gr';x.textAlign='left';const W=[...s].map(h=>x.measureText(h).width*.93),t=W.reduce((a,b)=>a+b);let u=cx-t/2;[...s].forEach((h,i)=>{x.save();x.translate(u+W[i]/2,y+O[i][1]);x.rotate(O[i][0]);f(x,h,-W[i]/2/.93,boy);x.restore();u+=W[i]})}};
x.lineJoin='round';x.save();x.filter='blur('+7*N+'px)';yazi(x,(x,h,u)=>{x.lineWidth=34;x.strokeStyle='#1a0a2ea8';x.strokeText(h,u,12)});x.restore();
 yazi(x,(x,h,u)=>{x.lineWidth=36;x.strokeStyle='#ffffff';x.strokeText(h,u,5)});
 yazi(x,(x,h,u)=>{x.lineWidth=25;x.strokeStyle='#3d1470';for(let k=9;k>=0;k-=1)x.strokeText(h,u,k)});
 x.fillStyle='#3d1470';x.fillRect(130,350,245,56);
 yazi(x,(x,h,u)=>{x.lineWidth=19;x.strokeStyle='#7a2fd0';x.strokeText(h,u,0)});
 yazi(x,(x,h,u)=>{x.fillStyle='#e58a12';x.fillText(h,u,4)});
 yazi(x,(x,h,u,b)=>{const g=x.createLinearGradient(0,-b*.72,0,b*.02);g.addColorStop(0,'#fffdf0');g.addColorStop(.45,'#fff0a0');g.addColorStop(1,'#ffc21f');x.fillStyle=g;x.fillText(h,u,0)})};
