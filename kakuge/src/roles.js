// ---------- what everybody is best at when there are more than two. one strength each, only in the brawl: a duel stays as it was.
// n name, d what it does, p power, k how hard it pushes, t damage taken, w how far it gets thrown, s legs, r reach of the special moves, b moves that also strike behind
const RL={T:{
 k:{n:'もらい火',d:'技を当てると、近くの相手にも炎が燃えうつる。固まってる所ほど強い。',p:1.09,k:1,t:1,w:1,s:1,r:1.05},
 m:{n:'空は庭',d:'空中で4回もとべる。空中の攻撃は1.3倍。落とされても帰ってこれる。',p:0.96,k:1.05,t:1,w:1.12,s:1.08,r:1.1},
 a:{n:'動かん山',d:'ふっ飛びにくい。地鳴りは、同じ足場にいる全員をはね上げる。',p:1.33,k:1.15,t:.92,w:.52,s:.94,r:1.05},
 i:{n:'くだけ散る氷',d:'凍った相手をなぐると氷がはじけて、まわりの全員に刺さる。',p:1.34,k:1,t:0.94,w:1,s:1,r:1.1},
 e:{n:'道づれの糸',d:'技を当てた相手と、近くのもう1人を糸でつなぐ。片方のダメージが、もう片方にも通る。',p:1.19,k:.95,t:1,w:1,s:1,r:1.1},
 o:{n:'まとめ斬り',d:'1回の刀で斬る人数がふえるほど、威力が上がる。3人なら1.7倍。見切った時も1.7倍。',p:1.03,k:1,t:1,w:1,s:1,r:1.12,b:['s2']},
 r:{n:'時のよどみ',d:'攻撃を当てた相手の時間が、しばらくおそくなる。',p:1.18,k:1,t:1,w:1,s:1,r:1.05},
 p:{n:'通りぬけ感電',d:'ダッシュで相手を通りぬけると、しびれさせる。何人でもまとめて。',p:1.4,k:1,t:1.02,w:1.1,s:1.06,r:1},
 y:{n:'ゲージどろぼう',d:'攻撃を当てると、相手の必殺ゲージをうばう。だれよりも先に超必殺。',p:1.13,k:1,t:1,w:1,s:1,r:1.05},
 H:{n:'つらぬく帽子',d:'投げた帽子は、だれに当たっても止まらない。行きも帰りも全員に当たる。',p:0.98,k:1,t:1,w:1,s:1,r:1.05},
 B:{n:'罠だらけ',d:'トラバサミを4つまで置ける。かかった相手を次になぐると1.5倍。',p:1.04,k:1,t:1,w:1.05,s:1,r:1.05},
 U:{n:'人間ボーリング',d:'フライパンでふっ飛ばした相手が、ほかの相手もなぎたおす。',p:1.1,k:1.1,t:1,w:1.05,s:1,r:1.05},
 D:{n:'場をしずめる声',d:'一喝で、まわりの全員をいっぺんに押しのける。囲まれても平気。',p:1.16,k:1.12,t:.86,w:.72,s:.98,r:1.05,b:['s3']},
 J:{n:'いん石',d:'高い所から落ちるほど、まっさかさまの衝撃が大きくなる。足場の上が最強。',p:1.17,k:1.08,t:.96,w:.85,s:1,r:1},
 Q:{n:'背後をとる',d:'うしろから当てると1.5倍。小さいから、すきまをぬけて背中へ回れる。',p:1.19,k:1,t:1,w:1.15,s:1.08,r:1},
 L:{n:'弱点の計算',d:'同じ相手に3回当てると弱点が見える。次の技は1.6倍で、大きくふっ飛ぶ。',p:1,k:1,t:1,w:1,s:1,r:1.08},
 V:{n:'満員御礼',d:'まわりに相手が多いほど強く、速くなる。3人に囲まれた時がいちばん強い。',p:0.94,k:1.02,t:.98,w:1,s:1,r:1.12,b:['s2']},
 X:{n:'自分の図形',d:'円の内がわを使うと、そこが陣地になる。中では自分はかたく、相手はおそい。',p:0.98,k:1,t:1,w:1,s:1,r:1.08},
 W:{n:'場外の釣り人',d:'空中にいる相手、場外の相手には1.35倍。帰ってくる所をねらえ。',p:0.93,k:1.05,t:1,w:.95,s:1,r:1.1},
 Z:{n:'つまみ食い',d:'当てたダメージの一部を食べて回復する。だれかをたおすと大もり。',p:0.97,k:1.08,t:1,w:.86,s:1,r:1.05},
 F:{n:'身がわり',d:'大きい攻撃をくらう瞬間に、近くの相手と入れかわる。10秒に1回。',p:1.02,k:1,t:1,w:1,s:1,r:1.05},
 n:{n:'なす。',d:'なす。',p:1.75,k:1.3,t:.58,w:.6,s:1.02,r:1.05}},
 no:0,of:f=>RL.T[f.ch]||RL.T.F,
 near(f,x,y,r,no){return G.f.filter(o=>o!==f&&o!==no&&BR.al(o)&&o.inv<=0&&!o.held&&o.st!='thrown'&&o.st!='down'&&Math.hypot(o.x-x,(o.y-y)*.8)<r)},
 // a blow that comes out of the strength itself. it never sets off another one, and never touches the running combo
 blow(a,o,h,t=1,px,q){if(!q)this.pop(a);G.later.push({t,f(){if(!G||!G.br||G.phase!='fight'||!RL.al2(a)||!BR.al(o)||o.inv>0||o.held||o.st=='thrown')return;const c=[a.combo,a.comboT,a.cd];const q_=a.st_.dealt||0;RL.no++;hurt(a,o,h,o.x,GY-o.y-300,{sp:1,ec:1,px:px==null?a.x:px});RL.no--;if(a.sw)a.sw.a+=(a.st_.dealt||0)-q_;[a.combo,a.comboT,a.cd]=c}})},
 al2:f=>!f.out,
 // the name of the strength lights up under one's own gauge when it does something
 pop(f){if(f.side!=BR.me||!BR.E||!BR.E[f.side]||f.pp_>G.tick-100&&f.pp_<=G.tick)return;f.pp_=G.tick;const e=BR.E[f.side];let q=e.querySelector('.str');if(!q){q=document.createElement('div');q.className='str';e.append(q)}q.textContent=RL.of(f).n;re(q,'on')},
 ext(f,h){/* the follow-up blow was made tall to catch one person sent up; among four it must not reach far over the raised arm */if(f.mv=='x'&&h.y[1]>740)return{...h,y:[h.y[0],740]};if(f.st!='atk'||!/^s\d/.test(f.mv||''))return h;const T=RL.of(f),q=T.b&&T.b.includes(f.mv);return T.r==1&&!q?h:{...h,x:[q?Math.min(h.x[0],-h.x[1]*.8):h.x[0]*(h.x[0]<0?T.r:1),h.x[1]*T.r]}},
 crowd:f=>G.f.reduce((n,o)=>n+(o!==f&&BR.al(o)&&Math.abs(o.x-f.x)<1000&&Math.abs(o.y-f.y)<800?1:0),0),
 // pure numbers: asked more than once for the same blow
 pw(a,d,h){const A=RL.of(a),D=RL.of(d);let m=A.p*D.t;switch(a.ch){case'm':if(!a.gr)m*=1.3;break;case'o':if(a.mv=='s5b')m*=1.7;else if(!RL.no&&a.rm_==a.mvId)m*=1+.35*Math.max(0,Object.keys(a.rs_).length-1);break;case'B':if(d.btr>0)m*=1.5;break;case'Q':if(d.face==sgn(d.x-a.x)&&Math.abs(d.x-a.x)>20)m*=1.5;break;case'L':if(d.lmk>0&&a.rl_===d.side)m*=1.6;break;case'V':m*=.94+.09*RL.crowd(a);break;case'W':if(!d.gr||Math.abs(d.x)>BR.G1)m*=1.35;break}
  if(d.ch=='X'&&RL.zin(d,d))m*=.72;return m},
 zin:(x,o)=>x.zo&&x.zo.t>0&&Math.abs(o.x-x.zo.x)<560&&Math.abs(o.y-x.zo.y)<460,
 line(x0,y0,x1,y1,w,c,a){cellQ(WHITE,(x0+x1)/2,(y0+y1)/2,Math.hypot(x1-x0,y1-y0),w,Math.atan2(y1-y0,x1-x0),c[0],c[1],c[2],a,0)},
 // after a blow has landed
 hit(a,d,h,v,ice,o){const sp=o.sp||a.m&&a.m.sp,big=h.k=='h',X=d.x,Y=d.y,ok=!(a.rlc>0);switch(a.ch){
  case'k':if((sp||big)&&ok){const L=RL.near(a,X,Y,640,d);if(L.length){a.rlc=26;for(const q of L){for(let i=1;i<5;i++)flames(mix(X,q.x,i/5),GY-mix(Y,q.y,i/5)-300,1,90,pal0(a),2,3,20);RL.blow(a,q,{d:34,k:'m',hs:20,bs:12,kb:9},6,X)}}}break;
  case'i':if(ice){for(const q of RL.near(a,X,Y,700,d)){RL.blow(a,q,{d:44,k:'m',hs:22,bs:12,kb:9},4,X);if(!q.ice&&!(q.frc>0)){q.frz=Math.min(2,(q.frz||0)+1);q.frt=260}}shards(X,GY-Y-300,30,[.72,.92,1],1.5);ring(X,GY-Y-300,620,PAL.ice,18,1)}break;
  case'e':if(sp){const q=RL.near(a,X,Y,1000,d)[0];if(q&&!(a.ti&&a.ti.t>0)){a.ti={a:d.side,b:q.side,t:300};sfx('swL',.6,1.7,X)}}break;
  case'r':d.slw=130;break;
  case'y':{const g=Math.min(d.gauge,3+v*.07);d.gauge-=g;a.gauge=Math.min(100,a.gauge+g);if(g>2)for(let i=1;i<4;i++)flames(mix(X,a.x,i/4),GY-mix(Y,a.y,i/4)-330,1,60,pal0(a),1,2,18)}break;
  case'U':if(big&&d.st=='launch')d.bal={by:a.side,t:46,h:{}};break;
  case'L':if(d.lmk>0&&a.rl_===d.side){d.lmk=0;d.lmc=0;d.vx*=1.4;d.vy*=1.1;ring(X,GY-Y-300,420,pal0(a),18,1)}else{if(a.rl_!==d.side){a.rl_=d.side;d.lmc=0}if(++d.lmc>=3){d.lmk=300;sfx('just',.6,1.6,X)}}break;
  case'Q':if(!a.gr&&o.px==null&&a.mv!='s4'){a.vy=Math.max(a.vy,16);a.aj=0}break;
  case'Z':{const u=Math.min(d.hp<=0?230:1e9,v*.12+(d.hp<=0?120:0));a.hp=Math.min(a.max,a.hp+u);if(u>12)flashAt(a.x,GY-a.y-420,70,PAL.gold,12)}break}},
 // the others: every tick, once everybody has moved
 tick(){for(const f of G.f){if(f.out||f.dead||f.gone)continue;if(f.sv_>0)f.sv_--;RL.sweep(f);RL.mercy(f);if(f.rlc>0)f.rlc--;if(f.btr>0)f.btr--;if(f.lmk>0&&!--f.lmk)f.lmc=0;if(f.sbc>0)f.sbc--;if(f.slw>0){f.slw--;if(G.tick%3==0&&!(f.fz_>0))f.fz_=1}if(f.ti&&f.ti.t>0){f.ti.t--;const p=G.f[f.ti.a],q=G.f[f.ti.b];if(!BR.al(p)||!BR.al(q)||Math.abs(p.x-q.x)>1900)f.ti.t=0}if(f.zo&&f.zo.t>0)f.zo.t--;if(f.fz_>1||f.tst>0)continue;
   if(f.ch=='p'){if(f.st=='dash'){for(const o of RL.near(f,f.x,f.y,230))if(!(f.pd_||(f.pd_={}))[o.side]){f.pd_[o.side]=1;RL.blow(f,o,{d:26,k:'m',hs:30,bs:12,kb:2},1);bolt(f.x,GY-f.y-300,o.x,GY-o.y-300,pal0(f),1,10)}}else if(f.pd_)f.pd_=null}
   if(f.st=='atk'&&f.rat!=f.mvId){const t=f.t;
    if(f.ch=='a'&&f.mv=='s1'&&t>=19){f.rat=f.mvId;for(const o of G.f)if(o!==f&&BR.al(o)&&o.gr&&Math.abs(o.y-f.y)<60&&Math.abs(o.x-f.x)>260&&Math.abs(o.x-f.x)<1250)RL.blow(f,o,{d:44,k:'h',hs:26,bs:16,kb:8,up:17},2+(Math.abs(o.x-f.x)/90|0));for(let i=1;i<6;i++)for(const s of[-1,1])G.later.push({t:i*2,f(){dust(f.x+s*i*210,2,1.1,[.6,.55,.5])}});ring(f.x,GY-f.y-10,1100,pal0(f),24,1.4)}
    if(f.ch=='D'&&f.mv=='s1'&&t>=14){f.rat=f.mvId;for(const o of RL.near(f,f.x,f.y,620))RL.blow(f,o,{d:30,k:'h',hs:26,bs:16,kb:22,up:13},1);ring(f.x,GY-f.y-380,820,pal0(f),20,1.4);shake(12)}
    if(f.ch=='X'&&f.mv=='s5'&&t>=24){f.rat=f.mvId;f.zo={x:f.hzx==null?f.x:f.hzx,y:f.y,t:480}}}
   if(f.ch=='J'){if(f.st=='atk'&&f.mv=='s4')f.jt=Math.max(f.jt||-9999,f.y);else if(f.jt>-9999){if(f.gr&&f.st=='land'){const H=cl(f.jt-f.y,0,1500);if(H>260){const R=280+H*.38;for(const o of RL.near(f,f.x,f.y,R))RL.blow(f,o,{d:26+H*.05,k:'h',hs:26,bs:18,kb:10+H*.008,up:15+H*.006},1);ring(f.x,GY-f.y-10,R*1.5,pal0(f),24,1.6);shake(12+H*.014);dust(f.x,10,1.8);sfx('quake',.8,1,f.x)}}f.jt=-9999}}
   // a body that was sent flying takes others with it
   if(f.bal){if(f.st!='launch'||--f.bal.t<0)f.bal=null;else{const a=G.f[f.bal.by];for(const o of RL.near(a,f.x,f.y,250,f))if(!f.bal.h[o.side]){f.bal.h[o.side]=1;RL.blow(a,o,{d:58,k:'h',hs:26,bs:14,kb:17,up:13},1,f.x)}}}
   RL.fly(f)}},
 // the flight: a trail that tells the speed, and whatever is solid above throws the body back
 // nobody is a ball for three: about two seconds of being beaten without a break and the rest goes through them until they are up.
 // and a hold ends when the one who holds is beaten
 mercy(f){const q=/^(hurt|launch|down|getup|thrown|gstun)$/.test(f.st)||f.held||f.ice>0||f.tst>0;f.hz=q?(f.hz||0)+1:Math.max(0,(f.hz||0)-3);
  // who has hold of whom: the others keep their hands off, and it ends with the one who holds
  const H=o=>o!==f&&BR.al(o)&&(o.st=='throw'||o.st=='rush'||o.st=='atk'&&o.m&&o.m.sp);
  if(!f.held&&f.st!='thrown'){f.hby=null;f.hl_=0}else{let o=f.hby;if(!o)o=f.hby=G.f.find(o=>H(o)&&o.tgt===f)||(f.lby&&f.lby!==f?f.lby:null);
   if(f.held&&o){if(H(o))f.hl_=0;else if(!(f.tst>0)&&!(f.ice>0)&&++f.hl_>(G.pj.some(p=>p.own==o.side&&Math.abs(p.x-f.x)<500)?90:24)){f.held=0;f.hby=null;f.hl_=0;f.rot=0;f.y+=4;f.set('launch');f.vy=9;f.vx=0;f.t=30}}}
  if(f.hz>110&&f.st=='launch'&&!f.held&&!(f.tst>0)&&!(f.lby&&f.lby.st=='atk'&&f.lby.m&&f.lby.m.sp))f.inv=Math.max(f.inv,24)},
 fly(f){const v=Math.hypot(f.vx,f.vy);if(f.st=='launch'){if(v>25&&G.tick%2==0){P({x:f.x,y:GY-f.y-280,l:15,s0:230,s1:60,k:GLOW,pal:pal0(f),a:.4});if(G.tick%4==0)smoke(f.x,GY-f.y-260,1,110,[.80,.80,.84],.34,2)}
   if(f.vy>17&&f.py_!=null&&!(f.bnn>1))for(let i=1;i<BR.P.length;i++){const p=BR.P[i],u=p[2]-70;if(f.x>p[0]&&f.x<p[1]&&f.py_+430<=u&&f.y+430>u){f.y=u-430;f.vy*=-.62;f.vx*=.92;f.bnn=(f.bnn||0)+1;f.fz_=Math.max(f.fz_||0,5);sfx('hitH',.7,.8,f.x);dust(f.x,3,1);sparks(f.x,GY-u,0,18,.9,PAL.hit);shake(12);break}}}else f.bnn=0;f.py_=f.y;
  // once the push has spent itself, any button or push of the stick puts the body back in order in mid-air
  if(f.st=='launch'&&(f.t>32&&f.vy<0&&f.y>f.bs_+260||f.hz>110&&f.t>12&&f.y>f.bs_+60)&&!f.held&&!(f.ice>0)){const I=f.inp;if(I.l||I.r||I.u||I.q||I.a||I.k||I.g){f.set('air');f.rot=0;f.bounce=0;f.spk=0;f.aj=Math.min(f.aj||0,0);f.ads=0;f.inv=Math.max(f.inv,8);f.vx=cl(f.vx,-17,17);ring(f.x,GY-f.y-280,170,KX.pal(f),12,.4)}}
  if(f.st=='launch'&&f.t<26){const I=f.inp;f.vx+=(I.r-I.l)*.6;f.vy+=((I.u||0)-(I.d||0))*.35}if(f.st!='air'&&f.adt>0){f.adt=0;f.alpha=1}},
 swap(d,a,h){if(d.ch!='F'||d.sbc>0||h.k!='h'||RL.no||d.m&&d.st=='atk'||['hurt','launch','down','getup','guard','gstun'].includes(d.st)||d.held||d.ice>0)return null;const o=RL.near(d,d.x,d.y,1500,a).sort((p,q)=>Math.abs(p.x-d.x)-Math.abs(q.x-d.x)||p.side-q.side)[0];if(!o||BR.busy(o)||o.rsp>0)return null;d.sbc=600;RL.pop(d);for(const f of[d,o]){smoke(f.x,GY-f.y-280,6,150,[.72,.62,.9],.5,5);sparks(f.x,GY-f.y-300,0,14,.8,pal0(d))}[d.x,o.x]=[o.x,d.x];[d.y,o.y]=[o.y,d.y];[d.bs,o.bs]=[o.bs,d.bs];[d.bs_,o.bs_]=[o.bs_,d.bs_];d.ox=d.x;d.oy=d.y;o.ox=o.x;o.oy=o.y;d.inv=Math.max(d.inv,14);sfx('poof',.9,1.3,d.x);return o},
// somebody beyond the picture: an arrow in their colour at the edge
 edge(f){const z=CAM.z,W=VW/2/z,H=540/z,y=GY-f.y-280,m=70/z,x_=cl(f.x,CAM.x-W+m,CAM.x+W-m),y_=cl(y,CAM.y-H+190/z,CAM.y+H-m);if(Math.abs(f.x-CAM.x)<W+60&&Math.abs(y-CAM.y)<H+200||f.dead)return;const r=Math.atan2(y-y_,f.x-x_)-Math.PI/2,s=(f.side==BR.me?84:62)/z,c=KX.rgb(BR.COL[f.side]);cellQ(GLOW,x_,y_,s*3,s*3,0,...c,.7,1);flush();quad(BR.T.tag[f.side],x_,y_,s,s,r,0,0,1,1,1,1,1,1,0)},
 draw(){for(const f of G.f){if(f.gone||f.out)continue;if(G.phase=='fight')RL.edge(f);
   if(f.ti&&f.ti.t>0){const p=G.f[f.ti.a],q=G.f[f.ti.b],c=pal0(f)[1],a=Math.min(1,f.ti.t/30);let x0=p.x,y0=GY-p.y-300;const n=7,sag=cl(260-Math.abs(p.x-q.x)*.14,20,200);for(let i=1;i<=n;i++){const u=i/n,x1=mix(p.x,q.x,u),y1=GY-mix(p.y,q.y,u)-300+sag*4*u*(1-u);RL.line(x0,y0,x1,y1,13,[.08,.04,.07],.7*a);RL.line(x0,y0,x1,y1,7,c,a);x0=x1;y0=y1}}
   if(f.lmk>0){const y=GY-f.y-330,s=330+30*Math.sin(G.tick*.2);cellQ(RING,f.x,y,s,s,0,1,.42,.2,.9,1);for(const r of[0,Math.PI/2])cellQ(WHITE,f.x,y,s*.9,5,r,1,.5,.3,.7,0)}
   if(f.slw>0){const y=GY-f.y-330,a=Math.min(1,f.slw/30)*.75,c=PAL.time[1];cellQ(RING,f.x,y,420,420,0,...c,a,1);RL.line(f.x,y,f.x+Math.cos(G.tick*.03)*120,y+Math.sin(G.tick*.03)*120,8,c,a);RL.line(f.x,y,f.x,y-160,6,c,a)}
   if(f.zo&&f.zo.t>0){const z=f.zo,a=Math.min(1,z.t/40),c=pal0(f)[1],y=GY-z.y;cellQ(GLOW,z.x,y,1300,170,0,...c,.35*a,1);cellQ(RING,z.x,y-2,1180,150,0,...c,.9*a,1);for(let i=0;i<4;i++){const q=G.tick*.02+i*Math.PI/2;cellQ(GLOW,z.x+Math.cos(q)*560,y+Math.sin(q)*70,70,50,0,...c,.9*a,1)}}}}};
