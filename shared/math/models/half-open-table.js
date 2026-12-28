import {classify} from "./classed-sample.js";

// One convention on every card, including the last. A value at the
// rightmost edge needs a new class. Never silently drop the reading.
export function halfOpenTable(values,edges){
  const stops=[...edges],samples=[...values];
  if(samples.some(v=>v>=stops.at(-1)))
    throw RangeError("Für diesen Messwert fehlt rechts eine weitere Klasse.");
  const {counts,rows,bars}=classify(samples,stops);
  const classes=bars.map(({a,b},j)=>({from:a,to:b,count:counts[j]}));
  // These bounds use only the table. Both can be attained by placing
  // all observations in a split cell below or at the threshold.
  function atLeast(cut){
    if(!Number.isFinite(cut))throw RangeError("Eine endliche Grenze angeben.");
    let certain=0,possible=0;
    for(const {from,to,count} of classes){
      if(from>=cut)certain+=count;
      if(to>cut)possible+=count;
    }
    return {certain,possible};
  }
  return {classes,rows,counts,atLeast};
}
