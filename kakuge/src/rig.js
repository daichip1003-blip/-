// ---------- joints. every picture knows its 14 joints; between two pictures the bones turn, so an arm swings out instead of popping out.
// how it moves comes from measured people (CMU motion capture): the sway of a boxer on guard, the walk, and the snap of a punch
const RIG=DATA.rig,RBN=[[1,0,1.15],[14,1,1.6],[2,3,.8],[3,4,.8],[5,6,.8],[6,7,.8],[8,9,1.05],[9,10,.95],[11,12,1.05],[12,13,.95]];
const hipm=J=>[(J[16]+J[22])/2,(J[17]+J[23])/2],wrapA=a=>a-Math.round(a/TAU)*TAU;
function bones(J){const h=hipm(J),P=i=>i==14?h:[J[i*2],J[i*2+1]];return RBN.map(([a,b])=>{const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1];return[p[0],p[1],Math.atan2(dy,dx),Math.hypot(dx,dy)||1]})}
// turn skeleton J by r towards O. what is too far to turn like a real joint is simply the next pose, never a melted one. a bone never turns or stretches so far that the picture would tear
const CHN=[[14,1],[1,0],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[14,8],[8,9],[9,10],[14,11],[11,12],[12,13]];
function toward(J,O,r,mx=.6){if(r==0)return J;const S=new Float32Array(30),j=[...J,...hipm(J)],o=[...O,...hipm(O)];const cx=cl(o[28]-j[28],-70,70),cy=cl(o[29]-j[29],-60,60);S[28]=j[28]+cx*r;S[29]=j[29]+cy*r;
 for(const[a,b]of CHN){const x=j[b*2]-j[a*2],y=j[b*2+1]-j[a*2+1],X=o[b*2]-o[a*2],Y=o[b*2+1]-o[a*2+1];let vx,vy;if(b==2||b==5||b==8||b==11){vx=x+cl(X-x,-9,9)*r;vy=y+cl(Y-y,-9,9)*r}else{const l=Math.hypot(x,y)||1,q0=wrapA(Math.atan2(Y,X)-Math.atan2(y,x)),m=b>7&&b<14?mx*.5:mx,q=(Math.abs(q0)>m?sgn(q0)*m*m/Math.abs(q0):q0)*r,s=Math.pow(cl((Math.hypot(X,Y)||1)/l,.96,1.04),r),c=Math.cos(q)*s,n=Math.sin(q)*s;vx=x*c-y*n;vy=x*n+y*c}S[b*2]=S[a*2]+vx;S[b*2+1]=S[a*2+1]+vy}
 // the standing foot stays on the ground (not for somebody lying down)
 const f=Math.min(j[21],j[27]),g=Math.min(S[21],S[27]);if(f<70&&j[1]>200){const d=f-g;for(let i=1;i<30;i+=2)S[i]+=d}return S}
// turn single bones by small angles: [head, torso, armA x2, armB x2, legA x2, legB x2]
function bend(J,A,k){const S=new Float32Array(J),turn=(a,ids,q)=>{if(!q)return;const c=Math.cos(q),s=Math.sin(q),x=a==14?hipm(J)[0]:S[a*2],y=a==14?hipm(J)[1]:S[a*2+1];for(const i of ids){const X=S[i*2]-x,Y=S[i*2+1]-y;S[i*2]=x+X*c-Y*s;S[i*2+1]=y+X*s+Y*c}};
 turn(14,[1,0,2,3,4,5,6,7],-A[1]*k);turn(1,[0],-A[0]*k);turn(2,[3,4],-A[2]*k);turn(3,[4],-A[3]*k);turn(5,[6,7],-A[4]*k);turn(6,[7],-A[5]*k);return S}
