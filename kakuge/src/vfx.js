// ---------- filmed effects: fire, blasts, whirlwinds and dust were simulated and rendered in Blender, so the phone only has to show pictures
const VM={swirl:0,blast:1,shock:2,jet:3,comet:4,hole:5,crystal:6,rock:7,slash:8,dust:9,hit:10};
// sheet: r = light of the flame, g = lit smoke, b = how thick it is. two neighbouring frames are blended so 24 pictures look smooth
const pV=prog(VSH,HP+`varying vec2 v;varying vec4 k;uniform sampler2D t;uniform vec4 fa;uniform vec2 fs;uniform vec2 fr;uniform vec3 p0,p1,p2,sm;
void main(){vec2 q=clamp(v,.01,.99)*fs;vec3 c=mix(texture2D(t,fa.xy+q).rgb,texture2D(t,fa.zw+q).rgb,fr.x);float F=c.r*fr.y;
 vec3 f=mix(p2*F*1.6,p1,smoothstep(.12,.5,F));f=mix(f,p0,smoothstep(.42,.80,F));f=mix(f,vec3(1.,.97,.9),smoothstep(.82,1.,F)*.7);float g=smoothstep(.02,.22,F);
 gl_FragColor=vec4(f*g+sm*c.g,max(c.b,g*.55))*k.a*smoothstep(0.,.15,min(min(v.x,1.-v.x),min(v.y,1.-v.y)));}`);
const SHT={},vB=gl.createBuffer(),vD=new Float32Array(32),SMK=[.62,.57,.55];
function vquad(x,y,w,h,rot,a){AQ+=Math.min(3e6,Math.abs(w*h))*2.5;const c=Math.cos(rot)*.5,s=Math.sin(rot)*.5,ax=c*w,ay=s*w,bx=-s*h,by=c*h;for(let i=0,o=0;i<4;i++,o+=8){const p=i&1?1:-1,q=i&2?1:-1;vD[o]=x+p*ax+q*bx;vD[o+1]=y+p*ay+q*by;vD[o+2]=i&1;vD[o+3]=i>>1;vD[o+4]=vD[o+5]=vD[o+6]=1;vD[o+7]=a}}
function sheet(n,x,y,w,h,rot,u,pal,a=1,sm=SMK){const S=SHT[n];if(!S||a<.01)return;flush();const U=pV.U,N=S.n,q=S.loop?(u%1+1)%1*N:Math.min(N-1.001,u*(N-1)),i=Math.floor(q),j=S.loop?(i+1)%N:Math.min(N-1,i+1);vquad(x,y,w,h,rot,a);
 gl.useProgram(pV.p);gl.uniform4fv(U.cam,camU());gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,S.t);gl.uniform1i(U.t,0);gl.uniform4f(U.fa,(i%S.c)/S.c,Math.floor(i/S.c)/S.r,(j%S.c)/S.c,Math.floor(j/S.c)/S.r);gl.uniform2f(U.fs,1/S.c,1/S.r);gl.uniform2f(U.fr,q-i,n=='dust'||n=='wals'?0:n=='boom'?.86:n=='hit'?.80+.2*cl(u*4):1);gl.uniform3fv(U.p0,pal[0]);gl.uniform3fv(U.p1,pal[1]);gl.uniform3fv(U.p2,pal[2]);gl.uniform3fv(U.sm,sm);
 gl.bindBuffer(gl.ARRAY_BUFFER,vB);gl.bufferData(gl.ARRAY_BUFFER,vD,gl.STREAM_DRAW);for(let i=0;i<3;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(0,2,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,32,8);gl.vertexAttribPointer(2,4,gl.FLOAT,false,32,16);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);curT=null}
