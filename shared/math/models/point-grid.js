// Work in integer grid indices even for quarter litres or tenths.
// The sketch and its loupe share the same origin, spacing and edge
// policy. A typed answer is never quantised just because it is viewed.
export function pointGrid(grid,step=1){
  if(!(step>0&&Number.isFinite(step)&&step<=Number.MAX_SAFE_INTEGER)||Number(step.toFixed(8))!==step)
    throw RangeError("Positive Schrittweite mit bis zu acht Nachkommastellen angeben");
  const places=step.toFixed(8).replace(/0+$/,"").split(".")[1].length;
  const scale=10**places,increment=Math.round(step*scale);
  const tick=value=>Math.round(value/step);
  const value=k=>(k*increment/scale)||0;
  const limits=[[grid.x0,grid.x1],[grid.y0,grid.y1]].map(([a,b])=>{
    const i=tick(a),j=tick(b);
    const lo=i+Number(value(i)<a),hi=j-Number(value(j)>b);
    if(!Number.isSafeInteger(increment)||!Number.isSafeInteger(lo*increment)||
      !Number.isSafeInteger(hi*increment)||lo>hi)throw RangeError("Leeres oder zu feines Punktraster");
    return [lo,hi];
  });
  const bound=(k,i)=>Math.min(limits[i][1],Math.max(limits[i][0],k));
  const nearest=point=>point.map((n,i)=>value(bound(tick(n),i)));
  function hit(figure){
    if(!figure||!figure.every(Number.isFinite))return;
    const q=grid.model(...figure);
    if(q[0]<grid.x0-step/2||q[0]>grid.x1+step/2||q[1]<grid.y0-step/2||q[1]>grid.y1+step/2)return;
    return nearest(q);
  }
  function shift(point,dx,dy){
    if(!Number.isSafeInteger(dx)||!Number.isSafeInteger(dy))throw RangeError("Ganze Rasterschritte erwartet");
    return point.map((n,i)=>value(bound(tick(n)+(i?dy:dx),i)));
  }
  return {hit,nearest,shift,step};
}
