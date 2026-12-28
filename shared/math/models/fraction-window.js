import { Fraction as Q } from "../core/numbers.js";

// A finite screen has neighbouring pixels. The open interval never
// runs out of numbers. Compare exactly before projecting any location.
export function fractionWindow(first,last){
  const left=Q.from(first),right=Q.from(last),width=right.sub(left);
  if(width.n<=0n)throw RangeError("Zwei verschiedene geordnete Grenzen wählen");
  const midpoint=left.add(right).div(2);
  const position=q=>Q.from(q).sub(left).div(width);
  const inside=q=>{
    const f=position(q);
    return 0n<f.n&&f.n<f.d;
  };
  return {left,right,midpoint,position,inside};
}
