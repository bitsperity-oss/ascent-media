// Counts and probabilities have the same four disjoint pieces.
// A lens is measured by its two circular segments. Solve for the
// centre distance, keeping both areas and the overlap in common units.
export function regions(total,a,b,both){
  if(![total,a,b,both].every(Number.isFinite)||total<0||a<0||b<0||both<0||both>Math.min(a,b)||a+(b-both)>total+1e-12)
    throw Error("Unvereinbare Angaben zur Schnittmenge");
  const union=a+(b-both);
  return {total,a,b,both,left:a-both,right:b-both,union,neither:Math.max(0,total-union)};
}
export function lensArea(r,s,d){
  if(![r,s,d].every(Number.isFinite)||Math.min(r,s,d)<0)throw Error("Kreisgrößen prüfen");
  if(d>=r+s)return 0;
  if(d<=Math.abs(r-s))return Math.PI*Math.min(r,s)**2;
  const u=(d*d+r*r-s*s)/(2*d);
  const segment=(a,x)=>a*a*Math.acos(Math.max(-1,Math.min(1,x/a)))-x*Math.sqrt(Math.max(0,a*a-x*x));
  return segment(r,u)+segment(s,d-u);
}
export function circleAreas(a,b,both){
  regions(a+b,a,b,both);
  const r=Math.sqrt(a/Math.PI),s=Math.sqrt(b/Math.PI);
  let lo=Math.abs(r-s),hi=r+s;
  if(both===0)return {r,s,d:hi};
  if(both===Math.min(a,b))return {r,s,d:lo};
  for(let i=0;i<60;i++){
    const d=(lo+hi)/2;
    if(lensArea(r,s,d)>both)lo=d;
    else hi=d;
  }
  return {r,s,d:(lo+hi)/2};
}