// a still picture standing on its foot: grow 0..1 pushes it up out of the ground
function still(n,x,y,w,h,rot,g=1,a=1,flip=0,c=1){const t=SHT[n];if(!t||g<=.01)return;if(n[0]=='i')c*=.86;const H=h*g,s=Math.sin(rot),k=Math.cos(rot);quad(t.t,x+s*H/2,y-k*H/2,flip?-w:w,H,rot,0,0,1,g,c,c,c,a,0)}
for(const k of['white','grd'])PAL[k].cold=1;const cold=p=>!!p.cold,puffC=p=>p.puff||puff0(p),puff0=p=>p==PAL.ice||p==PAL.white||p==PAL.grd?[.80,.95,1.1]:p==PAL.wind?[.76,.90,.82]:p==PAL.yarn?[.85,.62,.74]:SMK;
function drawV(m,x,y,w,h,rot,u,pal,a=1,sd=0,tm=G.tick/60){switch(m){
 case 0:if(pal==PAL.wind&&h>w)return flame('mt2',x,y,h*.84,h,rot,0,PAL.fire,a*.72,tm+sd);return cold(pal)?sheet('wals',x,y,w,h,rot,tm*1.3+sd,pal,a,puffC(pal)):sheet('nado',x,y,w,h,rot,tm*1.3+sd,pal,a);
 case 1:return cold(pal)?sheet('dust',x,y-h*.05,w*1.25,h*.72,rot,u,pal,a*.6*cl((1-u)*3),puffC(pal)):sheet('boom',x,y-h*.06,w*1.12,h*1.12,rot,u,pal,a*cl((1-u)*2.6));
 case 10:return sheet('hit',x+w*.14*Math.cos(rot),y+Math.abs(w)*.14*Math.sin(rot)*(w<0?-1:1),w,h,rot,u,pal,a,puffC(pal));
 case 9:return sheet('dust',x,y,w,h,rot,u,pal,a*.6*cl((1-u)*3),puffC(pal));
 case 3:case 4:{const f=w<0?-1:1,L=Math.abs(w);if(cold(pal))return;return sheet('fire',x,y,h*1.15,L*1.25,rot-f*Math.PI/2,tm*1.5+sd,pal,a*(m==3?cl((1-u)*3):1))}
 case 5:if(pal==PAL.purp&&Math.abs(w-h)<w*.25)return holeBall(x,y,w,a,tm);return quad(SHT.hole.t,x,y,w,h,-tm*2.4,0,0,1,1,pal==PAL.purp?1:1.1,1,1,a,0);
 case 8:if(pal==PAL.sword)return sculpt('oc',x,y,-w*.72,h*.92,rot,0,a*(1-u*u));return quad(SHT.slash.t,x,y,w,h,rot,0,0,1,1,pal[0][0],pal[0][1],pal[0][2],a*(1-u*u)*.62,0)}}
let VF=[];function vfx(m,x,y,w,h,l,pal,o){if(m=='shock')return;const mx=Q.parts>.5?14:9;if(VF.length>=mx){const i=VF.findIndex(e=>!e.fn);if(i>=0)VF.splice(i,1)}
 // quick blows in a row: the newest burst takes over, the older ones make room (phones)
 if(MB&&(m=='hit'||m=='blast'||m=='dust')){const l=VF.filter(e=>e.m==VM[m]);if(l.length>1)VF.splice(VF.indexOf(l[0]),1);if(m=='hit'&&VF.some(e=>e.m==VM.hit&&e.t<9&&e.back==!!(o&&o.back))){w*=.8;h*=.8}}
 VF.push({m:VM[m],x,y,w,h,l,pal,t:0,rot:0,sd:Math.random(),a:1,back:false,dl:0,...o})}
