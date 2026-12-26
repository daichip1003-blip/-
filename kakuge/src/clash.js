// ---------- 鍔迫り合い: two blows that land within three ticks of each other may, very rarely, lock. then the attack button decides.
// every number that matters moves in whole ticks and from the inputs both phones already share, so an online fight stays one fight
class Clash{
 constructor(){this.WIN=3;this.P=.12;this.IN=44;this.LEN=210;this.STEP=.045;this.DMG=.2;this.on=0;this.sp=[];this.rg=[];this.ls=.5}
 // ---- when. looked at once for each pair of blows, just before the first of them would land
 look(){const[a,b]=G.f;if(G.tz||G.mode=='sim'||G.phase!='fight'||G.fin||G.cine||G.bonus||G.tw||G.t<(G.tzc||0))return false;
  const h=f=>f.st=='atk'&&f.m&&!f.touch&&f.gr&&!f.m.sp&&!f.m.thr&&f.m.h&&!f.gone&&f.hp>0&&!(f.tst>0)&&f.m.h[0],p=h(a),q=h(b);if(!p||!q||a.face==b.face)return false;
  const da=p.a-a.t,db=q.a-b.t;if(Math.min(da,db)>2||Math.min(da,db)<0||Math.abs(da-db)>this.WIN)return false;const id=a.mvId+'/'+b.mvId;if(G.tzk===id)return false;
  if(!over(hitbox(a,EXT(a,p)),hitbox(b,EXT(b,q))))return false;G.tzk=id;if(grnd(0,1)>=this.P)return false;this.begin(p,q);return true}
 begin(p,q){const[a,b]=G.f,r=(f,h)=>{f.t=h.a;f.vx=f.vy=0;f.y=0;poseOf(f);const l=limb(f,h);return cl(l&&l[0]?Math.abs(l[0]):200,120,320)},g=cl(Math.max(r(a,p)+r(b,q)-36,(a.c.w+b.c.w)*1.15+130),300,820),x=cl((a.x+b.x)/2,-STG+g/2+90,STG-g/2-90);
  G.tz={t:0,n:[0,0],v:.5,s:.5,k:[0,0],w:[0,0],x,g,cp:[this.pace(a),this.pace(b)],y:400};G.stop=0;G.slow=0;G.pj=[];this.place();for(const f of G.f)f.buf={a:0,k:0,g:0,s:0,q:0,u:0};
  const y=GY-G.tz.y;sfx('parry',1,.8);sfx('hitH',1,1.2);sfx('cut',.8);rgbF([1,.97,.9],.8);G.shk=Math.max(G.shk,26);impact(x,y,4,[1,.95,.8],.14);sparks(x,y,0,120,1.4,PAL.hit);for(let i=0;i<5;i++)bolt(x,y,x+rnd(-420,420),y+rnd(-320,320),PAL.grd,.9);this.open()}
 // ---- the machine's thumb: its own speed, never quite even, a spurt now and then, tired at the end
 pace(f){if(f.ctl!='cpu')return null;const L=f.c.sh?G.opt.en||{}:G.opt.lv||AI[1],r=L.oni?8.6:f.c.sh?cl(4.2+((L.sm||1)-1)*4.6,3.8,7.6):L.re>20?4.2:L.re>14?5.6:7;return{r:r*(L.oni?1:cl(1+((f.c.ag||1)-1)*.15,.92,1.08))*rnd(.93,1.07),n:rnd(4,16),b:rnd(50,130),z:0}}
 think(c,t){if(c.b--<=0){c.z=c.z?0:1;c.b=rnd(26,60)}if(--c.n>0)return 0;const u=t/this.LEN;c.n+=60/(c.r*(c.z?1.22:.94)*(u>.75?.92:1))*rnd(.68,1.34);return 1}
 place(){const z=G.tz,[a,b]=G.f,d=a.x<b.x?1:-1,m=(z.s-.5)*240*(a.x<b.x?1:-1);a.x=cl(z.x+m-d*z.g/2+d*z.k[0],-STG,STG);b.x=cl(z.x+m+d*z.g/2-d*z.k[1],-STG,STG);z.cx=(a.x+b.x)/2;a.face=d;b.face=-d}
 // ---- one tick
 step(){const z=G.tz;z.t++;const go=z.t>this.IN;for(const f of G.f){const i=f.side;let hit=0;if(z.cp[i]){if(go)hit=this.think(z.cp[i],z.t-this.IN)}else if(f.ctl!='dummy'){readInp(f);hit=f.inp.a&&!f.old.a?1:0;Object.assign(f.old,f.inp)}
   z.k[i]*=.72;z.w[i]*=.86;if(f.fl>0)f.fl--;if(hit&&go){z.n[i]++;z.k[i]=16;z.w[i]=1;this.beat(i)}if(f.c.sh&&!f.gone)skel(f)}
  z.v=cl(.5+(z.n[0]-z.n[1])*this.STEP,0,1);z.s+=(z.v-z.s)*.3;this.place();G.dark=mix(G.dark,.55,.12);this.air();stepFx(1);
  if(go&&(z.v<=0||z.v>=1||z.t>=this.IN+this.LEN))this.end()}
 beat(i){const z=G.tz,me=this.me(),own=me<0||me==i,u=z.t/this.LEN;G.shk=Math.max(G.shk,own?9:6);this.clang(own?1:.55,(i?.92:1.08)+u*.22,i?.4:-.4);sfx(own?'hitM':'hitL',own?.5:.35,1.15+u*.2);const x=z.cx,y=GY-z.y;sparks(x,y,i?-1:1,own?18:10,.95,PAL.hit);if(own&&typeof buzz=='function')buzz(12);this.thump(i,own)}
 air(){const z=G.tz,x=z.cx,y=GY-z.y;light(x,[1,.85,.55],.7);if(z.t%3==0){sparks(x,y,0,9,.8,PAL.hit);flashAt(x,y,64,PAL.gold,6)}if(z.t%9==0)bolt(x+rnd(-30,30),y,x+rnd(-300,300),y+rnd(-260,300),z.t%18?PAL.grd:PAL.gold,.6)}
 // ---- the end: held for a blink, white, and the weaker one flies to the edge
 end(){const z=G.tz,w=z.n[0]==z.n[1]?-1:z.n[0]>z.n[1]?0:1;G.tz=null;G.tzc=G.t+900;G.cl=G.t+240;const x=z.cx,y=GY-z.y;for(const f of G.f){f.buf={a:0,k:0,g:0,s:0,q:0,u:0};f.vx=f.vy=0}this.close(w);
  if(w<0){for(const f of G.f){f.mv=f.m=null;f.set('land');f.stun=14;f.vx=-f.face*24}G.stop=9;shake(26);sfx('parry',1,.9);sparks(x,y,0,120,1.4,PAL.hit);return}
  const a=G.f[w],d=a.op,dir=a.face,v=Math.round(d.max*this.DMG),L=a.m.h[a.m.h.length-1];a.t=Math.max(a.t,L.b+1);a.touch=2;gain(a,20);d.mv=d.m=null;d.hp-=v;d.sinceHit=0;a.st_.dealt+=Math.min(v,Math.max(0,d.hp+v));d.fl=5;d.flc=[1,.95,.85];
  rgbF([1,1,1],1);impact(x,y,6,[1,1,1],.2);sparks(x,y,dir,190,1.8,PAL.hit);ring(x,y,620,PAL.gold,26,2);for(let i=0;i<6;i++)bolt(x,y,x+rnd(-520,520),y+rnd(-420,300),PAL.gold,1);smoke(x,y,10,120);sfx('ko',.9,1.1);sfx('hitH',1,.8);sfx('explode',.8);this.clang(1.3,.6,0);
  if(d.hp<=0&&!AB.revive(d)){d.hp=0;G.stop=26;ko(a,d,dir);d.vx=dir*34}else{d.hp=Math.max(1,d.hp);d.face=-dir;d.y=2;d.vy=17;d.vx=dir*cl((STG-dir*d.x)*.058,46,92);d.set('launch');d.bounce=1;d.inv=70}
  G.shk=Math.max(G.shk,48);G.gst=G.tick;G.stop=Math.max(G.stop,9)}
 cam(){const z=G.tz,u=cl(z.t/16);const b=cl(1.5*620/Math.max(620,z.g*1.15,...G.f.map(f=>(f.c.H||f.c.sh&&f.c.sh.H||560)*(f.sc||1))),.95,1.5);return[z.cx,GY-(b>1.35?385:540/b-175),b+.12*cl(z.t/(this.IN+this.LEN)),u<1?.24:.14]}
 me(){return NET.on?NET.me:G.f[1].ctl=='p'||typeof twoP!='undefined'&&twoP?-1:0}
 // ---- steel: a few uneven partials that ring out, over a scrape of noise
 clang(v,p,pan){const c=SND.ctx;if(!c||c.state!='running'||G&&G.mode=='sim')return;const t=c.currentTime,o=c.createGain();let e=o;if(c.createStereoPanner){e=c.createStereoPanner();e.pan.value=pan;o.connect(e)}e.connect(SND.gs);o.gain.value=.16*v;
  for(const[f,g,l]of[[1180,1,.34],[1763,.7,.26],[2741,.55,.2],[4127,.35,.12]]){const q=c.createOscillator(),k=c.createGain();q.type='triangle';q.frequency.value=f*p*(1+(Math.random()-.5)*.02);k.gain.setValueAtTime(g,t);k.gain.exponentialRampToValueAtTime(.001,t+l);q.connect(k);k.connect(o);q.start(t);q.stop(t+l)}
  if(!this.nz){const b=this.nz=c.createBuffer(1,c.sampleRate*.08|0,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(1-i/d.length)**2}const n=c.createBufferSource(),h=c.createBiquadFilter();h.type='highpass';h.frequency.value=2600;n.buffer=this.nz;n.connect(h);h.connect(o);n.start(t)}
 // ---- the picture on top
 q(s){return document.querySelector('#tz '+s)}
 open(){const e=$('#tz'),m=this.me(),n=m<0?['1P','2P']:m?['相手','自分']:['自分','相手'];this.off();this.on=1;this.sp=[];this.rg=[];this.q('.l').textContent=n[0];this.q('.r').textContent=n[1];this.q('.l').classList.toggle('me',m==0);this.q('.r').classList.toggle('me',m==1);e.className='on';$('#hud').classList.add('tzh');$('#pad').classList.add('tz');this.cx=this.q('canvas').getContext('2d')}
 close(w){const e=$('#tz');if(!this.on)return;this.on=2;this.of=performance.now()+420;e.classList.add('end',w<0?'dr':w?'w1':'w0');if(!calm)e.classList.add('fl');$('#hud').classList.remove('tzh');$('#pad').classList.remove('tz')}
 off(){if(!this.on)return;this.on=0;$('#tz').className='';$('#hud').classList.remove('tzh');$('#pad').classList.remove('tz')}
 thump(i,own){const b=this.q('.gz');b.animate([{transform:'scale(1)'},{transform:`scale(${own?1.05:1.025},${own?1.14:1.07}) translateX(${i?-7:7}px)`,offset:.35},{transform:'scale(1)'}],{duration:130,easing:'ease-out'});this.q(i?'.f1':'.f0').animate([{filter:'brightness(1.9)'},{filter:'brightness(1)'}],150);if(own&&this.rg.length<4)this.rg.push(0);this.puff(own?7:4,i?-1:1)}
 puff(n,d){for(let i=0;i<n&&this.sp.length<54;i++){const a=(Math.random()-.5)*2.6,s=5+Math.random()*13;this.sp.push([0,0,Math.cos(a)*s*(Math.random()<.7?d:-d),Math.sin(a)*s-3,1,.03+Math.random()*.035])}}
 draw(){if(!this.on)return;if(this.on==2){if(performance.now()>this.of)this.off();return}const z=G&&G.tz;if(!z)return this.off();
  const W=820,x=W*z.s;this.q('.f0').style.transform=`translateX(${(x-W).toFixed(1)}px)`;this.q('.ed').style.transform=`translateX(${x.toFixed(1)}px)`;this.q('.tl i').style.transform=`scaleX(${cl(1-(z.t-this.IN)/this.LEN)})`;
  if(z.t%2&&this.puff(2,Math.random()<.5?1:-1),z.t%22==0&&this.rg.length<4)this.rg.push(0);
  const c=this.cx,X=x+130,Y=130;c.clearRect(0,0,1080,260);c.globalCompositeOperation='lighter';c.lineCap='round';
  this.rg=this.rg.filter(r=>r<1).map(r=>{c.globalAlpha=(1-r)*.8;c.strokeStyle='#ffe9ae';c.lineWidth=7*(1-r)+1;c.beginPath();c.ellipse(X,Y,14+r*70,20+r*98,.2,0,7);c.stroke();return r+.055});
  for(const s of this.sp){s[0]+=s[2];s[1]+=s[3];s[3]+=.55;s[2]*=.97;s[4]-=s[5];if(s[4]<=0)continue;c.globalAlpha=Math.min(1,s[4]*1.5);c.strokeStyle=s[4]>.6?'#fffbe6':s[4]>.3?'#ffc93c':'#ff6a1c';c.lineWidth=1.5+3*s[4];c.beginPath();c.moveTo(X+s[0],Y+s[1]);c.lineTo(X+s[0]-s[2]*1.5,Y+s[1]-s[3]*1.5);c.stroke()}this.sp=this.sp.filter(s=>s[4]>0);c.globalAlpha=1}}
const TZ=new Clash();
clash=(old=>()=>TZ.look()?undefined:old())(clash);
UI.tick=(old=>function(){old.call(this);TZ.draw()})(UI.tick);
