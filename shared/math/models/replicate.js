// Distinct IDs denote independent draws with the same variance.
// Equal IDs denote exact copies, even if they occur far apart.
// The average is a weighted sum of the independent draws.
export function replicatedMean(ids,sigma){
  if(!Array.isArray(ids)||!ids.length||!ids.every(Number.isSafeInteger)||
    !(sigma>0&&Number.isFinite(sigma)))throw RangeError("Messungen und Einzelstreuung prüfen");
  const counts=new Map();
  for(const id of ids)counts.set(id,(counts.get(id)??0)+1);
  const pairs=[...counts.values()].reduce((s,c)=>s+c*c,0),n=ids.length;
  const variance=sigma*sigma*pairs/n**2;
  const covariance=(i,j)=>{
    if(![i,j].every(k=>Number.isSafeInteger(k)&&k>=0&&k<n))throw RangeError("Messstelle prüfen");
    return ids[i]===ids[j]?sigma*sigma:0;
  };
  return {pairs,n,draws:counts.size,sigma,variance,se:Math.sqrt(variance),covariance};
}
