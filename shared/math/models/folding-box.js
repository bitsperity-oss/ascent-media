import { rectangle,prism } from "./nets.js";
import { delta,plate,norm3 } from "./hinges.js";

// Four walls share a band. The two remaining pieces hinge independently,
// so the base, an open box and a closed parcel use the same material.
// In the counterexample the bottom flap is hinged above the opposite
// wall. The two flaps then cover exactly the same face when closed.
export function foldingBox(w,d,h,{overlap=false}={}){
  const base=rectangle(w,d);
  function at(walls,bottom=walls,top=walls){
    if(![walls,bottom,top].every(v=>Number.isFinite(v)&&v>=0&&v<=1))
      throw RangeError("Faltung zwischen null und eins angeben");
    const model=prism(base,h,walls),sides=model.sides;
    function flap(name,side,up,t){
      const theta=t*Math.PI/2,u=side.u;
      const v=[-u[1]*Math.sin(theta),u[0]*Math.sin(theta),(up?1:-1)*Math.cos(theta)];
      return plate(name,side.at([0,up?h:0]),u,v,w,d);
    }
    const panels=[...sides,flap("base",sides[overlap?2:0],overlap,bottom),flap("lid",sides[0],true,top)];
    return {...model,panels};
  }
  return {w,d,h,overlap,at};
}

export const panelLetter=i=>"ABCDEF"[i];
export function tabEdge(box,code){
  const f=box.panels["ABCDEF".indexOf(code[0])],k="brtl".indexOf(code[1]);
  if(!f||k<0||code.length!==2)throw RangeError("Fläche und Kante prüfen");
  return [f.vertices[k],f.vertices[(k+1)%4]];
}
// Matching just one end or just the length does not establish a seam.
export function sameEdge(a,b){
  const close=(x,y)=>norm3(delta(x,y))<1e-8;
  return close(a[0],b[0])&&close(a[1],b[1])||close(a[0],b[1])&&close(a[1],b[0]);
}
