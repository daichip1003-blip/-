// ---------- shadows with pictures. the skeleton of shadow.js still decides what they do; the pictures only show it
const FPI=new Set([...'zdtslwhqfMYSubcxjvgCTNG']),
 // skeleton pose -> picture
 FP={'00':'00','03':'03','20':'20','21':'21','32':'32','33':'33','31':'31','11':'11',ru:'11',bl:'20',wP:'10',wS:'10',wW:'10',wL:'10',xP:'12',xQ:'14',xS:'14',xW:'14',xL:'34',wK:'23',xK:'13',wO:'30',xO:'34',ho:'30',hw:'30',hx:'14',hu:'31',
  wa:'10',xa:'12',wb:'30',xb:'34',wc:'23',xc:'13',wj:'20',jj:'14',op:'14',fy:'15',wf:'23',fl:'15',rn:'14',hg:'15',hl:'15',up:'15',yB:'10',xB:'12',yL:'23',yU:'30',xY:'34'},
 // the one with the hoe swings it upward as well
 FPQ={f:{hu:'15'}},
 // when each picture of the walk stands for itself, 0..1 through two steps
 FWK={6:[0,1/6,2/6,3/6,4/6,5/6],5:[0,.13,.29,.5,.78],4:[0,.2,.45,.73],3:[0,.36,.68]},FWN={};
const fpWalk=f=>{const c=f.ch,n=FWN[c]||(FWN[c]=RIG.j[c+'45']?6:RIG.j[c+'44']?5:RIG.j[c+'43']?4:3),T=FWK[n],p=((f.wp||0)%1+1)%1;let i=n-1;while(p<T[i])i--;const a=T[i],b=i==n-1?1:T[i+1],u=(p-a)/(b-a),j=(i+1)%n;return u<.5?[c+'4'+i,c+'4'+j,u]:[c+'4'+j,c+'4'+i,1-u]};
const picOn=f=>f.pic??(f.pic=!!(FPI.has(f.ch)&&SP[f.ch+'00']&&RIG.j[f.ch+'00']));
const fpOf=(f,q)=>f.ch+(q=='32'&&f.st=='launch'?'35':FPQ[f.ch]&&FPQ[f.ch][q]||FP[q]||'00');
const isWk=q=>q[0]=='w'&&q[1]>='0'&&q[1]<='9';
// the picture of this moment, for people and for shadows
const picK=f=>{if(!f.c.sh)return f.pose;if(!picOn(f))return null;const q=f.pose.slice(1),k=isWk(q)?fpWalk(f)[0]:fpOf(f,q);return f.ch=='u'?crowd(f,k):k};
// the crowd gets smaller with its strength: six, then five, four, three. the one with the cape stays on top
const crowd=(f,k)=>{const L=' CBA'[kidN(f)-2]?.trim(),q=L?k[0]+L+k.slice(1):k;return META[q]&&SP[q]?q:k};
// where a shadow has to lean in further than its picture shows, so the blow lands where the fight says it does
const FLX={z:{xP:72,xQ:56,xO:80},d:{xO:105,ru:50},t:{xP:45},s:{xP:130,xS:220,ru:25},l:{xW:60,xL:70,xO:100},w:{xP:45,ru:65}},
 // arms that grow: how far the fist gets, how high, which arm (first joint)
 FAX={l:{xW:[745,0,2],xL:[640,95,5]}};
// those whose pictures were put together from one drawing: the lean follows from how far the blow has to go
const fpNeed=c=>{const o={},M=MV[c];for(const k in M)for(const h of M[k].h||[]){const q=(M[k].p.filter(p=>p[0]<=h.a).pop()||[0,'00'])[1],m=META[c+(FPQ[c]&&FPQ[c][q]||FP[q]||'00')];if(m&&h.x[1]>250)o[q]=Math.max(o[q]||0,cl(h.x[1]-60-(m.w-m.ax),0,c=='Y'?340:170))}return o};
const fpLean=f=>{const q=f.pose.slice(1),F=FLX[f.ch]||(FLX[f.ch]=fpNeed(f.ch)),L=f.st=='atk'&&FLX[f.ch][q]||0;f.lx=mix(f.lx||0,L,L?.55:.16);if(Math.abs(f.lx)<.5)f.lx=0;const A=f.st=='atk'&&FAX[f.ch]&&FAX[f.ch][q];if(A)f.axd=A;f.axu=mix(f.axu||0,A?1:0,A?.5:.3);if(f.axu<.03)f.axu=0},
 fpArm=(f,S,k)=>{if(!f.axu||!f.axd||!'xL'.includes(f.pose[1]))return S;const[X,Y,j]=f.axd,N=new Float32Array(S),x0=S[j*2],y0=S[j*2+1],w=j*2+4,x=mix(S[w],X-(f.lx||0)-60,f.axu),y=Y?mix(S[w+1],Y,f.axu):S[w+1];if(x<S[w])return S;N[w]=x;N[w+1]=y;N[w-2]=mix(x0,x,.48);N[w-1]=mix(y0,y,.48)+14*(1-f.axu);f.axp=[x+60,y];return N};