// ---- a super is meant for the whole crowd. m = all around the hero, l = everything in front, f = whoever stands near the one it strikes: [shape, reach, share]
RL.SU={m:[['f',620,.6],['f',460,.5]],k:[['f',620,.4],['l',520,.4]],a:[['m',950,.6],['m',720,.7]],e:[['f',700,.5],['l',1700,.5]],i:[['m',1350,.5],['l',1900,.6]],o:[['l',950,.7],['l',1500,.6]],r:[['m',1500,.4],['f',560,.55]],p:[['m',1500,.5],['l',900,.35]],y:[['f',700,.5],['f',500,.4]],H:[['f',680,.6],['m',900,.35]],B:[['m',1200,.45],['f',460,.5]],U:[['f',460,.5],['l',950,.6]],D:[['m',1350,.6],['l',560,.5]],J:[['l',1050,.6],['f',950,.65]],Q:[['f',320,.35],['m',740,.6]],L:[['f',620,.5],['m',1400,.6]],V:[['m',1100,.55],['m',1500,.6]],X:[['m',950,.65],['f',620,.5]],W:[['f',540,.5],['m',1150,.5]],Z:[['f',650,.6],['l',1000,.5]],F:[['f',540,.5],['m',1250,.5]],n:[['f',950,.6],['m',1300,.5]]};
RL.sweep=f=>{const now=f.st_.dealt||0,su=/^su/.test(f.mv||'')&&(f.st=='atk'||f.st=='rush');if(su&&f.swi!==f.mvId){f.swi=f.mvId;f.sw={k:f.mv.startsWith('su2')?1:0,t:60,a:now,s:f.face}}const w=f.sw;if(!w)return;if(su)w.t=60;else if(--w.t<0){f.sw=null;return}
 const v=now-w.a;if(v<38&&!(v>8&&w.t==40))return;w.a=now;const S=(RL.SU[f.ch]||RL.SU.n)[w.k],T=BR.op(f);for(const o of G.f){if(o===f||o===T||!BR.al(o)||o.inv>0||o.held||o.st=='thrown'||o.st=='down'||Math.abs(o.y-(S[0]=='f'?T:f).y)>(S[0]=='m'?900:620))continue;const c=S[0]=='f'?T.x:f.x,d=o.x-c;if(Math.abs(d)>S[1]||S[0]=='l'&&d*w.s<-80)continue;const big=v>=110;RL.blow(f,o,{d:v*S[2]/Math.max(.2,powr(f,o,{},{})),k:big?'h':'m',hs:26,bs:16,kb:big?19:4,up:big?17:o.gr?0:7},2,c,1)}};
