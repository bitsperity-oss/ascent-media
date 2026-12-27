import { monomials } from "./formula.js";
import { OutsideGrammar } from "./expression.js";

// Polynomial combinations of x, sin(x) and cos(x) with rational
// coefficients. Reduce cos² to 1−sin². Denominators with possible
// zeros are rejected by the polynomial grammar before comparison.
export function trigSum(raw){
  const help=()=>{throw new OutsideGrammar("Nutze hier x, sin(x) und cos(x). Setze das Argument in Klammern und schreibe Potenzen danach.");};
  if(raw.length>160||/[σϰΣΚ]/u.test(raw))help();
  const code=raw.toLowerCase().replace(/(sin|cos)\s*(\(\s*x\s*\)|x)/gu,(match,name,arg,i,s)=>{
    if(arg==="x"&&/^\s*[\^⁰¹²³⁴⁵⁶⁷⁸⁹]/u.test(s.slice(i+match.length)))help();
    return name==="sin"?"σ":"ϰ";
  });
  if(/(?![xσϰ])\p{L}/u.test(code))help();
  const result=new Map();
  for(const [[x,s,c],v] of monomials(code,{symbols:["x","σ","ϰ"]})){
    // Expand (1−sin²)^n recursively in coefficient order. c is bounded
    // by the parser, including intermediate powers.
    const n=Math.floor(c/2);
    let factor=1;
    for(let i=0;i<=n;i++){
      const key=[x,s+2*i,c%2].join(","),value=v.mul(factor).add(result.get(key)??0);
      if(value.n)result.set(key,value);else result.delete(key);
      if(i<n)factor=-factor*(n-i)/(i+1);
    }
  }
  return [...result].map(([k,v])=>k+":"+v).sort().join("|");
}
