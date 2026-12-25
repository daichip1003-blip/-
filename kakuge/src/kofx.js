// ---------- the moment somebody goes down. what decides a match: everything stands still, the eye rushes in, the place turns into a wall of red with
// black spikes that point at the blow. then the beaten one flies off the edge of the picture and a pillar in their own colour shoots back in from there
// (or they get smaller and smaller in the sky until there is only a twinkle)
const pZ=prog(QV,HP+`varying vec2 v;uniform vec4 c;uniform vec3 a,b;uniform vec2 m;
float h(float n){return fract(sin(n*91.7+4.1)*43758.5);}
void main(){vec2 q=(v-c.xy)*vec2(c.z,1.);float r=length(q),A=atan(q.y,q.x)/6.28318+.5,s=0.;
 for(int j=0;j<3;j++){float f=float(j),n=22.+f*17.,w=A*n,i=floor(w),e=abs(fract(w)-.5)*2.,l=.20+.62*h(i+f*31.)-.10*sin(c.w*.16+i*2.3)+m.y;s=max(s,smoothstep(0.,.10,(r-l)*(1.1+f*.3)-e*.62)*(1.-f*.22));}
 vec3 o=mix(b,a,smoothstep(.05,.95,r));o=mix(o,vec3(.015,.0,.02),s);gl_FragColor=vec4(o,1.)*m.x;}`);
