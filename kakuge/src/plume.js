// ---------- thirty-six pieces of white resin, shared by everybody: a = a blow landing, b = the path of a swing, c = something rushing right, d = on the floor,
// e = up out of the floor, f = round the body. each fighter has a choice of their own, in their own paint. only pictures: nothing here touches the fight itself
const PLM=(()=>{const W_={a1:[471,480],a2:[480,449],a3:[480,479],a4:[480,472],a5:[480,453],a6:[480,480],b1:[480,461],b2:[480,406],b3:[480,428],b4:[480,454],b5:[334,480],b6:[480,297],c1:[480,337],c2:[480,298],c3:[480,288],c4:[480,284],c5:[480,341],c6:[480,251],d1:[480,363],d2:[480,343],d3:[480,306],d4:[480,317],d5:[480,351],d6:[480,274],e1:[368,480],e2:[266,480],e3:[434,480],e4:[296,480],e5:[234,480],e6:[283,480],f1:[471,480],f2:[391,480],f3:[480,419],f4:[474,480],f5:[480,328],f6:[480,464]};
const C={ // shadow, body, light
k:['#7a1004','#ff5a1c','#fff0b0'],m:['#0b5a34','#3fd98a','#f0fff4'],a:['#3b3020','#b59a6e','#fff6e2'],i:['#0f4a80','#5cc4ff','#f6feff'],e:['#7a1246','#ff6aac','#fff0f7'],o:['#142a86','#4f86ff','#f0f6ff'],
r:['#3a1478','#a474f4','#fff0c4'],p:['#8a5600','#ffcf1f','#fffde0'],y:['#2a0410','#c01c48','#ffd4dc'],n:['#2a0a5c','#9a4af0','#f4dcff'],H:['#075a54','#2fc9b8','#f0fffb'],B:['#2c1a44','#8a68b0','#f0e4ff'],
U:['#8a2c02','#ff962a','#fff4c8'],D:['#5e0d0c','#d8452f','#ffe0cc'],J:['#40322a','#b08a72','#fff0e2'],Q:['#3a7008','#a8dc28','#fbffe0'],L:['#14506e','#58bde8','#f4fdff'],V:['#7a5008','#e6b84e','#fffbe6'],
X:['#866200','#f8ca28','#fffbe2'],W:['#0c4a82','#3fa6e0','#f2fdff'],Z:['#8e2a06','#f5822c','#fff0c0'],F:['#5a0f86','#c65cf0','#fff0c8']};
// what each of them leaves on a heavy hit, and for each move [kind, piece, width, more]
const T_={
k:{hit:'a3',s2:['ride','c1',430],s3:['up','e3',470],s4:['dive','c1',360],s5:['aura','f2',560],su:['aura','f2',700],su2:['ride','c1',560]},
m:{hit:'a5',s1:['swing','b1',360],s2:['ride','c2',430],s3:['round','b5',400],s4:['dive','c2',330],s5:['shot','c4',420],su:['aura','f5',900],su2:['aura','f5',900]},
a:{hit:'a2',s1:['floor','d2',620,{hx:1}],s2:['ride','c3',440],s3:['floor','d1',620],s4:['dive','c6',360],s5:['aura','f4',640],su:['aura','f4',760],su2:['round','b6',620]},
i:{hit:'a2',s2:['ride','c5',400,{lo:1}],s3:['up','e4',400],s4:['dive','c6',340],s5:['floor','d5',480,{dx:240}],su:['aura','f1',700],su2:['aura','f1',700]},
e:{hit:'a1',s2:['swing','b3',430],s3:['round','b5',400],s4:['dive','c4',340],s5:['floor','b6',420,{dx:170}],su:['aura','f3',680],su2:['floor','d3',560]},
o:{hit:'a4',s1:['swing','b1',420],s2:['ride','c4',480],s4:['swing','b1',460,{dn:1}],s5:['aura','f1',600],su:['aura','f1',720],su2:['swing','b2',620]},
r:{hit:'a4',s1:['shot','c4',330],s2:['ride','c3',440],s3:['floor','d4',520],s4:['dive','c3',330],s5:['aura','f3',600],su:['aura','f3',740],su2:['aura','f3',740]},
p:{hit:'a1',s2:['ride','c4',470],s3:['up','e6',400],s4:['dive','c4',340],s5:['aura','f6',560],su:['aura','f6',720],su2:['aura','f6',720]},
y:{hit:'a5',s2:['up','e5',330,{dx:0}],s3:['up','e3',430],s4:['dive','c2',330],s5:['aura','f2',560],su:['round','b6',640],su2:['aura','f2',680]},
n:{hit:'a3',s1:['aura','f1',560],s2:['ride','c2',470],s3:['floor','d6',620],s4:['dive','c1',380],s5:['floor','d3',560],su:['aura','f2',760],su2:['aura','f2',760]},
H:{hit:'a1',s2:['ride','c2',430],s3:['round','b6',480],s4:['dive','c3',320],s5:['floor','d3',420,{dx:240}],su:['aura','f3',700],su2:['round','b5',480]},
B:{hit:'a5',s1:['floor','d3',440,{dx:200}],s2:['up','e5',340],s3:['up','e3',400],s5:['aura','f1',560],su:['floor','d5',760],su2:['up','e5',420,{dx:0}]},
U:{hit:'a3',s1:['swing','b2',430],s2:['ride','c1',430],s3:['swing','b2',470,{up:1}],s4:['dive','c1',340],s5:['aura','f2',540],su:['aura','f2',680],su2:['up','e1',420]},
D:{hit:'a6',s1:['shot','c4',430],s2:['ride','c6',470],s3:['up','e3',480],s4:['dive','c6',400],s5:['floor','d6',640,{dx:240}],su:['aura','f4',760],su2:['floor','d2',720]},
J:{hit:'a2',s1:['swing','b2',420],s2:['ride','c6',500],s3:['floor','d5',470],s4:['dive','c1',400],s5:['aura','f4',620],su:['floor','d2',740],su2:['aura','f4',760]},
Q:{hit:'a5',s1:['ride','c2',360,{lo:1}],s2:['ride','c4',400,{lo:1}],s3:['up','e2',330],s4:['dive','c3',260],s5:['round','b6',520,{lo:1}],su:['aura','f5',760],su2:['floor','d3',820]},
L:{hit:'f6',s1:['shot','c1',330],s2:['ride','c3',470],s3:['up','e1',400,{dx:0}],s4:['dive','c3',340],s5:['aura','f6',560],su:['aura','f6',720],su2:['aura','f1',720]},
V:{hit:'a6',s2:['shot','c5',430],s3:['floor','d4',640],s4:['dive','c4',320],s5:['round','b5',460],su:['aura','f3',720],su2:['floor','d4',860]},
X:{hit:'a4',s2:['ride','c2',470],s3:['up','e4',400],s4:['dive','c2',330],s5:['floor','d4',560],su:['aura','f1',740],su2:['aura','f3',740]},
W:{hit:'a6',s1:['floor','d4',480],s2:['swing','b2',520],s3:['up','e1',430],s4:['dive','c5',300],s5:['ride','c5',430,{lo:1}],su:['ride','c5',560,{lo:1}],su2:['floor','d4',860]},
Z:{hit:'a3',s2:['ride','c1',450],s3:['swing','b2',500,{up:1}],s4:['dive','c6',360],s5:['round','b6',560],su:['up','e5',430,{dx:-120}],su2:['aura','f2',700]},
F:{hit:'a4',s3:['up','e2',360],s4:['aura','f5',520],s5:['aura','f1',560],su:['aura','f3',560],su2:['aura','f5',640]}};
const SPIN={b6:1,f1:1,f3:1,f4:1,f6:1},hx=s=>[1,3,5].map(k=>parseInt(s.substr(k,2),16)),A={}; // A[c] = {t, uv of each piece}
const list=c=>{const o=T_[c];return[...new Set([o.hit,...Object.keys(o).filter(k=>k!='hit').map(k=>o[k][1])])]};
const out=u=>1-(1-u)**3,cs=Math.cos,sn=Math.sin;let CX=null;
// white to three shades of one paint
const lut=c=>{const[a,b,d]=C[c].map(hx),L=new Uint8Array(768);for(let i=0;i<256;i++){const u=i/255;for(let k=0;k<3;k++)L[i*3+k]=u<.58?mix(a[k],b[k],(u/.58)**.9):mix(b[k],d[k],((u-.58)/.42)**1.25)}return L};
const bake=async c=>{if(A[c]||!T_[c])return;await pack('w');const l=list(c),N=LITE?288:448,cols=4,rows=Math.ceil(l.length/cols),cv_=document.createElement('canvas');cv_.width=N*cols;cv_.height=N*rows;const g=cv_.getContext('2d',{willReadFrequently:true}),L=lut(c),U={};g.imageSmoothingQuality='high';
 for(let i=0;i<l.length;i++){const im=new Image;im.src=DATA.im['w_'+l[i]];await im.decode();const[w,h]=W_[l[i]],z=(N-6)/480,x=i%cols*N+3,y=(i/cols|0)*N+3,ww=Math.round(w*z),hh=Math.round(h*z);g.drawImage(im,x,y,ww,hh);const D=g.getImageData(x,y,ww,hh),d=D.data;for(let k=0;k<d.length;k+=4)if(d[k+3]){const q=d[k]*3;d[k]=L[q];d[k+1]=L[q+1];d[k+2]=L[q+2]}g.putImageData(D,x,y);U[l[i]]=[x/cv_.width,y/cv_.height,(x+ww)/cv_.width,(y+hh)/cv_.height];await wait(0)}
 if(!LC[c]||A[c])return;A[c]={t:tex(cv_),U}},
 drop=c=>{if(A[c]){gl.deleteTexture(A[c].t);delete A[c]}},
 // one piece: centre, width, turn, strength. v0..v1 = only that part of its height
 put=(c,n,x,y,w,r,a,fl=1,hs=1,v0=0,v1=1)=>{const s=A[c];if(!s||a<.01)return;const[W,H]=W_[n],[u0,q0,u1,q1]=s.U[n],h=w*H/W*hs;if(v0>0||v1<1){quad(s.t,x,y+h*((v0+v1)/2-.5),w*fl,h*(v1-v0),0,u0,mix(q0,q1,v0),u1,mix(q0,q1,v1),1,1,1,a,0);return}quad(s.t,x,y,w*fl,h,r,u0,q0,u1,q1,1,1,1,a,0)};
const B={
 // behind the body while it rushes. two fainter ones stay where it was
 ride(f,m,n,w,o){const c=f.ch,F=f.face,h=m.h&&m.h[0],t1=h?Math.min(30,m.h[m.h.length-1].b-h.a+7):20,L=[],r=o.r||0,dy=o.lo?W_[n][1]/W_[n][0]*w*.46:300*f.c.h/575;fxl(t1+10,(e,u)=>{const live=e.t<t1&&f.st=='atk';if(live){if(e.t%5==1&&L.length<2)L.push([f.x,f.y,e.t]);e.px=f.x;e.py=f.y}const z=w*(.72+.28*out(cl(e.t/6)));for(const[x,y,t]of L){const v=cl((e.t-t)/13);put(c,n,x-F*(70+30*v),GY-y-dy,z*.9,r*F,.26*(1-v),F)}put(c,n,(e.px??f.x)+F*(o.dx??-10),GY-(e.py??f.y)-dy,z,r*F,.8*cl(e.t/2)*(live?1:cl((t1+10-e.t)/10)),F)},{back:true,kp:1})},
 dive(f,m,n,w){const c=f.ch,F=f.face;fxl(70,(e,u)=>{const live=f.st=='atk'&&f.mv=='s4'&&f.y>4&&!e.end;if(live){e.px=f.x;e.py=f.y}else e.end??=e.t;const v=e.end?cl((e.t-e.end)/9):0;if(v>=1){e.t=e.l;return}put(c,n,(e.px??f.x)-F*20,GY-(e.py??f.y)-f.c.h*.42,w*(.7+.3*out(cl(e.t/7))),1.02*F,.76*cl(e.t/3)*(1-v),F)},{back:true,kp:1})},
 // thrown out of the hand
 shot(f,m,n,w){const c=f.ch,F=f.face;let p=null;fxl(20,(e,u)=>{p=p||palm(f);const q=out(u);put(c,n,p[0]+F*(w*.36+90*q),n=='c5'?GY-w*.33:p[1],w*(.6+.45*q),0,.78*cl(e.t/2)*cl((1-u)*2.4),F)},{back:true,kp:1})},
 // the path of the hand: turns fast at first, then only fades
 swing(f,m,n,w,o){const c=f.ch,F=f.face,r0=o.dn?.4:o.up?-1.1:-.55,r1=o.dn?1.9:o.up?-.25:.75;fxl(19,(e,u)=>{const q=out(cl(e.t/9)),a=.86*cl(e.t/2)*cl((1-u)*2.2),x=f.x+F*(130+60*q),y=GY-f.y-f.c.h*.58;put(c,n,x,y,w*(.8+.25*q),mix(r0,r1,q)*F,a,F);if(e.t>2&&e.t<13)put(c,n,x,y,w*(.76+.22*q),(mix(r0,r1,q)-.32)*F,a*.3,F)},{back:true,kp:1})},
 // up out of the floor in one push, a little too far, and gone
 up(f,m,n,w,o){const c=f.ch,F=f.face,x=f.x+F*(o.dx??110),[W,H]=W_[n];fxl(27,(e,u)=>{const z=e.t<6?.22+.88*sn(e.t/6*1.57):1.1-.1*cl((e.t-6)/5),h=w*H/W*z,s=n=='e2'?((e.t>>2)%2?-1:1):F;put(c,n,x,GY+26-h/2,w*(1.12-.12*z),0,.84*cl(e.t/2)*cl((1-u)*2.5),s,z)},{back:true,kp:1})},
 floor(f,m,n,w,o){const c=f.ch,F=f.face,x=f.x+F*(o.dx??(o.hx?150:40)),l=/^su/.test(f.mv)?44:32;fxl(l,(e,u)=>{const q=out(cl(e.t/8)),g=n=='d3'||n=='d4'||n=='b6'?.55+.45*q+.18*u:.7+.3*q;put(c,n,x,GY+16,w*g,0,(n=='d4'?.5:.78)*cl(e.t/2)*cl((1-u)*2.4),F,n[0]=='d'?.72:.62)},{back:true,kp:1})},
 // round the body: the far half behind it, the near half in front
 round(f,m,n,w,o){const c=f.ch,F=f.face,ln=n=='b5';for(const nr of[0,1]){if(ln&&nr)break;fxl(30,(e,u)=>{const q=out(cl(e.t/8)),a=.8*cl(e.t/2)*cl((1-u)*2.4),y=GY-f.y-(o.lo?70:f.c.h*(ln?.46:.42)),s=(e.t>>2)%2?1:-1;if(ln)put(c,n,f.x+F*20,y-26*u,w*(.8+.2*q),0,a,s,.8+.25*q);else put(c,n,f.x,y,w*(.7+.35*q),0,a,s,.78,nr?.5:0,nr?1:.5)},{back:!nr,kp:1})}},
 // strength being gathered: comes from outside onto the body and stands round it
 aura(f,m,n,w){const c=f.ch,big=/^su/.test(f.mv),l=big?44:30;fxl(l,(e,u)=>{const q=out(cl(e.t/11)),k=n=='f2'||n=='f5'?.72+.28*q:1.35-.35*q,z=w*k*(f.c.h/575),[W,H]=W_[n],y=n=='f2'?GY-f.y+18-z*H/W/2:GY-f.y-f.c.h*(n=='f5'?.66:.52);put(c,n,f.x,y,z*(n=='f2'?1+.012*sn(e.t*.9):1),SPIN[n]?f.face*e.t*(n=='f3'?.02:.035):0,.72*cl(e.t/5)*cl((1-u)*3),n=='f2'?((e.t>>2)%2?1:-1):1)},{back:true,kp:1})}};
const T0={aura:()=>2,ride:h=>Math.max(1,h-3),up:h=>Math.max(1,h-1),floor:h=>h,swing:h=>Math.max(1,h-3),shot:()=>10,dive:()=>5,round:h=>Math.max(1,h-3)};
const AT={};for(const c in T_){AT[c]={};for(const m in T_[c]){const M_=m!='hit'&&MV[c]&&MV[c][m];if(!M_)continue;const h=M_.h&&M_.h[0];AT[c][m]=T0[T_[c][m][0]](h?h.a:/^su/.test(m)?4:9)}}
// once for every move, when its moment has come
hStep=(old=>f=>{old(f);if(f.st!='atk'||f.plm===f.mvId||G.mode=='sim'||!A[f.ch])return;const t0=AT[f.ch][f.mv];if(t0==null||f.t<t0)return;f.plm=f.mvId;const q=T_[f.ch][f.mv];B[q[0]](f,f.m,q[1],q[2],q[3]||{})})(hStep);
loadCh=(old=>l=>old(l).then(async r=>{await Promise.race([Promise.all([...new Set(l)].filter(c=>T_[c]&&LC[c]).map(c=>bake(c).catch(()=>{}))),wait(4000)]);return r}))(loadCh);
// where a heavy blow lands, behind the one who is hit
const hit=(a,d)=>{const c=a.ch,n=T_[c].hit,x=d.x,y=cl(GY-d.y-d.c.h*.56,120,GY-60),q=a.x<d.x?1:-1,r0=n=='a4'?0:rnd(-.4,.4),sp=n=='a5'?.09:.006;fxl(20,(e,u)=>{const z=out(cl(e.t/9));put(c,n,x+q*16,y,(n=='a6'?540:n=='a4'?620:500)*(.5+.5*z+.08*u),r0+q*e.t*sp,.82*cl(e.t/1.5)*cl((1-u)*2.3),1)},{back:true,kp:1})};
return{A,drop,T:T_,C,has:c=>!!A[c],takes:f=>!!(A[f.ch]&&T_[f.ch][f.mv]),hit,bake,put,W:W_}})();
