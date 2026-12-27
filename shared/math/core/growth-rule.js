import { polynomial,OutsideGrammar } from "./expression.js";
import { Fraction } from "./numbers.js";

const guidance="Schreibe einen Startfaktor mal eine positive Basis hoch einen linearen Term, z. B. 3*2^(t/4). Eine Verschiebung darf am Ende stehen.";
const fail=()=>{throw new OutsideGrammar(guidance);};
function groupEnd(s,i,d){
  let depth=0;
  for(;i>=0&&i<s.length;i+=d){
    if(s[i]==="(")depth+=d;
    if(s[i]===")")depth-=d;
    if(!depth)return i;
  }
  throw SyntaxError("Eine Klammer fehlt.");
}
const value=s=>polynomial(s)[0];
const rational=x=>x instanceof Fraction?x:Fraction.decimal(x);
function integerPower(a,n){
  if(n<0n)return integerPower(new Fraction(1).div(a),-n);
  if(n>128n)throw new OutsideGrammar("Bitte vereinfache die Exponenten.");
  return new Fraction(a.n**n,a.d**n);
}
// Compare a · q^(k·x + j) + b by two exact invariants. Require a
// rational base and k, and integral j. A zero value of a or k is
// outside the task. Crossing the denominators avoids sampled equality.
export function growthRule(raw,variable="t",name="A"){
  if(raw.length>160||!(/^[a-z]$/i.test(variable)))fail();
  if(/\d\s+\d/u.test(raw))throw SyntaxError("Zwischen den Zahlen fehlt ein Rechenzeichen.");
  let s=raw.replace(/\s+/gu,"").replace(/[·⋅×]/g,"*").replace(/[÷:]/g,"/").replaceAll("−","-");
  const prefix=name+"("+variable+")=";
  if(s.startsWith(prefix))s=s.slice(prefix.length);
  else if(s.startsWith("y="))s=s.slice(2);
  while(s.startsWith("(")&&groupEnd(s,0,1)===s.length-1)s=s.slice(1,-1);
  const caret=s.indexOf("^");
  if(caret<1||s.lastIndexOf("^")!==caret)fail();
  const left=s.slice(0,caret),right=s.slice(caret+1);
  const index=left.endsWith(")")?groupEnd(left,caret-1,-1):left.search(/(?:\d+(?:[.,]\d+)?|[.,]\d+)$/);
  if(index<0)fail();
  const q=value(left.slice(index)),prefixFactor=left.slice(0,index);
  if(q.n<=0n||q.equals(1))throw RangeError("Die Basis muss positiv und verschieden von 1 sein.");
  const a=prefixFactor===""||prefixFactor==="+"?new Fraction(1):prefixFactor==="-"?new Fraction(-1):
    prefixFactor.endsWith("*")?value(prefixFactor.slice(0,-1)):fail();
  // An unparenthesised sum in front is not a single coefficient.
  for(let i=0;i<prefixFactor.length;i++){
    if(prefixFactor[i]==="(")i=groupEnd(prefixFactor,i,1);
    else if(i>0&&/[-+]/.test(prefixFactor[i])&&prefixFactor[i-1]!=="("&&prefixFactor[i-1]!=="/"&&prefixFactor[i-1]!=="*")fail();
  }
  const end=right.startsWith("(")?groupEnd(right,0,1)+1:right.startsWith(variable)?1:fail();
  const poly=polynomial(right.slice(0,end),variable),tail=right.slice(end);
  if(poly.length!==2||poly[0].d!==1n||!a.n)fail();
  if(tail&&tail[0]!=="+"&&tail[0]!=="-")fail();
  const k=poly[1],b=tail?value(tail):new Fraction(0);
  return {a:a.mul(integerPower(q,poly[0].n)),q,b,k};
}
export function fitsGrowth(actual,{a,q,b=0,period=1}){
  if(!actual.a.equals(rational(a))||!actual.b.equals(rational(b)))return false;
  const exponent=actual.k.mul(rational(period));
  return integerPower(actual.q,exponent.n).equals(integerPower(rational(q),exponent.d));
}
