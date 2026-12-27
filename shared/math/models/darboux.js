import { Fraction as Q } from "../core/numbers.js";
import { rational } from "./triple.js";
import { extremes } from "./sign-chart.js";

export function partition(a,b,n){
  if(!Number.isSafeInteger(n)||n<1||n>4096)throw RangeError("Zwischen einem und 4096 sichtbaren Streifen wählen");
  const x=rational(a),dx=rational(b).sub(x).div(n);
  if(dx.n<=0n)throw RangeError("Grenzen müssen wachsen");
  return Array.from({length:n+1},(_,i)=>x.add(dx.mul(i)));
}

// Use a complete list of stationary points for nonconstant polynomials.
// On a subinterval the extrema must be among its own two ends and
// those stationary points strictly inside. Heights may have either sign.
export function darboux(f,critical,edges){
  const cuts=edges.map(rational);
  if(cuts.length<2||cuts.some((x,i)=>i>0&&x.sub(cuts[i-1]).n<=0n))throw RangeError("Teilung prüfen");
  const interior=f.degree?extremes(f,critical.map(rational),cuts[0],cuts.at(-1)).entries.slice(1,-1):[];
  const nodes=cuts.map(x=>({x,y:f.exact(x)}));
  const candidates=nodes.slice(1).map((right,i)=>{
    const left=nodes[i];
    return [left,...interior.filter(({x})=>x.sub(left.x).n>0n&&x.sub(right.x).n<0n),right];
  });
  const bound=sign=>{
    let total=new Q(0);
    const cells=candidates.map((points,i)=>{
      const {x,y:height}=points.reduce((best,p)=>p.y.sub(best.y).n*sign>0n?p:best);
      const a=cuts[i],b=cuts[i+1],dx=b.sub(a),amount=height.mul(dx),prior=total;
      total=total.add(amount);
      return {i,a,b,dx,x,height,amount,prior};
    });
    return {total,cells};
  };
  const lower=bound(-1n),upper=bound(1n);
  return {lower,upper,gap:upper.total.sub(lower.total),cuts};
}
