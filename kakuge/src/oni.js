// ---- the oni comes: one flat canvas over everything, and all else stands still under it. the pictures are unpacked while the finger is still sweeping, so nothing has to be loaded when it starts
const ONV={on:0,rdy:null,END:4.5,
 // pictures and stamps, made once ahead of time and thrown away afterwards
 prep(){if(this.rdy)return this.rdy;const c=this.c=document.createElement('canvas');c.id='onv';c.style.visibility='hidden';const s=this.s=Math.min(1,(Q.parts<.5?1100:1500)/VW);c.width=Math.round(VW*s);c.height=Math.round(1080*s);$('#mnu').append(c);const x=this.x=c.getContext('2d',{alpha:true});
  const bm=k=>pack('u').then(()=>{const i=new Image;i.src=DATA.im[k];return i.decode().then(()=>window.createImageBitmap?createImageBitmap(i):i)}).catch(()=>null);
  const S=this.S={},mk=(n,w,h,f)=>{const e=document.createElement('canvas');e.width=w;e.height=h;f(e.getContext('2d'));S[n]=e};
  const blob=(a)=>q=>{const g=q.createRadialGradient(64,64,0,64,64,64);a.forEach(([o,k])=>g.addColorStop(o,k));q.fillStyle=g;q.fillRect(0,0,128,128)};
  mk('glow',128,128,blob([[0,'#ffffff'],[.12,'#f0d0ff'],[.35,'#a63cff80'],[1,'#5a10a000']]));mk('smk',128,128,blob([[0,'#1c0a2ccc'],[.6,'#12061e70'],[1,'#0c041400']]));mk('spk',128,128,blob([[0,'#ffffff'],[.3,'#d79aff'],[1,'#8a2be800']]));
  // four broken stones: dark, lit from below by the purple fire
  for(let n=0;n<4;n++)mk('rk'+n,128,128,q=>{const P=[];for(let i=0;i<8;i++){const a=i/8*6.283+rnd(-.25,.25),r=rnd(34,60);P.push([64+Math.cos(a)*r,64+Math.sin(a)*r*.82])}const cx=64+rnd(-12,12),cy=56+rnd(-10,8);P.forEach((a,i)=>{const b=P[(i+1)%8],m=(a[1]+b[1])/2,l=cl((m-30)/80);q.fillStyle=`rgb(${18+l*62|0},${12+l*18|0},${28+l*110|0})`;q.beginPath();q.moveTo(cx,cy);q.lineTo(a[0],a[1]);q.lineTo(b[0],b[1]);q.closePath();q.fill()})});
  mk('kj',900,900,q=>{q.font='760px RG,NJ';q.textAlign='center';q.textBaseline='middle';q.lineJoin='round';q.translate(450,470);for(const[w,k]of[[70,'#12001fe6'],[40,'#7a1fd6'],[18,'#1a0030']]){q.lineWidth=w;q.strokeStyle=k;q.strokeText('鬼',0,0)}const g=q.createLinearGradient(0,-380,0,380);g.addColorStop(0,'#ffffff');g.addColorStop(.55,'#ead0ff');g.addColorStop(1,'#a04cf0');q.fillStyle=g;q.fillText('鬼',0,0)});
  return this.rdy=Promise.all([bm('u_l3o'),bm('u_b3')]).then(([f,b])=>{this.f=f;this.b=b;
   // drawn once out of sight: the graphics card has them before the first frame
   if(this.x){for(const e of[b,f,S.kj,S.rk0,S.rk1,S.rk2,S.rk3,S.glow,S.smk,S.spk])e&&x.drawImage(e,0,0,8,8);x.clearRect(0,0,16,16)}})},
 drop(){this.on=0;this.c&&this.c.remove();for(const k of['f','b'])this[k]&&this[k].close&&this[k].close();this.c=this.x=this.S=this.f=this.b=this.rdy=null},
 // mid = the screen is black, the card can be put in. end = the curtain goes up
 play(mid,end){const M0=M,ok=()=>M===M0&&scr=='mnu';const go=()=>{if(this.on||!this.x)return;if(!ok())return this.drop();this.on=1;this.t=0;this.P=[];this.B=[];this.R=[];this.sk=0;this.fl=0;this.sl=0;this.K=null;const c=this.c;c.style.visibility='';let ls=performance.now(),md=0,en=0;
    c.onpointerdown=e=>{e.stopPropagation();if(this.t>.6&&this.t<this.END-.5){if(!md){md=1;mid()}this.t=this.END-.35;this.fl=1;this.B=[];this.K=null}};
    const run=n=>{if(!this.on)return;if(!ok()){this.drop();return end(1)}const w=n-ls,d=Math.min(110,w)/1000,a=this.t;ls=n;this.t+=d;
     // a phone that cannot keep up gets a coarser picture, never a jerky one
     if(a>.05&&w>26&&++this.sl>5&&this.s>.36){this.sl=0;this.s*=.72;c.width=Math.round(VW*this.s);c.height=Math.round(1080*this.s)}this.cue(a,this.t);if(!md&&this.t>.34){md=1;mid()}if(!en&&this.t>=this.END-.3){en=1;end()}if(this.t>=this.END)return this.drop();this.draw(d);requestAnimationFrame(run)};requestAnimationFrame(run)};
  Promise.race([this.prep(),wait(1500)]).then(go)},
 cue(a,b){const at=(t,f)=>{if(a<t&&b>=t)f()},p=(...q)=>SND.play(...q);
  at(.01,()=>{SND.music(null,.25);p('don',1,.5);buzz(60)});at(.42,()=>{p('grav',1,.45)});at(.6,()=>{p('cut',.7,.5);this.eye=1;buzz(30)});at(.92,()=>{p('don',.9,.6);this.fl=.35;this.bolt(3)});
  at(1.22,()=>{p('swH',1,.6);p('don',.8,.75);buzz(30)});at(1.6,()=>{p('swH',1,.8);p('don',.8,.9);this.fl=.3;buzz(30)});
  // it lands: the ground and the screen crack
  at(2,()=>{p('ko',1,.7);p('explode',1,.6);p('quake',1,.7);buzz(220);this.fl=1;this.sk=50;this.bolt(5);this.burst(1080*.92,60);this.crack(VW*.45,900)});
  at(2.6,()=>{p('don',1,.42);p('explode',.8,1);p('gold',.7,.5);buzz(120);this.fl=.55;this.sk=32;this.bolt(3);this.burst(640,40,VW*.72)});
  // and roars
  at(3.3,()=>{p('quake',1,.5);p('tornado',.9,.5);p('launch',.8,.45);buzz(400);this.fl=.4;this.sk=26;this.bolt(4)});for(const z of[3.5,3.7,3.9])at(z,()=>{this.sk=26;this.bolt(3);this.fl=.16;p('don',.6,.5+z%1*.4)});at(this.END-.34,()=>{p('launch',.8,.6);this.fl=1;SND.music('menu',.6)})},
 crack(X,Y){this.K=[];for(let i=0;i<13;i++){let a=i/13*6.283+rnd(-.2,.2),x=X,y=Y;const L=[[x,y]];for(let k=0;k<7;k++){a+=rnd(-.38,.38);const l=rnd(70,230);x+=Math.cos(a)*l;y+=Math.sin(a)*l;L.push([x,y]);if(k>0&&Math.random()<.45){const b=a+(Math.random()<.5?-1:1)*rnd(.6,1.1),m=rnd(60,200);this.K.push([[x,y],[x+Math.cos(b)*m,y+Math.sin(b)*m]])}}this.K.push(L)}},
 bolt(n){for(let i=0;i<n;i++){const X=rnd(.06,.94)*VW,e=rnd(420,900),L=[[X,-20]];let x=X,y=-20;while(y<e){y+=rnd(40,110);x+=rnd(-75,75);L.push([x,y]);if(Math.random()<.22){let u=x,v=y;const K=[[u,v]],s=Math.random()<.5?-1:1;for(let j=0;j<4;j++){u+=s*rnd(20,90);v+=rnd(20,80);K.push([u,v])}this.B.push({L:K,t:0,d:i*.05,w:.45})}}this.B.push({L,t:0,d:i*.05,w:1})}},
 burst(y,n,x0){const X=x0||VW*.38;for(let i=0;i<n;i++){const a=x0?rnd(0,6.28):rnd(-2.9,-.24),v=rnd(500,1700);this.P.push({x:X+rnd(-160,160),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*(x0?.8:1),g:x0?500:2600,l:0,L:rnd(.5,1.1),k:x0||i%3?'spk':'rk',s:i%3?rnd(10,30):rnd(16,62),r:rnd(0,6),w:rnd(-9,9),n:i%4})}if(!x0)for(let i=0;i<16;i++)this.P.push({x:X+rnd(-500,500),y:1040,vx:(i%2?-1:1)*rnd(150,900),vy:-rnd(20,260),g:-60,l:0,L:rnd(.7,1.3),k:'smk',s:rnd(200,460),r:0,w:0})},
 // figure with the point (px,py) of its picture at (x,y), h = height on the screen
 fig(x,y,h,px,py,a=1){if(!this.f)return;const z=h/900;this.x.globalAlpha=a;this.x.drawImage(this.f,x-px*z,y-py*z,897*z,900*z)},
 draw(d){const c=this.x,S=this.S,t=this.t,s=this.s,W=VW,H=1080,q=(k,x,y,w,h,a)=>{c.globalAlpha=a;c.drawImage(S[k],x-w/2,y-h/2,w,h)},out=u=>1-(1-u)**3;c.setTransform(s,0,0,s,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;const bye=cl((t-(this.END-.3))/.3);
  if(t<.34){c.clearRect(0,0,W,H);c.globalAlpha=cl(t/.3);c.fillStyle='#05000b';c.fillRect(0,0,W,H);c.globalAlpha=1;return}
  c.fillStyle='#05000b';c.fillRect(0,0,W,H);this.sk*=Math.exp(-d*7);if(this.sk>.6)c.translate(rnd(-1,1)*this.sk,rnd(-1,1)*this.sk*.7);
  if(t<1.22){ // only the eyes, then the face behind them
   const u=(t-.34)/.88,o=out(cl((t-.6)/.16)),z=2500+u*420,X=W/2,Y=500,k=z/900;this.fig(X,Y,z,526,140,cl((t-.62)/.5)*.8+(this.fl>.05?.3:0));c.globalCompositeOperation='lighter';if(t>.6)for(const e of[-15.5,15.5]){const ex=X+e*k,ey=Y-1*k,f=1+.12*Math.sin(t*60);q('glow',ex,ey,330*o*f,210*o,.75);q('glow',ex,ey,900*o*f,26*o,.9);q('glow',ex,ey,90*o,54*o,1)}
  }else if(t<1.6){ // the club goes past
   const u=(t-1.22)/.4;this.fig(W*(.62-u*.16),470+u*70,2050+u*160,740,110);c.globalCompositeOperation='lighter';c.fillStyle='#c58bff';for(let i=0;i<16;i++){const y=(i*137+t*900)%1200-60,x=((i*397-t*5200)%(W+900)+W+900)%(W+900)-600;c.globalAlpha=.10+.05*(i%3);c.fillRect(x,y,620,3+i%4*2)}
  }else if(t<2){ // the hand reaches for you
   const u=(t-1.6)/.4,h=1900+out(u)*900;this.fig(W*(.40+u*.06),560-u*30,h,250,260);c.globalCompositeOperation='lighter';q('glow',W*.44,560,1500,1100,.22);c.fillStyle='#c58bff';for(let i=0;i<26;i++){const a=i*2.4+u*.3,r0=560+(i*131+t*2600)%700;c.globalAlpha=.22;c.beginPath();c.moveTo(W/2+Math.cos(a)*r0,540+Math.sin(a)*r0*.7);c.lineTo(W/2+Math.cos(a+.012)*(r0+620),540+Math.sin(a+.012)*(r0+620)*.7);c.lineTo(W/2+Math.cos(a-.012)*(r0+620),540+Math.sin(a-.012)*(r0+620)*.7);c.fill()}
  }else{ // everything at once
   const u=t-2,ro=out(cl((t-3.3)/.22)),rz=1+ro*.07+Math.max(0,t-3.3)*.04,z=1.12+u*.03;if(ro>0){c.translate(W*.46,330);c.scale(rz,rz);c.translate(-W*.46,-330)}if(this.b){const w=W*z,h=w*1200/904;c.globalAlpha=.9;c.drawImage(this.b,(W-w)/2,(H-h)*.42,w,h)}
   c.globalCompositeOperation='lighter';q('glow',W*.38,560,1500,1200,.34+.06*Math.sin(t*9));c.globalCompositeOperation='source-over';
   const k=u<.12?1.7-.7*out(u/.12):1+.012*Math.sin(u*2.4)+u*.018,sl=W*(.5-.13*out(cl((t-2.5)/.2)));q('smk',sl,1010,1300,260,.95);this.fig(sl,1052,1010*k,470,890);
   if(ro>0){const zz=1010*k/900,ex=sl+(526-470)*zz,ey=1052+(140-890)*zz,f=ro*(1+.2*Math.sin(t*70));c.globalCompositeOperation='lighter';for(const e of[-15.5,15.5]){q('glow',ex+e*zz,ey,150*f,110*f,.9);q('glow',ex+e*zz,ey,760*f,16*f,.85)}
    // the roar runs outwards in streaks
    c.fillStyle='#d9b0ff';for(let i=0;i<34;i++){const a=i*2.4,r0=430+(i*173+t*3400)%900,o=.26*(1-(r0-430)/900);c.globalAlpha=o;c.beginPath();c.moveTo(ex+Math.cos(a)*r0,ey+Math.sin(a)*r0);c.lineTo(ex+Math.cos(a+.01)*(r0+420),ey+Math.sin(a+.01)*(r0+420));c.lineTo(ex+Math.cos(a-.01)*(r0+420),ey+Math.sin(a-.01)*(r0+420));c.fill()}c.globalCompositeOperation='source-over'}
   if(t>=2.6){const v=(t-2.6),m=v<.1?2.4-1.4*out(v/.1):1+v*.02;c.globalCompositeOperation='lighter';q('glow',W*.735,480,1150,1050,.42*cl(1-v*.5));c.globalCompositeOperation='source-over';q('kj',W*.735,480,860*m,860*m,cl(v/.05));const e=out(cl((v-.22)/.2));if(e>0){c.globalAlpha=e;c.font='76px RG,NJ';c.textAlign='center';c.lineJoin='round';c.lineWidth=16;c.strokeStyle='#12001f';c.strokeText('勝てると思うな',W*.735+(1-e)*160,965);c.fillStyle='#fff';c.fillText('勝てると思うな',W*.735+(1-e)*160,965)}}
   // the fire below breathes, and its sparks keep rising
   c.globalCompositeOperation='lighter';q('glow',W*.2,1120,1500,520+60*Math.sin(t*11),.5);q('glow',W*.8,1130,1500,480+60*Math.sin(t*13+2),.45);this.em=(this.em||0)+d*(t>3.3?120:50);while(this.em>1){this.em--;this.P.push({x:rnd(0,W),y:1090,vx:rnd(-90,90),vy:-rnd(260,900),g:-120,l:0,L:rnd(.8,1.7),k:'spk',s:rnd(8,26),r:0,w:0})}}
  if(this.K&&t>=2){const v=t-2,g=cl(v/.07),a=v<.35?1:cl(1-(v-.35)/.5);if(a<=0)this.K=null;else{c.globalCompositeOperation='lighter';c.lineJoin='miter';for(const[w,k,o]of[[20,'#7a22e0',.4],[7,'#d2a0ff',.9],[3,'#ffffff',1]]){c.globalAlpha=a*o;c.lineWidth=w;c.strokeStyle=k;c.beginPath();for(const L of this.K){const n=Math.max(2,Math.ceil(L.length*g));L.slice(0,n).forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]))}c.stroke()}}}
  // stones, sparks, dust
  this.P=this.P.filter(p=>{p.l+=d;if(p.l>p.L)return 0;p.vy+=p.g*d;p.x+=p.vx*d;p.y+=p.vy*d;p.vx*=1-1.2*d;const a=1-p.l/p.L;if(p.k=='rk'){c.globalCompositeOperation='source-over';c.globalAlpha=Math.min(1,a*3);p.r+=p.w*d;const s0=this.s,C=Math.cos(p.r)*s0,D=Math.sin(p.r)*s0;c.setTransform(C,D,-D,C,p.x*s0,p.y*s0);c.drawImage(S['rk'+p.n],-p.s,-p.s,p.s*2,p.s*2);c.setTransform(s0,0,0,s0,0,0)}else if(p.k=='smk'){c.globalCompositeOperation='source-over';q('smk',p.x,p.y,p.s*(1+p.l),p.s*.7*(1+p.l),a*.8)}else{c.globalCompositeOperation='lighter';q('spk',p.x,p.y,p.s,p.s,a)}return 1});
  c.globalCompositeOperation='lighter';c.lineJoin='bevel';this.B=this.B.filter(b=>{b.t+=d;const v=b.t-b.d;if(v<0)return 1;if(v>.26)return 0;const a=v<.05||v>.09?1-v/.26:.2;for(const[w,k,o]of[[26,'#7a22e0',.35],[10,'#c58bff',.7],[4,'#ffffff',1]]){c.globalAlpha=a*o;c.lineWidth=w*b.w;c.strokeStyle=k;c.beginPath();b.L.forEach((p,i)=>c[i?'lineTo':'moveTo'](p[0],p[1]));c.stroke()}return 1});
  c.setTransform(s,0,0,s,0,0);c.globalCompositeOperation='lighter';if(this.fl>.02){c.globalAlpha=Math.min(1,this.fl)*.9;c.fillStyle=this.fl>.7?'#f4e6ff':'#b87bff';c.fillRect(0,0,W,H);this.fl*=Math.exp(-d*11)}
  c.globalCompositeOperation='source-over';this.c.style.opacity=1-bye}};
