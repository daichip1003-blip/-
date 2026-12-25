// ---------- figures. a picture is never bent: it is shown exactly as it was made, moved, turned and sized as one stiff piece.
// what used to be bridged by bending is now bridged by half transparent copies of where the body just was
const rigStep=f=>{const k=picK(f),J=k&&RIG.j[k];if(f.c.sh&&J)fpLean(f);if(J)f.rs={k,s:null}};
// the one with the long arms now throws the whole body forward to get there
FLX.l={xW:330,xL:345,xO:130};delete FAX.l;
const AFT={dash:[3,.46],atk:[2,.40],launch:[3,.30]};
moStep=(old=>f=>{old(f);const k=picK(f),A=f.af||(f.af=[]);for(const q of A)q.a-=G.stop?.02:.105;f.af=A.filter(q=>q.a>.03);
 const st=f.st=='throw'||f.st=='rush'?'atk':f.st,w=AFT[st],v=Math.hypot(f.x-f.ox,f.y-f.oy),L=f.lk_;
 if(k&&w&&L&&!G.stop&&!G.fin&&!f.gone&&(L.k!=k&&st=='atk'&&k[1]!='A'&&L.k[1]!='A'||v>(st=='launch'?22:13)&&G.tick%3==0)){f.af.push({k:L.k,x:L.x,y:L.y,f:L.f,r:L.r,s:L.s,a:w[1]});if(f.af.length>w[0])f.af.shift()}
 f.lk_=k?{k,x:f.x+(f.lx||0)*f.face*(f.sc||1),y:f.y,f:f.face,r:f.st=='launch'||f.held==2?(f.q_?f.q_.r:f.rot)||0:0,s:f.sc||1}:null})(moStep);