// eyes: they sit on the head bone
function fpEye(f){const k=picK(f),e=k&&META[k]&&META[k].e;if(!e)return null;const J=RIG.j[k],S=f.rs&&f.rs.k==k&&f.rs.s||J,s=f.sc||1,a=Math.atan2(S[1]-S[3],S[0]-S[2])-Math.atan2(J[1]-J[3],J[0]-J[2]),c=Math.cos(a),n=Math.sin(a),x=e[0]-J[2],y=e[1]-J[3];return[(S[2]+x*c-y*n+(f.lx||0))*s,(S[3]+x*n+y*c)*s]}
eyeAt=(old=>f=>{const e=f.c.sh&&picOn(f)&&fpEye(f);return e?[f.x+f.face*e[0],GY-f.y-e[1]]:old(f)})(eyeAt);
limb=(old=>(f,h)=>{if(!f.c.sh||!picOn(f))return old(f,h);const k=picK(f),J=f.rs&&f.rs.k==k&&f.rs.s||RIG.j[k];if(!J)return null;const s=f.sc||1,j=[4,7,10,13].filter(i=>i<9||J[i*2+1]>110).sort((a,b)=>J[b*2]-J[a*2])[0];return[(J[j*2]+(f.lx||0))*s,J[j*2+1]*s,j>7?f.c.h*.5:f.c.h*.74]})(limb);
fields=()=>{G.f.forEach((f,i)=>{if(f.c.sh&&!f.gone&&!picOn(f))field(f,i)});if(G.tw&&!picOn(G.tw))field(G.tw,2)};
body=(old=>(f,d)=>{if(!picOn(f))return old(f,d);const k=picK(f),q=f.pose.slice(1),s=d.sc||1,o={lean:0,c1:0,c2:0,br:0,t:G.tick/60,...d,x:d.x+(f.lx||0)*d.face*s};
 if(q=='bl'){o.rot=(f.rot||0)*.8;o.sc=s*.82;o.y+=26}
 if(o.flash&&!(f.fl>0))o.flash=[...o.flash.slice(0,3),o.flash[3]*.45];
 if(d.gho){sprite(k,o);return}
 // the demon's shadows and the second half of the last fight burn at the edge
 const g=G.opt&&G.opt.shin&&f.side==1?[1,.16,.06]:f.ph2?[1,.7,.2]:G.opt&&G.opt.en&&G.opt.en.oni?[.72,.18,1]:0;if(g&&!(o.lit&&o.lit[3]>.2))o.lit=[...g,(G.opt.shin&&f.side==1?.42:.24)+.08*Math.sin(G.tick*.13)];
 if(f.diss){o.alpha=(o.alpha??1)*(1-f.diss)**1.3;o.flash=[...f.c.sh.rim,.55*f.diss]}
 sprite(k,o);
 // while a blow is being loaded the eyes flare: that is what a player watches for
 if(!o.rot&&(o.alpha??1)>.4&&f.st=='atk'&&f.m&&f.m.h&&f.t<f.m.h[0].a){const e=fpEye(f);if(e){const c=f.m.arm||f.m.gold||f.mv=='q2'?[1,.8,.15]:f.c.sh.ec,u=cl(f.t/8);cellQ(GLOW,d.x+f.face*e[0],GY-d.y-e[1],120,64,0,...c,.75*u,1);cellQ(GLOW,d.x+f.face*e[0],GY-d.y-e[1],44,24,0,1,.95,.85,.9*u,1)}}})(body);
// the partner behind somebody has bones as well
stepTwin=(old=>()=>{old();const w=G&&G.tw;if(w&&picOn(w)){w.op=w.op||G.f[0];w.hp=1;w.max=1;fpLean(w);rigStep(w)}})(stepTwin);
