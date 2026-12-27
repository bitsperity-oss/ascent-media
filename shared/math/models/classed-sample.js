import { bins } from "./histogram.js";

// The last class alone includes its upper endpoint. No observation
// outside the announced range may quietly disappear in normalization.
export function classify(values,edges){
  if(!values.length||!edges.length||edges.length<2||
    !edges.every((x,i)=>Number.isFinite(x)&&(!i||x>edges[i-1])))
    throw RangeError("Werte und wachsende Klassengrenzen erforderlich");
  const counts=Array(edges.length-1).fill(0);
  const rows=values.map((value,i)=>{
    if(!Number.isFinite(value)||value<edges[0]||value>edges.at(-1))
      throw RangeError("Außerhalb der Klassengrenzen");
    const j=Math.min(counts.length-1,edges.findLastIndex(e=>e<=value));
    return {i,value,j,rank:counts[j]++};
  });
  const bars=bins(edges,counts.map(n=>n/values.length));
  return {counts,rows,bars};
}
