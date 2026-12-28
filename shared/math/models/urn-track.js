import { ease,clamp } from "../core/numbers.js";
import { toss } from "../core/motion.js";

// The probability tree describes the bag at rest. During the draw,
// physically move exactly one item between the bag and the record.
// A written record of a returned colour is never another marble.
export const twoPlaces=[[439,234],[643,234]];
export function urnTrack(tree,path,{places=twoPlaces,opening=[195,111],rise=60,radius=40.5,slot=56}={}){
  const pair=v=>Array.isArray(v)&&v.length===2&&Array.from(v).every(Number.isFinite);
  if(!Array.isArray(path)||path.length>tree.draws||!Array.isArray(places)||places.length!==tree.draws||
    !Array.from(places).every(pair)||!pair(opening)||![rise,radius,slot].every(Number.isFinite)||rise<0||radius<=0||slot<radius)
    throw RangeError("Züge, Plätze und Höhen prüfen");
  let node=tree.root;
  for(const key of path){
    node=node.branches.find(n=>n.path.at(-1)===key);
    if(!node)throw RangeError("Dieser Zug ist mit dem Beutel nicht möglich");
  }
  const last=node.path.length-1,colour=node.path.at(-1);
  const arrival=.84,leave=1.13,finish=1.96;
  const duration=last<0?0:tree.replace?finish:arrival;
  const current=places[last];
  function at(time){
    if(!Number.isFinite(time))throw RangeError("Zeitpunkt prüfen");
    const t=Math.max(0,Math.min(time,duration));
    const bag={...node.bag},balls=[],entries=[];
    function held(i){
      balls.push({colour:node.path[i],point:places[i],lift:0,radius});
    }
    const note=i=>entries.push({colour:node.path[i],point:places[i]});
    for(let i=0;i<last;i++)if(tree.replace)note(i);else held(i);
    const returned=tree.replace&&t===finish;
    if(last>=0){
      if(returned)note(last);
      else{
        if(tree.replace)bag[colour]--;
        const u=t<leave?ease(clamp(t/arrival)):1-ease(clamp((t-leave)/(finish-leave)));
        const point=toss(opening,current,rise,u);
        const lift=u===0||u===1?0:Math.sin(u*Math.PI);
        balls.push({colour,point,radius,lift});
        if(t>leave&&Math.hypot(point[0]-current[0],point[1]-current[1])>slot+radius*1.12+3)note(last);
      }
    }
    return {bag,balls,entries,done:t===duration,returned};
  }
  return {node,places,slot,at,duration};
}
