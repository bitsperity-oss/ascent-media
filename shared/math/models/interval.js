import { Fraction } from "../core/numbers.js";
// Use null for an unbounded end. Infinity never belongs to the interval.
// Endpoints are rational throughout. Converting to pixels is a separate step.
const f=n=>n==null?null:Fraction.from(n);
const cmp=(a,b)=>a.sub(b).n;
export function interval(lo,hi,{left=true,right=true}={}){
  lo=f(lo);hi=f(hi);
  left=lo!==null&&left;right=hi!==null&&right;
  const empty=lo!==null&&hi!==null&&(cmp(lo,hi)>0n||cmp(lo,hi)===0n&&!(left&&right));
  const has=x=>{
    if(empty)return false;
    const a=Fraction.from(x);
    return (!lo||cmp(a,lo)>0n||left&&a.equals(lo))&&(!hi||cmp(a,hi)<0n||right&&a.equals(hi));
  };
  return {lo,hi,left,right,empty,has};
}
export function solutionRange({kind,op,bound}){
  if(kind==="point")return interval(bound,bound);
  if(kind==="all")return interval(null,null);
  if(kind==="empty")return interval(0,0,{left:false});
  if(kind!=="ray"||!["<","≤",">","≥"].includes(op))throw Error("Ungültige Halbgerade");
  return op==="<"||op==="≤"?interval(null,bound,{right:op==="≤"}):interval(bound,null,{left:op==="≥"});
}
export function commonRange(a,b){
  const lo=a.lo&&(!b.lo||cmp(a.lo,b.lo)>0n)?a.lo:b.lo;
  const hi=a.hi&&(!b.hi||cmp(a.hi,b.hi)<0n)?a.hi:b.hi;
  if(a.empty||b.empty)return solutionRange({kind:"empty"});
  return interval(lo,hi,{left:!!lo&&a.has(lo)&&b.has(lo),right:!!hi&&a.has(hi)&&b.has(hi)});
}
export function imageRange(range,factor,shift=0){
  if(range.empty)return range;
  const a=f(factor),map=x=>x===null?null:x.mul(a).add(shift);
  if(!a.n)return interval(shift,shift);
  if(a.n<0n)return interval(map(range.hi),map(range.lo),{left:range.right,right:range.left});
  return interval(map(range.lo),map(range.hi),range);
}
