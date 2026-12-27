import { gcd } from "../core/numbers.js";
function natural(n){
  if(!Number.isSafeInteger(n)||n<1)throw new RangeError("Positive ganze Zahl erwartet");
  return n;
}
export function divisor(a,b){
  return Number(gcd(natural(a),natural(b)));
}
export function period(a,b){
  return natural(a/divisor(a,b)*b);
}
export function hits(a,b,t){
  const step=Math.floor(t+1e-8);
  const together=period(a,b);
  return {step,left:step%a===0,right:step%b===0,last:Math.floor(step/together)*together};
}
export function factors(n){
  let rest=natural(n);
  if(rest>1e7)throw new RangeError("Zahl zu groß für ein Schaubild");
  const parts=[];
  for(let i=2;i*i<=rest;i++)while(rest%i===0){
    parts.push(i);rest/=i;
  }
  if(rest>1)parts.push(rest);
  return parts;
}
export function remainders(x,y){
  let a=natural(x), b=natural(y);
  const rows=[];
  while(b>0){
    const r=a%b;
    rows.push({a,b,q:(a-r)/b,r});
    a=b;b=r;
  }
  return rows;
}
