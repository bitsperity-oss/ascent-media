import { schoolPolynomial } from "./polynomial.js";
import { rational } from "./triple.js";
import { newton } from "./newton.js";
import { halvingLog } from "./halving-log.js";
import { heron,certified } from "./roots.js";

// Both methods report an estimate before the next test. In particular
// row 0 is the SAME starting point, with no iteration charged to either.
// For square roots only, Heron's reciprocal gives an independent error
// certificate for Newton. Do not silently generalise this extra bracket.
export function rootPaths(area,a,b,count){
  const A=rational(area),left=rational(a),right=rational(b);
  if(A.n<=0n||left.n<0n||right.sub(left).n<=0n||!Number.isSafeInteger(count)||count<0||count>7)
    throw RangeError("Positive Fläche, nichtnegative Grenzen und bis zu sieben Schritte angeben.");
  const f=schoolPolynomial([A.mul(-1),0,1]);
  const log=halvingLog(f.exact,left,right,count);
  const x=log.brackets[0].root?.x??left.add(right).div(2);
  const tangent=newton(f);
  const rows=heron(A,x,count).map((h,i)=>{
    const bracket=log.brackets[i]??log.last;
    const lo=bracket.root?.x??bracket.a.x,hi=bracket.root?.x??bracket.b.x;
    const radius=hi.sub(lo).div(2),mid=lo.add(radius);
    const step=tangent(h.x),gap=h.hi.sub(h.lo);
    return {i,mid,lo,hi,radius,h,gap,step,
      roundMid:places=>certified(A,lo,hi,places),
      roundNewton:places=>certified(A,h.lo,h.hi,places)};
  });
  return {f,log,rows};
}
