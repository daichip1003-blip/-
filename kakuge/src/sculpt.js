// ---------- the sculpted effects of the other nine: one still picture (or three steps of one) each, kept in motion here. they keep their own colours
const FXS=['yb','ys1','ys2','ys3','rn','rc1','rc2','rc3','pb','pt1','pt2','pt3','oc','or','ey','eu','is','ib','ar','as1','as2','as3','mb','mt1','mt2','mt3','nh1','nh2','nh3','nh4','nh5','ac'];
// size of each piece on its sheet, so the steps of one thing keep one scale
const FXD={ger:[760,643],scr:[760,704],fcb:[300,416],fcf:[360,501],fbx:[522,705],fbo:[700,665],fdv:[400,389],ffn:[380,278],fst:[373,48],zon:[344,298],zra:[410,337],zst:[482,268],zhb:[519,378],ys1:[564,286],ys2:[742,547],ys3:[810,725],rc1:[700,680],rc2:[753,692],rc3:[934,730],pt1:[296,600],pt2:[491,758],pt3:[725,788],as1:[809,270],as2:[850,477],as3:[902,696],mt1:[433,413],mt2:[602,724],mt3:[591,646],nh1:[480,461],nh2:[440,434],nh3:[430,399],nh4:[387,403],nh5:[498,257],hc1:[714,454],hc2:[701,548],hc3:[686,564],hc4:[659,601],hc5:[774,425],hc6:[671,635],ht1:[642,404],ht2:[776,423],ht3:[412,483],ht4:[641,577],ht5:[419,736],ht6:[764,651],uf1:[685,660],uf2:[656,648],uf3:[676,657],uf4:[774,635],uf5:[679,603],uf6:[583,713],ds1:[608,616],ds2:[655,698],ds3:[715,524],ds4:[703,678],ds5:[737,535],ds6:[596,705],kk:[722,449],km:[647,613],tr1:[823,414],tr2:[701,344],em:[524,666],ew:[779,554],os:[746,217],ob:[249,721],rd:[674,610],rw:[499,663],yx:[692,664],ac:[686,456],mb:[339,281],lho:[721,519],lhg:[678,463],lar:[620,262],lba:[760,487],ldr:[340,299],vgp:[663,700],vkw:[734,410],vog:[568,722],vtp:[560,219],vvl:[384,560],vtm:[472,520],xsq:[419,420],xpr:[460,294],xco:[233,480],vn1:[220,260],vn2:[280,258],vgc:[228,410],vsw:[364,354],vst:[454,235],vrg:[445,194],xcp:[261,451],xtr:[300,282],wbt:[330,196],wiw:[420,138],wta:[440,269],wka:[500,229],wmg:[640,341],wsh:[593,401],wwh:[420,974]};
// these belong to one fighter and are only on the graphics card while they are
const FXC={F:['fcb','fcf','fbx','fbo','fdv','ffn','fst'],Z:['zon','zra','zst','zhb'],H:['hc1','hc2','hc3','hc4','hc5','hc6'],B:['ht1','ht2','ht3'],U:['uf2','uf3','uf4','uf5','uf6'],D:['ds1','ds2','ds3','ds4','ds5','ds6'],k:['kk','km'],p:['tr1','tr2'],e:['em','ew'],o:['os'],r:['rd','rw'],y:['yx'],L:['ger','lho','lhg','lar','lba','ldr'],V:['scr','vgp','vkw','vog','vtp','vvl','vtm','vn1','vn2','vgc','vsw','vst','vrg'],X:['xsq','xpr','xco','xcp','xtr'],W:['wbt','wiw','wta','wka','wmg','wsh','wwh']};
// the pictures of the supers ひでいち borrows: against a shadow their owner is not here to bring them
const LFX=['kk','os','tr1','tr2','rd','rw'],fxOf=c=>[...(FXC[c]||[]),...(c=='y'?LFX:[])];
// 0 stiff with a glint running over it, 1 a ring turning in its own plane (fa: half axes and tilt), 2 a long beam rushing right. hf cuts a ring into the half behind (-1) and in front (1)
const pSC=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D t;uniform vec4 fa;uniform vec4 fr;
float h2(vec2 q){return fract(sin(dot(q,vec2(41.3,289.1)))*437.58);}float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec2 p=v;float T=fr.x,m=fr.y;vec4 c=vec4(0.);
 if(m<.5){c=texture2D(t,p);float g=fract(T*1.1)*2.2-.6;c.rgb+=c.a*.34*smoothstep(.16,0.,abs(p.x+p.y*.35-g));}
 else if(m<1.5){float S=fa.w,cs=cos(fa.z),sn=sin(fa.z);vec2 d=(p-.5)*vec2(S,1.);d=vec2(d.x*cs+d.y*sn,d.y*cs-d.x*sn);if(d.y*fr.z<0.)discard;vec2 e=d/fa.xy;float r=length(e),a=atan(e.y,e.x);
  for(int i=0;i<2;i++){float f=fract(T*1.5+float(i)*.5),b=a-(f-.5)*1.3;vec2 q=vec2(cos(b),sin(b))*r*fa.xy;q=vec2(q.x*cs-q.y*sn,q.x*sn+q.y*cs)/vec2(S,1.)+.5;vec2 o=min(q,1.-q);c+=texture2D(t,clamp(q,0.,1.))*(1.-abs(f+f-1.))*smoothstep(0.,.06,min(o.x,o.y));}vec2 z=min(p,1.-p);c*=smoothstep(0.,.05,min(z.x,z.y));}
 else if(m>3.5){vec2 q=p-.5;bool R=fa.z>.5;float s=R?.5+atan(q.y,fa.w>.5?-q.x:q.x)/6.2832:p.x;for(int i=0;i<3;i++){float z=(float(i)-1.)*.027;vec2 o=R?vec2(-q.y,q.x)*z*2.6*(fa.w>.5?-1.:1.):vec2(z*1.6,0.);c+=texture2D(t,clamp(p-o,0.,1.))*.3333;}if(c.a<.004)discard;float n=n2(vec2(s*9.,(R?length(q):p.y)*13.)),e=smoothstep(fa.x,fa.x-.10,s)*smoothstep(fa.y-.05,fa.y+.42,s+(n-.5)*.22),l=smoothstep(.16,.0,fa.x-s)*step(s,fa.x);c.rgb+=c.a*l*.45;c*=e;}
 else if(m>2.5){float w4=mod(fr.w,10.);if(w4<1.5)c=texture2D(t,p);else{vec2 g=w4<2.5?vec2(0.,1.):w4<3.5?vec2(1.,0.):vec2(.75,.66);float k=smoothstep(.75,.12,dot(p-.5,g)+.5);vec2 w=vec2(sin(p.y*15.-T*11.),sin(p.x*17.+T*9.))*.012*k;for(int i=0;i<2;i++){float f=fract(T*1.9+float(i)*.5),z=f-.5;c+=texture2D(t,clamp(p+w+g*z*.15*k+vec2(-g.y,g.x)*sin(dot(p,g)*9.+T*7.)*.016*k,0.,1.))*(1.-abs(z+z));}}if(c.a<.004)discard;vec2 q=p-.5;float n=n2(p*7.)*.65+n2(p*17.)*.35,d=dot(fa.zw,fa.zw)>.01?dot(q,fa.zw)+.5:length(q)*1.5,a=fa.x*1.5-d-n*.45,b=n*.42+.58*d-fa.y*1.2+.02;float e=smoothstep(.0,.07,a)*smoothstep(-.02,.05,b),w=max(fa.x<1.?smoothstep(.20,.0,a):0.,fa.y>0.?smoothstep(.10,.0,b)*.6:0.);c.rgb+=c.a*w*fr.z*vec3(.55,.42,.28);if(fr.w>9.&&c.a>.004){float L=dot(c.rgb/c.a,vec3(.40,.45,.15));e*=mix(.50,1.,smoothstep(.18,.62,L));}c*=e;}
 else{float S=fr.w,X=p.x*S,z=(X-.25)-T*2.6,u=.28+.42*abs(fract(z/.84)*2.-1.);c=texture2D(t,vec2(u,p.y));c=mix(texture2D(t,vec2(min(X,.45),p.y)),c,smoothstep(.17,.27,X));float Y=S-X;c=mix(texture2D(t,vec2(1.-min(Y,.45),p.y)),c,smoothstep(.20,.30,Y));}
 if(m<.5||m>2.5&&m<3.5){vec2 b=min(v,1.-v);c*=smoothstep(0.,.04,min(b.x,b.y));}if(c.a<.004)discard;gl_FragColor=c*k.a;}`);
function sculpt(n,x,y,w,h,rot,m,a=1,o={}){const S=SHT[n];if(!S||a<.01||Math.abs(w)<2||h<2)return;flush();const U=pSC.U,A=o.fa||[0,0,0,1];vquad(x,y,w,h,rot,Math.min(1,a));gl.useProgram(pSC.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.t);gl.uniform1i(U.t,0);gl.uniform4f(U.fa,...A);gl.uniform4f(U.fr,(o.t??G.tick/60)%600,m,o.hf||0,o.S||1);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
// i: how far it has grown out (from the middle, or along d), o: how far it has crumbled away. nothing sculpted may simply be there from one moment to the next
// fire is never a still thing: its tongues run away from the root the whole time (2 up, 3 to the left, 4 up and left)
// light, fire and shock let the scene through at their dim edges and stay solid where they burn. things (stone, iron, cloth) stay solid all over
const ENG=new Set(['hc6','uf3','uf5','uf6','ds1','ds2','ds3','ds4','ds6','kk','km','yx','os']);
const FLW={uf6:2,ds6:2,uf4:2,kk:3,km:4};
// a cut is a movement, not a thing: a bright edge runs along it (h) and the tail (q) thins out right behind. ring: along a crescent instead of a line
const fxs=(n,x,y,w,h,r,H,q,ring,a=.88)=>sculpt(n,x,y,w,h,r,4,a,{fa:[H,q,ring?1:0,ring==2?1:0]});
const fxg=(n,x,y,w,h,r,i,o=0,d=[0,0],a=1)=>{if(o>=1||i<=0)return;i>=1&&o<=0&&!FLW[n]&&!ENG.has(n)?fxp(n,x,y,w,h,r,a):sculpt(n,x,y,w,h,r,3,a,{fa:[Math.min(1,i),Math.max(0,o),...d],hf:/^(uf|k|ht6|ds[36]|tr)/.test(n)?1:.12,S:(FLW[n]||1)+(ENG.has(n)?10:0)})};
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
const fxl=(l,fn,o)=>{if(VF.length>18){const i=VF.findIndex(e=>!e.kp);if(i>=0)VF.splice(i,1)}VF.push({m:0,x:0,y:0,w:1,h:1,l,pal:PAL.white,t:0,rot:0,sd:0,a:1,back:false,dl:0,fn,...o})},fx2=(l,fn)=>{fxl(l,(e,u)=>fn(e,u,-1),{back:true});fxl(l,(e,u)=>fn(e,u,1))};
woolBall=(R0=>(x,y,R,a,pal)=>{if(R<4)return;if(!SHT.ey)return R0(x,y,R,a,pal);cellQ(GLOW,x,GY+4,R*2.3,R*.42,0,0,0,0,.6*cl(1.6-(GY-y)/(R*3)),0);fxp('ey',x,y,R*2.36,R*2.42,a)})(woolBall);
hDraw=(old=>p=>{const y=GY-p.y,a=G.f[p.own],s=sgn(p.vx||p.vv)||1,u=p.t+AL-(p.dl||0);if(a.c.sh&&p.kind!='kball')return old(p);switch(p.kind){
 case'blade':{const g=.6+.4*cl(p.t/5);return flame('mb',p.x-s*52,y,s*340*g,281*g,0,1,PAL.fire,1,p.t/60+.2)}
 case'ice':{const r=Math.atan2(-p.vy,Math.abs(p.vx))*s,g=.6+.4*cl(p.t/4);return sculpt('is',p.x-s*80*Math.cos(r),y-s*80*Math.sin(r),s*440*g,112*g,r,0)}
 case'yarn':strand(...palm(a),p.x,y,7);return woolBall(p.x,y,46,p.t*.3);
 case'roll':return woolBall(p.x,y,112*cl(p.t/5),p.t*.2*sgn(p.vx));
 case'rock':if(u>=0)burstUp('as',u,44,p.big?760:560,p.x,p.x%3>1.5);return;
 case'moon':{const g=.55+.45*cl(p.t/5);return sculpt('oc',p.x-s*44,y,-s*330*g,383*g,-s*.16,0,cl(((p.life||90)-p.t)/6))}
 case'needle':{const w=u<0?cl(p.t/6):1,r=u<0?(1-cl(p.t/8))*6:0;const z=w*(u<0?.5:.5+.5*cl(u/5));return sculpt('rn',p.x-s*50*z,y,s*350*z,136*z,r,0)}
 case'tick':{const D=340;if(u<0){const g=cl(p.t/6)*(1+.03*Math.sin(p.t*.6));return fxp('rc1',p.x,y,D*g,D*.97*g,0,.95)}const K=D/700;if(u<4)return fxp('rc2',p.x,y,753*K*1.08,692*K*1.08);const z=1.1+(u-4)*.07;return fxp('rc3',p.x,y,934*K*z,730*K*z,0,cl((15-u)/8))}
 case'ball':{const z=1+.05*Math.sin(p.t*1.3),q=(p.t>>2)*2.1;cellQ(GLOW,p.x,GY+4,420,70,0,...PAL.volt[1],.4,1);return fxp('pb',p.x,y,350*z,345*z,q+p.t*.03)}
 case'strike':if(u<0)return old(p);{const H=p.big?1360:1120,K=H/788;return fxp(u<2?'pt2':'pt3',p.x,GY+34-H/2,(u<2?491:725)*K*(p.big?.86:.58)*(p.x%2>1?-1:1),H,0,cl((13-u)/8))}
 case'spine':if(u>=0)burstUp('ys',u,40,p.big?980:690,p.x,p.x%3>1.5);return}
 old(p)})(hDraw);
hPj=(old=>(p,a,d,pal,Y)=>{const w=p.dead,h=old(p,a,d,pal,Y);if(p.kind=='kball'&&p.dead&&!w){const x=p.x,y=GY-p.y,R=p.r;fxl(26,(e,u)=>{const z=R*(2.3+1.9*(1-(1-u)**3));fxp('eu',x,y+u*u*120,z,z*1.03,u*.5,cl((1-u)*2))})}return h})(hPj);
// the wave under たいせい's foot, and the full circle of こうしろう's blade
{hAtk=(old=>(f,o)=>{old(f,o);if(f.ch=='a'&&!f.c.sh&&f.mv=='s1'&&f.t==19){const x=f.x+f.face*150;fx2(30,(e,u,hf)=>{const g=1-(1-u)**2.2,w=300+640*g;turnRing('ar',x,GY+2,w,w*.17,hf,.55*cl((1-u)*1.5)*cl(u*8),{t:e.t/90})})}})(hAtk);
 const k=MV.o.s3,f1=k.fx;k.fx=(f,o,t,X,Y,F,q,...z)=>{const n=VF.length;f1(f,o,t,X,Y,F,q,...z);if((t==4||t==11)&&!f.c.sh){VF=VF.filter((e,i)=>i<n||e.m!=VM.slash);const y=GY-(t==4?250:330);fx2(15,(e,u,hf)=>{const g=.55+.45*(1-(1-cl(u*2))**3);turnRing('or',f.x,y-f.y,(t==4?1:-1)*F*680*g,300*g,hf,cl((1-u)*2.4),{t:e.t/24})})}}}

// ---------- the last flat drawings of the first ten, now sculpted too. while the picture is not there (a borrowed technique) the old drawing stays
const pic4=(n,x,y,w,r=0,a=1,f=1)=>{const[W,H]=FXD[n];fxp(n,x,y,w*f,w*H/W,r,a)};
trainDraw=(old=>(p,pal)=>{if(!SHT.tr1)return old(p,pal);const s=p.s,K=.92,L1=823*K,L2=701*K,g=cl(p.t/8);for(let i=3;i>=0;i--){const L=i?L2:L1,x=p.q-s*(i?L1+(i-.5)*(L2-8)-10:L1/2);if(Math.abs(x-CAM.x)>2300)continue;const y=GY+8-(i?344:414)*K/2+(i?2:0)+2.5*Math.sin(p.t*.9+i*2);cellQ(GLOW,x,GY+6,L*1.1,90,0,0,0,0,.7,0);if(i)pic4('tr2',x,y,L,0,g,s);else{pic4('tr1',x,y,L,0,g,s);cellQ(GLOW,x+s*L*.47,GY-120,340,300,0,1,.92,.55,.45,1)}}})(trainDraw);
clockF=(old=>(x,y,R,a,tm,c=PAL.time,sy=1)=>{if(!SHT.rd||R<90||sy!=1)return old(x,y,R,a,tm,c,sy);if(a<.01)return;const A=Math.min(1,a*1.15);a>.02&&pic4('rd',x,y,R*2.55,0,A);for(const[q,l,w]of[[tm,.62,.030],[tm/12,.42,.046]]){const b=q-TAU/4,X=x+Math.cos(b)*R*l*.42,Y=y+Math.sin(b)*R*l*.42;cellQ(WHITE,X+3,Y+5,R*l,R*w*1.5,b,.07,.02,.12,A*.8,0);cellQ(WHITE,X,Y,R*l,R*w,b,1,.86,.48,A,0)}})(clockF);
// the large clocks stand behind the two, never over their faces. what was asked for in one picture is drawn at the back of the next; two in the same place become one
let CLQ=[],CLB=0;
clockF=(old=>(x,y,R,a,tm,c,sy=1)=>{if(CLB||R<150||sy!=1)return old(x,y,R,a,tm,c,sy);if(a>.01)CLQ.push([x,y,R,a,tm,c])})(clockF);
function clockBack(){const q=CLQ.sort((m,n)=>n[2]-m[2]);CLQ=[];if(!q.length)return;const d=[];CLB=1;for(const k of q){if(d.some(o=>Math.hypot(o[0]-k[0],o[1]-k[1])<300))continue;d.push(k);const a=Math.max(...q.filter(o=>Math.hypot(o[0]-k[0],o[1]-k[1])<300).map(o=>o[3]));clockF(k[0],k[1],k[2],Math.min(.8,a*1.15),k[4],k[5])}CLB=0}
hDraw=(old=>p=>{if(p.kind=='trap'&&SHT.ew&&!G.f[p.own].c.sh){const g=p.t<8?.4+.68*p.t/8:1+.02*Math.sin(p.t*.12);return fxg('ew',p.x,GY-8,165*g,165*g*.58,0,p.t/12,0,[0,0],p.life-p.t<60&&p.t%8<4?.5:1)}old(p)})(hDraw);
// quick pops need no memory of their own: they ride on the list of short-lived things
hStep=(old=>f=>{old(f);if((f.ch=='k'||f.ln=='k')&&f.st=='rush'&&SHT.kk&&f.t%8==0&&f.t<78){const o=f.op;pop4('kk',o.x-f.face*(70+f.t%3*22),GY-o.y-[250,430,330,500,380][(f.t>>3)%5],310,13,{f:f.face,vx:f.face*12,s0:.6,fd:3,r:f.face*[.12,-.14,0,.2,-.06][(f.t>>3)%5]})}
 if(f.ch=='y'&&f.st=='atk'&&f.mv=='su'&&f.cg&&SHT.yx&&f.t>18&&f.t<100&&f.t%12==0)pop4('yx',f.op.x,GY-f.op.y-300,470,15,{r:f.t*.7,s0:.35})})(hStep);
hOver=(old=>f=>{const o=f.op;if(f.tb>0&&SHT.rw&&!G.fin){const u=f.tb,b=u<60?1+.12*Math.sin(u*.9):1,y=GY-f.y-f.c.h-130;cellQ(GLOW,f.x,y+10,300*b,320*b,0,.05,.02,.12,.6,0);fxg('rw',f.x,y,150*b,199*b,.05*Math.sin(u*.1),(300-u)/14);if(u<120)cellQ(GLOW,f.x,y+16,190*b,190*b,0,1,.25,.1,(.5-u/300)*1.4,1);const t=f.tb;f.tb=0;old(f);f.tb=t}else old(f);
 if(f.st!='atk'||f.c.sh)return;if(f.ch=='k'&&f.mv=='s4'&&f.t>=9)fxg('km',f.x-f.face*40,GY-f.y-130,470*f.face,445,0,(f.t-7)/9,0,[-.7,-.7]);
 if(f.ch=='e'&&f.mv=='su'&&f.cg&&SHT.em)fxg('em',o.x,GY-o.y-690-260*(1-ss(10,22,f.t))+10*Math.sin(f.t*.25),430,546,.07*Math.sin(f.t*.4),(f.t-10)/12,0,[0,1])})(hOver);
for(const m of new Set([S2.a,MV.a.su2])){const f0=m.fx;m.fx=(f,o,t,...z)=>{const c=f.cg;f0(f,o,t,...z);if(c&&!f.cg&&t-f.tg>70)pop4('ac',o.x,GY-60,620,40)}}
{
 // the long blade and the cut it leaves
 const cut4=(x,y,w,r,l=22,th=.034)=>SHT.os&&fxl(l,(e,u)=>{const g=Math.min(1,.35+e.t/5);fxs('os',x,y,w,w*th*(1-u*.75),r,(e.t+1)/4*1.12,u*1.35-.42,0,.95)});
 for(const b of new Set([S2.o,MV.o.su2])){const d0=b.dr,b0=b.fx;b.dr=(f,o,t,X,Y,F)=>{if(!SHT.os||f.ch!='o'&&f.ln!='o')return d0(f,o,t,X,Y,F);if(t<8||t>39)return;
  // no sword of his own: the light itself becomes one in the raised hand
  if(f.ch!='o'){const g=ss(8,30,t),L=640*g,a=-1.15+.03*Math.sin(t*.8),c=Math.cos(a)*F,s=Math.sin(a),x=X-F*62,y=GY-f.y-505;fxs('os',x+c*L*.46,y+s*L*.46,L,(30+16*g+4*Math.sin(t*1.7)),Math.atan2(s,c),1.2,-.5,0,.6+.4*g);cellQ(GLOW,x,y,130*g,130*g,0,.5,.8,1,.5,1);return}
  // light runs up the very blade he is holding and grows out past its tip
  const g=ss(8,34,t),L=170+330*g,a=-.80,c=Math.cos(a)*F,s=Math.sin(a),x=X-F*56,y=GY-f.y-424;fxs('os',x+c*L*.5,y+s*L*.5,L*1.1,22+9*g+3*Math.sin(t*1.7),Math.atan2(s,c),1.2,-.5,0,.55+.4*g)};
 b.fx=(f,o,t,X,Y,F,q)=>{b0(f,o,t,X,Y,F,q);if(f.ch!='o'&&f.ln!='o')return;if(t==41)fxl(22,(e,u)=>{const z=560*(1+.10*u);fxs('oc',X+F*170,GY-330,-F*z*.86,z,0,(e.t+1)/6*1.12,u*1.4-.42,2,.92)});if(t==44)cut4(X+F*820,GY-26,1250,F<0?Math.PI:0,26,.028)}}
 hAtk=(old=>(f,o)=>{old(f,o);if(f.ch!='o'||f.mv!='su'||f.c.sh)return;const t=f.t;if(t==24)cut4((f.x+o.x)/2,GY-340,1350,-.2*f.face+(f.face<0?Math.PI:0),26,.030);if(t==68)for(const r of[.45,-.5])cut4(o.x,GY-300,900,r,22)})(hAtk)}