ghosts=(old=>(f,D,al)=>{if(ivOn(f)||!picK(f))return old(f,D,al);if(f.gone||!f.af||!f.af.length||G.fin)return;const c=pal0(f)[1],d0=D(f,0);for(const q of f.af)sprite(q.k,{...d0,f:null,x:q.x,y:q.y,face:q.f,rot:q.r,lean:0,sc:q.s,gho:1,alpha:q.a*(f.alpha??1),flash:[...c,.3]})})(ghosts);
// ---------- weight in the sound. every blow = the recorded one, a little higher or lower each time, + a low push + a hard knock, made on the spot
const HEFT=(()=>{let nz;const last={};
 const out=(c,v,pan,t,d)=>{const g=c.createGain();g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);if(c.createStereoPanner&&pan){const p=c.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(SND.gs)}else g.connect(SND.gs);return g};
 const low=(c,t,a,b,d,v,pan)=>{const o=c.createOscillator();o.type='sine';o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d*.7);o.connect(out(c,v,pan,t,d));o.start(t);o.stop(t+d)};
 const hard=(c,t,F,d,v,pan,ty='triangle')=>F.forEach((f,i)=>{const o=c.createOscillator();o.type=ty;o.frequency.value=f;o.connect(out(c,v/(1+i*.6),pan,t,d*(1-i*.14)));o.start(t);o.stop(t+d)});
 const crack=(c,t,f,q,d,v,pan)=>{if(!nz){nz=c.createBuffer(1,c.sampleRate*.4,c.sampleRate);const D=nz.getChannelData(0);for(let i=0;i<D.length;i++)D[i]=Math.random()*2-1}const s=c.createBufferSource(),b=c.createBiquadFilter();s.buffer=nz;b.type='bandpass';b.frequency.value=f;b.Q.value=q;s.connect(b);b.connect(out(c,v,pan,t,d));s.start(t,Math.random()*.1,d)};
 const K={
  hitL:(c,t,v,p,r)=>{low(c,t,190*r,80,.09,.34*v,p);crack(c,t,1900*r,1.1,.035,.40*v,p)},
  hitM:(c,t,v,p,r)=>{low(c,t,170*r,62,.15,.55*v,p);crack(c,t,1500*r,.9,.05,.50*v,p);hard(c,t,[410*r,655*r],.05,.10*v,p)},
  hitH:(c,t,v,p,r)=>{low(c,t,150*r,42,.30,.85*v,p);low(c,t+.012,86*r,38,.24,.45*v,p);crack(c,t,1100*r,.7,.09,.70*v,p);hard(c,t,[330*r,540*r,905*r],.09,.16*v,p)},
  guard:(c,t,v,p,r)=>{hard(c,t,[720*r,1130*r,1810*r],.10,.10*v,p);low(c,t,150*r,70,.08,.26*v,p)},
  bnc:(c,t,v,p,r)=>{hard(c,t,[610*r,1015*r,1690*r,2540*r],.22,.17*v,p);crack(c,t,2100*r,1.4,.05,.5*v,p);low(c,t,130*r,45,.22,.75*v,p)},
  parry:(c,t,v,p,r)=>{hard(c,t,[1480*r,2230*r,3345*r,4470*r],.62,.15*v,p,'sine');hard(c,t+.045,[2960*r,4450*r],.42,.08*v,p,'sine');crack(c,t,5200,1.2,.045,.55*v,p);low(c,t,120*r,48,.20,.55*v,p)},
  ful:(c,t,v,p,r)=>{[784,1047,1568].forEach((f,i)=>{hard(c,t+i*.075,[f*r,f*2*r],i==2?.42:.14,.44*v,p,i==2?'triangle':'sine')})},
  // the glint in a shadow's eye, heard
  wrn:(c,t,v,p,r)=>{hard(c,t,[2350*r,3520*r],.13,.34*v,p,'sine')},
  // a guard that breaks: high splinters, so that a phone can say it too
  brk:(c,t,v,p,r)=>{crack(c,t,2600*r,.8,.11,1.9*v,p);hard(c,t,[1240*r,1870*r,2790*r],.26,.55*v,p);[.055,.10,.16,.23].forEach((d,i)=>{crack(c,t+d,(4300-i*620)*r,2.2,.06,(1.4-i*.22)*v,p);hard(c,t+d,[(3300-i*430)*r],.13,.24*v,p,'sine')});low(c,t,210*r,60,.22,.6*v,p)},
  ko:(c,t,v,p,r)=>{low(c,t,130*r,34,.55,.9*v,p);crack(c,t,700,.6,.16,.6*v,p)}};
 return(n,v,p,pan)=>{const c=SND.ctx,f=K[n];if(!f||!c||c.state!='running'||!SND.gs)return;const t=c.currentTime;if(t>=(last[n]||-1)&&t-(last[n]||-1)<.045)return;last[n]=t;f(c,t,Math.min(1,v),pan,cl(p,.6,1.6)*rnd(.95,1.05))}})();
const heavySnd=()=>{SND.play=(old=>function(n,v=1,p=1,pan=0){HEFT(n,v,p,pan);return old.call(this,n,v,/^(hit|sw|land|guard|ko|cut|throw|dash|quake|explode)/.test(n)?p*rnd(.95,1.05):p,pan)})(SND.play);};
// ---------- the fisher with a fish: legs, then the upper half riding on them, then the fish, then the fingers around it
sprite=(old=>(k,d)=>{if(k[0]!='W')return old(k,d);const f=d.f,m=META[k];if(f)shPose(f,d);const F=f&&!d.shd&&!d.refl&&!d.gho&&k==f.pose&&fshOut(f),R=m&&m.ph?f&&k==f.pose?ride(f):[m.ox,m.up]:0,up=()=>{old(k,d);if(m&&m.ph)old('WU',{...d,ox:R[0],oy:R[1]})};
 if(!F)return up();const h=fshAt(f);if(!h[3]){fshOn(f,k,d);return up()}up();fshOn(f,k,d);old('Wh'+(m.ph?71:k.slice(1)),R?{...d,ox:R[0],oy:R[1]}:d)})(sprite);
