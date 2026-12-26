// ---------- the moment somebody goes down. what decides a match: everything stands still, the eye rushes in, the place turns into a wall of red with
// black spikes that point at the blow. then the beaten one flies off the edge of the picture and a pillar in their own colour shoots back in from there
// (or they get smaller and smaller in the sky until there is only a twinkle)
const pZ=prog(QV,HP+`varying vec2 v;uniform vec4 c;uniform vec3 a,b;uniform vec2 m;
float h(float n){return fract(sin(n*91.7+4.1)*43758.5);}
void main(){vec2 q=(v-c.xy)*vec2(c.z,1.);float r=length(q),A=atan(q.y,q.x)/6.28318+.5,s=0.;
 for(int j=0;j<3;j++){float f=float(j),n=22.+f*17.,w=A*n,i=floor(w),e=abs(fract(w)-.5)*2.,l=.20+.62*h(i+f*31.)-.10*sin(c.w*.16+i*2.3)+m.y;s=max(s,smoothstep(0.,.10,(r-l)*(1.1+f*.3)-e*.62)*(1.-f*.22));}
 vec3 o=mix(b,a,smoothstep(.05,.95,r));o=mix(o,vec3(.015,.0,.02),s);gl_FragColor=vec4(o,1.)*m.x;}`);
