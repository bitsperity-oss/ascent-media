import {Fraction as Q} from "../core/numbers.js";

// Station along a straight baseline, then width perpendicular to it.
// The area is the area of THIS broken line and the baseline. No estimate
// for the error at the actual bank follows from these soundings alone.
export function shoreSurvey(pairs){
  if(!Array.isArray(pairs)||pairs.length<2)throw RangeError("Zwei Uferpunkte fehlen.");
  const points=Array.from(pairs,([x,w])=>{
    const station=Q.from(x),width=Q.from(w);
    if(width.n<0n)throw RangeError("Breite unter null");
    return Object.freeze({x:station,w:width});
  });
  const strips=points.slice(1).map((b,i)=>{
    const a=points[i],span=b.x.sub(a.x);
    if(span.n<=0n)throw RangeError("Messstellen müssen in Laufrichtung aufeinander folgen.");
    return Object.freeze({a,b,span,area:a.w.add(b.w).mul(span).div(2)});
  });
  const area=strips.reduce((s,p)=>s.add(p.area),new Q(0));
  function index(x){
    if(x.sub(points[0].x).n<0n||x.sub(points.at(-1).x).n>0n)throw RangeError("Außerhalb des Stegs");
    return strips.findIndex(({b})=>b.x.sub(x).n>=0n);
  }
  function at(station){
    const x=Q.from(station),{a,b,span}=strips[index(x)];
    return a.w.add(b.w.sub(a.w).mul(x.sub(a.x)).div(span));
  }
  // Split the correction at the new station. The signed change in
  // width is vertical. The two altitudes run ALONG the baseline.
  function insert(station,width){
    const x=Q.from(station),w=Q.from(width),i=index(x);
    const {a,b}=strips[i];
    if(a.x.equals(x)||b.x.equals(x))throw RangeError("Hier ist schon eine Messstelle.");
    const predicted=at(x),change=w.sub(predicted);
    const left=change.mul(x.sub(a.x)).div(2),right=change.mul(b.x.sub(x)).div(2);
    const next=points.map(p=>[p.x,p.w]);
    next.splice(i+1,0,[x,w]);
    return {survey:shoreSurvey(next),predicted,change,left,right,delta:left.add(right)};
  }
  return Object.freeze({points:Object.freeze(points),strips:Object.freeze(strips),area,at,insert});
}
