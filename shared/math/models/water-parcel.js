// An initially full pipe. Position inside the pipe is measured by
// swept volume. In an ideal plug flow the band advances without mixing.
// Fluid arriving in the tank enters from below the previous contents.
export function waterParcel(pipe,a,b,initial=0){
  if(![pipe,a,b,initial].every(Number.isFinite)||!(0<=a&&a<b&&b<=pipe&&initial>=0))
    throw RangeError("Lage der Markierung im gefüllten Rohr prüfen");
  const size=b-a;
  function at(amount){
    if(!(amount>=0&&Number.isFinite(amount)))throw RangeError("Nur Vorwärtsfluss erwartet");
    const start=Math.min(pipe,a+amount),end=Math.min(pipe,b+amount);
    const bottom=Math.max(0,amount+a-pipe),top=Math.max(0,amount+b-pipe);
    return {start,end,bottom,top,inPipe:end-start,inTank:top-bottom,level:initial+amount};
  }
  return {at,pipe,size,initial,arrival:pipe-b,complete:pipe-a};
}

// A pipe of fixed cross-section can be parametrised by arc length.
// Section boundaries are retained when clipping a coloured slug.
export function pipePath(points,capacity){
  if(points.length<2||!points.every(q=>q.length===2&&q.every(Number.isFinite))||
    !(capacity>0&&Number.isFinite(capacity)))throw RangeError("Rohrverlauf prüfen");
  const offsets=[0];
  for(let i=1;i<points.length;i++){
    const [x,y]=points[i],d=Math.hypot(x-points[i-1][0],y-points[i-1][1]);
    if(!d)throw RangeError("Doppelter Stützpunkt");
    offsets.push(offsets.at(-1)+d);
  }
  const length=offsets.at(-1),abs=offsets.map(v=>capacity*(v/length));
  const point=s=>{
    if(!(s>=0&&s<=capacity))throw RangeError("Position im Rohr wählen");
    const i=Math.max(1,abs.findIndex(v=>v>=s)),u=(s-abs[i-1])/(abs[i]-abs[i-1]);
    return points[i].map((x,j)=>points[i-1][j]+u*(x-points[i-1][j]));
  };
  function span(a,b){
    if(a>b)throw RangeError("Grenzen vertauscht");
    if(a===b)return [];
    return [point(a),...points.filter((_,i)=>a<abs[i]&&abs[i]<b),point(b)];
  }
  return {point,span,length};
}
