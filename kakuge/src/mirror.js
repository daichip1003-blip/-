// ---------- the same fighter on both sides: both have the same idea at the same moment. one step, one blow each, fist against fist, and back
// (only a greeting: the places are exactly as before when the bell rings, so nothing in the match changes)
const mirIntro=()=>G&&G.phase=='intro'&&G.round==1&&!G.opt.quick&&!G.run&&!G.opt.free&&!G.opt.qd&&!G.io&&G.mode!='sim'&&G.f[0].ch==G.f[1].ch&&G.f[0].ch!='n';
// how far the arm reaches and how high the fist is
const MIRR={k:[170,400],o:[170,400],Q:[165,290],a:[225,520],Z:[210,320],F:[215,430],J:[212,385],X:[220,430],W:[225,480],V:[212,415],D:[228,480],y:[222,440],L:[218,430],H:[208,415],i:[200,470],e:[205,415],m:[195,470],r:[195,440]};
function mirStep(t){const F=G.f;if(t==1)G.mir=F.map(f=>[f.x,f.ip]);const M=G.mir;if(!M)return;
 if(t>=104){F.forEach((f,i)=>{f.x=M[i][0];f.y=0;f.ip=M[i][1];f.lean=0});G.mir=null;return}
 const a1=MV[F[0].ch].a1.p,w=a1[0][1],h=a1[a1.length-1][1],mid=(M[0][0]+M[1][0])/2,[R,YH]=MIRR[F[0].ch]||[190,410],ez=u=>u*u*(3-2*u);
 F.forEach((f,i)=>{const s=i?1:-1,X=M[i][0],N=mid+s*R;
  if(t<30)f.ip=M[i][1];
  else if(t<46){f.ip=w;f.x=mix(X,N,ez((t-30)/16))}
  else if(t<62){f.ip=h;f.x=N+s*(t<48?0:Math.min(6,(t-48)*.6))}
  else if(t<78){const u=(t-62)/16;f.ip='20';f.x=mix(N+s*6,X,1-(1-u)*(1-u));f.y=Math.sin(u*Math.PI)*46}
  else{f.x=X;f.y=0;f.ip='00'}});
 if(t==31)for(const f of F){sfx('move',.7,1.1,f.x);dust(f.x,4,.8)}
 if(t==46){const y=GY-YH;sfx('parry',1,.85);sfx('hitH',.9,1.15);G.shk=Math.max(G.shk,22);G.stop=7;impact(mid,y,4,[1,.96,.86],.12);sparks(mid,y,0,70,1.2,PAL.hit);ring(mid,y,420,pal0(F[0]),22,1.4);buzz(35)}
 if(t==78)for(const f of F){sfx('land',.7,1,f.x);dust(f.x,5,.9)}}
