// ---------- joints. every picture knows its 14 joints: where a fist, a head or an eye is. nothing is bent with them
const RIG=DATA.rig,RBN=[[1,0,1.15],[14,1,1.6],[2,3,.8],[3,4,.8],[5,6,.8],[6,7,.8],[8,9,1.05],[9,10,.95],[11,12,1.05],[12,13,.95]];
const hipm=J=>[(J[16]+J[22])/2,(J[17]+J[23])/2],wrapA=a=>a-Math.round(a/TAU)*TAU;
function bones(J){const h=hipm(J),P=i=>i==14?h:[J[i*2],J[i*2+1]];return RBN.map(([a,b])=>{const p=P(a),q=P(b),dx=q[0]-p[0],dy=q[1]-p[1];return[p[0],p[1],Math.atan2(dy,dx),Math.hypot(dx,dy)||1]})}
// ---------- outlines: how far a body reaches at each height (16 px steps), so a fist and a jaw really meet
const NB=64,EC={};
function edges(f){const sc=f.sc||1,pk_=picK(f);if(pk_&&f.axu>.3&&f.axp&&f.st=='atk'){const u=f.axu,p=f.axp;f.axu=0;const e=edges(f);f.axu=u;if(!e)return e;const F=new Float32Array(e[0]),n=Math.round(p[1]*sc/16);for(let i=Math.max(0,n-3);i<n+3;i++)F[i]=Math.max(F[i],(p[0]+(f.lx||0))*sc);return[F,e[1]]}if(pk_){const lx=Math.round((f.lx||0)/6)*6,id=pk_+'|'+sc.toFixed(2)+'|'+lx;if(EC[id])return EC[id];const e=RIG.e[pk_],m=META[pk_];if(!e)return null;const F=new Float32Array(NB).fill(-999),B=new Float32Array(NB).fill(999);for(let i=0;i<NB;i++){const r=Math.floor((i+.5)*16/(m.h*sc)*RIG.NR);if(r<RIG.NR&&e[0][r]>-900){F[i]=(e[0][r]+lx)*sc;B[i]=(e[1][r]+lx)*sc}}return EC[id]=[F,B]}
 const F=new Float32Array(NB).fill(-999),B=new Float32Array(NB).fill(999),H=f.c.sh.H*sc;geom(f);for(let i=0;i<NC;i++){const x0=JS[i*4],y0=JS[i*4+1],x1=JS[i*4+2],y1=JS[i*4+3],a=JR[i*2],b=JR[i*2+1];if(y0<-8)continue;for(let q=0;q<=5;q++){const u=q/5,x=mix(x0,x1,u)*H,y=mix(y0,y1,u)*H,r=mix(a,b,u)*H;for(let n=Math.max(0,Math.ceil((y-r)/16-.5));n<NB&&(n+.5)*16<=y+r;n++){const d=(n+.5)*16-y,w=Math.sqrt(Math.max(0,r*r-d*d));if(x+w>F[n])F[n]=x+w;if(x-w<B[n])B[n]=x-w}}}return[F,B]}
// ---------- true shapes: the picture itself in 4 px steps (mask.py), so a finger, a sleeve or the gap under an arm counts as what it is
// one shape = rows from y0 upward, u px each; a row is [start,end,start,end…] in px, forward is +
const MSC=new Map();
function mask(f){const k=picK(f),s=k&&DATA.ms[k],m=k&&META[k];if(!s||!m)return null;const sc=f.sc||1,hang=f.st=='launch'||f.held==2,r=hang&&f.rot?Math.round(wrapA(f.rot)*f.face*10):0,id=k+'|'+sc.toFixed(2)+'|'+r;let M=MSC.get(id);if(M)return M;
 const R=[];for(let i=0;i<s.length;){const n=s.charCodeAt(i++)-35,q=new Float32Array(n*2);for(let j=0;j<n;j++){const x=s.charCodeAt(i++)-35,l=s.charCodeAt(i++)-35;q[j*2]=(x*4-m.ax)*sc;q[j*2+1]=((x+l)*4-m.ax)*sc}R.push(q)}
 M={u:4*sc,y0:0,R};
 // thrown through the air he is drawn tilted, so the shape tilts too
 if(r){const c=Math.round(Math.cos(r/10)*1e4)/1e4,n=Math.round(Math.sin(r/10)*1e4)/1e4,cy=m.h*.45*sc,w=Math.ceil(Math.hypot(m.w,m.h)*sc/8),T=[],y0=Math.floor((cy-w*8)/8)*8;const at=(x,y)=>{const q=R[Math.floor(y/M.u)];if(q)for(let i=0;i<q.length;i+=2)if(x>=q[i]&&x<q[i+1])return 1;return 0};
  for(let j=0;j<w*2;j++){const y=y0+j*8+4-cy,q=[];let on=0;for(let i=-w;i<=w;i++){const x=i*8+4,h=i<w&&at(x*c-y*n,x*n+y*c+cy);if(h&&!on)q.push(i*8);if(!h&&on)q.push(i*8);on=h}T.push(q)}M={u:8,y0,R:T}}
 if(MSC.size>260)MSC.clear();MSC.set(id,M);return M}
