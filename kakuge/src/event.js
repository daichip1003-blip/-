// ---------- the time of year. not a secret at all: it stands on the title in big letters, and says what is different while it lasts
const EVT={
 L:[{k:'xm',a:[12,20],b:[12,25],t:['MERRY','CHRISTMAS'],s:'試合に雪が降る',e:'25日'},
  {k:'ny',a:[12,31],b:[12,31],t:['GOODBYE',y=>y],s:'KOで花火があがる',e:'今夜'},
  {k:'ny',a:[1,1],b:[1,5],t:['HAPPY NEW YEAR',y=>y],s:'KOで花火があがる',e:'5日'},
  {k:'su',a:[8,1],b:[8,15],t:['SUMMER','FESTIVAL'],s:'KOで花火があがる',e:'15日'},
  {k:'ha',a:[10,25],b:[10,31],t:['HAPPY','HALLOWEEN'],s:'夜の客が来る',e:'31日'}],
 now(d=new Date){const n=(d.getMonth()+1)*100+d.getDate();return this.L.find(e=>n>=e.a[0]*100+e.a[1]&&n<=e.b[0]*100+e.b[1])},
 is(k){const e=this.now();return!!e&&e.k==k},
 show(){document.querySelectorAll('#evt,#evb').forEach(e=>e.remove());const e=this.now();if(!e)return;const y=new Date().getFullYear(),T=e.t.map(s=>typeof s=='function'?s(y):s),b=document.createElement('div');b.id='evt';b.className=e.k;let f='';
  // snow in front of the figure, or fireworks behind the letters. a handful, moved by the graphics card alone
  if(e.k=='xm')for(let i=0;i<16;i++)f+=`<i style="left:${(i*61+17)%100}%;--s:${8+i*7%13}px;--d:${7+i*5%6}s;--w:${-(i*3.7%12)}s;--x_:${(i%2?1:-1)*(30+i*13%60)}px"></i>`;
  if((e.k=='ny'||e.k=='su')&&DATA.im.v_hana)for(let i=0;i<3;i++)f+=`<img src="${DATA.im.v_hana}" alt="" style="left:${[50,2,40][i]}%;top:${[-4,2,26][i]}%;--w:${i*1.3}s;--h:${[0,150,300][i]}deg">`;
  b.innerHTML=`<div class="fl">${f}</div><div class="tx"><b>${T[0]}</b><strong>${T[1]}</strong><p>${e.s}<s>${e.e}まで</s></p></div>`;$('#tim').after(b);if(e.k!='xm'){const q=document.createElement('div');q.id='evb';q.append(b.querySelector('.fl'));$('#tim').before(q)}}};
title=(old=>()=>{old();EVT.show()})(title);
// (the evenings of these days change the fights as well)
SEC.snow=function(){return!(G&&G.opt&&G.opt.shin)&&(this.v.SNOW||stI!=3&&stI!=6&&EVT.is('xm'))};
SEC.hana=function(){return this.v.HANABI||EVT.is('ny')||EVT.is('su')};
SEC.night=(old=>function(){return old.call(this)||EVT.is('ha')})(SEC.night);
