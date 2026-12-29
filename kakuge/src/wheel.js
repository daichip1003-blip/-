// ---------- roulette: once in a while a match between two friends gets one odd rule. the host (or the one phone) rolls, both see the same wheel
const WHL={P:.125,D:4.3,
 L:[['low','低重力','ふたりともフワフワ飛ぶ','#3f7be0'],['ice','氷の床','足がすべって止まらない','#35b6d8'],['big','巨大化','ふたりともデカい','#e08a1e'],['rain','なすの雨','空からなすが降ってくる','#8a3fe0'],['one','一発勝負','当たったら、ぶっ飛んで終わり','#e3202b'],['sup','超必殺まつり','ゲージがどんどんたまる','#d8b01a']],
 roll(){return Math.random()<this.P?1+(Math.random()*this.L.length|0):0},
 is(k){const w=G&&G.opt.wh;return!!w&&this.L[w-1][0]==k},
 // what the rule does to the two of them. nothing in here may differ between two machines
 dress(f){if(this.is('big'))f.sc=1.3;if(this.is('one')){f.max=1;f.hp=f.lag=1}if(this.is('sup'))f.gauge=100},
 set(){const w=G&&G.opt.wh;if(!w)return;const k=this.L[w-1][0];if(k=='low'||k=='ice')G.mod=k;G.f.forEach(f=>this.dress(f));UI.hud()},
 tick(){if(!G||!G.opt.wh||G.phase!='fight'||G.stop>0||G.fin)return;if(this.is('sup'))for(const f of G.f)if(!(f.st=='atk'&&/^su/.test(f.mv||'')))f.gauge=Math.min(100,f.gauge+.3);
  if(this.is('rain')&&!G.cine&&G.t%84==60){const w=grnd(0,1)<.5?0:1,o=G.f[1-w];shoot(G.f[w],'rain',{x:cl(o.x+grnd(-280,280),-STG,STG),y:1350,vy:-6,big:grnd(0,1)<.25,life:140,rt:grnd(0,TAU)})}},
 // the wheel itself. ok(): is this still wanted?
 play(ix,ok,end){this.stop();const W=VW,w=this.w=document.createElement('div');w.id='shn';const cv_=document.createElement('canvas'),TH=thin(cv_);let s=Math.min(1.1,cl((rot?innerHeight:innerWidth)*(devicePixelRatio||1),1100,2100)/W)*(Q.parts<.4?.75:1);cv_.width=Math.round(W*s);cv_.height=Math.round(1080*s);w.append(cv_);$('#ui').append(w);w.onpointerdown=e=>e.stopPropagation();const x=cv_.getContext('2d');x.imageSmoothingQuality='high';
  const L=this.L,N=L.length,R=400,MX=W/2,MY=560,SP=2.35,p=(...a)=>SND.play(...a),out=u=>1-(1-u)**3,A1=TAU*5-(ix+.5)/N*TAU+(Math.random()-.5)*TAU/N*.62;let t=0,ls=performance.now(),lk=0,fl=0,kk=0,done=0;SND.music(null,.25);p('cut',.9,.8);
  // the disc is drawn once and then only turned
  const D=document.createElement('canvas'),z=1.1,S=2*(R+50);D.width=D.height=Math.round(S*z);{const q=D.getContext('2d');q.scale(z,z);q.translate(S/2,S/2);for(let i=0;i<N;i++){const a=i/N*TAU-Math.PI/2,b=a+TAU/N,g=q.createRadialGradient(0,0,60,0,0,R);g.addColorStop(0,i%2?'#1d1f29':'#7d0f16');g.addColorStop(1,i%2?'#0b0c11':'#d61e29');q.beginPath();q.moveTo(0,0);q.arc(0,0,R,a,b);q.closePath();q.fillStyle=g;q.fill();q.lineWidth=6;q.strokeStyle='#e9b93a';q.stroke();
    q.save();q.rotate(a+TAU/N/2+Math.PI/2);const im=inked(L[i][1],'RG,NJ',L[i][1].length>4?46:58,12,'#000','#fff');laid(q,im,0,-R*.7);q.restore()}
   for(const[r,l,c]of[[R+18,46,'#5a3a08'],[R+18,38,'#e9b93a'],[R+10,8,'#fff2b8'],[R+34,6,'#8a5c10']]){q.beginPath();q.arc(0,0,r,0,TAU);q.lineWidth=l;q.strokeStyle=c;q.stroke()}
   for(let i=0;i<24;i++){const a=i/24*TAU;q.beginPath();q.arc(Math.cos(a)*(R+19),Math.sin(a)*(R+19),9,0,TAU);q.fillStyle=i%2?'#fff':'#ffe27a';q.fill();q.lineWidth=2;q.strokeStyle='#5a3a08';q.stroke()}
   const g=q.createRadialGradient(-24,-28,8,0,0,92);g.addColorStop(0,'#fff6cf');g.addColorStop(.4,'#e9b93a');g.addColorStop(1,'#6b4408');q.beginPath();q.arc(0,0,86,0,TAU);q.fillStyle=g;q.fill();q.lineWidth=7;q.strokeStyle='#3a2404';q.stroke()}
  const T0=inked('ルーレット','RG,NJ',120,26,'#000','#ffd84a'),T1=inked(L[ix][1],'RG,NJ',L[ix][1].length>4?170:210,38,'#000','#fff'),T2=inked(L[ix][2],'NJ',56,14,'#000','#ffd84a');
  const over=()=>{if(done)return;done=1;end();w.style.transition='opacity .25s';w.style.opacity=0;setTimeout(()=>w.remove(),280);if(this.w==w)this.w=null};
  const run=n=>{if(done||this.w!=w)return;if(!ok()){this.stop();return}const d=Math.min(.1,(n-ls)/1000),a=t;ls=n;t+=d;const u=cl((t-.35)/SP),an=A1*(1-(1-u)**3.2),k=Math.floor(an/(TAU/N));if(k!=lk){lk=k;kk=1;p('move',.55,1+.5*u);if(u>.6)buzz(10)}kk*=Math.exp(-d*14);
   if(a<.35+SP&&t>=.35+SP){fl=.6;p('don',1,.9);p('gold',1,1);buzz(90)}
   x.setTransform(s,0,0,s,0,0);x.globalAlpha=1;x.fillStyle='#08080d';x.fillRect(0,0,W,1080);const v=cl((t-.35-SP-.1)/.35),e=out(v),X=mix(MX,W*.27,e),g=x.createRadialGradient(X,MY,60,X,MY,820);g.addColorStop(0,L[ix][3]);g.addColorStop(1,'#0000');x.globalAlpha=.2+.35*e;x.fillStyle=g;x.fillRect(0,0,W,1080);
   const i0=out(cl(t/.3)),Z=(.6+.4*i0)*(1-.06*e);x.globalAlpha=i0;x.save();x.translate(X,MY+10);x.scale(Z,Z);x.save();x.rotate(an);x.drawImage(D,-S/2,-S/2,S,S);x.restore();
   if(v>0){x.globalAlpha=.32*(.6+.4*Math.sin(t*16));x.fillStyle='#fff';x.beginPath();x.moveTo(0,0);const c=an%TAU+(ix/N)*TAU-Math.PI/2;x.arc(0,0,R,c,c+TAU/N);x.fill()}
   x.globalAlpha=i0;x.save();x.translate(0,-R-52);x.rotate(-kk*.32);x.beginPath();x.moveTo(-34,-34);x.lineTo(34,-34);x.lineTo(0,56);x.closePath();x.lineJoin='round';x.lineWidth=12;x.strokeStyle='#000';x.stroke();x.fillStyle='#ffd84a';x.fill();x.restore();x.restore();
   x.globalAlpha=i0*(1-e);if(e<1)laid(x,T0,W*.17,200);if(e>0){const q=1+.5*(1-e);x.save();x.translate(W*.71,480);x.scale(q,q);x.globalAlpha=e;laid(x,T1,0,0);x.restore();x.globalAlpha=out(cl((v-.4)/.6));laid(x,T2,W*.71,660)}
   if(fl>.02){x.globalAlpha=Math.min(1,fl);x.fillStyle='#fff';x.fillRect(0,0,W,1080);fl*=Math.exp(-d*11)}if(t>.3)s=TH(d,s);if(t>=this.D)return over();requestAnimationFrame(run)};requestAnimationFrame(run)},
 stop(){const w=this.w;this.w=null;if(w)w.remove()}};
