// A piecewise constant signed rate. Apply the physical bounds on every
// leg, before later withdrawals or supplies. The unclipped integral is
// the requested transfer, not necessarily the actual change of stock.
export function stock(initial,legs,{min=0,max=Infinity}={}){
  if(!Number.isFinite(initial)||!(min<max&&min<=initial&&initial<=max)||!legs.length)
    throw RangeError("Anfangsbestand und Grenzen prüfen");
  const spans=[];
  let end=0;
  for(const [duration,rate] of legs){
    if(!(Number.isFinite(duration)&&duration>0&&Number.isFinite(rate)&&Number.isFinite(rate*duration)&&Number.isFinite(end+duration)))
      throw RangeError("Dauer und Rate prüfen");
    const a=end;end+=duration;
    spans.push({a,b:end,rate});
  }
  function at(t){
    if(!Number.isFinite(t)||t<0||t>end)throw RangeError("Zeit außerhalb des Experiments");
    let value=initial,added=0,removed=0,overflow=0,missing=0;
    for(const {a,b,rate} of spans){
      if(a>=t)break;
      const demand=rate*(Math.min(t,b)-a);
      const change=Math.max(min-value,Math.min(max-value,demand));
      if(demand>=0){added+=demand;overflow+=demand-change;}
      else {removed-=change;missing+=change-demand;}
      value+=change;
    }
    return {value,added,removed,overflow,missing,change:value-initial,
      balance:added-removed-missing,total:added+removed+missing};
  }
  return {initial,spans,end,at};
}
