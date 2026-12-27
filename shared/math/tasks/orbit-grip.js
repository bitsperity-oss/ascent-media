import { drag } from "./drag.js";
import { deg } from "../models/geometry.js";
// Invert a circular path on a slider. Ignore a touch near the centre,
// where the polar angle would be ill-conditioned.
export function orbitGrip(widget,{center:[cx,cy],dead=14,offset=0,...options}){
  const build=drag(widget,{...options,toValue:(x,y)=>{
    if(Math.hypot(x-cx,y-cy)<dead)return NaN;
    return (deg(Math.atan2(cy-y,x-cx))-offset+720)%360;
  }});
  return args=>{
    const view=build(args);
    const canvas=args.container.querySelector("canvas");
    canvas.style.touchAction="none";
    canvas.style.cursor="grab";
    return view;
  };
}
