// Matrices act on column vectors, in mathematical coordinates.
// All coefficients stay integral. The closure can contain only the
// eight signed permutations of two coordinates.
const operators={
  x:[1,0,0,-1],y:[-1,0,0,1],swap:[0,1,1,0],half:[-1,0,0,-1],
  quarter:[0,-1,1,0],anti:[0,-1,-1,0]
};
export const apply=([a,b,c,d],[x,y])=>[a*x+b*y||0,c*x+d*y||0];
export const compose=([a,b,c,d],[p,q,r,s])=>[a*p+b*r,a*q+b*s,c*p+d*r,c*q+d*s].map(x=>x||0);
export function generatedBy(names){
  if(names.some(k=>!Object.hasOwn(operators,k)))throw RangeError("Unbekannte Symmetrie");
  const generators=[...new Set(names)].map(k=>operators[k]);
  const all=[[1,0,0,1]],seen=new Set(["1,0,0,1"]);
  for(const s of all)for(const g of generators){
    const t=compose(g,s);
    if(seen.has(String(t)))continue;
    all.push(t);seen.add(String(t));
  }
  return all;
}
export function orbitOf(point,symmetries){
  const values=symmetries.map(t=>apply(t,point));
  return [...new Map(values.map(x=>[String(x),x])).values()];
}