const RW={};
function weigh(k){const m=META[k],J=RIG.j[k],nx=META._.NX,ny=META._.NY,n=(nx+1)*(ny+1),B=bones(J),W=RW[k]={n,ix:new Uint8Array(n*4),w:new Float32Array(n*12),B};for(let j=0,i=0;j<=ny;j++)for(let q=0;q<=nx;q++,i++){const X=q/nx*m.w-m.ax,Y=m.h*(1-j/ny),L=B.map((b,z)=>{const c=Math.cos(b[2]),s=Math.sin(b[2]),dx=X-b[0],dy=Y-b[1],u=dx*c+dy*s,p=-dx*s+dy*c,o=u<0?-u:u>b[3]?u-b[3]:0;return[(12+Math.hypot(p,o))/RBN[z][2],z,u,p]}).sort((a,b)=>a[0]-b[0]).slice(0,4);const e=-4-5*cl(1.35-L[0][0]/70);let t=0;for(const l of L)t+=l[4]=(l[0]/L[0][0])**e;L.forEach((l,z)=>{W.ix[i*4+z]=l[1];W.w.set([l[4]/t,l[2],l[3]],i*12+z*3)})}return W}
const DFB=[0,1].map(()=>new Float32Array(1400)),TB=new Float32Array(60),LBN=new Float32Array(10),RBK=new Float32Array(10);
function deform(f){const k=picK(f),J=RIG.j[k],S=f.rs;if(!J||!S||S.k!=k||!S.s)return null;const W=RW[k]||weigh(k),N=bones(S.s),o=DFB[f.side&1];for(let b=0;b<10;b++){const n=N[b],c=Math.cos(n[2]),s=Math.sin(n[2]),r=n[3]/W.B[b][3];LBN[b]=r>1.35?W.B[b][3]:0;RBK[b]=r;TB.set([n[0],n[1],c*r,s*r,-s,c],b*6)}
 for(let i=0,a=0,q=0;i<W.n;i++,a+=4){let x=0,y=0;for(let z=0;z<4;z++,q+=3){const w=W.w[q],p=W.w[q+2],b=W.ix[a+z],t=b*6;let u=W.w[q+1];if(LBN[b]&&u>LBN[b])u=LBN[b]+(u-LBN[b])/RBK[b];x+=w*(TB[t]+u*TB[t+2]+p*TB[t+4]);y+=w*(TB[t+1]+u*TB[t+3]+p*TB[t+5])}o[i*2]=x;o[i*2+1]=y}return o}
// the same bones after the whole body has turned in the air, so a fall ends in the lying picture without a jump
function laid(J,r,h){const S=new Float32Array(J),c=Math.cos(r),s=Math.sin(r);for(let i=0;i<S.length;i+=2){const x=J[i],y=J[i+1]-h*.45;S[i]=x*c+y*s;S[i+1]=-x*s+y*c+78}return S}
// once per step: where are the bones now?
const SNAP=[1,.52,.2,.05],FALLN=[.36,.26,.17,.09,.04],BACK=[1,.86,.70,.55,.42,.31,.22,.15,.09,.05,.02];
const calmLook=f=>f.st=='idle'||f.st=='walk'||f.st=='guard'||f.st=='crouch'||f.st=='land'||f.st=='air';
function rigStep(f){const k=picK(f),J=k&&RIG.j[k],sh=f.c.sh;if(sh&&J)fpLean(f);f.wh=(f.wh||0)+(f.whv||0);f.whv=((f.whv||0)-f.wh*.20)*.80;if(!J)return;let R=f.rs;if(!R)R=f.rs={k,s:null,t:99,o:J,c:BACK};const isW=sh?q=>q[1]=='4':q=>q[1]=='w',wk=isW(k);
 if(R.k!=k){const w0=R.k&&isW(R.k);if(!(wk&&w0&&R.t>8)){R.o=R.s||RIG.j[R.k]||J;if(f.q_&&f.q_.r&&f.st=='down')R.o=laid(R.o,f.q_.r*f.face,META[R.k].h);R.t=wk&&w0?R.t:0;R.c=f.st=='atk'&&f.t<=(f.m&&f.m.h?f.m.h[0].b:20)||f.st=='hurt'||f.st=='launch'||f.st=='throw'||f.st=='rush'?SNAP:f.st=='down'?FALLN:BACK}R.k=k}else if(!G.stop)R.t++;
 const W2=sh&&wk&&fpWalk(f);let S=W2?toward(J,RIG.j[W2[1]],W2[2],.8):J,r=R.c[Math.min(R.t,R.c.length-1)];if(R.t>=R.c.length||G.stop&&f.st=='atk'&&f.touch)r=0;if(r>0&&R.o)S=toward(S,R.o,r*(R.c==SNAP?.62:.95));
 // an attack loads before it leaves: lean into the next picture
 if(f.st=='atk'&&f.m&&f.m.p){const n=f.m.p.find(q=>q[0]>f.t);const nk=n&&(sh?fpOf(f,n[1]):f.ch+n[1]);if(n&&n[0]-f.t<4&&RIG.j[nk])S=toward(S,RIG.j[nk],.10*(4-n[0]+f.t),.7)}
 // after the blow the limb flows back on its own instead of hanging in the air
 if(f.st=='atk'&&f.m&&f.m.h&&f.gr&&!f.m.sp&&!G.stop){const e=f.m.h[f.m.h.length-1].b+3,I=RIG.j[f.ch+'00'];if(f.t>e&&I)S=toward(S,I,ss(e,Math.max(e+8,f.m.T),f.t)*.7,.75)}
 if(!G.fin&&(calmLook(f)||f.lk)){const o=f.op,e=calmLook(f)?cl((o.y-f.y+(o.st=='down'?-330:0))/Math.max(260,Math.abs(o.x-f.x)),-.5,.9):0;f.lk=mix(f.lk||0,e,.14);if(Math.abs(f.lk)>.01)S=bend(S,[-f.lk*.55,-f.lk*.16,0,0,0,0],1);else f.lk=0}
 if(f.hp<f.max*.25&&f.hp>0&&calmLook(f)){const u=Math.sin(G.tick*.11);S=bend(S,[.10,.10+.035*u,.05*u,0,.05*u,0],1)}
 const calmS=f.st=='idle'||f.st=='guard'||f.st=='crouch'||f.st=='intro'||f.st=='win'?1:f.st=='walk'?.35:0;R.a=mix(R.a||0,calmS*(f.wth>0?.3:1),.12);if(R.a>.02){const n=RIG.sway.length,q=(G.tick/156*n+f.side*17)%n,i=q|0,A=RIG.sway[i],B=RIG.sway[(i+1)%n],u=q-i;S=bend(S,A.map((v,z)=>mix(v,B[z],u)),R.a*(k[1]+k[2]=='00'?1.25:.8));const d=mix(A[11],B[11],u)*f.c.h*R.a;for(let i=1;i<16;i+=2)S[i]+=d;S[17]+=d;S[23]+=d}
 if(Math.abs(f.wh)>.004){const w=f.wh;S=bend(S,[w*1.2,w*.7,-w*.6,-w*.4,-w*.6,-w*.4],1)}
 if(sh&&f.pose[1]=='b')S=bend(S,[.6,.75,.5,.6,.5,.6],1);
 if(sh&&f.axu)S=fpArm(f,S,k);R.s=S===J?null:S}