const boom=(x,y,r,pal,l=34,o)=>vfx('blast',x,y,r*2,r*2,l,pal,o);
// crystals and rocks burst up, stand, then sink. more than three become one wide field
function spikes(kind,x,n,H,pal,l=60,o={}){const ice=kind=='crystal';if(n>3&&n<7||n>8)vfx(kind,x,GY+34,H*(ice?.94:1.5),H*(ice?1.16:1.66),l,pal,{img:ice?'iceB':'rockB',grow:1,back:!!o.back,flip:Math.random()<.5});else if(n>3)vfx(kind,x,GY+30,H*2.5,H*1.25,l,pal,{img:ice?'iceF':'rockF',grow:1,back:!!o.back});else vfx(kind,x,GY+30,H*.92,H*1.3,l,pal,{img:(ice?'ice':'rock')+(Math.random()<.5?1:2),grow:1,flip:Math.random()<.5});vfx('dust',x,GY-H*.22,Math.min(1300,H*(n>3?2.6:1.6)),Math.min(560,H*(n>3?1.1:.7)),Math.min(l,44),ice?PAL.ice:PAL.iron)}
function stepV(sp){for(const e of VF){if(e.dl>0){e.dl-=sp;continue}e.t+=sp;if(e.vx)e.x+=e.vx*sp;if(e.vy)e.y+=e.vy*sp}VF=VF.filter(e=>e.t<e.l)}
const rise=(t,l)=>t<6?1-(1-t/6)**3:cl((l-t)/Math.min(16,l*.3));
function drawVF(back){for(const e of VF){if(e.back!=back||e.dl>0)continue;const u=e.t/e.l;if(e.fn)BR.at_(e.bh,()=>e.fn(e,u));else if(e.brk==2)windEnd(e.x,e.t,e.l);else if(e.brk)twistEnd(e.x,e.t,e.l,e.pal);else if(e.pop){const k=1-(1-Math.min(1,e.t/9))**3;quad(SHT[e.img].t,e.x,e.y+e.t*.7,e.w*(.25+.75*k+u*.06),e.h*(.25+.75*k+u*.06),0,0,0,1,1,.95,.95,.95,cl((1-u)*2.2),1)}else if(e.img)still(e.img,e.x,e.y,e.w,e.h,e.rot,rise(e.t,e.l),1,e.flip);else{if(e.fol){e.x=e.fol.x+(e.dx||0);e.y=GY-e.fol.y-e.dy}drawV(e.m,e.x,e.y,e.w,e.h,e.rot,u,e.pal,e.m?e.a:e.a*cl(Math.min(e.t/5,(e.l-e.t)/9)),e.sd,e.t/60)}}}
// the wave of fire that curls over whoever stands in front (only for red fire: the blue one has its own look)
const fireWave=(f,x,H,l=30)=>pal0(f)==PAL.fire?vfx('wave',x,GY+36,H*.94,H,l,PAL.fire,{img:'wave',grow:1,flip:f.face>0,back:true}):0;
// a bolt frozen in glass, its foot at x
const glassBolt=(x,H,pal,l=13)=>{if(pal==PAL.volt)return vfx('volt',x,GY+30,H*.86,H*1.15,l,pal,{img:'pt3',grow:1,flip:Math.random()<.5});const q=Math.random()<.5;vfx('volt',x+(q?1:-1)*H*.41,GY+30,H*1.377,H,l,pal,{img:'volt',grow:1,flip:q})};
// a rush of flame behind something fast
const jet=(x,y,f,L,H,pal,l=14,o)=>vfx('jet',x-f*L*.18,y,f*L,H,l,pal,{back:true,...o});
// the small particle pictures come from the same films
function filmCells(x,at,IM){const cv=document.createElement('canvas');cv.width=cv.height=252;const z=cv.getContext('2d',{willReadFrequently:true}),grab=(n,i,f)=>{const S=SHT[n],im=IM[S.src],w=im.width/S.c,h=im.height/S.r;z.clearRect(0,0,252,252);z.drawImage(im,(i%S.c)*w,Math.floor(i/S.c)*h,w,h,0,0,252,252);const d=z.getImageData(0,0,252,252);for(let j=0;j<d.data.length;j+=4){const[a,b]=f(d.data[j]/255,d.data[j+1]/255,d.data[j+2]/255);d.data[j]=d.data[j+1]=d.data[j+2]=a*255;d.data[j+3]=b*255}z.putImageData(d,0,0);return cv};
 for(let i=0;i<4;i++){at(SMOKE+i,()=>x.drawImage(grab('boom',14+i,(F,S,D)=>[D>.02?cl(S/D*1.05):0,cl(D*1.35)]),-126,-126));at(FLAME+i,()=>x.drawImage(grab('fire',i*6,F=>[1,cl(F*1.3-.04)]),-126,-126))}
 for(const[n,c]of[['iceP',16],['rockP',24]]){const im=IM[SHT[n].src],w=im.width/4,h=im.height/2;for(let i=0;i<8;i++)at(c+i,()=>x.drawImage(im,(i%4)*w,(i>>2)*h,w,h,-126,-126,252,252))}}
const FILM={boom:[5,4,0],fire:[8,3,1],nado:[8,3,1],wals:[8,3,1],dust:[6,4,0],hit:[6,4,0]};
// a phone that once ran out of memory gets every effect at two thirds
const shr=i=>{if(!LITE)return i;const c=document.createElement('canvas');c.width=Math.round(i.width*.66);c.height=Math.round(i.height*.66);const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(i,0,0,c.width,c.height);return c};
function buildFilm(IM){for(const n in FILM){const[c,r,loop]=FILM[n];SHT[n]={t:tex(shr(IM['v_'+n]),{raw:1}),c,r,n:c*r,loop,src:'v_'+n}}for(const n of['ice1','ice2','rock1','rock2','iceF','rockF','hole','slash','slam','wave','iceB','volt','hana','rockB','kf','kt1','kt2','kt3',...FXS])SHT[n]={t:tex(shr(IM['v_'+n]))};for(const n of['iceP','rockP'])SHT[n]={src:'v_'+n}}
// touch every picture and program once while loading, so the first hit of the first fight never waits
// the pictures of one fighter's own effects, once through the card before they are needed
function warmFx(l){for(const c of l)for(const n of fxOf(c))if(SHT[n]&&SHT[n].t&&!SHT[n].w){SHT[n].w=1;quad(SHT[n].t,CAM.x,CAM.y,700,700,0,0,0,1,1,1,1,1,1,0)}for(const m of[3,4])sculpt('or',CAM.x,CAM.y,40,40,0,m,.02,{fa:RG.or,t:0})}
function warm(){try{begin();for(const n in FILM)sheet(n,0,0,4,4,0,0,PAL.fire,1);for(const n in SHT)if(SHT[n].t&&!SHT[n].n)quad(SHT[n].t,0,0,4,4,0,0,0,1,1,1,1,1,1,0);for(let m=0;m<3;m++)flame('kt2',0,0,4,4,0,m,PAL.fire,1,0);for(let m=0;m<3;m++)sculpt('or',0,0,4,4,0,m,.02,{fa:RG.or,t:0});cellQ(GLOW,0,0,4,4,0,1,1,1,1,1);for(const k in SP)if(SP[k].t)quad(SP[k].t,0,0,4,4,0,0,0,1,1,1,1,1,1,0);end();gl.finish()}catch(e){console.warn(e)}}
