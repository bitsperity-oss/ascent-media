import { ease,mix } from "../core/numbers.js";
import { mapTiles } from "./map-window.js";

// Pure clock for animated zooms. The level is the logarithm of the scale.
// A change of destination starts at exactly the last frame the user saw.
// Rendering a missing resolution may take longer than a frame. Hold the
// last complete frame and resume the journey from there when it is ready.
export function mapFlight(initial,{last,factor=2,margin=1.16}){
  let start=initial,shown=initial,target=initial,elapsed=0,duration=0;
  const keys=z=>mapTiles(z,last,factor,margin).map(t=>t.key);
  keys(initial);
  function go(to,instant=false){
    keys(to);
    start=shown;target=to;elapsed=0;
    duration=instant||shown===to?0:485+210*Math.abs(to-shown);
  }
  function step(milliseconds,available){
    const time=Math.min(duration,elapsed+Math.max(0,milliseconds));
    const level=time>=duration?target:mix(start,target,ease(time/duration));
    const need=keys(level).filter(key=>!available(key));
    if(!need.length){
      shown=level;
      elapsed=time;
    }
    return {level:shown,need,ready:!need.length&&shown===target};
  }
  // Request the missing resolutions in travel order, then near neighbours.
  function order(){
    const moving=target>shown?1:-1;
    const path=duration?keys(shown):keys(target);
    if(duration)for(let k=(moving>0?Math.floor(shown):Math.ceil(shown))+moving;k*moving<=target*moving;k+=moving)path.push(k);
    const rest=Array.from({length:last+1},(_,k)=>k)
      .sort((a,b)=>Math.abs(a-target)-Math.abs(b-target));
    return [...new Set([...path,...keys(target),...rest])];
  }
  return {go,step,order};
}
