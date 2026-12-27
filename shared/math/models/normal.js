import { density } from "./chance.js";

// Positive nodes and weights of the 8-point Gauss–Legendre rule.
// Integrate the requested interval directly. In the far right tail
// subtracting two rounded CDF values would lose the entire answer.
const nodes=[
  [.1834346424956498,.362683783378362],
  [.525532409916329,.3137066458778873],
  [.7966664774136267,.2223810344533745],
  [.9602898564975363,.1012285362903763]
];
function positive(lo,hi){
  if(lo>=40||lo===hi)return 0;
  if(lo===0&&hi>=40)return .5;
  // At z=40 the tail is below the positive range of binary64.
  // Stop earlier if the omitted tail is negligible relative to this one.
  const end=Math.min(hi,40,Math.sqrt(lo*lo+92));
  const parts=Math.max(1,Math.ceil((end-lo)*(end<=12?2:8)));
  const h=(end-lo)/(2*parts);
  let sum=0;
  for(let i=parts-1;i>=0;i--){
    const m=lo+(2*i+1)*h;
    for(const [u,w] of nodes)sum+=w*(density(m-u*h)+density(m+u*h));
  }
  return Math.min(.5,h*sum);
}
function interval(a,b){
  if(!(a<=b))throw RangeError("Intervallgrenzen prüfen");
  if(b<=0)return positive(-b,-a);
  if(a>=0)return positive(a,b);
  return positive(0,-a)+positive(0,b);
}
function coordinate(x){
  if(typeof x!=="number"||Number.isNaN(x))throw RangeError("Koordinate prüfen");
  return x;
}

export function normal(mean=0,sd=1){
  if(!Number.isFinite(mean)||!(sd>0)||!Number.isFinite(sd)||!Number.isFinite(density(0,0,sd)))
    throw RangeError("Endlichen Mittelwert und positive Standardabweichung wählen");
  const standard=x=>(coordinate(x)-mean)/sd;
  const raw=z=>mean+sd*coordinate(z);
  const height=x=>density(standard(x))/sd;
  const cdf=x=>interval(-Infinity,standard(x));
  const tail=x=>interval(standard(x),Infinity);
  const between=(a,b)=>{
    if(!(a<=b))throw RangeError("Intervallgrenzen prüfen");
    return interval(standard(a),standard(b));
  };
  function quantile(p){
    if(!Number.isFinite(p)||p<0||p>1)throw RangeError("Anteil aus [0, 1] erforderlich");
    if(p===0||p===1)return p?Infinity:-Infinity;
    if(p===.5)return mean;
    const goal=Math.min(p,1-p);
    let lo=0,hi=40;
    for(let i=0;i<60;i++){
      const mid=(lo+hi)/2;
      if(positive(mid,Infinity)>goal)lo=mid;else hi=mid;
    }
    return raw((p<.5?-1:1)*(lo+hi)/2);
  }
  return {mean,sd,height,standard,raw,cdf,tail,between,quantile};
}
