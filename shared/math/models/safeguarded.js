import { bisection } from "./bisection.js";
import { newton } from "./newton.js";
import { rational } from "./triple.js";

// One safeguarded step for a polynomial. Accept a proposed tangent
// intercept only in the middle half, never at the old ends. Both
// quarter points are included, so a surviving width of 3L/4 is legal.
export function safeguarded(f,left,right,from){
  const before=bisection(f.exact,rational(left),rational(right));
  const {a,b,width}=before,x=rational(from);
  if(x.sub(a.x).n<0n||x.sub(b.x).n>0n)throw RangeError("Startpunkt in die Klammer legen.");
  const q=width.div(4),lo=a.x.add(q),hi=b.x.sub(q);
  const tangent=newton(f)(x);
  const hit=before.root?.x??(tangent.kind==="root"?x:null);
  const inside=tangent.kind==="step"&&tangent.next.sub(lo).n>=0n&&tangent.next.sub(hi).n<=0n;
  const mode=hit?"known":inside?"tangent":"middle";
  const testX=hit??(inside?tangent.next:a.x.add(b.x).div(2));
  const test={x:testX,y:f.exact(testX)};
  const after=!test.y.n?bisection(f.exact,testX,testX):
    a.y.n*test.y.n<0n?bisection(f.exact,a.x,testX):bisection(f.exact,testX,b.x);
  return {before,lo,hi,tangent,mode,test,after};
}
