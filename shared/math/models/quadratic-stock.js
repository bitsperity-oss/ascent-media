import { schoolPolynomial } from "./polynomial.js";
import { derivative } from "./derivative.js";

// For a quadratic stock, the signed areas beneath the affine rate are
// trapezoids. Split at its zero before summing absolute contributions.
export function quadraticStock(coefficients,from,to){
  const stock=schoolPolynomial(coefficients),rate=derivative(stock);
  if(stock.degree>2||![from,to].every(Number.isFinite)||to<=from)
    throw RangeError("Quadratisches Modell und gültiges Zeitfenster erwartet");
  const slope=derivative(rate).value(0);
  const turn=slope?-rate.value(0)/slope:null;
  const corners=[from,...(turn>from&&turn<to&&turn!==null?[turn]:[]),to];
  if(corners.some(t=>!(stock.value(t)>=0&&Number.isFinite(stock.value(t)))))
    throw RangeError("Negative oder ungültige Bestände im Modellbereich");
  function at(t){
    if(!(Number.isFinite(t)&&from<=t&&t<=to))throw RangeError("Zeit außerhalb des Modellbereichs");
    const past=corners.filter(x=>x<t);
    const pieces=past.map((a,i)=>{
      const b=past[i+1]??t,u=rate.value(a),v=rate.value(b);
      return {a,b,u,v,area:(b-a)*.5*(u+v)};
    });
    const gain=pieces.reduce((s,c)=>s+Math.max(0,c.area),0);
    const loss=pieces.reduce((s,c)=>s+Math.max(0,-c.area),0);
    return {t,pieces,value:stock.value(t),rate:rate.value(t),gain,loss,change:gain-loss};
  }
  return {from,to,stock,rate,turn,corners,at};
}