// ---- hands on the edge, a slip in the air, a dive, and leaning against the blow
RL.hang=f=>{const E=BR.G1,I=f.inp,O=f.old;if(f.gr)f.lgn=f.adg=f.ffl=0;if(f.lgc>0)f.lgc--;
 if(f.hg>0){const s=f.hs,n=240-f.hg;f.hg--;f.vx=f.vy=0;f.x=s*(E+64);f.y=-452;f.face=-s;f.t++;if(f.st!='air'||!f.hg){f.hg=0;f.lgc=40;return 0}poseOf(f);const P=k=>I[k]&&!O[k];let go=0;
  if(n>9){if(P('u')||P('q')||f.ctl=='cpu'&&n>16+f.side*5&&f.side%2)go=1;else if(P('a')||P('k'))go=4;else if(P('g')||I[s<0?'r':'l']||f.ctl=='cpu'&&n>18+f.side*5)go=2;else if(P('d')||I[s<0?'l':'r'])go=3}
  f.old={...I};if(!go)return 1;f.hg=0;f.lgc=36;f.buf={};if(go==1){f.y=-180;f.vy=f.c.jump*1.34;f.vx=-s*13;f.inv=Math.max(f.inv,10);sfx('jump',.7,1.1,f.x)}else if(go==2){f.x=f.ox=s*(E-120);f.y=f.oy=3;f.bs=f.bs_=0;f.vy=-2;f.vx=-s*4;f.inv=Math.max(f.inv,16);sfx('land',.5,1.2,f.x);dust(f.x,3,.7)}else if(go==4){f.x=f.ox=s*(E-90);f.y=f.oy=3;f.bs=f.bs_=0;f.vy=-2;f.inv=Math.max(f.inv,12);f.set('idle');f.start('up');sfx('swL',.6,1,f.x)}else f.vy=-8;return 1}
 if(f.st!='air')return 0;const X=Math.abs(f.x);
 // out over the void with the stick held towards the stage: the way back answers at once, instead of drifting on outwards
 if(X>E){const z=sgn(f.x);if((z>0?I.l:I.r)&&f.vx*z>-15)f.vx-=z*(f.vx*z>0?1.15:.45)*(f.lby&&G.tick-f.lbt<300?.15:1)/* sent out by a blow: much less of it, or nobody would ever fall */}
 if(X>E-10&&X<E+250&&f.y<-170&&f.y>-680&&f.vy<9&&!I.d&&!(f.lgc>0)&&(f.lgn||0)<4&&!(f.tst>0)){f.hg=240;f.hs=sgn(f.x);f.inv=Math.max(f.inv,f.lgn?6:44);f.lgn=(f.lgn||0)+1;f.aj=0;f.ads=0;f.adg=0;f.ffl=0;f.rot=0;f.buf={};sfx('guard',.5,1.5,f.x);flashAt(f.hs*E,GY-4,70,KX.pal(f),12);return 1}
 // guard in the air: gone for a moment, once until the next landing
 if(f.adt>0){f.adt--;f.buf={};if(f.adt>12)f.alpha=.45;else f.alpha=1}
 else if(I.g&&!O.g&&!f.adg&&f.t>2){f.adg=1;f.adt=30;f.inv=Math.max(f.inv,17);const d=I.r-I.l;f.vx=d*19;f.vy=Math.max(f.vy,I.u?15:3);sfx('swL',.6,1.7,f.x);ring(f.x,GY-f.y-280,200,KX.pal(f),12,.4)}
 // held down on the way down: a dive
 if(I.d&&f.vy<3&&!f.ffl&&++f.fdn>4){f.ffl=1;f.vy=Math.min(f.vy,-27);P({x:f.x,y:GY-f.y-560,vy:6,l:14,s0:260,s1:40,k:STREAK,st:1,pal:PAL.white,a:.6})}else if(!I.d)f.fdn=0;return 0};
