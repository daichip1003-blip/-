// ---------- the small speaker of a phone gives back almost nothing below 300 Hz: a drum or a tremor made only of that is silence there.
// the ear hears a low note from its overtones alone, so the deep sounds get some. on headphones the deep part is still in it
const DEEPS={grav:3,don:1.1,quake:.8,fight:.7,explode:.5,land:.4};
function overtones(b){for(let ch=0;ch<b.numberOfChannels;ch++){const D=b.getChannelData(ch),R=b.sampleRate,a=Math.exp(-2*Math.PI*260/R),lp=1-Math.exp(-2*Math.PI*2600/R);
 for(const k in DEEPS){const s=DATA.aj.sfx[k];if(!s)continue;const i0=s[0]*R|0,i1=Math.min(D.length,i0+(s[1]*R|0)),m=DEEPS[k];let x1=0,h1=0,x2=0,h2=0,l=0,pk=0;const T=new Float32Array(i1-i0);
  for(let i=i0;i<i1;i++){const x=D[i],t=Math.tanh(x*5)+.45*Math.abs(Math.tanh(x*4));h1=a*(h1+t-x1);x1=t;h2=a*(h2+h1-x2);x2=h1;l+=lp*(h2-l);const y=x*.8+l*m;T[i-i0]=y;const q=Math.abs(y);if(q>pk)pk=q}
  const g=pk>.95?.95/pk:1;for(let i=0;i<T.length;i++)D[i0+i]=T[i]*g}}}
