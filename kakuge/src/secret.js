// ---------- hidden things. nothing on the screen gives them away except a number; the shadows whisper about them when they win
const SEC={v:{},sk:{},
 L:{MOON:['月面','……月で戦いたい。英語で4文字'],SNOW:['雪','……雪、降らないかな。英語で'],ICE:['氷の床','……こおりの床。英語で3文字'],MONO:['白黒映画','……色のない昔。MO＿O'],HANABI:['花火','……夏の夜、ドーン。英語で6文字'],RETRO:['昔のゲーム','……カクカクの昔。RE＿RO'],sh:['影の姿','……おまえも影になれる。長押しで'],gd:['金の姿','……鬼をたおすと、金になる'],ran:['乱入者','……無傷で勝て。誰か来るぞ'],ng:['真夜中の客','……夜中に来い'],id:['待つ影','……はじまっても、動くな'],lg:['ロゴの太鼓','……ロゴを10回たたけ'],tp:['つつかれた勝者','……勝ったら、つついてみろ']},
 d(){return store.d.sec||(store.d.sec={})},n(){const d=this.d();return Object.keys(this.L).filter(k=>d[k]).length},
 found(k){const d=this.d();if(d[k])return 0;d[k]=1;store.save();SND.play('gold',.5,1.5);const n=this.n(),t=Object.keys(this.L).length;toast(`<b>隠し要素「${this.L[k][0]}」</b>　${n} / ${t}`,1);return 1},
 // one line for the page of codes
 sum(){const d=this.d(),l=Object.keys(this.L).filter(k=>d[k]);return`見つけた隠し要素 <b>${l.length}</b> / ${Object.keys(this.L).length}`+(l.length?'<br>'+l.map(k=>this.L[k][0]).join('・'):'')},
 // a code: true when it was one. the same word again turns it off
 code(c){if(!/^(MOON|SNOW|ICE|MONO|RETRO|HANABI)$/.test(c))return 0;const v=this.v;v[c]=!v[c];if(v[c]&&c=='MOON')v.ICE=0;if(v[c]&&c=='ICE')v.MOON=0;this.look();SND.play(v[c]?'ok':'back',1,v[c]?1.2:.8);this.found(c)||toast(`${this.L[c][0]} ${v[c]?'ON':'OFF'}`);return v[c]?`${this.L[c][0]} ON。${/MOON|ICE/.test(c)?'1戦だけと練習で使える':'もう1回入れると消える'}`:`${this.L[c][0]} OFF`},
 look(){const c=$('#gl');c.style.filter=this.v.MONO?'grayscale(1) contrast(1.12)':'';c.style.imageRendering=this.v.RETRO?'pixelated':'';aq()},
 snow(){const d=new Date;return this.v.SNOW||stI!=3&&stI!=6&&d.getMonth()==11&&(d.getDate()==24||d.getDate()==25)},
 // the turn of the year, or the word: every knock-out sends fireworks up far behind. inside a building only their light and a dull thud arrive
 hana(){const d=new Date,m=d.getMonth(),n=d.getDate();return this.v.HANABI||m==11&&n==31||m==0&&n<4},
 sky(){if(!G||G.phase!='ko'||G.mode=='sim'||!this.hana())return;const t=G.t;if(t<(this.ht||0))this.hn=0;this.ht=t;const L=[8,30,52,80,108],i=this.hn||0;if(i>=L.length||t<L[i])return;this.hn=i+1;const pal=[PAL.gold,PAL.fire,PAL.blue,PAL.purp,PAL.gold][i],x=CAM.x+[-430,420,-90,-620,600][i]/CAM.z,y=CAM.y-[250,300,340,230,250][i]/CAM.z,z=[1,.85,1.1,.8,.95][i],ins=stI==3||stI==6;light(x,pal[1],ins?.5:.8);sfx('hanabi',ins?.25:.6,ins?.7:1+rnd(-.08,.08),x);if(ins)return;
  P({x,y,l:18,s0:380*z,s1:620*z,k:GLOW,pal,a:.7,back:1});vfx('hana',x,y,700*z/CAM.z,512*z/CAM.z,64,pal,{img:'hana',pop:1,back:true});for(let k=0;k<16*Math.max(.5,Q.parts);k++){const a=rnd(TAU),q=rnd(5,11)*z;P({x,y,vx:Math.cos(a)*q,vy:Math.sin(a)*q,g:.14,dr:.04,l:rnd(50,85),s0:rnd(9,13),s1:3,k:STREAK,st:1,back:1,pal})}},
 night(){return new Date().getHours()<4},
 // a whisper about something not found yet. every other win of a shadow at most
 hint(){const d=this.d(),l=Object.keys(this.L).filter(k=>!d[k]);return l.length&&Math.random()<.45?this.L[l[Math.random()*l.length|0]][1]:''},
 // the other way to stand there: a black shadow, and gold for whoever has beaten the oni with this fighter
 skin(c){const g=(this.d().g||'').includes(c),s=this.sk[c];this.sk[c]=!s?'s':s=='s'&&g?'g':'';if(this.sk[c]=='s')this.found('sh');SND.play(this.sk[c]?'don':'back',.8,1.2);buzz(40);this.art(c)},
 art(c){$('#art').style.filter=twoP||SL.mode=='net'?'':this.sk[c]=='s'?'brightness(.07) drop-shadow(0 0 3px '+el(c)[2]+') drop-shadow(0 0 10px '+el(c)[2]+')':this.sk[c]=='g'?'grayscale(1) sepia(1) saturate(3.2) hue-rotate(-8deg) brightness(1.08)':''},
 // nothing was pressed since the bell: the shadow waits as well
 wait(f){if(!this.idl||!G||G.mode!='cpu'||G.opt.run||f.side!=1||GH.w)return 0;const I=f.op.inp;if(I&&(I.l||I.r||I.u||I.d||I.a||I.k||I.g||I.s||I.q)){this.idl=0;return 0}if(f.op.st!='idle')return 0;if(++this.idl==420){UI.say('……ねてる？','l',90,1);this.found('id')}return this.idl>150},
 // two rounds without a scratch: somebody else has been watching
 ran(){if(!G||G.opt.hc||NET.on||twoP||ONI||GH.w||G.mode!='cpu'||G.opt.free||G.opt.ran||G.kow!=0||store.d.lv<1||G.f[1].st_.dealt||G.f[0].wins<2||LASTO.p[0]=='n')return 0;const o={...LASTO,p:[LASTO.p[0],'f'],ran:1,hc:null};this.rn=1;const e=document.createElement('div');e.className='rnu';e.innerHTML='<b>乱入!</b><p>何者かが、戦いを見ていた</p>';$('#ui').append(e);SND.music(null);SND.play('grav',1,.8);buzz(120);
  Promise.all([loadCh(o.p).catch(()=>{}),wait(2300)]).then(()=>{e.remove();this.rn=0;if(scr!='game')return;foe(o);LASTO=o;SL.p=[...o.p];launch(o,false);this.found('ran')});return 1}};
