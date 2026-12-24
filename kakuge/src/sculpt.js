// ---------- the sculpted effects of the other nine: one still picture (or three steps of one) each, kept in motion here. they keep their own colours
const FXS=['yb','ys1','ys2','ys3','rn','rc1','rc2','rc3','pb','pt1','pt2','pt3','oc','or','ey','eu','is','ib','ar','as1','as2','as3','mb','mt1','mt2','mt3','nh1','nh2','nh3','nh4','nh5'];
// size of each piece on its sheet, so the steps of one thing keep one scale
const FXD={ys1:[564,286],ys2:[742,547],ys3:[810,725],rc1:[700,680],rc2:[753,692],rc3:[934,730],pt1:[296,600],pt2:[491,758],pt3:[725,788],as1:[809,270],as2:[850,477],as3:[902,696],mt1:[433,413],mt2:[602,724],mt3:[591,646],nh1:[480,461],nh2:[440,434],nh3:[430,399],nh4:[387,403],nh5:[498,257]};
// 0 stiff with a glint running over it, 1 a ring turning in its own plane (fa: half axes and tilt), 2 a long beam rushing right. hf cuts a ring into the half behind (-1) and in front (1)
const pSC=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D t;uniform vec4 fa;uniform vec4 fr;
void main(){vec2 p=v;float T=fr.x,m=fr.y;vec4 c=vec4(0.);
 if(m<.5){c=texture2D(t,p);float g=fract(T*1.1)*2.2-.6;c.rgb+=c.a*.34*smoothstep(.16,0.,abs(p.x+p.y*.35-g));}
 else if(m<1.5){float S=fa.w,cs=cos(fa.z),sn=sin(fa.z);vec2 d=(p-.5)*vec2(S,1.);d=vec2(d.x*cs+d.y*sn,d.y*cs-d.x*sn);if(d.y*fr.z<0.)discard;vec2 e=d/fa.xy;float r=length(e),a=atan(e.y,e.x);
  for(int i=0;i<2;i++){float f=fract(T*1.5+float(i)*.5),b=a-(f-.5)*1.3;vec2 q=vec2(cos(b),sin(b))*r*fa.xy;q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs)/vec2(S,1.)+.5;c+=texture2D(t,clamp(q,0.,1.))*(1.-abs(f+f-1.));}}
 else{float S=fr.w,X=p.x*S,z=(X-.25)-T*2.6,u=.28+.42*abs(fract(z/.84)*2.-1.);c=texture2D(t,vec2(u,p.y));c=mix(texture2D(t,vec2(min(X,.45),p.y)),c,smoothstep(.17,.27,X));float Y=S-X;c=mix(texture2D(t,vec2(1.-min(Y,.45),p.y)),c,smoothstep(.20,.30,Y));}
 if(c.a<.004)discard;gl_FragColor=c*k.a;}`);
function sculpt(n,x,y,w,h,rot,m,a=1,o={}){const S=SHT[n];if(!S||a<.01||Math.abs(w)<2||h<2)return;flush();const U=pSC.U,A=o.fa||[0,0,0,1];vquad(x,y,w,h,rot,Math.min(1,a));gl.useProgram(pSC.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.t);gl.uniform1i(U.t,0);gl.uniform4f(U.fa,...A);gl.uniform4f(U.fr,(o.t??G.tick/60)%600,m,o.hf||0,o.S||1);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
const fxp=(n,x,y,w,h,r=0,a=1)=>{if(SHT[n]&&a>.01)quad(SHT[n].t,x,y,w,h,r,0,0,1,1,1,1,1,a,0)};
// one step standing on the ground: K = game size of one sheet pixel, g = how far it is out
const stand=(n,x,foot,K,g,a,fl,sq=.82)=>{const[w,h]=FXD[n],H=h*K*g;fxp(n,x,foot-H/2,w*K*sq*(1+.12*(1-g))*(fl?-1:1),H,0,a)};
// out of the ground in three steps, stays, and goes back the same way
function burstUp(p,u,l,H,x,fl){const K=H/FXD[p+'3'][1],e=l-u,f=GY+34;if(u<3)stand(p+'1',x,f,K,.55+.45*u/3,1,fl);else if(u<6)stand(p+'2',x,f,K,.72+.28*(u-3)/3,1,fl);else if(e>12)stand(p+'3',x,f,K,u<10?.80+.28*Math.sin((u-6)/4*1.9):1.0,1,fl);else if(e>6)stand(p+'2',x,f,K,cl(e/12+.1),1,fl);else stand(p+'1',x,f,K,cl(e/6),cl(e/3),fl)}
// the ball of gravity: its ring tumbles round it
function holeBall(x,y,w,a,tm){const q=(1-Math.cos(tm*3.2))*2,i=Math.min(3,Math.floor(q)),f=q-i,z=w/430;for(const[j,b]of[[i,1],[i+1,ss(.25,.75,f)]]){const n='nh'+(j+1),[W,H]=FXD[n];if(j==i&&f>.75)continue;fxp(n,x,y,W*z,H*z,j?0:-tm*2.2,a*b)}}
const RG={or:[.60,.40,-.52,1105/894],ar:[.80,.36,.12,992/541]};
const turnRing=(n,x,y,w,h,hf,a,o)=>sculpt(n,x,y,w,h,0,1,a,{fa:RG[n],hf,...o});
// anything that lives a short while: fn(e,u) paints it. both = once behind the fighters, once in front
const fxl=(l,fn,o)=>{if(VF.length>18)VF.shift();VF.push({m:0,x:0,y:0,w:1,h:1,l,pal:PAL.white,t:0,rot:0,sd:0,a:1,back:false,dl:0,fn,...o})},fx2=(l,fn)=>{fxl(l,(e,u)=>fn(e,u,-1),{back:true});fxl(l,(e,u)=>fn(e,u,1))};
woolBall=(R0=>(x,y,R,a,pal)=>{if(R<4)return;if(!SHT.ey)return R0(x,y,R,a,pal);cellQ(GLOW,x,GY+4,R*2.3,R*.42,0,0,0,0,.6*cl(1.6-(GY-y)/(R*3)),0);fxp('ey',x,y,R*2.36,R*2.42,a)})(woolBall);
hDraw=(old=>p=>{const y=GY-p.y,a=G.f[p.own],s=sgn(p.vx||p.vv)||1,u=p.t+AL-(p.dl||0);if(a.c.sh&&p.kind!='kball')return old(p);switch(p.kind){
 case'blade':{const g=.6+.4*cl(p.t/5);return flame('mb',p.x-s*60,y,s*470*g,388*g,0,1,PAL.fire,1,p.t/60+.2)}
 case'ice':{const r=Math.atan2(-p.vy,Math.abs(p.vx))*s,g=.6+.4*cl(p.t/4);return sculpt('is',p.x-s*80*Math.cos(r),y-s*80*Math.sin(r),s*440*g,112*g,r,0)}
 case'yarn':strand(a.x+a.face*150,GY-a.y-430,p.x,y,7);return woolBall(p.x,y,46,p.t*.3);
 case'roll':return woolBall(p.x,y,112*cl(p.t/5),p.t*.2*sgn(p.vx));
 case'rock':if(u>=0)burstUp('as',u,44,p.big?760:560,p.x,p.x%3>1.5);return;
 case'moon':{const g=.55+.45*cl(p.t/5);return sculpt('oc',p.x-s*60,y,-s*560*g,650*g,-s*.16,0,cl(((p.life||90)-p.t)/6))}
 case'needle':{const w=u<0?cl(p.t/6):1,r=u<0?(1-cl(p.t/8))*6:0;const z=w*(u<0?.5:.5+.5*cl(u/5));return sculpt('rn',p.x-s*50*z,y,s*350*z,136*z,r,0)}
 case'tick':{const D=340;if(u<0){const g=cl(p.t/6)*(1+.03*Math.sin(p.t*.6));return fxp('rc1',p.x,y,D*g,D*.97*g,0,.95)}const K=D/700;if(u<4)return fxp('rc2',p.x,y,753*K*1.08,692*K*1.08);const z=1.1+(u-4)*.07;return fxp('rc3',p.x,y,934*K*z,730*K*z,0,cl((15-u)/8))}
 case'ball':{const z=1+.05*Math.sin(p.t*1.3),q=(p.t>>2)*2.1;cellQ(GLOW,p.x,GY+4,420,70,0,...PAL.volt[1],.4,1);return fxp('pb',p.x,y,350*z,345*z,q+p.t*.03)}
 case'strike':if(u<0)return old(p);{const H=p.big?1360:1120,K=H/788;return fxp(u<2?'pt2':'pt3',p.x,GY+34-H/2,(u<2?491:725)*K*(p.big?.86:.58)*(p.x%2>1?-1:1),H,0,cl((13-u)/8))}
 case'spine':if(u>=0)burstUp('ys',u,40,p.big?980:690,p.x,p.x%3>1.5);return}
 old(p)})(hDraw);
hPj=(old=>(p,a,d,pal,Y)=>{const w=p.dead,h=old(p,a,d,pal,Y);if(p.kind=='kball'&&p.dead&&!w){const x=p.x,y=GY-p.y,R=p.r;fxl(26,(e,u)=>{const z=R*(2.3+1.9*(1-(1-u)**3));fxp('eu',x,y+u*u*120,z,z*1.03,u*.5,cl((1-u)*2))})}return h})(hPj);
// the wave under たいせい's foot, and the full circle of こうしろう's blade
{hAtk=(old=>(f,o)=>{old(f,o);if(f.ch=='a'&&!f.c.sh&&f.mv=='s1'&&f.t==19){const x=f.x+f.face*150;fx2(30,(e,u,hf)=>{const g=1-(1-u)**2.2,w=320+1150*g;turnRing('ar',x,GY+2,w,w*.24,hf,cl((1-u)*1.8),{t:e.t/90})})}})(hAtk);
 const k=MV.o.s3,f1=k.fx;k.fx=(f,o,t,X,Y,F,q,...z)=>{const n=VF.length;f1(f,o,t,X,Y,F,q,...z);if((t==4||t==11)&&!f.c.sh){VF=VF.filter((e,i)=>i<n||e.m!=VM.slash);const y=GY-(t==4?250:330);fx2(15,(e,u,hf)=>{const g=.55+.45*(1-(1-cl(u*2))**3);turnRing('or',f.x,y-f.y,(t==4?1:-1)*F*900*g,430*g,hf,cl((1-u)*2.4),{t:e.t/24})})}}}
