// ---------- the real last one. nobody is told about it: two rounds of "strong" without a single scratch, or a demon beaten, and the win is cut in two.
// then the longest fight there is: when it falls, it is not over
// the openings are painted by hand: when a phone cannot keep up, the canvas gets coarser after a few slow frames (twice at most)
const thin=c=>{let n=0,k=0;return(d,s)=>{if(k>1||(n=d>.042?n+1:Math.max(0,n-.5))<4)return s;n=-3;k++;s*=.62;c.width=Math.round(VW*s);c.height=Math.round(1080*s);const x=c.getContext('2d');x.imageSmoothingQuality='medium';return s}},
 // big letters, inked once: [text, font, size, stroke width, stroke, fill] -> a picture to lay down
 inked=(T,f,z,lw,sk,fi)=>{const e=document.createElement('canvas'),q=e.getContext('2d');q.font=z+'px '+f;const w=Math.ceil(q.measureText(T).width)+lw*2+8;e.width=w;e.height=Math.ceil(z*1.5)+lw;q.font=z+'px '+f;q.textAlign='center';q.textBaseline='alphabetic';q.lineJoin='round';q.lineWidth=lw;q.strokeStyle=sk;q.strokeText(T,w/2,z*1.12+lw/2);q.fillStyle=fi;q.fillText(T,w/2,z*1.12+lw/2);e.by=z*1.12+lw/2;return e},
 laid=(x,e,X,Y)=>x.drawImage(e,X-e.width/2,Y-e.by);
