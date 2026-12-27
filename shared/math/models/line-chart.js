import { mix } from "../core/numbers.js";
// A graph through measurements exists only on the chosen interpolation
// domain. No implicit extrapolation beyond the two endpoint observations.
export function lineChart(points){
  if(points.length<2||points.some(([x,y],i)=>!Number.isFinite(x)||!Number.isFinite(y)||(i&&x<=points[i-1][0])))
    throw new RangeError("Messstellen müssen streng aufsteigend geordnet sein.");
  const pairs=points.map(([x,y])=>[x,y]);
  const start=pairs[0][0],end=pairs.at(-1)[0];
  const values=pairs.map(([,y])=>y);
  const min=Math.min(...values),max=Math.max(...values);
  function at(x){
    if(!(x>=start&&x<=end))return undefined;
    if(x===end)return pairs.at(-1)[1];
    const i=pairs.findLastIndex(([t])=>t<=x);
    const [a,u]=pairs[i],[b,v]=pairs[i+1];
    return mix(u,v,(x-a)/(b-a));
  }
  function until(x){
    if(x<start)return [];
    if(x>=end)return pairs.map(p=>[...p]);
    return [...pairs.filter(p=>p[0]<x).map(p=>[...p]),[x,at(x)]];
  }
  function times(y){
    const hits=[];
    function append(a,b){
      const last=hits.at(-1);
      if(last&&a===last[1])last[1]=b;else hits.push([a,b]);
    }
    for(let i=1;i<pairs.length;i++){
      const [a,u]=pairs[i-1],[b,v]=pairs[i];
      if(!(y>=Math.min(u,v)&&y<=Math.max(u,v)))continue;
      if(u===v)append(a,b);
      else {
        const t=y===u?a:y===v?b:mix(a,b,(y-u)/(v-u));
        append(t,t);
      }
    }
    return hits;
  }
  return {start,end,min,max,at,until,times};
}
