// ---------- which picture is shown when. one word for every step of a move's own table (. = leave it), t=pp puts one more in at step t
const POS={
k:{st:{run:'71',back:'72',gut:'44',head:'75',fly:'45',up:'46',win:'66',gs:'64',lg:'76',thud:'86',thr:['83','82'],intro:'52'},
 a1:'. 51',a2:'41 62',a3:'42 85',fk:'42 13',up:'81 54',aj2:'74 .',s1:'52 56',s2:'41 62 82 61 13',s3:'81 54',s4:'55 23',ch:'41',hv:'41 61',s5:'64',s5b:'81 54',su:'52 8=83',su2:'53 61',
 bk:'72 72 20',da:'53 53 20',ef:'41 76 61 .',af:'. 63 .',ad:'74 65',jg:'81 54',wl:'41 51 62 51 82 13 23=43',x:'41 51 82 81 54'},
m:{st:{run:'45',back:'65',gut:'61',fly:'62',up:'64',win:'66',js:'55',thud:'51',intro:'41'},
 a3:'41 52',fk:'56 13',up:'55 .',aj:'42 44',aj2:'42 46',hv:'41 52',s1:'. 54',s2:'51 53 54 43 52',s3:'55 .',s4:'42 46',s5:'41 53',su:'51 53 . 52 .',su2:'55 . 46 42 46',
 bk:'42 44 55',da:'45 51 54',ef:'51 43 52 .',af:'42 44',ad:'42 42 46',jg:'55 . 53 .',wl:'55 44 52 44 52',x:'41 53 . .'},
a:{st:{run:'54',back:'62',fly:'64',up:'65',win:'66',thud:'63',thr:['43','44'],intro:'61'},
 a2:'51 53',a3:'. 45',fk:'51 53',up:'44 .',aj2:'55 .',ch:'52',hv:'52 53',s1:'55 44',s2:'46 46 53',s3:'41 43',s4:'56 56',s5:'44 62',su:'43 44',su2:'46 41 41',th:'41 41',
 bk:'55 44',da:'46 53',ef:'44 43',ad:'56 56',jg:'55 42',wl:'51 53 52 53 43 42',x:'51 53 52'},
i:{st:{run:'45',back:'61',gut:'63',fly:'64',up:'65',win:'66',gs:'62',thud:'54',intro:'41'},
 a3:'51 52',fk:'61 .',up:'54 .',aj:'55 .',aj2:'55 .',hv:'61 46',s1:'41 42',s3:'44 53',s4:'55 .',s5:'62 43',su:'53 43',su2:'54 53 46 41',
 bk:'41 56 41',da:'45 52 51 13 45 .',ef:'41 44',af:'55 . 51 52 55',ad:'55 .',jg:'54 53',wl:'61 . . 43',x:'55 51 52 41'},
e:{st:{run:'45',back:'54',gut:'62',fly:'63',up:'64',win:'66',thud:'53',intro:'65'},
 a2:'43 .',a3:'41 .',fk:'43 .',up:'53 .',aj:'51 .',aj2:'51 52',hv:'43 .',s1:'46 45 43',s2:'55 51 .',s3:'44 55',s4:'51 52',s5:'53',su:'46 55',su2:'44 46 61 .',
 bk:'56 46',da:'54 46',ef:'41 61',af:'51 52',ad:'51 55',jg:'44 55 46',wl:'43 45 . 45 42',x:'46 55 45'},
o:{st:{run:'56',back:'62',gut:'63',fly:'64',up:'65',win:'66',gs:'61',thud:'45',intro:'46'},
 a1:'55 42',a2:'44 45',a3:'45 .',fk:'41 54',up:'41 .',aj:'. 56',aj2:'44 45',ch:'44',hv:'44 45',s1:'41 42 46',s2:'41 53 46',s3:'41 42 43 45 .',s4:'44 52',s5:'61',s5b:'55 42 46',su:'55 43 46',su2:'51 44 44 45 46',
 bk:'41 42 46',da:'41 43 46',ef:'44 45 51 54',af:'44 56 .',ad:'44 52',jg:'41 . 44 .',wl:'55 53 51 53 51 53 .',x:'41 43 46'},
r:{st:{run:'55',back:'62',gut:'63',fly:'64',up:'65',win:'66',thud:'65',intro:'41'},
 a2:'52 53',a3:'55 .',fk:'52 .',up:'42 .',aj:'54 .',aj2:'54 .',ch:'52',hv:'52 53',s1:'41 46',s2:'52 53 . 53 .',s3:'42 . 56 .',s4:'45 .',s5:'65 41',su:'51 44',su2:'42 43 .',
 bk:'44 41',da:'54 53',ef:'52 53 52 . 52 .',af:'54 .',ad:'45 .',jg:'42 . 44 53',wl:'52 53 43 .',x:'51 43 41'},
p:{st:{run:'43',back:'44',gut:'62',fly:'63',up:'41',win:'66',gs:'61',thud:'41',intro:'56'},
 a2:'. 51',a3:'42 53',fk:'46 .',up:'41 .',aj:'46 54',aj2:'46 53',hv:'42 51',s1:'65 51',s2:'42 53 6=43 12=42 18=43',s3:'41 46 54',s4:'46 .',s5:'41 55',su:'55',su2:'42 45 56',
 bk:'44 53 41',da:'42 51 . 51 . 53',ef:'. . . . . . . . 42 51',af:'46 54 53 .',ad:'46 54',jg:'41 . 51 .',wl:'. . . . . . 53',x:'43 51 53 . 54 .'},
y:{st:{run:'44',back:'43',gut:'62',fly:'63',up:'64',win:'66',gs:'61',thud:'54',intro:'65'},
 a3:'43 .',fk:'51 .',up:'54 .',aj:'53 .',aj2:'53 .',hv:'51 .',s1:'51 56',s2:'42 44 .',s3:'54 45',s4:'53 .',s5:'43',su:'51 43 45',su2:'66',
 bk:'43 51',da:'44 55 .',ef:'61 51 . .',af:'53 43 46',ad:'53 54',jg:'54 45',wl:'51 43',x:'42 45'},
H:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'66',js:'51',thud:'46',thr:['30','12'],intro:'31'}},
B:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'66',js:'51',thud:'46',thr:['12','53'],intro:'30'},hv:'41 52'},
U:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'66',js:'51',thud:'46',thr:['10','30'],intro:'31'}},
D:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'66',js:'51',thud:'46',thr:['30','53'],intro:'31'},su2:'11 .'},
J:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['75','75'],intro:'31'}},
Q:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'20',js:'20',thud:'25',thr:['74','75'],intro:'31'}},
L:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','75'],intro:'71'}},
V:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','75'],intro:'73'}},
X:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','75'],intro:'73'}},
W:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','73'],intro:'30'}},
F:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','75'],intro:'73'}},
Z:{st:{run:'61',back:'62',gut:'44',head:'65',fly:'45',up:'46',lg:'03',js:'20',thud:'25',thr:['74','75'],intro:'71'}},
n:{st:{run:'54',back:'54',gut:'62',fly:'64',up:'65',win:'66',thud:'76',thr:['74','52']},
 a2:'. 51',a5:'. 52',a6:'. 51',fk:'. 52',aj:'. 53',hv:'. 52',s1:'75 72',s2:'71 . 52',s3:'75 76',s5:'76 75',su:'75',su2:'55',
 bk:'74 76',da:'56 51 . 52',ef:'73 72 51',wl:'. . . . 73 72',x:'55 75'}};
