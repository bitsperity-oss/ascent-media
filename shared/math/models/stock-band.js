import { rational } from "./triple.js";
import { schoolPolynomial } from "./polynomial.js";
import { extremes } from "./sign-chart.js";

// V' = a + d − bt, b > 0 on [0,T]. The same d is used at ALL times.
// For t >= 0 increasing d increases V(t) pointwise. Extremal curves
// and their peaks therefore bound the whole continuous family. A peak
// may occur at either endpoint, even in a family of concave parabolas.
export function stockBand({initial,rate,fall=1,low,high,end}){
  const [v,a,b,l,h,T]=[initial,rate,fall,low,high,end].map(rational);
  if(b.n<=0n||T.n<=0n||l.sub(h).n>0n)throw RangeError("Zeit, Abnahme und Grenzen prüfen");
  const member=d=>{
    const offset=rational(d);
    if(offset.sub(l).n<0n||offset.sub(h).n>0n)throw RangeError("Abweichung außerhalb des Bandes");
    const start=a.add(offset),zero=start.div(b);
    const stock=schoolPolynomial([v,start,b.div(-2)]);
    const result=extremes(stock,[zero],0,T);
    if(result.lowest[0].y.n<0n)throw RangeError("Vorrat würde negativ");
    const peak=result.highest[0];
    return {offset,stock,rate:result.rate,zero,peak,final:stock.exact(T)};
  };
  return {member,lower:member(l),upper:member(h),end:T};
}