const pT=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float q(vec2 p){return n(p)*.6+n(p*2.1+7.)*.4;}
// a fan of fire: thin where it breaks in, wide and soft where it ends. it opens in one breath, burns, and thins out from its rim inwards
void main(){float x=v.x,y=(v.y-.5)*2.,u=m.x,g=1.-pow(1.-min(u/.26,1.),3.),e=smoothstep(.34,1.,u);
 float w=mix(.10,.80,pow(x,.72))*mix(.55,1.,g)*(1.-.35*e),r=y/w,d=abs(r),c=q(vec2(x*3.2-u*7.,r*1.7+m.y)),f=q(vec2(x*5.5-u*12.,r*4.5+m.y*2.));
 float L=g*1.02,T=1.-smoothstep(L*.42,L,x+(c-.5)*.42+d*d*.16),B=1.-smoothstep(.52,1.02,d+(c-.5)*.55),a=B*T;
 a*=1.-smoothstep(-.08,.30,e*1.35-.25-(f*.62+(1.-d)*.38)+.18*x);
 float H=(1.-smoothstep(.0,.62,d+x*.38))*(1.-e*.85),R=exp(-pow((x-g*.92-u*.10)*9.,2.))*B*(1.-smoothstep(.12,.5,u));
 vec3 o=mix(k.rgb*(.50+.85*f),k.rgb*.6+.55,smoothstep(.35,.85,f*(1.1-d*.5)));o=mix(o,vec3(1.,.985,.95),clamp(H*(.65+.6*f),0.,1.));a=clamp(a+R*.35,0.,1.)*k.a*(1.-smoothstep(.72,.98,x))*(1.-smoothstep(.84,1.,abs(y)));gl_FragColor=vec4(o*a,a*mix(.62,.40,H));}`);
const KX={K:null,B:[],
 rgb:c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255),
 pal(f){const c=this.rgb(BR.COL[f.side]);return[c.map(v=>.45+.55*v),c,c.map(v=>v*.35)]},
 // hold the picture on one blow. l = how long, z = how near, red = this one decides it
 hold(x,y,l,z,red){this.K={x,y,t:0,l,z,red}},
 // the pillar comes from (x,y) and shoots towards a
 pillar(x,y,a,f,s=1){this.B.push({x,y,a,s,t:0,l:70,c:this.rgb(BR.COL[f.side]),sd:f.side*3.7+1});const P=this.pal(f);G.shk=Math.max(G.shk,26*s);sfx('explode',.95*s+.05,.8,x);if(s==1)sfx('ko',.55,1.2);rgbF(P[0],.22*s)},
 step(sp){for(const b of this.B)b.t+=sp;if(this.B.length)this.B=this.B.filter(b=>b.t<b.l)},
 see(){const K=this.K;if(K&&++K.t>=K.l)this.K=null},
 back(){const K=this.K;if(!K||G.fin)return;const i=cl(K.t/5),o=cl((K.l-K.t)/10),a=(K.red?.94:.58)*i*o*(calm?.6:1);if(a<.02)return;flush();const U=pZ.U,z=CAM.z;gl.useProgram(pZ.p);gl.uniform4f(U.c,.5+(K.x-CAM.x)*z/VW,.5-(K.y-CAM.y)*z/1080,VW/1080,K.t);gl.uniform3fv(U.a,K.red?[.50,.015,.03]:[.03,.12,.42]);gl.uniform3fv(U.b,K.red?(G.br?[1,.24,.10]:[1.5,.42,.16]):[.14,.40,.95]);gl.uniform2f(U.m,a,.55*(1-i)+.9*(1-o));
  if(!this.b){this.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)}
  gl.bindBuffer(gl.ARRAY_BUFFER,this.b);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null},
 // always from the edge of what can be seen, so it is never missed
 front(){if(!this.B.length)return;const z=CAM.z,W=VW/2/z,H=540/z;for(const b of this.B){const x=cl(b.x,CAM.x-W,CAM.x+W),y=cl(b.y,CAM.y-H,CAM.y+H),L=1900*b.s/Math.max(z,.5),w=1500*b.s/Math.max(z,.5),c=Math.cos(b.a),s=Math.sin(b.a);flush();
   for(let q=0;q<2;q++){const l=q?L*.72:L,h=q?w*.62:w;vquad(x+c*(l/2-60),y+s*(l/2-60),l,h,b.a,1);for(let i=0;i<4;i++)for(let j=0;j<3;j++)vD[i*8+4+j]=q?Math.min(1,b.c[j]*.7+.5):b.c[j];const U=pT.U;gl.useProgram(pT.p);gl.uniform4fv(U.cam,camU());gl.uniform2f(U.m,cl(b.t/b.l+(q?.04:0)),b.sd+q*5);
    gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}curT=null}},
 // ---- the way out. every phone works out the same one: k = b over the side, s = up into the sky, f = has fallen already
 leave(f){const n=f.dd_,D=f.kd_||1;if(f.kw=='f')return 1;f.ox??=f.x;
  if(f.kw=='s'){const u=n/64;if(n==1)f.ks=f.sc||1;f.x+=D*9*(1-u);f.y+=34*(1-u*.7);f.rot-=D*.24;f.sc=Math.max(.03,f.ks*(1-u)**1.7);if(n<64)return 0;const x=f.x,y=GY-f.y;for(let i=0;i<2;i++)P({x,y,l:26+i*8,s0:200,s1:i?1300:800,rot:i*.78,vr:.03,k:STAR,pal:PAL.white,a:.95});flashAt(x,y,240,PAL.white,16);sfx('just',.8,1.5,x);return 2}
  if(n==1){/* wherever it began: some fifty pictures later they are over the line, far out behind the edge of the ground */const v=Math.max(54,(5700-f.x*D)/62);f.vx=D*v;f.vy=Math.max(f.vy,17)}f.x+=f.vx;f.y+=f.vy;f.vy-=.55;f.rot-=D*.21;if(n%2)smoke(f.x,GY-f.y-250,1,120,this.pal(f)[1],.30,2);return Math.abs(f.x)>=5700||n>=96?1:0}};
// ---- the way back: a small lit step carries them down from above. they stay on it, out of reach, until they move (or it gives way)
KX.perch=f=>{const n=f.rsp--,I=f.inp,T=150-n;f.vx=f.vy=0;f.y=f.ry=(f.rb_||1180)+620*(1-Math.min(1,T/34))**3;if(f.st!='idle')f.set('idle');f.t++;poseOf(f);f.inv=Math.max(f.inv,70);f.sv_=f.inv;
 if(n>1&&!(T>26&&(I.l||I.r||I.u||I.d||I.a||I.k||I.q||I.s))&&!(f.ctl=='cpu'&&T>60))return 1;f.rsp=0;f.set('air');f.vy=I.u?16:-4;f.y-=6;f.old.u=1;f.buf.u=0;ring(f.x,GY-f.ry,220,KX.pal(f),16,.6);return 0};
BR.back=(old=>function(f,keep){old.call(this,f,keep);/* the step comes down where no ledge is in the way: above it, if there is one */{const t=BR.P.reduce((m,p,i)=>i&&f.x>p[0]-(p[3]?300:200)&&f.x<p[1]+(p[3]?300:200)?Math.max(m,p[2]):m,0);f.rb_=Math.max(1180,t+700)}f.rsp=150;f.y=f.oy=f.ry=f.rb_+620;f.face=f.x>0?-1:1})(BR.back);
KX.step_=function(){const T=BR.T;for(const f of G.f){if(!(f.rsp>0)||f.gone||f.out)continue;const c=this.rgb(BR.COL[f.side]),y=f.ry+(f.oy-f.y)*(1-BR.al_),x=f.x,q=.75+.25*Math.sin(G.tick*.12);cellQ(GLOW,x,GY-y+60,700,260,0,...c,.45*q,1);BX.q('plt',x,GY-y+14,330,1)}};
stepFx=(old=>(sp=1)=>{old(sp);KX.step(sp)})(stepFx);
camera=(old=>()=>{old();const K=KX.K;if(K){if(G.br){const k=K.red?.22:.16,o=K.t<K.l-8?1:.4;CAM.x=mix(CAM.x,K.x,k*o);CAM.y=mix(CAM.y,K.y,k*o);CAM.z=mix(CAM.z,calm?mix(CAM.z,K.z,.5):K.z,k*o)}KX.see()}})(camera);
// behind the fighters: whoever is still at it stays in plain sight
BR.bg=(old=>function(b){old.call(this,b);KX.back();KX.step_();KX.front()})(BR.bg);FLR.bg=(old=>function(b){old.call(this,b);KX.back()})(FLR.bg);
BR.game=(old=>function(){if(G.zz>0){G.zz--;stepFx(.22);return}old.call(this)})(BR.game);
BR.ko=(old=>function(a,d,dir){const L=G.f.filter(f=>f.lives>0).length,last=L<3&&d.lives<2&&G.phase=='fight',fell=d.y<-900;old.call(this,a,d,dir);d.kd_=dir||(a!==d?sgn(d.x-a.x):0)||1;d.kw=fell?'f':!last&&(G.tick+d.side*5)%5==0?'s':'b';d.vx=d.kd_*64;d.vy=25;d.rot=0;poseOf(d);if(!fell){G.zz=last?46:13;KX.hold(d.x,GY-d.y-300,last?62:24,last?1.55:1.05,last)}else if(last)KX.hold(cl(d.x,-2600,2600),GY-200,40,.8,1)})(BR.ko);
BR.fall=(old=>function(f){const x=f.x;old.call(this,f);if(Math.abs(x)>=5800)KX.pillar(x,GY-f.y-200,x>0?Math.PI-.12:.12,f,f.dead?1:.75);else KX.pillar(x,GY+2400,-Math.PI/2-cl(x/9000,-.3,.3),f,f.dead?1:.75)})(BR.fall);
hurt=(old=>(a,d,h,hx,hy,o={})=>{const r=old(a,d,h,hx,hy,o);if(r=='hit'&&G.br&&/^su/.test(a.mv||'')&&a.zm_!==a.mvId&&!d.dead&&!(G.zz>0)){a.zm_=a.mvId;G.zz=9;KX.hold((a.x+d.x)/2,GY-d.y-300,20,.98,0)}return r})(hurt);
ko=(old=>(a,d,dir)=>{old(a,d,dir);if(!G.br&&G.phase=='ko'&&G.last&&G.mode!='sim'){poseOf(d);KX.hold(d.x,GY-330,44,0,1)}})(ko);
newGame=(old=>o=>{KX.K=null;KX.B=[];old(o)})(newGame);
// in a brawl nothing but the pose is shown while everybody waits: .7 s for the first, .4 s for one right after it
trySuper=(old=>f=>{const r=old(f);if(r&&G.br&&G.cine&&G.cine.type=='cut'){G.cine.d=G.tick-(G.lcu??-999)<240?24:42;G.lcu=G.tick}return r})(trySuper);