F.prototype.reset=(old=>function(){old.call(this);this.ob=0;if(G&&G.opt.wh&&G.f)WHL.dress(this)})(F.prototype.reset);
launch=(old=>(o,q)=>{
 if(o.net&&!o.wd){const m=o.net.md;if(m){const id=o.net.i,go=()=>{WHL.busy=0;if(NET.on&&NET.cur&&NET.cur.i==id)launch({...o,wh:m,wd:1},true)};if(o.net.z)return go();vsT=1e9;return WHL.play(m-1,()=>NET.on&&NET.cur&&NET.cur.i==id,go)}}
 // one phone, two people
 else if(twoP&&!o.net&&!o.free&&!o.run&&o.mode=='pvp'&&!o.wd){const m=WHL.roll();if(m){vsT=1e9;const sc=scr;return WHL.play(m-1,()=>scr==sc,()=>launch({...o,wh:m,wd:1},q))}}
 old(o,q);WHL.set()})(launch);
tick=(old=>()=>{old();WHL.tick()})(tick);
title=(old=>()=>{WHL.stop();old()})(title);

// one touch, and it shows: off the walls and back again (1v1), or straight out over the edge (brawl, see KX.leave)
ko=(old=>(a,d,dir)=>{old(a,d,dir);if(!G||G.br||G.phase!='ko'||!WHL.is('one'))return;G.slow=12;d.vx=(dir||1)*84;d.vy=13;d.y=Math.min(Math.max(d.y,50),200);d.bounce=1;d.ob=3;shake(44)})(ko);