// where they hook in
launch=(old=>(o,q)=>{old(o,q);if(!G)return;if(!o.net&&!o.run){if(SEC.v.MOON)G.mod='low';else if(SEC.v.ICE)G.mod='ice'}const c=G.f[0].ch;if(!o.net&&!twoP)G.f[0].skn=SEC.sk[c]||'';SEC.idl=1;if(o.ngt)SEC.found('ng')})(launch);
showResult=(old=>()=>{if(SEC.rn||SEC.ran())return;if(ONI&&!NET.on&&!GH.w&&G.kow==0){const d=SEC.d(),c=G.f[0].ch;if(c!='n'&&!(d.g||'').includes(c)){d.g=(d.g||'')+c;store.save();SEC.found('gd');toast(`${CH[c].name}の金の姿が使える。キャラ選択で絵を長押し`,1)}}SEC.tp=0;old()})(showResult);
aiS=(old=>(f,o,L)=>{if(SEC.wait(f)){f.inp=blank();return}old(f,o,L)})(aiS);aiE=(old=>(f,o)=>{if(SEC.wait(f)){f.inp=blank();return}old(f,o)})(aiE);
aq=(old=>m=>{old(m);if(SEC.v.RETRO){Q.w=300;setQ()}})(aq);
tick=(old=>()=>{old();SEC.sky()})(tick);
amb=(old=>()=>{old();if(SEC.snow()&&ART.at.amb!='snow'&&G)for(let i=0;i<3;i++)P({x:CAM.x+rnd(-1500,1500),y:GY-rnd(500,1250),vx:rnd(-1.6,.2),vy:rnd(2.4,5),l:rnd(150,230),...flake(),k:GLOW,add:0,sn:1,a:.95,pal:[[.9,.94,1],[.9,.94,1],[.9,.94,1]],back:Math.random()<.7?1:0})})(amb);
FOEM.say=(old=>function(k){const t=old.call(this,k);return t||(NET.on||twoP?'':SEC.hint())})(FOEM.say);
pSel=(old=>()=>{old();SEC.art(SL.cur)})(pSel);
versus=(old=>()=>{if(SL.mode=='cpu'&&!twoP&&!GH.w&&!ONI&&SEC.night()&&SL.p[1]&&Math.random()<.34){SL.p[1]='C';SL.ng=1}else SL.ng=0;old()})(versus);
foe=(old=>o=>{old(o);if(SL.ng&&o.p[1]=='C')o.ngt=1})(foe);
// fingers
{let t0=0,c0='',n=0,nt=0;const hit=(e,r)=>e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;
addEventListener('pointerdown',e=>{if(scr=='sel'&&!twoP&&SL.mode!='net'&&!SL.lock&&!(e.target.closest&&e.target.closest('button,#inf'))&&hit(e,$('#art').getBoundingClientRect())){c0=SL.cur;clearTimeout(t0);t0=setTimeout(()=>{if(scr=='sel'&&SL.cur==c0&&!SL.lock)SEC.skin(c0)},650)}
 if(scr=='ttl'&&e.target.closest&&e.target.closest('.logo')){const w=performance.now();n=w-nt<900?n+1:1;nt=w;SND.play('don',.35+.05*n,1+.06*n);kick($('#ttl .lgo'),[{transform:'scale(.95)'},{transform:'scale(1.03)',offset:.5},{transform:'none'}],150);buzz(12);if(n==10){n=0;SND.play('cut',1);SEC.found('lg');if(SND.bufs.onib)SND.music('onib',.4);else if(SND.dec)SND.dec('onib').then(()=>scr=='ttl'&&SND.music('onib',0))}}
 if(scr=='res'&&G&&!twoP&&!NET.on&&!(e.target.closest&&e.target.closest('button'))&&hit(e,$('#rim').getBoundingClientRect())){const i=$('#rim');SND.play('hitM',.5,.9+.05*(SEC.tp||0));kick(i,[{translate:'0'},{translate:'14px 0'},{translate:'-8px 0'},{translate:'0'}],200);if(++SEC.tp==5){SEC.found('tp');SND.play('gold',.4,1.8)}}},true);
for(const t of['pointerup','pointercancel','scroll'])addEventListener(t,()=>clearTimeout(t0),true)}
