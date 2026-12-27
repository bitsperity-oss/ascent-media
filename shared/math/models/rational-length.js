import { Fraction as Q } from "../core/numbers.js";
import { squared } from "./triple.js";

// Return an exact root or null. A float that rounds to an integer does
// not establish that the components admit a rational unit vector.
function wholeRoot(n){
  let a=0n,b=1n<<BigInt(Math.ceil(n.toString(2).length/2));
  while(b-a>1n){
    const c=(a+b)/2n;
    if(c*c<=n)a=c;else b=c;
  }
  return a*a===n?a:null;
}
export function rationalLength(v){
  const q=squared(v),n=wholeRoot(q.n),d=wholeRoot(q.d);
  return n===null||d===null?null:new Q(n,d);
}
