// ---------- a friend's shadow. how somebody plays (not how well) is counted while they play: near, middle and far, what they do how often.
// it travels as 37 letters with their score on the board, and whoever presses the name fights a fighter with those habits. nothing else about the person is in it
// practice only: the guard came a moment after the blow. in time or not is told in words, or nobody ever learns the timing
const LATE={g:0,see(){if(!G||!G.opt.free||G.phase!='fight')return;const f=G.f[0],g=f.inp&&f.inp.g?1:0;if(g&&!this.g&&f.st=='hurt'&&f.t<=12)UI.say('遅い! もうちょい早く','ctr',50,0);this.g=g}};
const GH={w:null,m:-1,st:'',id:-1,
 get c(){const d=store.d;return d.gh&&d.gh.length==38?d.gh:d.gh=Array(38).fill(0)},
 band:d=>d<300?0:d<680?1:2,
 kind(f){const m=f.mv||'';return m=='a1'?2:/^(fk|bk|up|af)$/.test(m)?3:m=='s1'?4:m=='s2'?5:m=='s3'?6:m=='s5'?7:m=='th'?11:-1},
 // only looks, never touches: the fight online must stay the same on both sides
 see(){if(!G||G.phase!='fight'||G.opt.free||G.bonus||twoP||this.w||G.mode=='sim')return;const f=G.f[meI()],o=f.op;if(f.ctl!='p'||!o)return;const d=Math.abs(o.x-f.x),B=this.band(d)*12,C=this.c,s=f.st;
  if(o.st=='atk'&&o.mvId!=this.id&&o.t>=16&&d<430&&(free(f)||s=='guard'||s=='gstun')){this.id=o.mvId;C[37]++;if(s=='guard'||s=='gstun')C[36]++}
  if(s=='atk'&&f.mvId!=this.m){this.m=f.mvId;const k=this.kind(f);if(k>=0)C[B+k]+=2}else if(s!=this.st){if(s=='air'&&f.t<3)C[B+8]+=2;else if(s=='dash')C[B+9]+=2;else if(s=='guard'&&o.st!='atk')C[B+10]++}
  else if(G.tick%20==0){if(s=='walk')C[B+((o.x>f.x)==(f.inp.r>0)?0:1)]++;else if(s=='idle')C[B+10]+=.5}
  this.st=s;if(C[0]+C[12]+C[24]>1500)for(let i=0;i<38;i++)C[i]/=2},
 // too little seen: no shadow yet
 code(){const C=this.c;if(C.slice(0,36).reduce((a,b)=>a+b,0)<160)return'';let t='';for(let b=0;b<3;b++){const q=C.slice(b*12,b*12+12),m=Math.max(1,...q);t+=q.map(v=>Math.round(35*v/m).toString(36)).join('')}return t+Math.round(35*(C[37]>7?C[36]/C[37]:.4)).toString(36)},
 ok:g=>typeof g=='string'&&/^[0-9a-z]{37}$/.test(g)?g:'',
 pick(d){const t=this.w.g,b=this.band(d)*12,q=[...t.slice(b,b+12)].map(c=>parseInt(c,36)+.6),s=q.reduce((a,v)=>a+v,0);let r=Math.random()*s,i=0;while(i<11&&(r-=q[i])>0)i++;return i},
 ai(f,o){const A=f.ai&&f.ai.gh?f.ai:f.ai={gh:1,q:[],cd:20,g:0,id:-1},I=blank(),R=Math.random;f.inp=I;if(G.phase!='fight')return;const dx=o.x-f.x,d=Math.abs(dx),F=dx>0?'r':'l',B=dx>0?'l':'r';
  if(o.st=='atk'&&o.t>=14&&d<430&&A.id!=o.mvId){A.id=o.mvId;if(R()<parseInt(this.w.g[36],36)/35)A.g=18}
  if(A.g>0){A.g--;I.g=1;return}
  if(A.q.length){const q=A.q[0];for(const c of q[0])I[c]=1;if(--q[1]<=0)A.q.shift();return}
  if(f.st=='atk'){if(f.m&&f.m.nx&&f.touch&&R()<.2)I.a=1;else if(f.touch==2&&f.m&&!f.m.sp&&f.t>(f.m.h&&f.m.h[0]?f.m.h[0].b:99)&&R()<.12){I[f.gauge>=100?'s':'k']=1;if(R()<.6)I[F]=1}return}
  if(f.st=='air'){if(d<280&&f.vy<4&&R()<.14)I.a=1;return}
  if(!free(f)||A.cd-->0)return;
  if(f.gauge>=100&&d<520&&R()<.4){A.q=[[R()<.5?'s':'s'+F,2]];A.cd=20;return}
  const k=this.pick(d);A.q=[[[F,14]],[[B,12]],[['a',2],['',7],['a',2],['',9],['a',2]],[[F+'a',2]],[['k',2]],[[F+'k',2]],[['dk',2]],[[B+'k',2]],[['u'+F,4]],[['q'+(d<250&&R()<.5?B:F),2]],d<400?[['g',16]]:[['',12]],[['g',2],['ga',2]]][k].map(q=>[...q]);A.cd=k<2?0:5+R()*12},
 tap(e){const li=e.target.closest&&e.target.closest('u.gh')&&e.target.closest('li[data-g]');if(!li||scr!='mnu')return;const r=(DAY.on?DAY:RANK).board().find(r=>r.k==li.dataset.g);if(!r||!this.ok(r.g))return;const go=()=>{document.body.classList.remove('hub');DAY.on=0;ONI=0;twoP=false;this.w={n:r.n,c:r.c,g:r.g,me:!!r.me};SND.play('ok',.9);select('cpu')};go()}};
// a guarded rush always leaves the one who rushed open for a moment: the same rule for everybody (two of them could press on for ever)
for(const c of HERO){const m=MV[c].s2,h=m&&m.h&&m.h[m.h.length-1];if(h)m.T=Math.max(m.T,h.b+h.bs+3)}
// こうしろう's chaser let the next rush follow for ever: holding forward and pressing one button beat 4 in 10 of the strong shadows. now it ends like everybody else's
MV.o.x.T=54;
