import { polynomial,OutsideGrammar } from "./expression.js";
import { Fraction as Q } from "./numbers.js";

// A rational translation of one real radical. Represent the signed
// irrational term by its sign and its exact square, without factoring.
const sign=q=>q.n<0n?-1:q.n>0n?1:0;
export function surd(offset,scale=0,inside=1){
  const [a,b,r]=[offset,scale,inside].map(Q.from);
  if(r.n<0n)throw RangeError("Unter einer reellen Quadratwurzel darf keine negative Zahl stehen.");
  return {a,sign:sign(b)*sign(r)||0,square:b.mul(b).mul(r)};
}
export function readSurd(input){
  if(input.length>160)throw new OutsideGrammar("Bitte kürze die Eingabe.");
  const text=input.trim().replace(/sqrt|wurzel/gi,"√");
  const i=text.indexOf("√");
  if(i<0)return surd(polynomial(text)[0]);
  if(text.includes("z")||i!==text.lastIndexOf("√"))
    throw new OutsideGrammar("Verwende einen Term mit einer einzigen Quadratwurzel, etwa 1 + √2.");
  const end=text.slice(i+1).trimStart();
  let length=0;
  if(end.startsWith("(")){
    let depth=0;
    for(const c of end){
      length++;
      depth+=Number(c==="(")-Number(c===")");
      if(!depth)break;
    }
    if(depth)throw new SyntaxError("Schließe die Klammer unter der Wurzel.");
  }else{
    length=end.match(/^(?:\d+(?:[.,]\d+)?|[.,]\d+)/)?.[0].length??0;
  }
  if(!length)throw new SyntaxError("Gib die Zahl unter der Wurzel an, zum Beispiel sqrt(2).");
  const r=polynomial(end.slice(0,length))[0];
  const poly=polynomial(text.slice(0,i)+"z"+end.slice(length),"z");
  if(poly.length>2)throw new OutsideGrammar("Löse Potenzen der Wurzel zuerst auf.");
  return surd(poly[0],poly[1],r);
}
// Compare u = d + v. Squaring once requires the same sign on each
// side. In u² − d² − v² = 2dv check signs again before squaring.
export function sameSurd(left,right){
  const d=right.a.sub(left.a);
  const a=sign(d),b=right.sign;
  const dd=d.mul(d),vv=right.square;
  const sumSign=a===b?a:a===0?b:b===0?a:a*sign(dd.sub(vv));
  if(left.sign!==sumSign)return false;
  const difference=left.square.sub(dd).sub(vv);
  return sign(difference)===a*b&&difference.mul(difference).equals(dd.mul(vv).mul(4));
}
