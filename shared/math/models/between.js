import { signChart } from "./sign-chart.js";
import { schoolPolynomial } from "./polynomial.js";
import { rational } from "./triple.js";
import { accumulation } from "./primitive.js";

// The exact school case. Certify the cuts using the difference polynomial,
// including contacts of even order. Cut *before* taking absolute values.
export function between(f,g,a,b,zeros){
  const lo=rational(a),hi=rational(b);
  if(hi.sub(lo).n<=0n)throw RangeError("Zunehmende Grenzen erforderlich");
  const zero=rational(0),d=Math.max(f.coefficients.length,g.coefficients.length);
  const gap=schoolPolynomial(Array.from({length:d},(_,i)=>
    (f.coefficients[i]??zero).sub(g.coefficients[i]??zero)));
  const same=gap.degree===null;
  if(same&&zeros.length)throw RangeError("Gleiche Kurven haben keine isolierten Schnittstellen");
  const roots=same?[]:signChart(gap,zeros.map(rational)).roots;
  const cuts=[lo,...roots.map(r=>r.x).filter(x=>x.sub(lo).n>0n&&hi.sub(x).n>0n),hi];
  const integral=accumulation(gap);
  let balance=zero,area=zero;
  const parts=cuts.slice(1).map((right,i)=>{
    const left=cuts[i],signed=integral.over(left,right);
    const top=same?0:signed.n>0n?1:-1;
    const size=signed.mul(top);
    area=area.add(size);balance=balance.add(signed);
    return {i,left,right,top,signed,area:size};
  });
  return {f,g,gap,integral,roots,cuts,same,parts,area,balance};
}

export const boundaries=data=>data.parts.map(({i,left,right,top,area,signed})=>
  ({i,a:left.number(),b:right.number(),top,area:area.number(),signed:signed.number()}));
