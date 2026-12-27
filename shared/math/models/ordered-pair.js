import { Fraction as Q } from "../core/numbers.js";
const q=x=>x instanceof Q?x:Q.decimal(x);

// A counterexample to strict increase survives bisection. The procedure
// certifies only comparisons. Completeness and differentiability enter
// separately when reasoning about the limiting point.
export function nonIncreasingPair(f,a,b){
  const at=x=>({x,y:q(f(x))});
  function step(left,right){
    const span=right.x.sub(left.x),rise=right.y.sub(left.y);
    if(span.n<=0n||rise.n>0n)throw RangeError("a < b mit f(a) ≥ f(b) erwartet");
    const middle=at(left.x.add(right.x).div(2));
    const first=middle.y.sub(left.y).n<=0n;
    return {left,right,span,rise,middle,first,next:()=>first?step(left,middle):step(middle,right)};
  }
  return step(at(q(a)),at(q(b)));
}