const rowOf=(M,y)=>{const q=M.R[Math.floor((y-M.y0)/M.u)];return q&&q.length?q:null};
// a's blow against d's body inside a height band. o: how deep the leading edge is past the first skin or cloth it meets, n: px of real overlap, x y: the place they touch
function meet(a,d,y0,y1){const A=mask(a),D=mask(d);if(!A||!D)return meet0(a,d,y0,y1);const la=(a.lx||0)*(a.sc||1),ld=(d.lx||0)*(d.sc||1),dist=(d.x-a.x)*a.face,opp=d.face==-a.face,ex=a.axu>.3&&a.axp&&a.st=='atk'?a.axp:null,v=[];let best=-999,n=0;
 for(let y=Math.max(2,Math.floor(y0/4)*4+2);y<=y1;y+=4){const p=rowOf(A,y-a.y),q=rowOf(D,y-d.y);if(!q)continue;let F=p?p[p.length-1]+la:-999;const arm=ex&&Math.abs(y-a.y-ex[1]*(a.sc||1))<44?(ex[0]+(a.lx||0))*(a.sc||1):-999;if(arm>F)F=arm;if(F<-900)continue;
  const N=dist-(opp?q[q.length-1]+ld:-(q[0]+ld)),o=F-N;if(o>best)best=o;v.push(o,y,F);
  if(o>0)for(let j=0;j<q.length;j+=2){const s=opp?dist-q[j+1]-ld:dist+q[j]+ld,e=opp?dist-q[j]-ld:dist+q[j+1]+ld;if(arm>0)n+=Math.max(0,Math.min(arm,e)-Math.max(arm-110,s));if(p)for(let i=0;i<p.length;i+=2)n+=Math.max(0,Math.min(p[i+1]+la,e)-Math.max(p[i]+la,s))}}
 if(best<-900)return null;let W=0,Y=0,X=0;for(let i=0;i<v.length;i+=3)if(v[i]>best-10){W++;Y+=v[i+1];X+=v[i+2]}return{o:best,n,y:Y/W,x:a.x+a.face*X/W}}
// does a ball of radius r at x,y touch the body anywhere
function touches(d,x,y,r){const M=mask(d);if(!M)return touches0(d,x,y,r);const l=(d.lx||0)*(d.sc||1),X=(x-d.x)*d.face-l;for(let h=Math.max(2,Math.floor((y-r)/4)*4+2);h<=y+r;h+=4){const q=rowOf(M,h-d.y);if(!q)continue;const dy=h-y;for(let i=0;i<q.length;i+=2){const dx=X<q[i]?q[i]-X:X>q[i+1]?X-q[i+1]:0;if(dx*dx+dy*dy<r*r)return true}}return false}
// overlap in pixels between a's leading edge and d's near edge inside a height band; also the height and place where they meet
function meet0(a,d,y0,y1){const A=edges(a),D=edges(d);if(!A||!D)return null;const dist=(d.x-a.x)*a.face,near=d.face==-a.face?i=>D[0][i]:i=>-D[1][i];let best=-999,Y=0,W=0,X=0;const ay=Math.round(a.y/16),dy=Math.round(d.y/16),v=[];for(let i=Math.max(0,Math.floor(y0/16));i<=y1/16;i++){const p=i-ay,q=i-dy;if(p<0||q<0||p>=NB||q>=NB||A[0][p]<-900||near(q)<-900)continue;const o=A[0][p]+near(q)-dist;v.push([o,i,A[0][p]]);if(o>best)best=o}
 if(best<-900)return null;for(const[o,i,x]of v)if(o>best-14){W++;Y+=(i+.5)*16;X+=x}return{o:best,y:Y/W,x:a.x+a.face*X/W}}
// ---------- where the soles touch: a dark patch right beneath every foot, so a standing body has weight.
// from the true shape: the lowest pixels of each column group near the ground, [middle, width, height above the ground line] (a foot set further back stands a little higher)
const SOL=new Map();
function soles(f){const M=mask(f);if(!M||M.y0)return null;let S=SOL.get(M);if(S)return S;const C=[];
 for(let h=M.u*.5;h<76*(f.sc||1);h+=M.u){const q=rowOf(M,h);if(!q)continue;for(let i=0;i<q.length;i+=2){const a=q[i],b=q[i+1];if(b-a<10)continue;const c=C.find(c=>a<c.b+14&&b>c.a-14);if(!c)C.push({a,b,h,A:a,B:b});else{c.a=Math.min(c.a,a);c.b=Math.max(c.b,b);if(h<c.h+16){c.A=Math.min(c.A,a);c.B=Math.max(c.B,b)}}}}
 S=C.filter(c=>c.B-c.A>24).map(c=>[(c.A+c.B)/2,c.B-c.A,c.h-M.u*.5]);if(SOL.size>200)SOL.clear();SOL.set(M,S);return S}
function tread(f,gy,u=0){if(f.st=='down'||f.st=='launch'||f.held)return;const S=soles(f),k=cl(1-u/90)*(f.alpha??1);if(!S||k<=0)return;const l=(f.lx||0)*(f.sc||1);
 for(const[x,w,h]of S){const X=f.x+f.face*(x+l),y=gy-h,a=k*cl(1.25-h/140);cellQ(GLOW,X,y-3,w*3.1,w*.6+30,0,0,0,0,.8*a,0);cellQ(GLOW,X,y-3,w*2.2,w*.26+28,0,0,0,0,a,0);cellQ(GLOW,X,y-3,w*1.8,26,0,0,0,0,a,0);cellQ(GLOW,X,y-3,w*1.6,20,0,0,0,0,a,0)}}
