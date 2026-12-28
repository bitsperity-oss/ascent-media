// Interpolate between sampled cell centres on a small edit grid. Round
// the absolute numerator, not a signed offset, so reversing a stroke visits
// exactly the same cells. This is a drawing tool, not a supercover raster.
export function gridLine([x,y],[u,v]){
  const n=Math.max(Math.abs(u-x),Math.abs(v-y));
  if(!n)return [[x,y]];
  return Array.from({length:n+1},(_,i)=>[
    Math.round(((n-i)*x+i*u)/n),
    Math.round(((n-i)*y+i*v)/n)
  ]);
}