// the clock has run out and nobody is ahead: one more touch decides
RL.over=()=>{if(G.sdn)return 0;const m=Math.max(...G.f.map(f=>f.out?0:f.lives)),L=G.f.filter(f=>!f.out&&f.lives==m);if(L.length<2)return 0;G.sdn=1;G.time=60*25;let n=0;for(const f of G.f){if(f.out)continue;if(f.lives<m){f.lives=0;f.out=f.gone=1;f.rk=G.f.filter(q=>q.lives>=m).length+1;continue}f.lives=1;f.dead=0;f.dd_=undefined;f.gone=0;const g=f.gauge,w=f.wins;f.reset();WHL.dress(f);f.wins=w;f.gauge=g;f.hp=f.lag=1;f.x=f.ox=(n-(L.length-1)/2)*900;f.y=f.oy=0;f.bs=f.bs_=0;f.hg=f.rp=f.rsp=f.hz=0;f.face=f.x>0?-1:1;f.set('idle');f.inv=f.sv_=70;f.tgt=null;n++}G.pj=[];G.later=[];UI.big('一発勝負','rd',90);sfx('round');rgbF([1,.3,.2],.4);return 1};
powr=(old=>(a,d,h={},o={})=>old(a,d,h,o)*(G.br?RL.pw(a,d,h):1))(powr);
hurt=(old=>(a,d,h,hx,hy,o={})=>{if(!G.br)return old(a,d,h,hx,hy,o);
 if(d.inv<=0&&!d.dead&&!d.out&&G.phase=='fight'){const s=RL.swap(d,a,h);if(s){d=s;hx=d.x;hy=GY-d.y-300}}
 if(!RL.no&&a.ch=='o'&&o.px==null&&a.st=='atk'){if(a.rm_!=a.mvId){a.rm_=a.mvId;a.rs_={}}if(d.inv<=0)a.rs_[d.side]=1}
 if(!RL.no&&d.inv<=0&&RL.pw(a,d,h)>RL.of(a).p*RL.of(d).t*1.21)RL.pop(a);const hp=d.hp,ice=d.ice>0,L=d.lives,r=old(a,d,h,hx,hy,o);if(r!='hit')return r;const v=Math.max(0,hp-d.hp);
 // the more has been lost, the further it goes: from about the same as ever to twice as far
 if(!d.dead&&(d.st=='launch'||d.st=='hurt')){const T=RL.of(a).k*RL.of(d).w,g=1-cl(d.hp/d.max),u=T*(d.st=='launch'&&h.k=='h'?.94+1.55*g*g+.4*g:1);d.vx*=u;if(d.st=='launch'&&d.vy>0)d.vy*=Math.min(1.45,1+(u-1)*.45);if(d.st=='launch'&&h.k=='h'&&g>.6&&!RL.no){const z=6+Math.round(8*(g-.6)/.4);d.fz_=Math.max(d.fz_||0,z);if(o.px==null)a.fz_=Math.max(a.fz_||0,z);shake(20)}}
 // tied to somebody: they feel it too
 if(!RL.no)for(const e of G.f)if(e.ti&&e.ti.t>0&&!e.out&&(e.ti.a==d.side||e.ti.b==d.side)&&a===e){const q=G.f[e.ti.a==d.side?e.ti.b:e.ti.a];if(BR.al(q)&&v>8){RL.blow(e,q,{d:v*.42/Math.max(.2,powr(e,q,{},{})),k:'m',hs:20,bs:10,kb:5},3,2*q.x-d.x)}}
 if(!RL.no)RL.hit(a,d,h,v,ice,o);return r})(hurt);
