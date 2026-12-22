// ---------- volumetric effects: every big flame, blast, crystal and slash is computed from flowing noise, not from pasted pictures
const VM={swirl:0,blast:1,shock:2,jet:3,comet:4,hole:5,crystal:6,rock:7,slash:8,storm:9};
const VPR=HP+`varying vec2 v;varying vec4 k;uniform sampler2D nz;uniform float tm,u,al,sd,as;uniform vec3 p0,p1,p2;
vec4 T(vec2 q){return texture2D(nz,q);}
vec3 ramp(float h){vec3 c=mix(p2*.35,p1,smoothstep(.08,.45,h));c=mix(c,p0,smoothstep(.42,.78,h));return mix(c,vec3(1.,.97,.88),smoothstep(.95,1.5,h)*.55);}
void main(){vec2 p=v*2.-1.;float Y=1.-v.y;vec4 o=vec4(0.);
`;
const VSRC=[
// fire tornado: two walls of a spinning cylinder
`float gr=smoothstep(0.,.14,u)*smoothstep(1.,.86,u),w=mix(.26,.92,pow(Y,1.15))*(.55+.45*gr),x=p.x+.09*sin(Y*5.-tm*5.)*Y+(T(vec2(.2+sd,Y*.55-tm*.55)).r-.5)*.5*(.15+Y),q=x/w;if(abs(q)<1.){float a=asin(q)*.3183,ed=sqrt(1.-q*q);
 vec2 f=vec2(a+tm*1.15+Y*.55,Y*.75-tm*.85+sd),b=vec2(-a+tm*1.15+Y*.55+.5,Y*.75-tm*.85+sd);float w1=T(f*vec2(.5,.45)).g*.35;
 float n=T(f*vec2(1.,.8)+w1).r*.62+T(f*vec2(2.,1.7)+w1).b*.5,m=T(b*vec2(1.,.8)+w1).r*.62+T(b*vec2(2.,1.7)).b*.5;
 float d=smoothstep(.42,.86,n+(1.-ed)*.22),e=smoothstep(.5,.9,m)*.6,fd=smoothstep(1.,.55,Y+n*.3)*smoothstep(.10,.55,ed+(n-.5)*1.1);
 float h=n*1.05-.12+(1.-Y)*.22;o=vec4(ramp(h)*d+ramp(m*.75)*e*(1.-d),d*.8+e*.35)*fd*gr;}o.rgb+=p1*exp(-abs(x/w)*2.6)*.16*gr*(1.-Y);`,
// blast: a fireball that cools into smoke
`float r=length(p),R=1.-pow(1.-u,3.),g=atan(p.y,p.x);vec2 q=p/(.35+R*.9);float n=T(p*.62/(.55+R*.6)+sd).r,m=T(q*1.1+sd*1.7-vec2(0.,u*.25)+n*.18).g;float d=r-R*.86+(1.-n)*.70*(.35+R*.65)-.14+(m-.5)*.34;
 float body=smoothstep(.07,-.10,d),er=smoothstep(u*1.25-.30,u*1.25+.05,m*.75+n*.35);body*=er;float ht=(1.-u*1.25)*1.25+(m-.5)*1.1-d*.55-r*.25;vec3 fc=ramp(ht),sm=vec3(.075,.065,.07)*(.6+m)+p1*.05;float hot=smoothstep(.02,.42,ht);
 float a=body*smoothstep(1.,.55,u);o=vec4(mix(sm,fc,hot)*a,a*mix(.72,.86,hot));o.rgb+=p1*exp(-r*r*5.)*pow(1.-u,3.)*.35;`,
// shock: thin torn ring
`float r=length(p),g=atan(p.y,p.x)*.1592,R=.93*(1.-pow(1.-u,2.6)),n=T(vec2(g*3.+sd,r*.35-u*.4)).r,d=(r-R)/(.035+.10*u);float a=exp(-d*d)*(1.-u)*smoothstep(.22,.62,n+.22*(1.-u));float tr=smoothstep(R,R-.42,r)*0.+smoothstep(R-.40,R,r)*step(r,R)*(1.-u)*(1.-u)*n*.55;o=vec4(mix(p1,vec3(1.),a*.65)*a+p1*tr,a*.35)*smoothstep(1.,.95,r);`,
// jet: a burning stream, head on the right
`float x=v.x,w=mix(.18,.95,pow(x,.7))*(1.-.35*smoothstep(.85,1.,x));float n=T(vec2(x*.75-tm*1.9+sd,p.y*.28+sd)).r,m=T(vec2(x*1.5-tm*2.9,p.y*.55+n*.2)).g;float d=abs(p.y)/w+(1.-x)*.62-n*.78-m*.24+.30;float a=smoothstep(.52,.05,d)*smoothstep(1.,.93,x)*(1.-u);o=vec4(ramp(1.05-d*1.15+m*.2)*a,a*.72);`,
// comet: burning core with a tail
`vec2 q=vec2((p.x-.42)*1.55,p.y*1.18);float bk=max(0.,-q.x),n=T(vec2(p.x*.36-tm*1.4+sd,p.y*.34)).r,m=T(vec2(p.x*.8-tm*2.3,p.y*.7+n*.2)).g;float r=length(vec2(q.x>0.?q.x:q.x*.36,q.y*(1.+bk*.35)));float d=r-.40-(n-.45)*(.35+bk*.75)-(m-.5)*.22;float a=smoothstep(.10,-.12,d);o=vec4(ramp(.95-r*.9+(m-.4)*.7+(q.x>-.2?.18:0.))*a,a*.85);o.rgb+=p1*exp(-dot(q,q)*2.2)*.55;`,
// hole: black core, spinning disc of light
`float r=length(p),g=atan(p.y,p.x)*.1592,s=g+.32/(r+.18)-tm*.55,n=T(vec2(s*2.+sd,r*.6-tm*.12)).r,m=T(vec2(s*4.,r*1.3)).g;float disc=smoothstep(.34,.42,r)*smoothstep(.98,.45,r)*smoothstep(.34,.85,n*.8+m*.45+(.6-r)*.4);float rim=exp(-pow((r-.375)*26.,2.));float core=smoothstep(.40,.34,r);o=vec4(ramp(n*.9+m*.3-r*.35+.1)*disc+mix(p0,vec3(1.),.6)*rim,max(core,disc*.7));o.rgb+=p1*exp(-r*3.4)*.25*(1.-core);`,
// crystal
`float hh=Y,w=hh<.42?mix(.66,1.,hh/.42):hh<.72?mix(1.,.80,(hh-.42)/.30):.80*(1.-hh)/.28,q=p.x/max(w,.001);if(abs(q)<1.){float f=q<-.38?0.:q<.34?1.:2.;float sh=f<.5?.36:f<1.5?.80:.52;vec2 z=vec2(q*.32+sd,hh*as*.35+f*.37);float n=T(z).r,c=T(z*2.3).b,cr=smoothstep(.055,.0,abs(n-.5))*.55;
 float eg=exp(-pow((q+.38)*26.,2.))+exp(-pow((q-.34)*26.,2.))+exp(-(1.-abs(q))*16.)*.4;vec3 cc=mix(p2*1.1,p1,sh+.25*(c-.5)+hh*.25);cc=mix(cc,p0,(f>.5&&f<1.5?.30:.05)+cr*.6);cc+=vec3(1.)*(eg*.45+smoothstep(.72,.95,c)*.22*(f==1.?1.:.4));cc*=mix(.55,1.1,smoothstep(0.,.5,hh));float a=smoothstep(1.,.95,abs(q))*smoothstep(0.,.16,hh+(n-.5)*.16);o=vec4(cc*a,a*.90);}`,
// rock with glowing cracks
`float hh=Y,n0=T(vec2(hh*.30+sd,.3)).r-.5,w=(hh<.62?mix(1.,.80,hh/.62):.80*(1.-hh)/.38)+n0*.30*(1.-hh),q=p.x/max(w,.001);if(abs(q)<1.){float f=q<-.30+n0*.5?0.:q<.38?1.:2.;float sh=f<.5?.85:f<1.5?.55:.24;vec2 z=vec2(p.x*.30+sd,hh*as*.30);float n=T(z).r,m=T(z*3.1).b,cr=smoothstep(.045,.0,abs(T(z*.8+.3).g-.5));vec3 cc=vec3(.42,.36,.33)*(sh*(.45+n*.75)+m*.22-.06);cc*=mix(.35,1.,smoothstep(0.,.4,hh));cc+=ramp(.75)*cr*(1.-hh)*1.2*(1.-u);float a=smoothstep(1.,.96,abs(q));o=vec4(cc*a,a);}`,
// slash: crescent, bright at the leading edge, tail torn by noise
`float r=length(p),g=(atan(p.y,p.x)+1.45)/2.9;if(g>0.&&g<1.){float th=.30*sin(g*3.1416)+.02,q=(r-(.93-th))/th,n=T(vec2(r*2.1+sd,g*.42-tm*.25)).r,m=T(vec2(r*5.,g*.7)).b;float a=smoothstep(0.,.55,q)*smoothstep(1.,.93,q)*pow(g,.9)*smoothstep(1.,.90,g);a*=smoothstep(u*1.2-.25,u*1.2+.12,n*.8+g*.35)*(.55+.6*m);float eg=smoothstep(.72,.95,q);a*=1.-u*u;o=vec4(ramp(.35+q*.45+eg*.35)*a,a*.45);}`,
// storm: the sky behind a super
`float r=length(p*vec2(1.,.62)),g=atan(p.y*.62,p.x)*.1592,s=g+.10/(r+.2)-tm*.045;float n=T(vec2(s*2.,r*.35-tm*.05+sd)).r,m=T(vec2(s*5.,r*.55-tm*.13)).g,h=n*.75+m*.45;vec3 c=mix(vec3(.012,.008,.02),p2*.42,smoothstep(.35,.75,h));c+=p1*smoothstep(.62,.95,h)*.42+p1*exp(-r*2.6)*.35;o=vec4(c,.93);`];
const VPG=[];let NZ;const vProg=i=>VPG[i]||(VPG[i]=prog(VSH,VPR+VSRC[i]+'gl_FragColor=o*al;}'));
function buildNoise(){const N=256,D=new Uint8Array(N*N*4),fb=(per,oct,rid)=>{const F=new Float32Array(N*N);let am=1,sum=0;for(let o=0;o<oct;o++){const n=per<<o;if(n>128)break;const G=new Float32Array(n*n).map(Math.random);for(let y=0;y<N;y++){const v=y/N*n,b=v|0,g=v-b,k=g*g*(3-2*g),b1=(b+1)%n;for(let x=0;x<N;x++){const u=x/N*n,a=u|0,e=u-a,s=e*e*(3-2*e),a1=(a+1)%n;let q=(G[b*n+a]*(1-s)+G[b*n+a1]*s)*(1-k)+(G[b1*n+a]*(1-s)+G[b1*n+a1]*s)*k;if(rid)q=1-Math.abs(q*2-1);F[y*N+x]+=q*am}}sum+=am;am*=.55}let lo=9,hi=-9;for(const q of F){if(q<lo)lo=q;if(q>hi)hi=q}return F.map(q=>(q-lo)/(hi-lo))};
 [fb(4,6),fb(6,5),fb(10,4,1),fb(24,3)].forEach((F,c)=>{for(let i=0;i<N*N;i++)D[i*4+c]=F[i]*255});NZ=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,NZ);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,D);gl.generateMipmap(gl.TEXTURE_2D);for(const a of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,a,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);for(let i=0;i<VSRC.length;i++)vProg(i)}
