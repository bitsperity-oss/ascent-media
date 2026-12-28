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

// Two positions and the two directed increments on the same pair of
// axes. Snap the motion once, then map that exact point. Independently
// rounding x and u can make an equality such as u = 3 − 2x look false.
export function axisPartition(change,from,to,parts,steps=1000){
  if(!Number.isSafeInteger(parts)||parts<1||!Number.isSafeInteger(steps)||steps<1)
    throw RangeError("Anzahl der Teile und Schritte prüfen");
  const a=rational(from),run=rational(to).sub(a);
  if(run.n<=0n)throw RangeError("Wachsendes Ausgangsintervall wählen");
  const dx=run.div(parts),du=change.stretch(dx);
  return {dx,du,at(progress){
    if(!(Number.isFinite(progress)&&progress>=0&&progress<=1))
      throw RangeError("Position im Intervall wählen");
    const x=a.add(run.mul(Math.round(progress*steps)).div(steps));
    return {x,u:change.map(x)};
  }};
}
