// An irregular pool modelled by a pair of piecewise linear shorelines.
// The wet/dry partition cuts every horizontal chord at the same ratio.
// Trapezoidal area is linear in the width, even between sample rows.
export function pool(rows=120){
  if(!Number.isSafeInteger(rows)||rows<12||rows>4096)throw RangeError("Uferauflösung prüfen");
  const levels=Array.from({length:rows+1},(_,i)=>{
    const t=i/rows,a=Math.PI*t,y=39+319*t;
    const c=372+25*Math.sin(a*2.9)+11*Math.cos(a*5.8)+6*Math.sin(a*13.4);
    const r=(266+11*Math.sin(16*a)+10*Math.cos(9*a))*Math.sqrt(Math.max(0,4*t*(1-t)));
    return {y,left:c-r,right:c+r};
  });
  const edge=u=>{
    if(!Number.isFinite(u)||u<0||u>1)throw RangeError("Flächenanteil prüfen");
    return levels.map(({left,right,y})=>[(1-u)*left+u*right,y]);
  };
  const band=(a,b)=>[...edge(a),...edge(b).reverse()];
  return {edge,band,outline:band(0,1)};
}
