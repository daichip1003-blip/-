// ---------- the pictures in between. some fighters have the steps of a punch, a kick, a jump, a guard and a turn drawn one by one (codes A..).
// nothing about the blows changes: the added steps lie before the first and after the last moment that can hit
const TWN={
 m:{a1:'10>A15 16:00',a2:'12>A13 7:A12 18:A12 23:00',a3:'26:A24 28:A23 31:A25 35:A26 40:00',fk:'9:A22 12:A23 23:A24 26:A23 29:A25 34:A26 39:00',hv:'29:A24 31:A23 34:A25 38:A26 42:00',up:'31:A45',ch:'',s1:'5:A12 25:A12 30:00',s2:'44:A35',ef:'36:A35',da:'29:A35',wl:'32:A35',aj:'4:A22'},
 k:{a1:'3:A12 12:A15 18:00',a2:'20:A14 28:00',a3:'32:A35 40:00',fk:'9:A22 12:A23 23:A24 26:A23 29:A25 34:A26 39:00',hv:'34:A35 42:00',up:'31:A45',s2:'44:A24 49:A25 54:A26 59:00',ef:'30:A35',da:'25:A35',s1:'35:A35',wl:'36:A35'}};
// the tables get their final timing in quick(), so these go in right after it, once
const twPut=c=>{const W=TWN[c];if(!W||W.on)return;W.on=1;for(const k in W){const m=MV[c][k];if(k=='on'||!W[k]||!m)continue;const sw={},add=W[k].split(' ').filter(z=>{const[a,b]=z.split('>');return!b||!(sw[a]=b)}).map(z=>{const[t,q]=z.split(':');return[+t,q]}),h=m.h||[],bad=add.filter(q=>h.some(b=>q[0]>=b.a&&q[0]<=b.b));if(bad.length)console.warn('tween',c,k,bad.join());MV[c][k]={...m,p:[...m.p.map(([t,q])=>[t,sw[q]||q]),...add].sort((a,b)=>a[0]-b[0])}}};
// everybody else makes do with what is there: after a kick the knee comes back before the foot is put down
const KNE={H:'42',B:'42',U:'42',D:'42',J:'42',Q:'42',L:'42',V:'42',X:'42',Z:'42',F:'42',p:'46',a:'45'},KNX=/^(13|5[25])$/,
 twKnee=c=>{const S=MV[c];if(!KNE[c]||S.tw1)return;Object.defineProperty(S,'tw1',{value:1});for(const k of['a2','a3','fk','hv','ef','da','wl','jg','bk']){const m=S[k];if(!m||!m.h||!m.h.length||m.air)continue;const l=m.p[m.p.length-1],b=m.h[m.h.length-1].b;const low=l[1]=='56'&&m.p[0][1]=='20',n=low?'20':KNE[c];if(!low&&(!KNX.test(l[1])||!KICKP.test(c+l[1])))continue;const t=Math.max(b+3,m.T-13),e=Math.min(t+6,m.T-3);if(t<=l[0]||e<=t+2)continue;S[k]={...m,p:[...m.p,[t,n],[e,'00']]}}};
// after a punch the arm comes back to the face before it sinks into the stance
const ARM='aierpyHBUDJQLVXF',
 twArm=c=>{const S=MV[c];if(!ARM.includes(c)||S.tw2)return;Object.defineProperty(S,'tw2',{value:1});for(const k of['a1','a2','a3','hv','bk']){const m=S[k];if(!m||!m.h||!m.h.length||m.air)continue;const l=m.p[m.p.length-1],b=m.h[m.h.length-1].b;if(l[1]=='00'||l[1]=='20'||KICKP.test(c+l[1])||lowNow({pose:c+l[1]}))continue;const t=Math.max(b+3,m.T-9),e=t+4;if(t<=l[0]||e>=m.T)continue;S[k]={...m,p:[...m.p,[t,'03'],[e,'00']]}}};
quick=(old=>c=>{old(c);twPut(c);twKnee(c);twArm(c)})(quick);
const twPose=f=>{const t=/^(js|air|land|hurt)$/.test(f.st)?f.t:G.tick-f.tws,w=f.tw0,p=f.pose.slice(1),T=G.tick-(f.twt??-99);switch(f.st){
 case'js':return'A41';
 case'air':return f.ln||f.hg>0?0:f.vy>12?'A42':f.vy>-7?'A43':f.y<150?'A45':'A44';
 case'land':return f.stun>8?0:t<2?'A45':t<f.stun-2?'A46':'A45';
 case'guard':return t<2&&w!='gstun'&&p=='03'?'A36':0;
 case'crouch':return t<2?f.ch=='m'?'A46':'A45':0;
 case'hurt':{const r=f.stun-t;return r<4?'A35':r<9&&t>6?'A33':0}
 case'idle':case'walk':if(T<5)return'A32';if(t<3){if(w=='guard'||w=='gstun')return'A36';if(w=='crouch'||w=='land'||w=='getup')return'A45'}if(t<5&&(w=='hurt'||w=='dash'))return f.st=='idle'?'A35':0}
 return 0};
const FAL=new Set('JQLVXZF');
poseOf=(old=>f=>{old(f);if(G.fin)return;if(FAL.has(f.ch)){if(f.st=='air'&&f.vy<-8&&!f.ln)f.pose=f.ch+'24';else if(f.st=='land'&&f.t<3)f.pose=f.ch+'25';return}if(!TWN[f.ch])return;if(f.st!==f.tw1){f.tw0=f.tw1;f.tw1=f.st;f.tws=G.tick}if(f.face!==f.twf){if(f.twf!=null&&(f.st=='idle'||f.st=='walk'))f.twt=G.tick;f.twf=f.face}const q=twPose(f);if(q)f.pose=f.ch+q})(poseOf);
F.prototype.reset=(old=>function(){old.call(this);this.tw0=this.tw1=this.twf=null;this.twt=-99;this.tws=0})(F.prototype.reset);
