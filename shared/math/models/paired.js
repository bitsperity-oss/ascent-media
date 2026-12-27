// Each observation is an immutable pair. Record order is independent
// of either rank. A constant series has no Pearson correlation.
export function paired(rows){
  if(!rows.length||rows.some(v=>!Array.isArray(v)||v.length!==2||!v.every(Number.isFinite)))
    throw RangeError("Paare endlicher Messwerte erwartet.");
  const pairs=rows.map(([x,y])=>Object.freeze([x,y]));
  const n=pairs.length;
  const sum=f=>pairs.reduce((s,[x,y])=>s+f(x,y),0);
  const a=sum(x=>x)/n,b=sum((x,y)=>y)/n;
  const xx=sum(x=>(x-a)**2),yy=sum((x,y)=>(y-b)**2);
  const xy=sum((x,y)=>(x-a)*(y-b));
  const r=pairs.every(([x])=>x===pairs[0][0])||pairs.every(([,y])=>y===pairs[0][1])?null:
    Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy)));
  function residuals(predict){
    return pairs.map(([x,y])=>{
      const expected=predict(x);
      if(!Number.isFinite(expected))throw RangeError("Kein endlicher Modellwert.");
      return {x,y,expected,error:y-expected};
    });
  }
  return {pairs:Object.freeze(pairs),a,b,xx,yy,xy,r,residuals};
}
