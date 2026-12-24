// ---------- the sculpted flames made for こうせい: one still picture each, and this program keeps it moving for real.
// body of the whirl: every row is a ring seen from the front, its surface is turned round the middle; two half-cycles cross-fade so it never jumps back
const pFL=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D t;uniform vec4 fa;uniform vec3 fr;uniform vec3 p0,p1,p2;
void main(){vec2 p=v;float T=fr.x,h=1.-p.y,m=fr.y;vec4 c=vec4(0.);
 vec2 wob=vec2(sin(h*17.+p.x*9.-T*10.),.8*sin(p.x*21.+h*8.-T*8.))*.010;
 if(m<.5){p.x-=sin(h*4.6-T*5.5)*.030*h;float C=fa.x+fa.y*h,W=max(.02,fa.z+fa.w*h),s=(p.x-C)/W,body=smoothstep(1.12,.80,abs(s))*smoothstep(.17,.30,h),th=asin(clamp(s,-1.,1.));
  if(body<.002)c=texture2D(t,p+wob*(.5+h)*1.5);else{
  for(int i=0;i<2;i++){float f=fract(T*1.7+float(i)*.5),d=f-.5;vec2 q=vec2(C+W*sin(th-d*1.5),p.y+d*.07);q=mix(p+wob*(.5+h)*1.5,q,body);c+=texture2D(t,q)*(1.-abs(d+d));}}
  if(body>=.002)c*=mix(1.,smoothstep(.05,.7,texture2D(t,p+wob*1.5).a),body);}
 else if(m<1.5){float e=smoothstep(.95,.05,p.x);p.y+=sin(p.x*8.+T*15.)*.050*e*e;float W=mix(.13,.45,smoothstep(0.,.8,p.x)),s=(p.y-.52)/W,th=asin(clamp(s,-1.,1.)),body=smoothstep(1.1,.7,abs(s));
  for(int i=0;i<2;i++){float f=fract(T*2.6+float(i)*.5),d=f-.5;vec2 q=vec2(p.x+d*(.05+.13*e),mix(p.y,.52+W*sin(th-d*.9),body*.8));c+=texture2D(t,q+wob*1.6*e)*(1.-abs(d+d));}}
 else c=texture2D(t,p+wob*2.4);
 c*=smoothstep(0.,.07,min(min(v.x,1.-v.x),v.y));if(c.a<.004)discard;
 vec3 r=c.rgb/c.a;float F=clamp(dot(r,vec3(.42,.52,.06))*1.25,0.,1.);
 if(fr.z>.5){vec3 g=mix(p2*F*2.2,p1,smoothstep(.15,.55,F));r=mix(g,p0,smoothstep(.55,.95,F));}
 r*=.88+.05*sin(T*9.+h*5.)*F;r+=vec3(.10,.09,.05)*smoothstep(.62,.95,F);
 gl_FragColor=vec4(r*c.a,c.a)*k.a;}`);
const FLA={kt1:[.549,-.08,.003,.38],kt2:[.462,.05,.094,.32],mt1:[.46,.05,.12,.36],mt2:[.48,.02,.10,.38],mt3:[.48,.02,.14,.34]};
function flame(n,x,y,w,h,rot,m,pal,a=1,tm=G.tick/60){const S=SHT[n];if(!S||a<.01)return;flush();const U=pFL.U,A=FLA[n]||[0,0,1,0];vquad(x,y,w,h,rot,a);gl.useProgram(pFL.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.t);gl.uniform1i(U.t,0);gl.uniform4f(U.fa,...A);gl.uniform3f(U.fr,tm%600,m,pal==PAL.fire?0:1);gl.uniform3fv(U.p0,pal[0]);gl.uniform3fv(U.p1,pal[1]);gl.uniform3fv(U.p2,pal[2]);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
// the whirl: shoots up small, swells to its full height, breathes, and bursts into pieces. foot on the ground at x
const TW=960,TWa=716/420;
function twister(x,t,left,pal,dy=0){const u=cl(t/9),g=1-(1-u)**3,full=ss(7,15,t),br=1+.025*Math.sin(t*.45),out=cl(left/7),foot=GY+58-dy;
 if(full<1){const H=TW*.72*(.25+.75*g)*(1+.38*full);flame('kt1',x,foot-H/2,H/(535/330),H,0,0,pal,1-ss(10,16,t))}
 if(full>0){const H=TW*(.80+.20*full)*br;flame('kt2',x,foot-H/2,H/TWa*(2-br),H,0,0,pal,ss(6,11,t)*out)}}
function twistEnd(x,t,l,pal){const u=t/l,e=1-(1-u)**2,H=TW*.93*(1+.30*e);flame('kt3',x,GY+58-H/2+e*20,H/(663/400)*(1+.22*e),H,0,2,pal,cl(t/3)*cl((1-u)*1.8))}
// the green one
function windTw(x,t,left,al=1){const u=cl(t/9),g=1-(1-u)**3,full=ss(7,14,t),br=1+.025*Math.sin(t*.45),out=cl(left/7),f=GY+40;if(full<1){const H=TW*.62*(.3+.7*g)*(1+.3*full);flame('mt1',x,f-H/2,H*1.05,H,0,0,PAL.fire,al*(1-ss(9,15,t)))}if(full>0){const H=TW*(.82+.18*full)*br;flame('mt2',x,f-H/2,H*.83*(2-br),H,0,0,PAL.fire,al*ss(6,11,t)*out)}}
function windEnd(x,t,l){const u=t/l,e=1-(1-u)**2,H=TW*.9*(1+.22*e);flame('mt3',x,GY+40-H/2+e*16,H*.915*(1+.2*e),H,0,2,PAL.fire,cl(t/3)*cl((1-u)*1.8))}
// the ball: nose first, it lives from the first step (a short swell) to the last
function fireball(x,y,s,pal,t,rot=0,z=1){const g=(.55+.45*cl(t/5))*z*(1+.03*Math.sin(t*.9)),w=430*g;cellQ(GLOW,x+s*40,y,360*g,300*g,0,...pal[1],.42,1);flame('kf',x-s*78,y,w*s,Math.abs(w)*248/420,rot,1,pal,1,t/60+.3)}