const vB=gl.createBuffer(),vD=new Float32Array(32);
// one effect, centre x,y. fy flips upside down through a negative height
function drawV(m,x,y,w,h,rot,u,pal,a=1,sd=0,tm=G.tick/60){if(a<=.01)return;flush();const P_=vProg(m),U=P_.U,c=Math.cos(rot)*.5,s=Math.sin(rot)*.5,ax=c*w,ay=s*w,bx=-s*h,by=c*h;let o=0;for(const[i,j]of[[-1,-1],[1,-1],[-1,1],[1,1]]){vD.set([x+i*ax+j*bx,y+i*ay+j*by,(i+1)/2,(j+1)/2,1,1,1,1],o);o+=8}
 gl.useProgram(P_.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,NZ);gl.uniform1i(U.nz,0);gl.uniform1f(U.tm,tm%500);gl.uniform1f(U.u,u);gl.uniform1f(U.al,a);gl.uniform1f(U.sd,sd);gl.uniform1f(U.as,Math.abs(h/w));gl.uniform3fv(U.p0,pal[0]);gl.uniform3fv(U.p1,pal[1]);gl.uniform3fv(U.p2,pal[2]);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(const i of[0,1,2])gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
let VF=[];function vfx(m,x,y,w,h,l,pal,o){const mx=Q.parts>.5?16:10;if(VF.length>=mx)VF.shift();VF.push({m:VM[m],x,y,w,h,l,pal,t:0,rot:0,sd:Math.random(),a:1,back:false,dl:0,...o})}
const boom=(x,y,r,pal,l=34,o)=>vfx('blast',x,y,r*2,r*2,l,pal,o);
// crystals and rocks grow, stand, then sink
function spikes(kind,x,n,H,pal,l=60,o={}){for(let i=0;i<n;i++){const k=n>1?i/(n-1)*2-1:0,h=H*(1-.45*Math.abs(k))*rnd(.8,1.1);vfx(kind,x+k*(o.sp||160),GY+24,h*.25,h,l,pal,{grow:1,rot:k*.42,dl:Math.round(Math.abs(k)*7),back:i%2==1})}}
function stepV(sp){for(const e of VF){if(e.dl>0){e.dl-=sp;continue}e.t+=sp;if(e.vx)e.x+=e.vx*sp;if(e.vy)e.y+=e.vy*sp;if(e.f){e.x=e.f.x+e.f.face*(e.ox||0);e.y=GY-e.f.y-(e.oy||0)}}VF=VF.filter(e=>e.t<e.l)}
function drawVF(back){for(const e of VF){if(e.back!=back||e.dl>0)continue;const u=e.t/e.l;if(e.grow){const g=ss(0,5,e.t)*(1-ss(e.l*.72,e.l,e.t));if(g<.02)continue;const h=e.h*g;drawV(e.m,e.x+Math.sin(e.rot)*h/2,e.y-Math.cos(e.rot)*h/2,e.w,h,e.rot,u,e.pal,1,e.sd)}else drawV(e.m,e.x,e.y,e.w,e.h,e.rot,u,e.pal,e.a,e.sd,e.t/60+e.sd*9)}}
// a rush of flame along the ground or through the air
const jet=(x,y,f,L,H,pal,l=14,o)=>vfx('jet',x-f*L*.32,y,f*L,H,l,pal,o);