// pictures of somebody down low: blows go over them, as with the old crouch
const LOWP=new Set(['20',...'k81 k76 k86 k65 m55 m51 a44 a63 a56 i54 e53 y42 y54 y53 p41 n76 H51 H54 H56 H46 H66 H63 B51 B54 B56 B46 B66 B63 U51 U54 U56 U46 U66 U63 D54 D56 D46 D66 D63 J25 J46 J54 J63 Q25 Q46 Q54 Q56 Q63 Q73 L25 L46 L56 V25 V46 V56 X25 X46 X56 W25 W46 W56 W63 Z25 Z46 Z56 F25 F46 F56'.split(' ')]);
const KICKP=/^(.[12]3|k(42|55|85)|m(44|46|51|52)|a45|i5[12]|e(52|61)|p5[34]|n5[36]|[HBUD](42|53|55)|[JQ](42|54|56)|Q(55|64)|L(42|56)|X42|V42|Z42|F42|[mk]A2[2-5])$/;
const lowNow=f=>f.pose.endsWith('20')||LOWP.has(f.pose);
for(const c in POS)for(const k in POS[c]){const m=MV[c]&&MV[c][k];if(k=='st')continue;if(!m||!m.p){console.warn('pose',c,k);continue}const w=POS[c][k].split(' '),p=m.p.map(q=>q.slice()),add=[];let i=0;for(const z of w){if(z.includes('=')){const[t,q]=z.split('=');add.push([+t,q])}else{if(!p[i])console.warn('pose',c,k,i);else if(z!='.')p[i][1]=z;i++}}
 // the table itself may be lent to ひでいち, so the fighter gets a copy
 MV[c][k]={...m,p0:m.p,p:[...p,...add].sort((a,b)=>a[0]-b[0])}}
// blows to the body bend them over, blows to the head throw the head back
function stPose(f,p){const S=POS[f.ch]&&POS[f.ch].st;if(!S)return p;switch(f.st){case'dash':return(f.dd>0?S.run:S.back)||p;case'gstun':return S.gs||p;case'guard':return f.inp&&f.inp.d&&S.lg||p;case'js':return S.js||p;case'hurt':return(f.hb_?S.gut:S.head)||p;case'launch':return S.fly||p;case'getup':return S.up||p;case'win':return S.win||p;case'land':return f.stun>8&&S.thud||p;case'throw':return S.thr?S.thr[f.t<16?0:1]:p;case'fin':return f.fp=='31'?S.win||p:p;case'intro':return!f.ip&&S.intro&&f.t<(f.side?74:58)?S.intro:p}return p}
// the flying picture already leans back: it only turns by what is missing until flat
const flyT=f=>{const J=RIG.j[picK(f)];if(!J)return 1.5;const h=hipm(J);return cl(1.5-Math.atan2(h[0]-J[2],J[3]-h[1]),.12,1.5)};