const SHN={on:0,D:7.9,RP:[[1,.12,.04],[1,.10,.03],[.7,.04,.02]],
 // is it time? (called with the result on its way)
 due(){return G&&!G.opt.shin&&!G.opt.hc&&!NET.on&&!twoP&&!GH.w&&G.mode=='cpu'&&!G.opt.free&&!G.opt.run&&G.kow==0&&LASTO&&LASTO.p[0]!='n'&&(ONI||store.d.lv>1&&!G.f[1].st_.dealt&&G.f[0].wins>1)},
 opt(){const c=LASTO.p[0],o={...LASTO,p:[c,'f'],ctl:['p','cpu'],need:1,mode:'cpu',lv:AI[2],shin:1,hc:null,ran:1,ngt:0,hpN:2200};o.en={oni:1,hp:Math.round(1100*(ONIH[c]||1)*.46*({m:1.18,p:1.25,D:1.1,B:1.1}[c]||1)),dm:1,ag:1.6,sm:1.6,iq:1.25,br:3,nh:1,er:.2};return o},
 // everything is fetched while the winner still talks
 go(){const o=this.opt(),M0=M;this.im=null;this.rd=Promise.all([loadCh(o.p).catch(()=>{}),pack('e').then(()=>{const i=new Image;i.src=DATA.im.e_f;return i.decode().then(()=>this.im=i)}).catch(()=>{}),pack('o').then(()=>SND.dec&&(SND.bufs.onib||SND.dec('onib'))).catch(()=>{}),prepStage(FARM)]);
  setTimeout(()=>{if(scr!='res'||M!==M0||this.on)return;Promise.race([this.rd,wait(5000)]).then(()=>{if(scr=='res'&&M===M0)this.play(()=>{ONI=0;LASTO=o;SL.p=[...o.p];launch(o,true);SEC.found('shin')})})},2300)},
 stamps(){const S=this.S={},mk=(n,w,h,f)=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'));S[n]=e},gl_=(n,a)=>mk(n,128,128,q=>{const g=q.createRadialGradient(64,64,0,64,64,64);a.forEach(([o,k])=>g.addColorStop(o,k));q.fillStyle=g;q.fillRect(0,0,128,128)});
  gl_('red',[[0,'#ff5a30'],[.3,'#d0140c90'],[1,'#50000000']]);gl_('eye',[[0,'#fff6d8'],[.18,'#ffb040'],[.45,'#ff3a1060'],[1,'#ff200000']]);gl_('smk',[[0,'#050102dd'],[.6,'#05010270'],[1,'#05010200']]);
  // the figure, and the same as a black shape with a burning edge
  if(this.im){mk('fig',640,640,q=>q.drawImage(this.im,0,0,640,640));mk('sil',640,640,q=>{q.drawImage(this.im,0,0,640,640);q.globalCompositeOperation='source-atop';q.fillStyle='#050103';q.globalAlpha=.94;q.fillRect(0,0,640,640)});mk('hot',640,640,q=>{q.drawImage(this.im,0,0,640,640);q.globalCompositeOperation='source-atop';q.globalAlpha=.5;q.fillStyle='#ff2408';q.fillRect(0,0,640,640)})}
  mk('kj',900,900,q=>{q.font='740px RG,NJ';q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.translate(450,465);for(const[w,k]of[[66,'#100000'],[34,'#c4160c'],[14,'#1a0000']]){q.lineWidth=w;q.strokeStyle=k;q.strokeText('真',0,0)}const g=q.createLinearGradient(0,-360,0,360);g.addColorStop(0,'#fff');g.addColorStop(.55,'#ffe2b8');g.addColorStop(1,'#ff7a28');q.fillStyle=g;q.fillText('真',0,0)});
  // the moon in the dark
  mk('moon',760,760,q=>{const g=q.createRadialGradient(300,280,20,380,380,340);g.addColorStop(0,'#ff8a4a');g.addColorStop(.55,'#cf2a14');g.addColorStop(1,'#6a0806');q.fillStyle=g;q.beginPath();q.arc(380,380,330,0,7);q.fill();q.globalCompositeOperation='source-atop';for(let i=0;i<22;i++){const x=rnd(80,680),y=rnd(80,680),r=rnd(18,90),h=q.createRadialGradient(x,y,0,x,y,r);h.addColorStop(0,'#3a040460');h.addColorStop(1,'#3a040400');q.fillStyle=h;q.fillRect(x-r,y-r,r*2,r*2)}})},
 play(end){this.on=1;this.stamps();const W=VW,w=this.w=document.createElement('div');w.id='shn';const c=document.createElement('canvas'),TH=thin(c);let s=this.s=Math.min(1.1,cl((rot?innerHeight:innerWidth)*(devicePixelRatio||1),1100,2100)/W)*(Q.parts<.4?.75:1);c.width=Math.round(W*s);c.height=Math.round(1080*s);w.append(c);$('#ui').append(w);const x=c.getContext('2d');x.imageSmoothingQuality='high';this.P=[];this.fl=0;this.sk=0;
  const R=$('#res');SND.music(null,.25);R.classList.add('dead');c.style.visibility='hidden';let t=0,ls=performance.now(),H=null,done=0;const p=(...a)=>SND.play(...a);
  const over=()=>{if(done)return;done=1;R.classList.remove('dead');end();setTimeout(()=>{w.style.transition='opacity .35s';w.style.opacity=0;setTimeout(()=>{w.remove();this.on=0;this.S=null},380)},60)};
  w.onpointerdown=e=>{e.stopPropagation();if(SEC.d().shin&&t>.8&&t<this.D-.5)t=this.D-.02};
  const split=()=>{H=[0,1].map(i=>{const h=R.cloneNode(true);h.classList.add('hlf','h'+i);w.append(h);return h});R.classList.add('gone');c.style.visibility=''};
  const cue=(a,b)=>{const at=(T,f)=>{if(a<T&&b>=T)f()};
   // three steps. it gets darker with each
   [.9,1.55,2.2].forEach((T,i)=>at(T,()=>{p('quake',.5+i*.2,.75);p('don',.5+i*.2,.5);buzz(30+i*30);kick(R,[{transform:'translateY(9px)'},{transform:'none'}],160);R.style.setProperty('--dk',.62-i*.22)}));
   at(2.95,()=>{p('cut',1,.7);p('swH',1,.6);buzz(90);const l=document.createElement('i');l.className='sl';w.append(l);setTimeout(()=>l.remove(),420)});at(3.05,()=>{split();this.fl=.8});at(3.3,()=>{p('explode',.6,.7)});
   at(4.15,()=>{p('grav',.9,.6);p('hitH',.4,.5)});at(5.2,()=>{p('ko',.6,.6);p('explode',.9,.55);buzz(200);this.fl=1;this.sk=44});
   at(6,()=>{p('don',1,.42);p('explode',.6,.9);buzz(140);this.fl=.6;this.sk=30});at(6.8,()=>p('swL',.5,.5));at(this.D-.3,()=>{p('launch',.7,.6);this.fl=1})};
  const run=n=>{if(done)return;if(scr!='res'){R.classList.remove('dead','gone');w.remove();this.on=0;return}const d=Math.min(.1,(n-ls)/1000);ls=n;const a=t;t+=d;cue(a,t);
   if(H){const u=cl((t-3.12)/.75),k=u*u;H[0].style.transform=`translate(${-k*330}px,${-k*620}px) rotate(${-k*7}deg)`;H[1].style.transform=`translate(${k*330}px,${k*760}px) rotate(${k*6}deg)`;if(u>=1){H.forEach(h=>h.remove());H=null}}
   if(t>3){this.draw(x,t,d,W,s);if(t>3.3)s=TH(d,s)};if(t>=this.D){R.classList.remove('gone');return over()}requestAnimationFrame(run)};requestAnimationFrame(run)},
 draw(c,t,d,W,s){const S=this.S,q=(k,x,y,w,h,a)=>{c.globalAlpha=a;c.drawImage(S[k],x-w/2,y-h/2,w,h)},out=u=>1-(1-u)**3,sm=u=>u*u*(3-2*u);c.setTransform(s,0,0,s,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#050002';c.fillRect(0,0,W,1080);this.sk*=Math.exp(-d*7);if(this.sk>.6)c.translate(rnd(-1,1)*this.sk,rnd(-1,1)*this.sk*.7);
  const F=(k,x,y,h,px,py,a)=>{if(!S[k])return;const z=h/512;c.globalAlpha=a;c.drawImage(S[k],x-px*z,y-py*z,640*z,640*z)};
  if(t<5.2){ // black. the brim of a hat, and two eyes that open
   const u=cl((t-3.6)/1.6),z=2100+u*260,X=W*.5,Y=520,o=out(cl((t-4.15)/.16));F('sil',X,Y,z,386,155,1);c.globalCompositeOperation='lighter';q('red',X,Y+560,2300,1000,.18+u*.16);if(o>0){const k=z/512;for(const[ex,ey]of[[378,152],[399,162]]){const x=X+(ex-386)*k,y=Y+(ey-155)*k,f=1+.07*Math.sin(t*38);q('eye',x,y,300*o*f,170*o,.85);q('eye',x,y,820*o*f,20*o,.85)}}
  }else{ // the red moon, the field, the one who stands in it
   const u=t-5.2,z=1.06-u*.012,mx=W*.36,my=430-u*9;c.globalCompositeOperation='lighter';q('red',mx,my,2500,1900,.55);c.globalCompositeOperation='source-over';q('moon',mx,my,880*z,880*z,1);
   c.fillStyle='#070102';c.globalAlpha=1;c.beginPath();c.moveTo(0,1080);c.lineTo(0,905);for(let i=0;i<=40;i++)c.lineTo(W*i/40,900+14*Math.sin(i*1.7)+9*Math.sin(i*4.1));c.lineTo(W,1080);c.fill();for(let i=0;i<90;i++){const x=(i*173)%W,h=30+i*37%70,l=Math.sin(t*1.7+i)*9;c.beginPath();c.moveTo(x-5,915);c.quadraticCurveTo(x+l*.3,915-h*.6,x+l+8,915-h);c.lineTo(x+6,915);c.fill()}
   const h=880*(u<.12?1.5-.5*out(u/.12):1+u*.012),X=W*.36,Y=1010;F('hot',X-6,Y+2,h*1.012,325,590,.75);F('fig',X,Y,h,325,590,1);{const k=h/512;c.globalCompositeOperation='lighter';for(const[ex,ey]of[[378,152],[399,162]]){const f=1+.1*Math.sin(t*31);q('eye',X+(ex-325)*k,Y+(ey-590)*k,120*f,80,.8);q('eye',X+(ex-325)*k,Y+(ey-590)*k,460*f,12,.6)}}
   this.em=(this.em||0)+d*70;while(this.em>1){this.em--;this.P.push({x:rnd(0,W),y:1090,vx:rnd(40,220),vy:-rnd(200,760),l:0,L:rnd(.9,1.8),s:rnd(8,24)})}
   if(t>=6){const v=t-6,m=v<.1?2.3-1.3*out(v/.1):1+v*.02;c.globalCompositeOperation='lighter';q('red',W*.74,430,1100,1000,.5);c.globalCompositeOperation='source-over';q('kj',W*.74,430,760*m,760*m,cl(v/.05));const e=sm(cl((v-.3)/.3));if(e>0){c.globalAlpha=e;c.textAlign='center';c.lineJoin='round';c.font='88px RG,NJ';c.lineWidth=18;c.strokeStyle='#100000';c.strokeText('麦わらの影',W*.74,880);c.fillStyle='#fff';c.fillText('麦わらの影',W*.74,880)}const g=sm(cl((v-.85)/.3));if(g>0){c.globalAlpha=g;c.font='46px NS,NJ';c.lineWidth=12;c.strokeText('「ずっと、見とったで」',W*.74,975);c.fillStyle='#ffd9a8';c.fillText('「ずっと、見とったで」',W*.74,975)}}}
  c.globalCompositeOperation='lighter';this.P=this.P.filter(p=>{p.l+=d;if(p.l>p.L)return 0;p.x+=p.vx*d;p.y+=p.vy*d;q('eye',p.x,p.y,p.s,p.s,1-p.l/p.L);return 1});
  c.setTransform(s,0,0,s,0,0);if(this.fl>.02){c.globalAlpha=Math.min(1,this.fl);c.fillStyle=this.fl>.7?'#ffe9dc':'#ff5030';c.fillRect(0,0,W,1080);this.fl*=Math.exp(-d*9)}c.globalCompositeOperation='source-over'},
 // ---- in the fight. the first time it falls everybody believes it
 fake(a,d,dir){G.sh2=1;d.hp=0;d.set('launch');d.vy=16;d.vx=dir*13;d.y=2;d.face=-dir;d.bounce=1;G.phase='fake';G.t=0;G.slow=50;G.pj.length=0;rgbF([1,1,1],.75);shake(34);sfx('ko',1);ring(d.x,GY-330,620,PAL.hit,30,2);sparks(d.x,GY-330,dir,160,1.6);impact(d.x,GY-330,7,[1,1,1],.2);SND.music(null,.4);UI.hud();UI.cin(5200);later(()=>G&&G.phase=='fake'&&UI.big('K.O.','ko',100),780)},
 step(){if(!G||!G.opt.shin)return;const[a,f]=G.f;if(G.phase=='intro'&&G.t<3&&!G.stop)SND.music(null);SEC.idl=0;
  // the sky over the field burns, and embers drift up
  if(!G.stop&&G.mode!='sim'){const k=f.ph2?1:.62;P({x:CAM.x,y:GY-760,l:2,s0:3000,s1:3000,k:GLOW,pal:this.RP,a:.34*k,back:1});if(G.tick%(f.ph2?4:8)==0&&Q.parts>.3)P({x:CAM.x+rnd(-1300,1300),y:GY+20,vx:rnd(1,4),vy:-rnd(3,8),l:rnd(70,130),s0:rnd(12,24),s1:5,k:GLOW,pal:PAL.fire,back:Math.random()<.7?1:0})}
  if(G.phase!='fake'){G.dark=Math.max(G.dark,G.phase=='fight'?f.ph2?.34:.22:0);return}
  const t=G.t;if(t==this.lt)return;this.lt=t;if(t>70)G.dark=mix(G.dark,.85,.06);if(t==75&&a.gr)a.set('win');
  if(f.st!='down'&&t>60&&t<150&&f.gr)f.set('down');if(t>60&&t<150&&f.st=='down')f.t=Math.min(f.t,6);
  if(t==110||t==128)sfx('don',t==110?.6:.9,.5,f.x);
  if(t==150){f.set('land');f.stun=130;f.ph2=1;f.inv=170;f.vx=0;f.y=0;f.faceOp();a.set('idle');a.faceOp();sfx('roar',1,.8);buzz(300);shake(40);rgbF([1,.25,.08],.6);ring(f.x,GY-330,900,PAL.fire,36,2.4);impact(f.x,GY-400,6,PAL.fire[0],.14);UI.talk(f,'……まだや')}
  if(t>150&&t<230){f.hp=Math.min(f.max*.8,f.hp+f.max*.8/70);f.lag=f.hp;UI.hud();if(t%3==0){flames(f.x+rnd(-130,130),GY-rnd(30,520),3,110,PAL.fire,4,9,34);G.shk=Math.max(G.shk||0,9)}if(t%9==0)sfx('fire',.4,.7,f.x)}
  if(t==205&&Math.abs(a.x-f.x)<700){a.vx=(sgn(a.x-f.x)||-1)*24;dust(a.x,8,1)}
  if(t==244){a.set('idle');f.set('idle');f.hp=Math.round(f.max*.8);f.gauge=100;f.ai=null;G.phase='fight';G.t=0;G.time=3600;UI.big('FIGHT!','ft',46);sfx('fight');SND.music('onib',.05);UI.hud()}}};
ko=(old=>(a,d,dir)=>G.opt.shin&&d.side==1&&!G.sh2&&G.mode!='sim'?SHN.fake(a,d,dir):old(a,d,dir))(ko);
tick=(old=>()=>{old();SHN.step()})(tick);
SEC.ran=()=>0;
showResult=(old=>()=>{const w=SHN.due(),b=G.opt.shin&&G.kow==0;old();if(w)SHN.go();if(b){$('#res .tip').textContent='真の影をたおした!';SEC.found('shw');SEC.gold(G.f[0].ch)}})(showResult);
// ---------- the guest after midnight: rain, one wooden clog, and with every flash of lightning it stands closer
const NGT={D:6.1,play(end){const W=VW,w=document.createElement('div');w.id='shn';const c=document.createElement('canvas'),TH=thin(c);let s=Math.min(1.1,cl((rot?innerHeight:innerWidth)*(devicePixelRatio||1),1100,2100)/W)*(Q.parts<.4?.75:1);c.width=Math.round(W*s);c.height=Math.round(1080*s);w.append(c);$('#ui').append(w);const x=c.getContext('2d');x.imageSmoothingQuality='high';let im=null,dk=null,t=0,ls=performance.now(),done=0,fl=0,B=null;const p=(...a)=>SND.play(...a),out=u=>1-(1-u)**3;
  pack('e').then(()=>{const i=new Image;i.src=DATA.im.e_C;return i.decode().then(()=>{im=i;dk=document.createElement('canvas');dk.width=dk.height=640;const q=dk.getContext('2d');q.drawImage(i,0,0,640,640);q.globalCompositeOperation='source-atop';q.fillStyle='#0a0612';q.globalAlpha=.9;q.fillRect(0,0,640,640)})}).catch(()=>{});SND.music(null,.2);const T1=inked('真夜中の客','RG,NJ',132,26,'#12000e','#fff'),T2=inked('「……あそぼ」','NS,NJ',58,14,'#12000e','#ff9ad8');
  const R=[...Array(70)].map((_,i)=>[rnd(-200,W),rnd(1080),rnd(.6,1.4)]),bolt=()=>{let X=rnd(.12,.88)*W,y=-10;B=[[X,y]];while(y<620){y+=rnd(40,100);X+=rnd(-80,80);B.push([X,y])}};
  const over=()=>{if(done)return;done=1;end();w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),330)};w.onpointerdown=e=>{e.stopPropagation();if(SEC.d().ng&&t>.8)t=Math.max(t,this.D-.02)};
  const F=(k,X,Y,h,a)=>{if(!k)return;const z=h/489;x.globalAlpha=a;x.drawImage(k,X-280*z,Y-606*z,640*z,640*z)};
  const run=n=>{if(done)return;if(scr!='vs'){w.remove();return}const d=Math.min(.1,(n-ls)/1000),a=t;ls=n;t+=d;const at=(T,f)=>{if(a<T&&t>=T)f()};
   for(const T of[.45,1.5,2.4,3.1])at(T,()=>{p('don',.35+T*.12,2.3);p('land',.4+T*.1,1.7)});[1.0,2.0,2.8].forEach((T,i)=>at(T,()=>{fl=1;bolt();p('explode',.25+i*.15,.5+i*.08);buzz(20+i*25)}));at(3.7,()=>p('grav',.6,1.5));at(4.4,()=>{fl=1.2;bolt();p('ko',.7,.7);p('explode',.8,.6);buzz(200)});at(5,()=>p('roar',.5,1.7));
   x.setTransform(s,0,0,s,0,0);x.globalCompositeOperation='source-over';x.globalAlpha=1;const g=x.createLinearGradient(0,0,0,1080),v=Math.min(1,fl);g.addColorStop(0,`rgb(${6+v*70},${5+v*60},${14+v*110})`);g.addColorStop(.8,`rgb(${10+v*90},${8+v*70},${20+v*120})`);g.addColorStop(1,'#050308');x.fillStyle=g;x.fillRect(0,0,W,1080);
   x.fillStyle='#040207';x.fillRect(0,930,W,150);
   if(B&&v>.12){x.lineJoin='bevel';for(const[lw,k,o]of[[26,'#8a7cff',.35],[8,'#e6e0ff',1]]){x.globalAlpha=v*o;x.lineWidth=lw;x.strokeStyle=k;x.beginPath();B.forEach((q,i)=>x[i?'lineTo':'moveTo'](q[0],q[1]));x.stroke()}}
   if(t<3.6){const i=t<1.5?0:t<2.4?1:2,[X,Y,h]=[[.68,935,150],[.36,965,380],[.55,1060,820]][i];if(t>1)F(dk,W*X,Y,h,Math.min(1,v*1.6))}
   else if(t<4.4){const u=(t-3.75)/.65,o=out(cl(u*3));x.fillStyle='#06040c';x.fillRect(0,0,W,1080);if(u>0&&im){const X=W/2,Y=520,z=7.2+u*.7;x.save();x.beginPath();x.ellipse(X,Y,620,330*o,0,0,7);x.clip();x.drawImage(im,X-381*z,Y-281*z,640*z,640*z);x.restore();const q=x.createRadialGradient(X,Y,150,X,Y,640);q.addColorStop(0,'#06040c00');q.addColorStop(.55,'#06040cb0');q.addColorStop(1,'#06040c');x.fillStyle=q;x.fillRect(X-660,Y-360,1320,720)}}
   else{const u=t-4.4,h=930*(u<.12?1.4-.4*out(u/.12):1+u*.015);F(im,W*.33,1040+Math.abs(Math.sin(u*5))*-18,h,1);const e=out(cl((u-.35)/.25));if(e>0){x.globalAlpha=e;laid(x,T1,W*.70+(1-e)*120,520);laid(x,T2,W*.70,650)}}
   x.strokeStyle='#b9c4ff';x.lineWidth=2.5;x.globalAlpha=.22+v*.3;x.beginPath();for(const r of R){r[1]+=d*2300*r[2];r[0]-=d*420*r[2];if(r[1]>1100){r[1]=-90;r[0]=rnd(0,W+300)}x.moveTo(r[0],r[1]);x.lineTo(r[0]+15*r[2],r[1]-82*r[2])}x.stroke();
   if(v>.75){x.globalAlpha=(v-.75)*2.4;x.fillStyle='#e8e4ff';x.fillRect(0,0,W,1080)}fl*=Math.exp(-d*(t>4.4?6:3.4));if(t>.3)s=TH(d,s);if(t>=this.D)return over();requestAnimationFrame(run)};requestAnimationFrame(run)}};
