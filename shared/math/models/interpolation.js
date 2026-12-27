import { gauss } from "./gauss.js";
import { rational } from "./triple.js";
import { schoolPolynomial } from "./polynomial.js";

// One observation of f^(order)(x) gives one row, in descending powers
// a,b,c,… for the blackboard. Internally polynomials use ascending powers.
// A unique solution may have degree strictly below the requested bound.
export function interpolatePolynomial(bound,observations){
  if(!Number.isSafeInteger(bound)||bound<0||bound>20)throw RangeError("Gradgrenze von 0 bis 20 angeben");
  const rows=observations.map(({x,y,order=0})=>{
    if(!Number.isSafeInteger(order)||order<0)throw RangeError("Ableitungsordnung prüfen");
    const a=rational(x);
    const row=Array.from({length:bound+1},(_,i)=>{
      const power=bound-i;
      if(power<order)return rational(0);
      let v=rational(1);
      for(let j=0;j<power;j++)v=v.mul(j<order?power-j:a);
      return v;
    });
    return [...row,rational(y)];
  });
  const result=gauss(rows);
  return {...result,polynomial:result.kind==="point"?schoolPolynomial([...result.origin].reverse()):null};
}
