import { random } from "../core/numbers.js";

// One repeatable window of simultaneous arrivals. Moving the gauge shows what
// would have been caught there during the same interval. Weights are volume units.
export function shower({seconds=8,seed=154,edges=[[313,140],[526,112]],open=552,width=760}={}){
  const events=[],rng=random(seed);
  const add=(x,y,t,volume,fall)=>events.push({x,y,t,volume,fall});
  for(const [x,y] of edges)for(let k=0;k<Math.floor(seconds);k++)add(x,y,k+.62+rng()*.16,4,.48);
  for(let k=0;k<48;k++)add(open+rng()*(width-open),-19,.42+rng()*(seconds-.69),1,.42);
  for(let k=0;k<7;k++)add(70+rng()*(open-90),116+rng()*27,.57+rng()*(seconds-.6),1,.48);
  events.sort((a,b)=>a.t-b.t);
  function catchment(x,half=54,until=seconds){
    return events.reduce((n,e)=>n+(e.t<=until&&Math.abs(e.x-x)<=half?e.volume:0),0);
  }
  return {events,catchment,seconds};
}