versus=(old=>()=>{old();if(SL.ng&&scr=='vs'){vsT=1e9;NGT.play(()=>{if(scr=='vs')vsT=0})}})(versus);
// it is no pushover, whatever has been chosen, and it brings the dark along
foe=(old=>o=>{if(!SL.ng||o.p[1]!='C')return old(o);const l=store.d.lv;store.d.lv=2;try{old(o)}finally{store.d.lv=l}o.lv=AI[2]})(foe);
launch=(old=>(o,q)=>{old(o,q);if(G&&o.ngt)G.mod='dark'})(launch);
// ---------- yourself. five strong shadows beaten in a row with the same fighter, and the sixth is waiting in the mirror. it stands like you, and whatever
// special you show it, it shows you right back
const MEF={k:1.18,m:1.34,o:1.5,a:1.05,e:.87,i:1.2,r:1.1,Q:1.38,L:1.45,V:1.38,X:1.33,W:1.72,Z:1.9,F:1.5,p:1.5,y:1.18,H:1.7,B:1.55,U:1.64,D:1.08,J:1.28},MEE={NEED:5,D:7.2,
 // the row is counted on the result, and the mirror is due the next time this fighter goes for a strong one
 see(){if(!G||NET.on||twoP||GH.w||G.mode!='cpu'||G.opt.free||G.opt.run||G.opt.ngt||G.opt.shin||G.opt.me||ONI)return;const d=store.d,c=G.f[0].ch,r=d.me5||{c:'',n:0};d.me5=G.kow==0&&d.lv>1&&!G.opt.hc&&c!='n'?{c,n:r.c==c?r.n+1:1}:{c:'',n:0};store.save()},
 due(){const r=store.d.me5;return SL.mode=='cpu'&&!twoP&&!GH.w&&!ONI&&!NET.on&&store.d.lv>1&&r&&r.n>=this.NEED&&r.c==SL.p[0]},
 opt(c){return{p:[c,c],ctl:['p','cpu'],need:2,mode:'cpu',alt:0,lv:{...AI[2],re:7,gd:.86,ag:.95,th:.55},eq:false,me:1,hm:MEF[c]||1.4,hpN:2200,en:{hp:2200,dm:1.16,ag:1,sm:1}}},
 play(c,end){const W=VW,w=document.createElement('div');w.id='shn';const cv_=document.createElement('canvas'),TH=thin(cv_);let s=Math.min(1.1,cl((rot?innerHeight:innerWidth)*(devicePixelRatio||1),1100,2100)/W)*(Q.parts<.4?.75:1);cv_.width=Math.round(W*s);cv_.height=Math.round(1080*s);w.append(cv_);$('#ui').append(w);const x=cv_.getContext('2d');x.imageSmoothingQuality='high';const col=el(c)[2],p=(...a)=>SND.play(...a),out=u=>1-(1-u)**3,sm=u=>u*u*(3-2*u);let im=null,dk=null,t=0,ls=performance.now(),done=0,fl=0,sk=0,SH=null,CR=[],BG=null;SND.music(null,.2);const T1=inked('自分の影','RG,NJ',150,30,'#000','#fff'),T2=inked('「俺は、おまえや」','NS,NJ',58,14,'#000',col);
  const i=new Image;i.src=pic('A_'+c);i.decode().then(()=>{const z=940/i.naturalHeight,iw=Math.round(i.naturalWidth*z);const mk=f=>{const e=document.createElement('canvas');e.width=iw+80;e.height=1020;const q=e.getContext('2d');f(q,iw);return e};im=mk((q,n)=>q.drawImage(i,40,40,n,940));
   // the same outline, black, with a thin burning edge
   dk=mk((q,n)=>{q.shadowColor=col;q.shadowBlur=26;q.drawImage(i,40,40,n,940);q.shadowBlur=8;q.drawImage(i,40,40,n,940);q.shadowBlur=0;const e=document.createElement('canvas');e.width=n;e.height=940;const g=e.getContext('2d');g.drawImage(i,0,0,n,940);g.globalCompositeOperation='source-atop';g.fillStyle='#07060b';g.globalAlpha=.93;g.fillRect(0,0,n,940);q.drawImage(e,40,40)})}).catch(()=>{});
  const MX=W/2,MW=620,MY=60,MH=930,over=()=>{if(done)return;done=1;end();w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),330)};w.onpointerdown=e=>{e.stopPropagation();if(SEC.d().me&&t>.8)t=Math.max(t,this.D-.02)};
  // cracks from one point, then the pieces between them
  const cx=MX+30,cy=430,N=15,A=[...Array(N)].map((_,k)=>k/N*TAU+rnd(-.14,.14)),Rr=[0,140,330,640],pt_=(k,j)=>[cx+Math.cos(A[k%N])*Rr[j]*(1+.16*Math.sin(k*5+j*3)),cy+Math.sin(A[k%N])*Rr[j]*(1+.16*Math.sin(k*5+j*3))];
  const fig=(k,X,h,a,f)=>{if(!k)return;const z=h/1020;x.save();x.translate(X,1030);x.scale(f?-z:z,z);x.globalAlpha=a;x.drawImage(k,-k.width/2,-1020);x.restore()};
  const glass=(e,a)=>{ // what the mirror shows
   if(!BG){BG=document.createElement('canvas');BG.width=MW/2;BG.height=MH/2;const q=BG.getContext('2d');q.scale(.5,.5);q.fillStyle='#11131b';q.fillRect(0,0,MW,MH);const g=q.createLinearGradient(0,0,MW,MH);g.addColorStop(0,'#5a6480');g.addColorStop(.5,'#232838');g.addColorStop(1,'#10121a');q.globalAlpha=.75;q.fillStyle=g;q.fillRect(0,0,MW,MH)}x.globalAlpha=1;x.drawImage(BG,MX-MW/2,MY,MW,MH);if(a<1)fig(im,MX,900,1-a,1);if(a>0)fig(dk,MX,900,a,1);x.globalAlpha=.07;x.fillStyle='#fff';x.beginPath();x.moveTo(MX-200,MY);x.lineTo(MX-40,MY);x.lineTo(MX-230,MY+MH);x.lineTo(MX-MW/2,MY+MH);x.lineTo(MX-MW/2,MY+420);x.fill()};
  const run=n=>{if(done)return;if(scr!='vs'){w.remove();return}const d=Math.min(.1,(n-ls)/1000),a=t;ls=n;t+=d;const at=(T,f)=>{if(a<T&&t>=T)f()};
   for(const T of[.3,.9,1.5])at(T,()=>p('move',.7,.45));at(1.9,()=>p('swL',.4,.5));at(2.9,()=>p('grav',.8,.7));[3.7,4.1,4.4].forEach((T,j)=>at(T,()=>{CR.push(j);p('crk',.6+j*.2,1.1-j*.1);sk=8+j*7;buzz(20+j*20)}));
   at(4.75,()=>{p('glass',1,.85);p('explode',.8,.7);p('ko',.6,.7);buzz(200);fl=.75;sk=40;SH=[];for(let k=0;k<N;k++)for(let j=0;j<3;j++){const q=j?[pt_(k,j),pt_(k,j+1),pt_(k+1,j+1),pt_(k+1,j)]:[pt_(k,0),pt_(k,1),pt_(k+1,1)],X=q.reduce((u,v)=>u+v[0],0)/q.length,Y=q.reduce((u,v)=>u+v[1],0)/q.length,r=Math.atan2(Y-cy,X-cx),v=rnd(260,900);SH.push({q,X,Y,vx:Math.cos(r)*v,vy:Math.sin(r)*v*.7-rnd(80,340),r:rnd(-2,2),f:rnd(2,5),z:rnd(.3,1.6)})}});
   at(5.45,()=>{p('don',1,.45);fl=.4;buzz(90)});
   x.setTransform(s,0,0,s,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-over';x.fillStyle='#050509';x.fillRect(0,0,W,1080);sk*=Math.exp(-d*7);if(sk>.6)x.translate(rnd(-1,1)*sk,rnd(-1,1)*sk*.7);
   if(t<4.75){const dark=sm(cl((t-2.6)/.9));x.fillStyle='#2b2620';x.fillRect(MX-MW/2-26,MY-26,MW+52,MH+52);x.fillStyle='#4a4236';x.fillRect(MX-MW/2-26,MY-26,MW+52,8);x.fillRect(MX-MW/2-26,MY-26,8,MH+52);x.save();x.beginPath();x.rect(MX-MW/2,MY,MW,MH);x.clip();glass(1,dark);x.restore();
    // you walk away. it does not
    const u=cl((t-1.5)/1.1);if(u<1){x.globalAlpha=1;fig(im,MX-430-sm(u)*W*.55,990,.97,0)}
    if(CR.length){x.save();x.beginPath();x.rect(MX-MW/2,MY,MW,MH);x.clip();x.lineJoin='miter';for(const[lw,k,o]of[[9,'#000',.6],[3.2,'#eef3ff',.95]]){x.globalAlpha=o;x.lineWidth=lw;x.strokeStyle=k;x.beginPath();for(let k=0;k<N;k++)if(k%3<CR.length){x.moveTo(...pt_(k,0));for(let j=1;j<=Math.min(3,CR.length+(k%2));j++)x.lineTo(...pt_(k,j));if(CR.length>1&&k%2){x.moveTo(...pt_(k,1));x.lineTo(...pt_(k+1,1))}if(CR.length>2){x.moveTo(...pt_(k,2));x.lineTo(...pt_(k+1,2))}}x.stroke()}x.restore()}
   }else{const u=t-4.75,X=mix(MX,W*.32,sm(cl((u-.35)/.4))),h=960*(u<.12?1.25-.25*out(u/.12):1+u*.02);const g=x.createRadialGradient(X,560,40,X,560,760);g.addColorStop(0,col);g.addColorStop(1,'#0000');x.globalAlpha=.34;x.fillStyle=g;x.fillRect(X-800,0,1600,1080);fig(dk,X,h,1,1);
    if(SH)for(const q of SH){const X=q.X+q.vx*u,Y=q.Y+q.vy*u+1300*u*u;if(Y>1500)continue;const al=cl(1.5-u*1.5);if(al<=0)continue;const C=Math.cos(q.r*u),D=Math.sin(q.r*u),f=Math.cos(u*q.f),z=1+u*q.z*.5;x.save();x.translate(X,Y);x.transform(C*z,D*z,-D*f*z,C*f*z,0,0);x.beginPath();q.q.forEach((v,i)=>x[i?'lineTo':'moveTo'](v[0]-q.X,v[1]-q.Y));x.closePath();x.globalAlpha=.8*al;x.fillStyle='#232a3b';x.fill();x.globalAlpha=al*(.05+.6*Math.max(0,Math.sin(u*q.f*2+q.r))**4);x.fillStyle='#e8eeff';x.fill();x.globalAlpha=.9*al;x.lineWidth=2.5;x.strokeStyle='#f2f6ff';x.stroke();x.restore()}
    const e=out(cl((u-.7)/.2)),e2=out(cl((u-1.1)/.25));if(e>0){x.globalAlpha=e;laid(x,T1,W*.71+(1-e)*140,520)}if(e2>0){x.globalAlpha=e2;laid(x,T2,W*.71,655)}}
   x.setTransform(s,0,0,s,0,0);if(fl>.02){x.globalAlpha=Math.min(1,fl);x.fillStyle='#fff';x.fillRect(0,0,W,1080);fl*=Math.exp(-d*13)}if(t>.3)s=TH(d,s);if(t>=this.D)return over();requestAnimationFrame(run)};requestAnimationFrame(run)},
 // the same special, a moment later
 ai(f,o){const A=f.cp||(f.cp={id:-1,q:null,t:0}),K={s1:'k',s2:'Fk',s3:'dk',s5:'Bk',su:'s',su2:'Fs'}[o.mv];if(G.phase!='fight'){A.q=null;return 0}
  if(o.st=='atk'&&K&&o.mvId!=A.id){A.id=o.mvId;A.q=K;A.t=26}if(!A.q)return 0;if(A.t>0){A.t--;return 0}if(--A.t<-70||A.q.endsWith('s')&&f.gauge<100){A.q=null;return 0}if(!free(f)||f.st=='guard'&&o.st=='atk')return 0;
  const I=blank(),fw=o.x>f.x?'r':'l',bw=o.x>f.x?'l':'r';for(const c of A.q)I[c=='F'?fw:c=='B'?bw:c]=1;f.old={};f.inp=I;A.q=null;if(!f.cpS){f.cpS=1;UI.say('まねされた!','l',60,1)}return 1}};
aiS=(old=>(f,o,L)=>{if(G.opt.me&&f.side&&MEE.ai(f,o))return;old(f,o,L)})(aiS);
versus=(old=>()=>{const me=MEE.due(),ng=SL.ng;if(me)SL.p[1]=SL.p[0];old();if(!me||scr!='vs')return;SL.ng=0;LASTO=MEE.opt(SL.p[0]);store.d.me5={c:'',n:0};store.save();vsT=1e9;MEE.play(SL.p[0],()=>{if(scr=='vs')vsT=0})})(versus);
launch=(old=>(o,q)=>{old(o,q);if(G&&o.me){G.f[1].skn='s';SEC.idl=0;SEC.found('me')}})(launch);
showResult=(old=>()=>{MEE.see();const w=G.opt.me&&G.kow==0;old();if(w){$('#res .tip').textContent='自分をこえた!';SEC.gold(G.f[0].ch)}})(showResult);
