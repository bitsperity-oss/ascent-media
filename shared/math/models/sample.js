// Simple random sample without replacement. Pass a seeded generator for a
// repeatable illustration, or a fresh one for a learner's own trials.
export function sample(items,count,rng){
  if(!Number.isInteger(count)||count<0||count>items.length)throw new RangeError("Stichprobenumfang prüfen.");
  const pool=items.slice();
  for(let i=0;i<count;i++){
    const j=i+Math.floor(rng()*(items.length-i));
    [pool[i],pool[j]]=[pool[j],pool[i]];
  }
  return pool.slice(0,count);
}
export function strata(items,by,counts,rng){
  const groups=new Map();
  for(const item of items){
    const k=String(by(item));
    if(!groups.has(k))groups.set(k,[]);
    groups.get(k).push(item);
  }
  return Object.entries(counts).flatMap(([k,n])=>sample(groups.get(k)??[],n,rng));
}
