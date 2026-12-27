import { rational } from "./triple.js";

// A change of variable is directed. Preserve the order of the endpoints
// even for decreasing maps. A geometric width is always nonnegative.
export function axisChange(factor,shift=0){
  const k=rational(factor),b=rational(shift);
  if(!k.n)throw RangeError("Ein konstanter Ausdruck hat keine Umkehrung");
  const map=x=>rational(x).mul(k).add(b);
  const inverse=u=>rational(u).sub(b).div(k);
  const stretch=h=>rational(h).mul(k);
  function interval(a,c){
    const from=map(a),to=map(c),change=to.sub(from);
    return {from,to,change,width:change.n<0n?change.mul(-1):change};
  }
  return {k,b,map,inverse,stretch,interval,coefficient:rational(1).div(k),
    value:x=>k.number()*x+b.number()};
}
