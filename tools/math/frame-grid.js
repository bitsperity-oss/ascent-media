// An integer tick is the source of every slider value. Never advance
// through a film by adding a binary approximation of a tenth of a second.
export function frameGrid(seconds,cuts,{rate=10,from=0,to=seconds}={}){
  if(!Number.isSafeInteger(rate)||rate<1||rate>120||!Number.isFinite(seconds)||seconds<=0||
    seconds>86400||!Number.isFinite(from)||from<0||!Number.isFinite(to)||to>seconds||to<from)
    throw RangeError("Laufzeit, Ausschnitt und Bildrate prüfen");
  if(!Array.isArray(cuts)||!cuts.length||cuts[0]!==0||
    cuts.some((s,i)=>!Number.isFinite(s)||s>=seconds||i&&!(s>cuts[i-1])))
    throw RangeError("Schnittmarken in Sekunden ab null erwartet");
  // Include exact edits, endpoints and any off-grid clip duration.
  // Correct multiplication at decimal edges by comparing actual times.
  const intervals=[];
  for(const [i,at] of cuts.entries()){
    const end=cuts[i+1]??seconds,first=Math.max(from,at),last=Math.min(to,end);
    if(first>last||first===end&&end!==seconds)continue;
    const values=[first];
    const a=Math.max(0,Math.floor(first*rate)-1),b=Math.ceil(last*rate)+1;
    for(let n=a;n<=b;n++){
      const t=n/rate;
      if(t>first&&t<last)values.push(t);
    }
    if(last!==first&&(last<end||end===seconds))values.push(last);
    intervals.push({index:i,at,end,values});
  }
  return intervals;
}

// A sequence of changes is useful to review in reduced motion.
// A new caption starts a new interval. Isolated cuts are not a run.
export function changeRuns(times,deltas,minimum=3){
  if(!Array.isArray(times)||times.length!==deltas.length+1||!Number.isSafeInteger(minimum)||minimum<1)
    throw RangeError("Je ein Bildvergleich zwischen benachbarten Zeiten erwartet");
  const runs=[];
  let start,peak=0,total=0;
  for(let i=0;i<times.length;i++){
    const change=deltas[i]??0;
    if(change){
      start??=i;
      peak=Math.max(peak,change);
      total+=change;
    }else if(start!==undefined){
      if(i-start>=minimum)runs.push({from:times[start],to:times[i],steps:i-start,peak,total});
      start=undefined;peak=total=0;
    }
  }
  return runs;
}
