import { schoolPolynomial } from "./polynomial.js";
import { derivative } from "./derivative.js";
import { discriminant } from "./discriminant.js";
import { Fraction as Q } from "../core/numbers.js";
const q=v=>v instanceof Q?v:Q.decimal(v);
const sign=x=>x.n===0n?0:x.n>0n?1:-1;
// Certify that *all* real roots were supplied before using parity to
// infer signs. A leftover quadratic is allowed only with D < 0.
export function signChart(f,zeros){
  if(f.degree===null)throw RangeError("Das Nullpolynom hat keine isolierten Nullstellen");
  let rest=f;
  const roots=zeros.map(q).sort((a,b)=>sign(a.sub(b))).map(x=>{
    const count=rest.multiplicity(x);
    if(!count)throw RangeError("Jede Nullstelle genau einmal angeben");
    for(let i=0;i<count;i++)rest=schoolPolynomial(rest.divide(x).quotient);
    return {x,count};
  });
  if(rest.degree&&!(rest.degree===2&&discriminant(...rest.coefficients.toReversed()).count===0))
    throw RangeError("Vollständigkeit der Nullstellen nicht gesichert");
  let right=sign(f.lead);
  for(const node of roots.toReversed()){
    node.right=right;
    node.left=right=node.count%2?-right:right;
    node.change=node.left!==node.right;
  }
  return {roots,at:x=>sign(f.exact(q(x)))};
}

// A closed, bounded interval, including ties and stationary endpoints.
// A zero without a sign change is a candidate but not an interior extremum.
export function extremes(f,zeros,a,b){
  const lo=q(a),hi=q(b);
  if(sign(lo.sub(hi))>=0)throw RangeError("Intervall prüfen");
  const rate=derivative(f),chart=signChart(rate,zeros);
  const inner=chart.roots.filter(({x})=>sign(x.sub(lo))>0&&sign(x.sub(hi))<0);
  const entries=[{x:lo},...inner,{x:hi}].map(node=>({...node,
    type:!node.count?"boundary":!node.change?"stationary":node.left===1?"high":"low",y:f.exact(node.x)}));
  const order=entries.toSorted((a,b)=>sign(a.y.sub(b.y)));
  return {entries,rate,chart,lowest:entries.filter(v=>v.y.equals(order[0].y)),highest:entries.filter(v=>v.y.equals(order.at(-1).y))};
}
