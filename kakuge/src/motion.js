// ---------- the feel of moving: every number that decides how far, how high and how squashed lives here.
// PC and phone are built from this same file, so the two can never drift apart
const MO={
 hang:5,hangG:.88,fallG:1.10,            // jump: floats while |speed| < hang, then drops a little faster
 slip:.80,dashSlip:.86,dashSlipT:10,     // how a walk and a dash run out
 kbN:.86,kbH:.80,kbB:.86*.20/(.14*.80),  // a heavy blow bursts out and brakes hard, over the same distance as before
 land:[1.03,.955],jump:[.985,1.02],reach:[1.012,1],
 hit:{l:[1,1],m:[.99,1.005],h:[.975,1.01]},hitUp:[1.012,.98],
 gh:3,ghA:[.24,.13],ghX:20};             // two ghosts, 3 and 6 steps behind
// how much of a squash is left, step by step
const MC={land:[.75,1,.9,.66,.4,.18,.04,-.04,0],jump:[.5,1,1,.82,.58,.34,.15,.04,0],hit:[1,.6,.25,0],reach:[1,.72,.42,.16,0]};
const moSet=(f,c,s,k=1,hold=0)=>{f.im={c:MC[c],n:c,sx:(s[0]-1)*k,sy:(s[1]-1)*k,t:0,hold}};
const moScale=(f,al=1)=>{const m=f.im,q=f.sq||0;let x=1+q*.1,y=1-q*.4;if(m){const e=m.t?mix(m.c[m.t-1],m.c[m.t]||0,al):m.c[0];x*=1+m.sx*e;y*=1+m.sy*e}return[x,y]};
const heavyNow=(f,a=2,b=2)=>f.st=='atk'&&f.m&&f.m.h&&f.m.h.find(h=>h.k=='h'&&f.t>=h.a-a&&f.t<=h.b+b);
// a state begins
function moOn(f,s,was){
 if(s=='air'&&f.vy>12){moSet(f,'jump',MO.jump);f.sq*=.3;f.sv=0}
 if(s=='land'||s=='down'&&was=='launch'){const v=f.fv||22,k=cl(v/32,.65,1.2);moSet(f,'land',MO.land,s=='down'?k*.75:k);f.lp=1;if(s=='land'&&!(f.m&&f.m.sp))dust(f.x,Math.round(2+k*4),.5+k*.45);f.fv=0}
 if(was=='dash'&&s=='idle'&&f.gr){f.slp=MO.dashSlipT;brake(f,1)}}
// feet dig in: a low puff thrown the way the body was going
function brake(f,p=1){const d=sgn(f.vx)||f.face,n=Math.max(1,Math.round(3*p*Q.parts+.4));for(let i=0;i<n;i++)P({x:f.x+d*(60+rnd(50)),y:GY-rnd(10),vx:d*rnd(2,6)*p,vy:-rnd(.4,1.8),dr:.1,l:rnd(20,36),s0:rnd(26,42),s1:rnd(80,130)*p**.5,rot:rnd(TAU),vr:d*.03,k:SMOKE+(Math.random()*4|0),add:0,a:.26,pal:[ART.at.dust,ART.at.dust,ART.at.dust]})}
function moHit(a,d,h){moSet(d,'hit',h.k=='h'&&h.up?MO.hitUp:MO.hit[h.k]||MO.hit.m,1,1);if(h.k=='h'&&a.st=='atk'&&!a.im?.hold)moSet(a,'reach',MO.reach,1,1);else if(a.im&&a.im.n=='reach')a.im.t=0}
// the limb that strikes: its true position comes from the joints, for people and for shadows
const LIMB={};
function limb(f,h){const q=(f.m.p.filter(p=>p[0]<=h.a).pop()||f.m.p[0])[1];if(f.c.sh){const k=f.sk;if(!k)return null;const o=[6,8,10,12].filter(i=>i<10||k[i+1]>.12).sort((a,b)=>k[b]-k[a])[0];const H=(f.c.H||f.c.sh.H||560)*(f.sc||1);return[k[o]*H,k[o+1]*H,o<10?.72*H:.45*H]}
 const id=f.ch+q,J0=RIG.j[id];if(!J0)return null;let j=LIMB[id];if(j==null){if(/^J(22|63|64|71|72)$/.test(id))j=LIMB[id]=0;else{const kick=KICKP.test(id);j=LIMB[id]=(kick?[10,13]:[4,7]).sort((a,b)=>q=='22'||id=='k54'||id=='e55'?J0[b*2+1]-J0[a*2+1]:J0[b*2]-J0[a*2])[0]}}
 const J=f.rs&&f.rs.k==f.pose&&f.rs.s||RIG.j[f.pose];return J&&[J[j*2],J[j*2+1],j>7?f.c.h*.5:f.c.h*.74]}
