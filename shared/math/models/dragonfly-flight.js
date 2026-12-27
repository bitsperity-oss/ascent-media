import { cross } from "./plane.js";
import { move3 } from "./space-frame.js";
import { track } from "../core/motion.js";

// The tail tip, not the thorax, is the tracked point. Four rigid wing
// plates turn about two pairs of hinges. Mirror world coordinates before
// projection so the underside and the foreshortening remain consistent.
export function flightRig(tail,{yaw=.36,pitch=.59,phase=0}={}){
  const front=[Math.cos(yaw)*Math.cos(pitch),Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch)];
  const side=[-Math.sin(yaw),Math.cos(yaw),0],up=cross(front,side);
  function point(x,y=0,z=0){
    return move3(move3(move3(tail,front,x),side,y),up,z);
  }
  function wing(d,hind){
    const phi=.26+.43*Math.sin(phase-(hind?1.44:0));
    const sweep=hind?-.32:.18;
    const base=point(hind?.88:1.02,d*.04,.042);
    const span=front.map((x,i)=>Math.sin(sweep)*x+Math.cos(sweep)*(d*side[i]*Math.cos(phi)+up[i]*Math.sin(phi)));
    const chord=front.map((x,i)=>-Math.cos(sweep)*x+Math.sin(sweep)*(d*side[i]*Math.cos(phi)+up[i]*Math.sin(phi)));
    const at=(s,t)=>move3(move3(base,span,s),chord,t);
    return {base,at,span,chord};
  }
  return {tail,point,wing,front,side,up};
}
export function waterImage([x,y,z]){
  return [x,y,-z];
}
export const contact=42;
const glide=track([0,[-3,.09,1.3]],[9,[-1.63,.18,.86]],[18,[-.72,.1,1.05]],[26,[-.1,0,.79]],
  [34,[0,0,.46]],[contact,[0,0,0]],[44,[0,0,.05]],[54,[.35,0,.71]],[63,[1,0,1.12]],[71,[3.65,0,1.7]]);
export function overWater(time,reduced=false){
  const sample=time<contact?Math.floor(time/2)*2:Math.ceil(time/2)*2;
  const tail=glide(reduced?sample:time);
  return {tail,mirror:waterImage(tail),foot:[tail[0],tail[1],0],ring:time>=contact?time-contact:null};
}