// painted light, twelve pictures to a sheet, brightness only (a quarter of the memory). between two pictures the first one goes on growing into the size of the
// second while the second comes out of the size of the first, and both are stirred a little: so it runs instead of jumping from picture to picture
const LUMT=i=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.LUMINANCE,gl.LUMINANCE,gl.UNSIGNED_BYTE,i);for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);curT=null;return t};
const pLum=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D t;uniform vec4 fa,sc;uniform vec4 m;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float g(vec2 c,vec2 p){vec2 w=step(vec2(.004),p)*step(p,vec2(.996));return texture2D(t,(c+clamp(p,.004,.996))*vec2(.25,.33333)).r*w.x*w.y;}
void main(){vec2 o=vec2(m.w,.5),p=v-o,j=(vec2(n(v*6.+vec2(m.y,-m.y)),n(v*6.+vec2(-m.y,m.y+9.)))-.5)*m.z;float f=m.x;
 float A=g(fa.xy,p/mix(vec2(1.),sc.xy,f)+o+j*f),B=g(fa.zw,p/mix(sc.zw,vec2(1.),f)+o-j*(1.-f)),L=mix(A,B,f*f*(3.-2.*f));
 vec3 c=mix(k.rgb*(.75+.5*L),vec3(1.,.985,.95),smoothstep(.45,.95,L));float a=min(1.,L*1.25)*k.a;gl_FragColor=vec4(c*a,a*.72);}`);
// how far each picture of the fan reaches, sideways and up
const FANR=[[277,104],[541,106],[626,208],[653,261],[743,347],[772,365],[772,365],[790,368],[800,372],[800,372],[800,372],[800,372]];
function lumq(n,x,y,w,h,rot,q,c,a,o={}){const T=BX.T[n];if(!T||a<.02)return;const N=o.loop||12,b=o.at||0,i=Math.floor(q),A=b+(o.loop?i%N:Math.min(i,(o.n||N)-1)),B=b+(o.loop?(i+1)%N:Math.min(i+1,(o.n||N)-1)),s=o.r?[o.r[B][0]/o.r[A][0],o.r[B][1]/o.r[A][1]]:o.g?[o.g,o.g]:[1,1];flush();vquad(x,y,w,h,rot,a);for(let i=0;i<4;i++)for(let j=0;j<3;j++)vD[i*8+4+j]=c[j];
 const U=pLum.U;gl.useProgram(pLum.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,T.t);gl.uniform1i(U.t,0);gl.uniform4f(U.fa,A%4,A>>2,B%4,B>>2);gl.uniform4f(U.sc,s[0],s[1],1/s[0],1/s[1]);gl.uniform4f(U.m,q-i,o.tm||0,o.stir??.03,o.ox??.5);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
const KX={K:null,B:[],V:[],O:[],
 // whoever has just come back sits in a ball of light for as long as nothing can touch them, and it cracks open the moment that ends
 orbs(){for(const f of G.f){const s=(f.sc||1)*Math.max(1,(f.c.H||560)/560),c=this.rgb(BR.COL[f.side]).map(v=>.35+.65*v),x=mix(f.ox??f.x,f.x,BR.al_),y=GY-mix(f.oy??f.y,f.y,BR.al_)-(f.c.H||560)*(f.sc||1)*.5,on=f.sv_>0&&f.inv>0&&!f.gone&&!f.out&&!f.dead;
   if(on){const o=this.O[f.side]||(this.O[f.side]={t:G.tick});lumq('orb',x,y,960*s,960*s,0,((G.tick-o.t+BR.al_)/16)%5,c,.80*cl((G.tick-o.t)/10),{loop:5,tm:G.tick*.012,stir:.025})}
   else if(this.O[f.side]){this.O[f.side]=0;if(!f.gone&&!f.out&&!f.dead){this.V.push({x,y,t:0,l:26,c,s:1.3*s,pop:1,f});sfx('ice',.4,1.5,x)}}}},
 bursts(){this.orbs();for(const b of this.V){const u=cl(b.t/b.l);if(!b.f.gone){b.x=mix(b.f.ox??b.f.x,b.f.x,BR.al_);b.y=GY-mix(b.f.oy??b.f.y,b.f.y,BR.al_)-(b.f.c.H||560)*(b.f.sc||1)*.5}lumq('orb',b.x,b.y,960*b.s,960*b.s,0,u*4.99,b.c,.9,{at:6,n:6,g:1.12,stir:.01})}},
 rgb:c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)/255),
 pal(f){const c=this.rgb(BR.COL[f.side]);return[c.map(v=>.45+.55*v),c,c.map(v=>v*.35)]},
 // hold the picture on one blow. l = how long, z = how near, red = this one decides it
 hold(x,y,l,z,red){this.K={x,y,t:0,l,z,red}},
 // the pillar comes from (x,y) and shoots towards a
 pillar(x,y,a,f,s=1){this.B.push({x,y,a,s,t:0,l:64,c:this.rgb(BR.COL[f.side]),sd:f.side*3.7+1});const P=this.pal(f);G.shk=Math.max(G.shk,26*s);sfx('explode',.95*s+.05,.8,x);if(s==1)sfx('ko',.55,1.2);rgbF(P[0],.22*s)},
 step(sp){for(const b of this.V)b.t+=sp;if(this.V.length)this.V=this.V.filter(b=>b.t<b.l);for(const b of this.B)b.t+=sp;if(this.B.length)this.B=this.B.filter(b=>b.t<b.l)},
 see(){const K=this.K;if(K&&++K.t>=K.l)this.K=null},
 back(){const K=this.K;if(!K||G.fin)return;const i=cl(K.t/5),o=cl((K.l-K.t)/10),a=(K.red?.94:.58)*i*o*(calm?.6:1);if(a<.02)return;flush();const U=pZ.U,z=CAM.z;gl.useProgram(pZ.p);gl.uniform4f(U.c,.5+(K.x-CAM.x)*z/VW,.5-(K.y-CAM.y)*z/1080,VW/1080,K.t);gl.uniform3fv(U.a,K.red?[.50,.015,.03]:[.03,.12,.42]);gl.uniform3fv(U.b,K.red?(G.br?[1,.24,.10]:[1.5,.42,.16]):[.14,.40,.95]);gl.uniform2f(U.m,a,.55*(1-i)+.9*(1-o));
  if(!this.b){this.b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW)}
  gl.bindBuffer(gl.ARRAY_BUFFER,this.b);gl.enableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null},
 // always from the edge of what can be seen, so it is never missed
 front(){this.bursts();if(!this.B.length)return;const z=CAM.z,W=VW/2/z,H=540/z;for(const b of this.B){const x=cl(b.x,CAM.x-W,CAM.x+W),y=cl(b.y,CAM.y-H,CAM.y+H),L=2100*b.s/Math.max(z,.5),u=cl(b.t/b.l),q=u<.34?5*(1-(1-u/.34)**1.7):5+(u-.34)/.66*5.99;lumq('fan',x+Math.cos(b.a)*L*.485,y+Math.sin(b.a)*L*.485,L,L*.92,b.a,q,b.c.map(v=>.25+.75*v),1,{r:FANR,ox:0,tm:b.t*.05+b.sd,stir:.05})}},
 // ---- the way out. every phone works out the same one: k = b over the side, s = up into the sky, f = has fallen already
 leave(f){const n=f.dd_;if(f.kw=='x'){/* one touch decides: out of the picture, spinning, and the fire comes back in */const D=f.kd_;if(n==1){f.vx=D*Math.max(84,(5900-f.x*D)/58);f.vy=20}f.x+=f.vx;f.y+=f.vy;f.vy-=.5;f.rot-=D*.34;if(n%2)smoke(f.x,GY-f.y-250,1,130,this.pal(f)[1],.32,2);if(Math.abs(f.x)<5800&&n<110)return 0;this.pillar(f.x,GY-f.y-200,D>0?Math.PI-.12:.12,f);return 1}if(f.kw=='f'||f.y<BR.LOW)return 1;
  // on the floor, at rest: a breath, then the body blinks, thinner every time, and is gone
  if(f.st=='down'&&f.gr&&!f.bn)f.kb_=(f.kb_||0)+1;const t=(f.kb_||0)-20;if(t>0){const u=t/56;f.alpha=cl((1-u)*(.62+.38*Math.cos(u*u*26+u*14)))}return t>=56||n>=230?1:0}};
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
BR.ko=(old=>function(a,d,dir){const L=G.f.filter(f=>f.lives>0).length,last=L<3&&d.lives<2&&G.phase=='fight',fell=d.y<-900;old.call(this,a,d,dir);d.kd_=dir||(a!==d?sgn(d.x-a.x):0)||1;d.kw=fell?'f':WHL.is('one')?'x':'b';d.kb_=0;d.pb_=d.pe_=0;d.alpha=1;d.vx=d.kd_*25;d.vy=23;d.rot=0;poseOf(d);if(!fell){G.zz=last?46:13;KX.hold(d.x,GY-d.y-300,last?62:24,last?1.55:1.05,true)}else if(last)KX.hold(cl(d.x,-2600,2600),GY-200,40,.8,1)})(BR.ko);
BR.fall=(old=>function(f){const x=f.x;old.call(this,f);if(Math.abs(x)>=5800)KX.pillar(x,GY-f.y-200,x>0?Math.PI-.12:.12,f,f.dead?1:.75);else KX.pillar(x,GY+2400,-Math.PI/2-cl(x/9000,-.3,.3),f,f.dead?1:.75)})(BR.fall);
hurt=(old=>(a,d,h,hx,hy,o={})=>{const r=old(a,d,h,hx,hy,o);if(r=='hit'&&G.br&&/^su/.test(a.mv||'')&&a.zm_!==a.mvId&&!d.dead&&!(G.zz>0)){a.zm_=a.mvId;G.zz=9;KX.hold((a.x+d.x)/2,GY-d.y-300,20,.98,0)}return r})(hurt);
ko=(old=>(a,d,dir)=>{old(a,d,dir);if(!G.br&&G.phase=='ko'&&G.last&&G.mode!='sim'){poseOf(d);KX.hold(d.x,GY-330,44,0,1)}})(ko);
newGame=(old=>o=>{KX.K=null;KX.B=[];KX.V=[];KX.O=[];old(o)})(newGame);
// in a brawl nothing but the pose is shown while everybody waits: .7 s for the first, .4 s for one right after it
trySuper=(old=>f=>{const r=old(f);if(r&&G.br&&G.cine&&G.cine.type=='cut'){G.cine.d=G.tick-(G.lcu??-999)<240?24:42;G.lcu=G.tick}return r})(trySuper);