// ---------- outlines: how far a body reaches at each height (16 px steps), so a fist and a jaw really meet
const NB=64,EC={};
function edges(f){const sc=f.sc||1,pk_=picK(f);if(pk_&&f.axu>.3&&f.axp&&f.st=='atk'){const u=f.axu,p=f.axp;f.axu=0;const e=edges(f);f.axu=u;if(!e)return e;const F=new Float32Array(e[0]),n=Math.round(p[1]*sc/16);for(let i=Math.max(0,n-3);i<n+3;i++)F[i]=Math.max(F[i],(p[0]+(f.lx||0))*sc);return[F,e[1]]}if(pk_){const lx=Math.round((f.lx||0)/6)*6,id=pk_+'|'+sc.toFixed(2)+'|'+lx;if(EC[id])return EC[id];const e=RIG.e[pk_],m=META[pk_];if(!e)return null;const F=new Float32Array(NB).fill(-999),B=new Float32Array(NB).fill(999);for(let i=0;i<NB;i++){const r=Math.floor((i+.5)*16/(m.h*sc)*RIG.NR);if(r<RIG.NR&&e[0][r]>-900){F[i]=(e[0][r]+lx)*sc;B[i]=(e[1][r]+lx)*sc}}return EC[id]=[F,B]}
 const F=new Float32Array(NB).fill(-999),B=new Float32Array(NB).fill(999),H=f.c.sh.H*sc;geom(f);for(let i=0;i<NC;i++){const x0=JS[i*4],y0=JS[i*4+1],x1=JS[i*4+2],y1=JS[i*4+3],a=JR[i*2],b=JR[i*2+1];if(y0<-8)continue;for(let q=0;q<=5;q++){const u=q/5,x=mix(x0,x1,u)*H,y=mix(y0,y1,u)*H,r=mix(a,b,u)*H;for(let n=Math.max(0,Math.ceil((y-r)/16-.5));n<NB&&(n+.5)*16<=y+r;n++){const d=(n+.5)*16-y,w=Math.sqrt(Math.max(0,r*r-d*d));if(x+w>F[n])F[n]=x+w;if(x-w<B[n])B[n]=x-w}}}return[F,B]}
// overlap in pixels between a's leading edge and d's near edge inside a height band; also the height and place where they meet
function meet(a,d,y0,y1){const A=edges(a),D=edges(d);if(!A||!D)return null;const dist=(d.x-a.x)*a.face,near=d.face==-a.face?i=>D[0][i]:i=>-D[1][i];let best=-999,Y=0,W=0,X=0;const ay=Math.round(a.y/16),dy=Math.round(d.y/16),v=[];for(let i=Math.max(0,Math.floor(y0/16));i<=y1/16;i++){const p=i-ay,q=i-dy;if(p<0||q<0||p>=NB||q>=NB||A[0][p]<-900||near(q)<-900)continue;const o=A[0][p]+near(q)-dist;v.push([o,i,A[0][p]]);if(o>best)best=o}
 if(best<-900)return null;for(const[o,i,x]of v)if(o>best-14){W++;Y+=(i+.5)*16;X+=x}return{o:best,y:Y/W,x:a.x+a.face*X/W}}
