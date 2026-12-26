/* Sesler kodla üretilir: cam çarpması, toprak, patlama, kapma, kazanma. */
const Ses=(()=>{let A,G,acik=true,gurultu,son=0;
const uyan=()=>{try{if(!A){A=new(window.AudioContext||window.webkitAudioContext)();G=A.createDynamicsCompressor();G.connect(A.destination);const b=A.createBuffer(1,A.sampleRate*.6,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;gurultu=b}if(A.state!='running')A.resume()}catch(e){}};
const nota=(f,s,v,at=0,tur='sine',f2=f)=>{const o=A.createOscillator(),g=A.createGain(),t=A.currentTime+at;o.type=tur;o.frequency.setValueAtTime(f,t);if(f2!=f)o.frequency.exponentialRampToValueAtTime(f2,t+s);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+s);o.connect(g).connect(G);o.start(t);o.stop(t+s)};
const his=(f,s,v,tur='bandpass',q=1)=>{const o=A.createBufferSource(),z=A.createBiquadFilter(),g=A.createGain(),t=A.currentTime;o.buffer=gurultu;z.type=tur;z.frequency.value=f;z.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+s);o.connect(z).connect(g).connect(G);o.start(t,Math.random()*.2);o.stop(t+s)};
const L={
 carp(v,agir){const t=A.currentTime;if(t-son<.012)return;son=t;const g=Math.min(1,v/620),k=(agir?.62:1)*(.94+Math.random()*.12);nota(2350*k,.05+.05*g,.34*g+.03);nota(3870*k,.035,.2*g+.02);nota(6100*k,.02,.1*g);nota(420*k,.045,.3*g,0,'sine',190);his(3200,.018,.35*g)},
 duvar(v){const g=Math.min(1,v/600);nota(210,.07,.35*g,0,'sine',110);his(900,.05,.3*g)},
 at(k){his(1500,.07,.16+.2*k);nota(300,.08,.2,0,'triangle',150)},
 cikti(i){const n=[0,2,4,7,9,12,14,16,19,21,24][Math.min(10,i)];nota(523*2**(n/12),.28,.2,.02,'triangle');nota(1046*2**(n/12),.2,.1,.05)},
 pat(){nota(130,.5,.9,0,'sine',34);his(420,.45,.9,'lowpass');his(2600,.12,.35)},
 bol(){[0,.03,.06].forEach((t,i)=>nota(1300+i*420,.12,.16,t,'triangle'))},
 mik(){nota(90,.5,.16,0,'sawtooth',220)},
 kedi(){nota(720,.26,.12,0,'sawtooth',420);nota(1080,.2,.05,.03,'triangle',620)},
 kazan(){[0,4,7,12,16].forEach((n,i)=>nota(440*2**(n/12),.4,.17,i*.085,'triangle'))},
 kaybet(){[0,1,2].forEach(i=>nota(330-i*62,.32,.17,i*.17,'triangle',290-i*62))},
 tik(){nota(660,.05,.09,0,'triangle')}};
return{uyan,cal(k,...a){if(acik&&A&&A.state=='running')try{L[k](...a)}catch(e){}},titre(n){if(acik)try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}},ac(v){acik=v},get acik(){return acik}}})();
