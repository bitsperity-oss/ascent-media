import { Fraction,random } from "../core/numbers.js";

export const faces=[1,2,3,4,5,6];
export const sum=([a,b])=>a+b;
export function pairs(left=faces,right=left,{allow=(a,b)=>true}={}){
  return left.flatMap(a=>right.filter(b=>allow(a,b)).map(b=>[a,b]));
}
export function laplace(space,test){
  if(!space.length)throw new RangeError("Leere Ergebnismenge");
  const hits=[],rest=[];
  for(const entry of space)(test(entry)?hits:rest).push(entry);
  return {hits,rest,probability:new Fraction(hits.length,space.length)};
}
export function frequency(space,key){
  const counts=new Map();
  for(const x of space){
    const value=key(x);
    counts.set(value,(counts.get(value)??0)+1);
  }
  return counts;
}
export function series({space=faces,seed=1,n,test}){
  if(!space.length||!Number.isInteger(n)||n<1||n>100000)throw new RangeError("Umfang prüfen.");
  const rng=random(seed);
  let hits=0;
  const samples=Array.from({length:n},(_,i)=>{
    const draw=space[Math.floor(space.length*rng())];
    const hit=!!test(draw);
    hits+=Number(hit);
    return {i:i+1,draw,hit,hits,share:hits/(i+1)};
  });
  return {samples,hits,count:n,share:new Fraction(hits,n)};
}
