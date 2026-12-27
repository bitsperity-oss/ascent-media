import { Fraction as Q } from "../core/numbers.js";
import { polynomial } from "../core/expression.js";

export const rational=x=>x instanceof Q?x:typeof x==="string"?polynomial(x)[0]:Q.decimal(x);
export function triple(v){
  if(v.length!==3)throw RangeError("Drei Koordinaten erwartet");
  return v.map(rational);
}
export function readTriple(text){
  let s=String(text).trim();
  if(s.length>160)throw new SyntaxError("Bitte kürze die Eingabe.");
  const wrapped=s.startsWith("(")&&s.endsWith(")")||s.startsWith("[")&&s.endsWith("]");
  if(wrapped){
    let d=0;
    for(let i=0;i<s.length;i++){
      d+=Number("([".includes(s[i]))-Number(")]".includes(s[i]));
      if(!d){if(i===s.length-1)s=s.slice(1,-1);break;}
    }
  }
  const parts=s.split(/[|;]/);
  if(parts.length!==3||!parts.every(x=>x.trim()))throw new SyntaxError("Trenne die drei Koordinaten mit |. Das Komma gehört zur Dezimalzahl.");
  return triple(parts.map(x=>x.trim()));
}
export const float3=v=>triple(v).map(x=>x.number());
export const equal3=(a,b)=>triple(a).every((x,i)=>x.equals(rational(b[i])));
export const difference=(a,b)=>triple(a).map((x,i)=>x.sub(rational(b[i])));
export const mult=(a,k)=>triple(a).map(x=>x.mul(rational(k)));
export const translate=(a,v,k=1)=>triple(a).map((x,i)=>x.add(rational(v[i]).mul(rational(k))));
export const halfWay=(a,b)=>translate(a,difference(b,a),new Q(1,2));
export const inner=(a,b)=>triple(a).reduce((s,x,i)=>s.add(x.mul(rational(b[i]))),new Q(0));
export const squared=v=>inner(v,v);
export function crossProduct(a,b){
  const u=triple(a),v=triple(b);
  return u.map((_,i)=>{
    const j=(i+1)%3,k=(i+2)%3;
    return u[j].mul(v[k]).sub(u[k].mul(v[j]));
  });
}
// Return the unique t with v = t·u, or null. A zero direction does not
// determine a parameter, even when both vectors vanish.
export function multiple(u,v){
  const dir=triple(u),i=dir.findIndex(x=>x.n!==0n);
  if(i<0)throw RangeError("Der Nullvektor bestimmt keine Richtung");
  const t=rational(v[i]).div(dir[i]);
  return equal3(mult(dir,t),v)?t:null;
}
