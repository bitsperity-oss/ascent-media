import { accumulation } from "./primitive.js";
import { rational } from "./triple.js";
import { schoolPolynomial } from "./polynomial.js";

// Redistribute every height by the same fraction of its signed deviation
// from the mean. Every intermediate profile has the original integral.
export function meanLevel(f,a,b){
  const lo=rational(a),hi=rational(b),width=hi.sub(lo);
  if(width.n<=0n)throw RangeError("Ein echtes Intervall für den Mittelwert wählen");
  const area=accumulation(f).over(lo,hi),mean=area.div(width);
  function at(progress){
    const t=rational(progress);
    if(t.n<0n||t.n>t.d)throw RangeError("Anteil außerhalb des Intervalls");
    return schoolPolynomial(f.coefficients.map((q,i)=>q.add((i?q.mul(-1):mean.sub(q)).mul(t))));
  }
  return {lo,hi,width,area,mean,at};
}