AB.spd=(old=>f=>old(f)*(G.br?RL.of(f).s*(f.ch=='V'?1+.04*RL.crowd(f):1)*(f.slw>0?.7:1)*(G.f.some(x=>x.ch=='X'&&x!==f&&RL.zin(x,f))?.6:1):1))(AB.spd);
AB.jump=(old=>f=>{if(old(f))return true;if(G.br&&f.ch=='m'&&(f.aj||0)<3){f.aj=(f.aj||0)+1;return true}return false})(AB.jump);
BR.back=(old=>function(f,k){old.call(this,f,k);f.hg=f.lgn=f.adg=f.ffl=f.adt=f.slw=f.lmk=f.lmc=f.btr=f.bnn=0;f.alpha=1;f.ti=f.zo=f.bal=f.sw=null;f.jt=-9999;f.py_=null})(BR.back);
BR.push=(old=>function(){old.call(this);if(G.phase=='fight')RL.tick()})(BR.push);
BR.tags=(old=>function(){this.front();RL.draw();old.call(this)})(BR.tags);
// a hat goes through everybody, once on its way out and once on its way back
BR.pj=(old=>function(p){old.call(this,p);const a=G.f[p.own];if(!G.br||a.ch!='H'||p.kind!='cap')return;if(p.lg_!==(p.rt?1:0)){p.lg_=p.rt?1:0;p.hs_={};p.hits=p.hn_=2}const d=a.ptg;if(p.hits<p.hn_){p.hs_[p.ld_]=1;p.hits=p.hn_;p.last=-99}const f=G.f.filter(o=>o!==a&&this.al(o)&&!p.hs_[o.side]).sort((q,w)=>Math.hypot(q.x-p.x,q.y-p.y)-Math.hypot(w.x-p.x,w.y-p.y)||q.side-w.side)[0];if(f){a.ptg=f;p.ld_=f.side}else p.last=p.t+1})(BR.pj);
// whoever beat you is your sworn enemy: beat them and one life comes back, once
BR.ko=(old=>function(a,d,dir){old.call(this,a,d,dir);if(a===d||!G||!G.br)return;let w=0;if(a.ktk===d.side){a.ktk=null;if(!a.kdn&&!a.out&&!G.sdn&&G.phase=='fight'){a.kdn=1;a.lives=Math.min(9,a.lives+1);w=1;flashAt(a.x,GY-a.y-400,260,KX.pal(a),24);ring(a.x,GY-a.y-280,520,KX.pal(a),24,1);sfx('gold',.8,1.1)}}if(d.lives>0)d.ktk=a.side;this.say(d,a,w)})(BR.ko);
BR.say=function(d,a,w){const q=this.E&&this.E[G.f.length+1];if(!q||a!==d&&w==null)return;const n=f=>`<i style="color:${this.COL[f.side]}"></i>${String(this.nm(f)).replace(/[&<>"]/g,'')}`;q.innerHTML=a===d?`${n(d)} 落下`:`${w?'<em>かたき討ち!</em>':''}${n(a)}「${CH[a.ch].line}」`;q.classList.remove('tip');re(q,'on')};
BR.fall=(old=>function(f){f.fal=(f.fal||0)+1;return old.call(this,f)})(BR.fall);
// what each of them will be remembered for: one title a head, the rarest first
RL.title=L=>{const o={},S=f=>f.st_,hurtN=f=>S(f).hitAtk+S(f).hitOpen+S(f).hitJump+S(f).proj,T=[['かたき討ち',f=>f.kdn||0,1],['KO王',f=>f.kos||0,3],['落ちぐせ',f=>f.fal||0,3],['ジャスト名人',f=>S(f).just||0,3],['コンボ職人',f=>S(f).max||0,9],['ダメージ王',f=>S(f).dealt||0,1],['鉄のガード',f=>S(f).guard||0,9],['投げられ役',f=>S(f).thrown||0,3],['まっさきに狙われた',hurtN,25],['逃げ上手',f=>1e3-hurtN(f),1],['がんばった',f=>1,0]];for(const[n,v,m]of T){const q=L.filter(f=>!o[f.side]).sort((a,b)=>v(b)-v(a))[0];if(q&&v(q)>=m&&v(q)>=Math.max(...L.map(v)))o[q.side]=n}for(const f of L)o[f.side]??='がんばった';return o};
// said where the hero is chosen
pSel=(old=>()=>{old();const e=document.querySelector('#inf p'),T=RL.T[SL.cur];$('#inf').classList.toggle('br',SL.mode=='br');if(SL.mode=='br'&&e&&T&&SL.cur!='n')e.innerHTML=`<em>${T.n}</em>${T.d}`;if(SL.mode=='br'&&RL.SU[SL.cur])document.querySelectorAll('#inf li.su b').forEach((b,i)=>{const q=RL.SU[SL.cur][i];if(q)b.textContent+='・'+{m:'全体',l:'前方',f:'周辺'}[q[0]]})})(pSel);
// not frozen again and again while already being beaten by everybody
freeze=(old=>(a,d,n)=>{if(G.br&&d.hz>100){d.frz=0;return}return old(a,d,n)})(freeze);
// four at once make four times the noise: the same sound twice in a moment is one sound, what is far from the picture is quieter
sfx=(old=>(n,v=1,p=1,x=0)=>{if(G&&G.br){const L=RL.sn||(RL.sn={}),t=G.tick,q=L[n];if(q!=null&&t>=q&&t-q<3)return;L[n]=t;const d=x?Math.abs(x-CAM.x)-1200:0;if(d>0)v*=Math.max(.35,1-d/2600);if(x)x=(x-CAM.x)*CAM.z||1/* left and right as on the picture */}return old(n,v,p,x)})(sfx);