// once per step, also while the hit freezes
function moStep(f){const m=f.im;if(m&&!(m.hold&&G.stop>0)&&++m.t>=m.c.length)f.im=null;if(f.lp>0)f.lp=Math.max(0,f.lp-.11);
 const H=f.hx_||(f.hx_=[]);if(!G.stop){H.push([f.x,f.y]);if(H.length>9)H.shift()}
 const on=f.st=='dash'&&f.t>2||!!heavyNow(f,1,3);const ky=f.st=='atk'?f.mvId:f.st;if(on)f.gk=ky;f.ga=!on&&f.gk!==ky?0:mix(f.ga||0,on?1:0,on?.6:.35);if(f.ga<.04)f.ga=0;
 const h=heavyNow(f,4,3);if(!h){if(f.wl){f.wl.forEach(w=>w[3]+=G.stop?.3:1.6);f.wl=f.wl.filter(w=>w[3]<7);if(!f.wl.length)f.wl=null}return}
 if(f.wm!=f.mvId){f.wm=f.mvId;f.wl=null}if(G.stop)return;const p=limb(f,h);if(!p)return;const W=f.wl||(f.wl=[]),[sx,sy]=moScale(f);W.forEach(w=>w[3]++);W.push([f.x+f.face*p[0]*sx,f.y+p[1]*sy,f.y+p[2],0]);if(W.length>7)W.shift()}
// two faint copies of the pose of this very moment, so an old pose never flashes up
function ghosts(f,D,al){const iv=ivOn(f);if(f.gone||!f.hx_||!iv&&(!(f.ga>0)||f.gk!='dash'))return;const H=f.hx_,n=H.length-1,c=iv?[.5,.82,1]:pal0(f)[1],gx=iv?34:MO.ghX,d0=D(f,0);for(let i=2;i>0;i--){const k=i*MO.gh;if(n-k<1)continue;const a=H[n-k-1],b=H[n-k];let x=mix(a[0],b[0],al),y=mix(a[1],b[1],al);if((iv||f.st!='dash')&&Math.abs(x-f.x)+Math.abs(y-f.y)<gx*i){x=f.x-f.face*gx*i;y=f.y}if(Math.abs(x-f.x)>420)continue;const d={...d0,x,y,alpha:(iv?[.42,.24][i-1]:MO.ghA[i-1]*f.ga)*(f.alpha??1),flash:[...c,iv?.6:.35]};if(f.c.sh)body(f,{...d,gho:1});else sprite(f.pose,{...d,gho:1})}}
// the air a heavy blow cuts: a soft crescent laid along the path the fist or the foot really took, thin at both ends
function wind(f,pal){const h=heavyNow(f,4,3),W=(f.wl||[]).slice();if(h&&W.length){const p=limb(f,h);if(p){const[sx,sy]=moScale(f);W.push([f.x+f.face*p[0]*sx,f.y+p[1]*sy,f.y+p[2],0])}}if(W.length<2)return;
 const ext=f.ch=='o'?1.55:1.05,cx=f.x,cy=W[W.length-1][2],po=w=>[Math.atan2(w[1]-cy,w[0]-cx),Math.hypot(w[0]-cx,w[1]-cy)*ext],Pt=[];for(let i=1;i<W.length;i++){const[a0,r0]=po(W[i-1]),[a1,r1]=po(W[i]);let q=wrapA(a1-a0);if(Math.abs(q)>.7&&Math.cos(a0+q/2)*f.face<0)q-=sgn(q)*TAU;const len=Math.abs(q)*r1+Math.abs(r1-r0);if(len<5)continue;const n=Math.min(9,Math.ceil(len/44));for(let j=Pt.length?1:0;j<=n;j++){const u=j/n,a=a0+q*u,r=mix(r0,r1,u);Pt.push([cx+Math.cos(a)*r,GY-(cy+Math.sin(a)*r),mix(W[i-1][3],W[i][3],u)])}}
 // never more than a good third of a circle, or it turns into a ring
 let len=0,z=Pt.length-1;const top=Pt.length&&Math.hypot(Pt[z][0]-cx,GY-Pt[z][1]-cy)*2.1;for(;z>0&&len<top;z--)len+=Math.hypot(Pt[z][0]-Pt[z-1][0],Pt[z][1]-Pt[z-1][1]);if(z>0)Pt.splice(0,z);
 const N=Pt.length-1;for(let i=1;i<=N;i++){const[x,y,g]=Pt[i],[X,Y]=Pt[i-1],l=Math.hypot(x-X,y-Y),u=i/N,k=cl(1-g/9)*Math.sin(Math.PI*(u*.80+.03))**.7*(.35+.65*u);if(l<1||k<.02)continue;const R=Math.atan2(y-Y,x-X),mx=(x+X)/2,my=(y+Y)/2;cellQ(GLOW,mx,my,l*2.6,150*k+14,R,...pal[1],.30*k,1);cellQ(GLOW,mx,my,l*2.6,70*k+6,R,...pal[0],.46*k,1);cellQ(GLOW,mx,my,l*2.6,28*k+3,R,1,1,1,.55*k,1)}}
